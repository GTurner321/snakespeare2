/* ==========================================================================
   SNAKESPEARE — game.js
   Game state, input, the rising tide, scoring, the phrase panel, the menu,
   and Shakespeare's scroll (the unwinding parchment for all messages).
   ========================================================================== */
(function () {
  const SS = window.SS;
  const key = SS.cellKey, DIRS = SS.DIRS;

  /* ---------- tuning ---------- */
  const TIME_LIMIT = 180;          // three minutes per game
  const FULL_MARKS_TIME = 15;      // 1000 points if finished within this
  const MAX_POINTS = 1000;
  const TIDE_INTERVAL = 5;         // a sinking wave every 5 seconds
  const FIRST_WAVE_SHARE = 0.035;  // share of shore squares taken by the first wave
  const WAVE_SHARE = 0.06;         // ...and by each later wave
  const FLASH_TIME = 1.8;          // seconds a square flashes before it sinks
  const HINT_COST = 100;
  const INTRO_HOLD = 2;            // seconds showing the whole island
  const INTRO_ZOOM = 5;            // seconds gliding in to the snake
  const QUIZ_BONUS = 100;

  // plays used as wrong answers in the Bard's Challenge (as well as those in the quote bank)
  const PLAY_POOL = ['Hamlet', 'Macbeth', 'Romeo and Juliet', 'Julius Caesar', "A Midsummer Night's Dream", 'The Merchant of Venice',
    'Othello', 'King Lear', 'The Tempest', 'Twelfth Night', 'Much Ado About Nothing', 'As You Like It'];

  const $ = s => document.querySelector(s);
  const store = {
    get(k, d) { try { const v = localStorage.getItem('snakespeare.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('snakespeare.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const pickI = a => Math.floor(Math.random() * a.length);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ten ranks of Shakespeare's England, lowest to highest */
  const RANKS = ['Scullion', 'Groundling', 'Apprentice', 'Journeyman', 'Player', 'Merchant', 'Squire', 'Knight', 'Courtier', 'Master of the Revels'];

  /* ---------- Shakespeare's short spoken prompts (voice clip: assets/voice/line-<group>-<n>.mp3) ---------- */
  const LINES = {
    welcome: ['Come, let us begin!'],
    question: ['Which play, good friend?', 'Name the play, if thou canst!'],
    right: ['Aye, thou hast it!', 'Well judged, by my troth!'],
    wrong: ['Alack, not that one!', 'Nay, thou art wide of the mark!'],
    timeout: ['Alas, the tide hath taken thee!', 'Thy time is spent; the sea hath won.'],
    promoted: ['Promoted! Mind thy manners now.']
  };
  const line = (group, i = pickI(LINES[group])) => ({ text: LINES[group][i], key: `line-${group}-${i + 1}` });

  const Game = {
    /* ===================================================================== */
    async init() {
      this.board = new SS.Board($('#board'));
      this.bard = new SS.Bard($('.bard-slot'), 'assets/shakespeare.jpg');
      this.settings = Object.assign({ mode: 'challenge', play: 'all', music: true, voice: true, level: 1 }, store.get('settings', {}));
      this.progress = Object.assign({ max: 1, done: [] }, store.get('progress', {}));
      this.total = store.get('total', 0);
      SS.setVoice(this.settings.voice);
      SS.Audio.setMusic(false);   // music begins on the first click (browser rule)

      this.phrases = (await SS.loadPhrases()).map(p => Object.assign(p, { level: Math.min(10, Math.max(1, parseInt(p.level, 10) || 1)) }));
      this.settings.level = Math.min(this.settings.level, this.progress.max);
      this.plays = [...new Set(this.phrases.map(p => p.play))].filter(Boolean)
        .map(name => ({ name, count: this.phrases.filter(p => p.play === name).length }));
      if (this.settings.play !== 'all' && !this.plays.some(p => p.name === this.settings.play)) this.settings.play = 'all';
      this.makeBag();
      this._xy = new Map();
      this.bindInput();
      this.bindScroll();
      this.buildMenu();
      this.newPuzzle();
      this.measureFocus();
      this.showHome();

      this.last = performance.now();
      requestAnimationFrame(t => this.loop(t));
    },

    makeBag() {
      const list = this.settings.play !== 'all' ? this.phrases.filter(p => p.play === this.settings.play) : this.phrases;
      this.bag = new SS.PhraseBag(list.length ? list : this.phrases);
      this._bagFor = this.settings.play;
    },

    levelQuotes(lv) { return this.phrases.filter(p => p.level === lv); },
    isDone(p) { return this.progress.done.includes(String(p.Id)); },
    saveProgress() { store.set('progress', this.progress); },

    /* Challenge: unsolved quotes of the chosen level first; Practice: the chosen play */
    pickPhrase() {
      if (this.settings.mode === 'practice') {
        if (this._bagFor !== this.settings.play) this.makeBag();
        return this.bag.next();
      }
      const all = this.levelQuotes(this.settings.level);
      const fresh = all.filter(p => !this.isDone(p));
      let pool = fresh.length ? fresh : all;
      if (pool.length > 1 && this.phrase) pool = pool.filter(p => p !== this.phrase);
      return pool[pickI(pool)];
    },

    caption() {
      const c = $('#rankCaption');
      if (this.settings.mode === 'practice') { c.textContent = `Quote Practice · ${this.settings.play === 'all' ? 'all plays' : this.settings.play}`; return; }
      const lv = this.settings.level, all = this.levelQuotes(lv), n = all.filter(p => this.isDone(p)).length;
      c.textContent = `Level ${lv} · ${RANKS[lv - 1]} · ${n} of ${all.length} mastered`;
    },

    cellXY(k) {
      let p = this._xy.get(k);
      if (!p) { const [x, y] = k.split(',').map(Number); p = { x, y }; this._xy.set(k, p); }
      return p;
    },

    /* ---------- new puzzle ---------- */
    newPuzzle() {
      this.phrase = this.pickPhrase();
      this.info = SS.analysePhrase(this.phrase.phrase);
      const pz = SS.buildPuzzle(this.info);
      this.land = pz.land;
      this.everLand = new Set(pz.land.keys());
      this.pathKeys = pz.pathKeys;
      this.startKey = pz.startKey;
      this.route = [this.startKey];
      this.routeIndex = new Map([[this.startKey, 0]]);
      this.blockedWord = -1; this.wrongRange = null;
      this.status = 'ready';
      this.elapsed = 0; this.nextWave = TIDE_INTERVAL; this.waves = 0;
      this.sinking = []; this.hint = null; this.hintsUsed = 0;
      this.headAnim = null; this.spinning = true; this.lastAngle = 0;
      this.won = false; this.revealPath = false; this.startFlash = null;
      this.points = 0;
      $('#pauseVeil').classList.remove('open');
      this.caption();
      this.renderPhrase();
      this.updateHUD(true);
      this.measureFocus();
      this.free = false;
      this.introView = this.islandView();
      this.board.setZoom(this.introView.zoom);
      this.board.snapTo(this.introView.x, this.introView.y);
    },

    /* the whole island, fitted into the clear space between the phrase panel and the bottom bar */
    islandView() {
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const c of this.land.values()) { x0 = Math.min(x0, c.x); y0 = Math.min(y0, c.y); x1 = Math.max(x1, c.x); y1 = Math.max(y1, c.y); }
      const top = $('#phrasePanel').getBoundingClientRect().bottom, bottom = $('#hud').getBoundingClientRect().top;
      const zoom = this.board.fitZoom(x1 - x0 + 2, y1 - y0 + 2, window.innerWidth - 32, bottom - top - 24);
      return { zoom, x: (x0 + x1 + 1) / 2, y: (y0 + y1 + 1) / 2 };
    },

    /* show the whole island for 2 s, glide in to the snake over 5 s, then the clock starts */
    startPlaying() {
      if (this.status !== 'ready') return;
      this.status = 'intro';
      this.introT = 0;
      this.elapsed = 0;
      this.nowPlaying = SS.Audio.randomise();   // a different tune and instrument for each phrase
      this.introView = this.islandView();
      this.board.setZoom(this.introView.zoom);
      this.board.snapTo(this.introView.x, this.introView.y);
      this.refreshMenu();
      this.updateHUD(true);
    },

    runIntro(dt) {
      if ($('#modal').classList.contains('open')) return;   // hold while a scroll is showing
      this.introT += dt;
      const from = this.introView, s = this.cellXY(this.startKey);
      const toZoom = this.settings.zoom || 1, tx = s.x + 0.5, ty = s.y + 0.5;
      const t = Math.max(0, Math.min(1, (this.introT - INTRO_HOLD) / INTRO_ZOOM));
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;   // ease in-out
      this.board.setZoom(from.zoom * Math.pow(toZoom / from.zoom, e));
      this.board.snapTo(from.x + (tx - from.x) * e, from.y + (ty - from.y) * e);
      if (t >= 1) { this.status = 'playing'; this.elapsed = 0; this.free = false; this.refreshMenu(); this.updateHUD(true); }
    },

    /* ---------- main loop ---------- */
    loop(t) {
      const dt = Math.min(0.1, (t - this.last) / 1000);
      this.last = t;
      const now = t / 1000;
      if (this.status === 'playing') {
        this.elapsed += dt;
        this.tide();
        if (this.elapsed >= TIME_LIMIT) this.lose();
        this.updateHUD();
      }
      const early = this.status === 'playing' || this.status === 'ready' || this.status === 'intro';
      this.spinning = this.route.length === 1 && early;
      if (this.route.length === 1 && this.elapsed < TIDE_INTERVAL && early) {
        const s = this.cellXY(this.startKey);
        this.startFlash = new Set(DIRS.map(([dx, dy]) => key(s.x + dx, s.y + dy)).filter(k => this.land.has(k)));
      } else this.startFlash = null;

      if (this.status === 'intro') this.runIntro(dt);
      else if (!this.free) { const hc = this.board.headCell(this, now); this.board.follow(hc.x, hc.y, dt); }
      this.board.draw(this, now);
      requestAnimationFrame(tt => this.loop(tt));
    },

    /* ---------- the rising tide ---------- */
    tide() {
      const now = performance.now() / 1000;
      let splashed = false;
      for (const c of [...this.land.values()]) {
        if (c.doomAt == null || this.elapsed < c.doomAt) continue;
        if (this.routeIndex.has(c.key) || c.isPath) { c.doomAt = null; continue; }
        this.land.delete(c.key);
        this.sinking.push({ x: c.x, y: c.y, letter: c.letter, t0: now });
        splashed = true;
      }
      if (splashed) SS.Audio.splash();

      if (this.elapsed < this.nextWave) return;
      this.nextWave += TIDE_INTERVAL;
      const doom = new Set();
      // a) a share of the squares that border the water
      const shore = [];
      for (const c of this.land.values()) {
        if (c.isPath || c.doomAt != null || this.routeIndex.has(c.key)) continue;
        if (DIRS.some(([dx, dy]) => !this.land.has(key(c.x + dx, c.y + dy)))) shore.push(c);
      }
      SS.shuffle(shore);
      const share = this.waves === 0 ? FIRST_WAVE_SHARE : WAVE_SHARE;
      const n = shore.length ? Math.max(1, Math.round(shore.length * share)) : 0;
      shore.slice(0, n).forEach(c => doom.add(c));
      // b) one wrong square beside the head, only if the head has at least two unpicked neighbours
      const h = this.cellXY(this.route[this.route.length - 1]);
      const around = DIRS.map(([dx, dy]) => this.land.get(key(h.x + dx, h.y + dy))).filter(c => c && !this.routeIndex.has(c.key));
      if (around.length >= 2) {
        const removable = around.filter(c => !c.isPath && c.doomAt == null);
        if (removable.length && !removable.some(c => doom.has(c))) doom.add(removable[pickI(removable)]);
      }
      doom.forEach(c => (c.doomAt = this.elapsed + FLASH_TIME));
      this.waves++;
    },

    /* ---------- moving the snake ---------- */
    isNextChoice(x, y) {
      if (this.status !== 'playing') return false;
      const k = key(x, y), c = this.land.get(k);
      if (!c || this.routeIndex.has(k)) return false;
      const h = this.cellXY(this.route[this.route.length - 1]);
      return Math.abs(c.x - h.x) + Math.abs(c.y - h.y) === 1;
    },
    saveZoom() { this.settings.zoom = Math.round(this.board.zoom * 100) / 100; this.saveSettings(); },

    tap(x, y) {
      if (this.status !== 'playing') return;
      const k = key(x, y);
      const idx = this.route.indexOf(k);
      if (idx >= 0) { if (idx < this.route.length - 1) this.truncate(idx); return; }
      this.extend(k);
    },

    extend(k) {
      const c = this.land.get(k);
      if (!c || this.routeIndex.has(k)) return;
      const h = this.cellXY(this.route[this.route.length - 1]);
      if (Math.abs(c.x - h.x) + Math.abs(c.y - h.y) !== 1) return;
      if (this.blockedWord >= 0) { SS.Audio.bad(); this.shakePanel(); return; }
      if (this.route.length >= this.info.letters.length) return;
      c.doomAt = null;  // picking a flashing square rescues it
      this.headAnim = { fx: h.x, fy: h.y, t0: performance.now() / 1000 };
      this.route.push(k);
      this.routeIndex.set(k, this.route.length - 1);
      this.free = false;   // recentre smoothly on the head, keeping the chosen zoom
      this.spinning = false;
      SS.Audio.step();
      this.evaluate(true);
    },

    truncate(idx) {
      const h = this.cellXY(this.route[this.route.length - 1]);
      while (this.route.length > idx + 1) this.routeIndex.delete(this.route.pop());
      this.free = false;
      this.headAnim = { fx: h.x, fy: h.y, t0: performance.now() / 1000 };
      this.evaluate(false);
    },

    undo() { if (this.status === 'playing' && this.route.length > 1) this.truncate(this.route.length - 2); },

    arrow(dx, dy) {
      if (this.status !== 'playing') return;
      const h = this.cellXY(this.route[this.route.length - 1]);
      const k = key(h.x + dx, h.y + dy);
      if (this.route.length > 1 && this.route[this.route.length - 2] === k) this.undo();
      else this.extend(k);
    },

    wordCorrect(wi) {
      const w = this.info.words[wi];
      for (let i = w.start; i <= w.end; i++) if (this.land.get(this.route[i]).letter !== this.info.letters[i]) return false;
      return true;
    },

    evaluate(justAdded) {
      const k = this.route.length - 1;
      this.blockedWord = -1;
      this.info.words.forEach((w, wi) => { if (w.end < this.route.length && !this.wordCorrect(wi)) this.blockedWord = wi; });
      this.wrongRange = this.blockedWord >= 0 ? [this.info.words[this.blockedWord].start, this.info.words[this.blockedWord].end] : null;
      this.renderSlots();
      if (!justAdded) return;
      if (this.info.wordEnds.has(k)) {
        if (this.blockedWord >= 0) { SS.Audio.bad(); this.shakePanel(); }
        else if (k === this.info.letters.length - 1) this.win();
        else SS.Audio.good();
      }
    },

    /* ---------- scoring ---------- */
    pointsNow() {
      const t = this.elapsed;
      const base = t <= FULL_MARKS_TIME ? MAX_POINTS : Math.max(0, Math.round(MAX_POINTS * (TIME_LIMIT - t) / (TIME_LIMIT - FULL_MARKS_TIME)));
      return Math.max(0, base - this.hintsUsed * HINT_COST);
    },

    /* ---------- end of game ---------- */
    win() {
      this.status = 'won'; this.won = true;
      this.points = this.pointsNow();
      this.total += this.points;
      store.set('total', this.total);
      // mastery and promotion
      this.promoted = 0;
      const id = String(this.phrase.Id);
      if (!this.progress.done.includes(id)) this.progress.done.push(id);
      const lv = this.phrase.level;
      if (this.settings.mode === 'challenge' && lv === this.progress.max && lv < 10 &&
          this.levelQuotes(lv).every(p => this.isDone(p))) {
        this.progress.max = lv + 1; this.settings.level = lv + 1; this.promoted = lv + 1;
        this.saveSettings();
      }
      this.saveProgress();
      this.caption();
      this.land.forEach(c => (c.doomAt = null));
      SS.Audio.fanfare();
      this.panelState('won');
      this.updateHUD(true);
      setTimeout(() => { if (this.status === 'won') this.showResult(true); }, 1300);
    },

    lose() {
      this.status = 'lost';
      this.land.forEach(c => (c.doomAt = null));
      this.revealPath = true;
      this.renderSlots(true);
      this.panelState('lost');
      this.updateHUD(true);
      SS.Audio.bad();
      setTimeout(() => { if (this.status === 'lost') this.showResult(false); }, 1600);
    },

    /* ======================= phrase panel ======================= */
    renderPhrase() {
      const el = $('#phrase');
      el.innerHTML = '';
      $('#phrasePanel').className = '';
      const nodes = [];
      this.slots = [];
      for (const tok of this.info.tokens) {
        if (!tok.word) continue;
        const w = document.createElement('span');
        w.className = 'word';
        for (const ch of tok.chars) {
          const s = document.createElement('span');
          if (ch.li >= 0) { s.className = 'slot'; this.slots[ch.li] = s; }
          else { s.className = 'punct'; s.textContent = ch.ch; }
          w.appendChild(s);
        }
        nodes.push(w);
      }
      // measure each word, then break into the fewest lines, as equal in width as possible
      const meas = document.createElement('div');
      meas.className = 'line measure';
      nodes.forEach(n => meas.appendChild(n));
      el.appendChild(meas);
      const widths = nodes.map(n => n.getBoundingClientRect().width);
      const gap = parseFloat(getComputedStyle(meas).columnGap) || 12;
      const avail = el.parentElement.clientWidth - 2 * parseFloat(getComputedStyle(el.parentElement).paddingLeft || 0);
      const linesFor = maxW => {
        let lines = 1, cur = -1;
        for (const w of widths) {
          if (cur < 0) cur = w;
          else if (cur + gap + w <= maxW + 0.5) cur += gap + w;
          else { lines++; cur = w; }
        }
        return lines;
      };
      const k = linesFor(avail);
      let lo = Math.max(...widths), hi = Math.max(lo, avail);
      for (let i = 0; i < 22; i++) { const mid = (lo + hi) / 2; if (linesFor(mid) <= k) hi = mid; else lo = mid; }
      el.innerHTML = '';
      let ln = null, cur = -1;
      nodes.forEach((n, i) => {
        const w = widths[i];
        if (cur < 0 || cur + gap + w > hi + 0.5) { ln = document.createElement('div'); ln.className = 'line'; el.appendChild(ln); cur = w; }
        else cur += gap + w;
        ln.appendChild(n);
      });
      this.renderSlots(this.status === 'lost');
      requestAnimationFrame(() => this.measureFocus());
    },

    renderSlots(reveal) {
      if (!this.slots) return;
      const L = this.info.letters;
      this.slots.forEach((s, i) => {
        let cls = 'slot', txt = '';
        const wi = this.info.wordOf[i], w = this.info.words[wi];
        const wordDone = w.end < this.route.length, wordOk = wordDone && this.blockedWord !== wi;
        if (reveal) { cls += wordOk ? ' ok' : ' rev'; txt = L[i]; }
        else if (i < this.route.length) {
          const c = this.land.get(this.route[i]);
          txt = c ? c.letter : '';
          cls += wordDone ? (wordOk ? ' ok' : ' bad') : ' pend';
        }
        s.className = cls; s.textContent = txt;
      });
    },

    panelState(st) { $('#phrasePanel').className = st; },
    shakePanel() { const p = $('#phrasePanel'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); },

    measureFocus() {
      const top = $('#phrasePanel').getBoundingClientRect().bottom;
      const bottom = $('#hud').getBoundingClientRect().top;
      this.board.setFocus(window.innerWidth / 2, (top + bottom) / 2);
    },

    /* ======================= HUD ======================= */
    updateHUD(force) {
      const left = Math.max(0, TIME_LIMIT - (this.status === 'ready' || this.status === 'intro' ? 0 : this.elapsed));
      const secs = Math.ceil(left);
      const ended = this.status === 'won' || this.status === 'lost';
      const modalOpen = $('#modal').classList.contains('open');
      const sig = secs + '|' + this.status + '|' + this.total + '|' + modalOpen;
      if (!force && sig === this._hudSig) return;
      this._hudSig = sig;
      $('#timeText').textContent = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
      // hourglass: sand drains from the top bulb into the bottom one
      const frac = left / TIME_LIMIT;
      const topY = 5 + (1 - frac) * 17.5, botH = (1 - frac) * 17.5;
      $('#sandTop').setAttribute('y', topY); $('#sandTop').setAttribute('height', Math.max(0, 23 - topY));
      $('#sandBot').setAttribute('y', 41 - botH); $('#sandBot').setAttribute('height', botH);
      $('#trickle').style.display = this.status === 'playing' && frac > 0 ? '' : 'none';
      document.querySelector('.hourglass').classList.toggle('low', frac < 0.2);
      $('#total').textContent = this.total.toLocaleString();
      $('#hintBtn').hidden = ended;
      $('#hintBtn').disabled = this.status !== 'playing';
    },

    /* ======================= input ======================= */
    bindInput() {
      const cv = $('#board');
      /* tap a next square to move (instantly); drag anywhere else to look around; pinch to zoom */
      const pts = new Map();
      let drag = null, pinch = null;
      const B = this.board;
      const mid = () => { const [a, b] = [...pts.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; };
      const canLook = () => this.status !== 'intro' && !$('#modal').classList.contains('open');
      cv.addEventListener('pointerdown', e => {
        e.preventDefault();
        SS.Audio.unlock();
        if (!canLook()) return;
        try { cv.setPointerCapture(e.pointerId); } catch (err) {}
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size === 2) { pinch = mid(); drag = null; return; }
        if (pts.size > 2) return;
        const cell = B.cellAt(e.clientX, e.clientY);
        if (this.isNextChoice(cell.x, cell.y)) { this.tap(cell.x, cell.y); drag = null; return; }
        drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false, cell };
      });
      cv.addEventListener('pointermove', e => {
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pinch && pts.size >= 2) {
          const m = mid();
          B.zoomAt(m.d / pinch.d, m.x, m.y);
          B.panBy(m.x - pinch.x, m.y - pinch.y);
          pinch = m; this.free = true;
        } else if (drag) {
          if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 8) drag.moved = true;
          if (drag.moved) { B.panBy(e.clientX - drag.x, e.clientY - drag.y); this.free = true; }
          drag.x = e.clientX; drag.y = e.clientY;
        }
      });
      const up = e => {
        if (!pts.has(e.pointerId)) return;
        pts.delete(e.pointerId);
        if (pinch) { if (pts.size < 2) { pinch = null; drag = null; this.saveZoom(); } return; }
        if (drag && !drag.moved && e.type === 'pointerup') this.tap(drag.cell.x, drag.cell.y);
        drag = null;
      };
      cv.addEventListener('pointerup', up);
      cv.addEventListener('pointercancel', up);
      // desktop: trackpad pinch / ctrl+wheel zooms, plain wheel or two-finger swipe pans
      cv.addEventListener('wheel', e => {
        e.preventDefault();
        if (!canLook()) return;
        if (e.ctrlKey) B.zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY);
        else B.panBy(-e.deltaX, -e.deltaY);
        this.free = true;
        clearTimeout(this._zoomT); this._zoomT = setTimeout(() => this.saveZoom(), 400);
      }, { passive: false });
      window.addEventListener('keydown', e => {
        if ($('#modal').classList.contains('open')) {
          if (e.key === 'ArrowDown' && !$('.unroll').hidden) { this.scrollNext(); e.preventDefault(); }
          return;
        }
        const k = e.key;
        if (k === 'ArrowUp' || k === 'w' || k === 'W') this.arrow(0, -1);
        else if (k === 'ArrowDown' || k === 's' || k === 'S') this.arrow(0, 1);
        else if (k === 'ArrowLeft' || k === 'a' || k === 'A') this.arrow(-1, 0);
        else if (k === 'ArrowRight' || k === 'd' || k === 'D') this.arrow(1, 0);
        else if (k === 'Backspace' || k === 'Delete') this.undo();
        else if (k === 'p' || k === 'P') this.togglePause();
        else if ((k === '+' || k === '=' || k === '-' || k === '_') && this.status !== 'intro') {
          this.board.zoomAt(k === '-' || k === '_' ? 1 / 1.2 : 1.2, this.board.focus.x, this.board.focus.y);
          this.saveZoom();
        }
        else if (k === 'Escape') this.closeMenu();
        else return;
        e.preventDefault();
      });
      $('#homeBtn').addEventListener('click', () => { this.closeMenu(); this.goHome(); });
      // full screen (hidden where the browser doesn't allow it, e.g. iPhone Safari)
      const fsOK = document.fullscreenEnabled || document.webkitFullscreenEnabled;
      const fsBtn = $('#fsBtn');
      fsBtn.hidden = !fsOK;
      const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
      fsBtn.addEventListener('click', () => {
        const root = document.documentElement;
        const p = fsEl() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document)
                         : (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
        if (p && p.catch) p.catch(() => this.toast('Full screen is not allowed here'));
      });
      const fsIcon = () => { fsBtn.querySelector('i').className = fsEl() ? 'fa-solid fa-compress' : 'fa-solid fa-expand'; };
      document.addEventListener('fullscreenchange', fsIcon);
      document.addEventListener('webkitfullscreenchange', fsIcon);
      $('#hintBtn').addEventListener('click', () => this.useHint());
      $('#resumeBtn').addEventListener('click', () => this.togglePause());
      window.addEventListener('resize', () => { this.renderPhrase(); if ($('#modal').classList.contains('open')) this.fit(); });
      document.addEventListener('visibilitychange', () => { if (document.hidden && this.status === 'playing') this.togglePause(); });
    },

    useHint() {
      if (this.status !== 'playing') return;
      let p = 0;
      while (p < this.route.length && this.route[p] === this.pathKeys[p]) p++;
      const target = p === this.route.length ? this.pathKeys[p] : this.pathKeys[p - 1];
      if (!target) return;
      this.hintsUsed++;
      this.hint = { key: target, until: performance.now() / 1000 + 3 };
      this.toast(p === this.route.length ? `The gilded square is next (−${HINT_COST} ducats)` : `Thou hast strayed: return to the gilded square (−${HINT_COST} ducats)`);
    },

    toast(msg) {
      const t = $('#toast');
      t.textContent = msg; t.classList.add('show');
      clearTimeout(this._toastT);
      this._toastT = setTimeout(() => t.classList.remove('show'), 2600);
    },

    togglePause() {
      if (this.status === 'playing') { this.status = 'paused'; $('#pauseVeil').classList.add('open'); this.closeMenu(); }
      else if (this.status === 'paused' && !$('#modal').classList.contains('open')) { this.status = 'playing'; $('#pauseVeil').classList.remove('open'); }
      this.refreshMenu();
    },

    /* ======================= menu ======================= */
    buildMenu() {
      const m = $('#menu');
      m.innerHTML = `
        <div class="menu-title">SNAKESPEARE</div>
        <button class="menu-item" data-act="new"><i class="fa-solid fa-scroll"></i>New Phrase</button>
        <button class="menu-item" data-act="pause"><i class="fa-solid fa-pause"></i><span>Pause</span></button>
        <button class="menu-item" data-act="hint"><i class="fa-solid fa-lightbulb"></i>Hint <small>(−${HINT_COST} ducats)</small></button>
        <div class="menu-sep">Play mode</div>
        <button class="menu-item radio" data-mode="challenge"><i class="fa-regular fa-circle"></i>Bard's Challenge<small>Climb ten ranks; name the play after each quote</small></button>
        <button class="menu-item sub" data-act="level"><i class="fa-solid fa-crown"></i><span class="levelname"></span><b>Change</b></button>
        <button class="menu-item radio" data-mode="practice"><i class="fa-regular fa-circle"></i>Quote Practice<small>Pick a play; no question afterwards</small></button>
        <button class="menu-item sub" data-act="choose"><i class="fa-solid fa-book"></i><span class="playname"></span><b>Change</b></button>
        <div class="menu-sep">Sound</div>
        <button class="menu-item toggle" data-act="music"><i class="fa-solid fa-music"></i>Music<b></b></button>
        <button class="menu-item sub" data-act="retune"><i class="fa-solid fa-shuffle"></i><span class="nowplaying"></span></button>
        <button class="menu-item toggle" data-act="voice"><i class="fa-solid fa-comment-dots"></i>Shakespeare's voice<b></b></button>
        <div class="menu-sep"></div>
        <button class="menu-item" data-act="home"><i class="fa-solid fa-house"></i>Start menu</button>
        <button class="menu-item" data-act="reset"><i class="fa-solid fa-rotate-left"></i>Reset total score</button>`;
      $('#menuBtn').addEventListener('click', e => { e.stopPropagation(); m.classList.toggle('open'); $('#menuBtn').classList.toggle('open'); this.refreshMenu(); });
      document.addEventListener('pointerdown', e => { if (!m.contains(e.target) && !$('#menuBtn').contains(e.target)) this.closeMenu(); });
      m.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        SS.Audio.unlock();
        if (b.dataset.mode) { this.settings.mode = b.dataset.mode; this.saveSettings(); this.refreshMenu(); this.toast('Takes effect from the next phrase'); return; }
        const a = b.dataset.act;
        if (a === 'retune') { this.nowPlaying = SS.Audio.randomise(); if (!this.settings.music) { this.settings.music = true; SS.Audio.setMusic(true); } this.saveSettings(); this.refreshMenu(); return; }
        if (a === 'level') { this.closeMenu(); this.goHome(); return; }
        if (a === 'new') { this.closeMenu(); this.nextPhrase(); }
        else if (a === 'pause') this.togglePause();
        else if (a === 'hint') { this.closeMenu(); this.useHint(); }
        else if (a === 'choose') { this.closeMenu(); this.goHome(true); }
        else if (a === 'home') { this.closeMenu(); this.goHome(); }
        else if (a === 'music') { this.settings.music = !this.settings.music; SS.Audio.setMusic(this.settings.music); this.saveSettings(); this.refreshMenu(); }
        else if (a === 'voice') { this.settings.voice = !this.settings.voice; SS.setVoice(this.settings.voice); if (!this.settings.voice) this.bard.stop(); this.saveSettings(); this.refreshMenu(); }
        else if (a === 'reset') {
          const label = b.lastChild;
          if (!b.classList.contains('confirm')) {
            b.classList.add('confirm'); label.textContent = 'Tap again to reset';
            clearTimeout(this._resetT);
            this._resetT = setTimeout(() => { b.classList.remove('confirm'); label.textContent = 'Reset total score'; }, 3000);
            return;
          }
          b.classList.remove('confirm'); label.textContent = 'Reset total score';
          this.total = 0; store.set('total', 0); this.updateHUD(true);
          this.toast('Thy total is reset to nought');
          this.closeMenu();
        }
      });
      this.refreshMenu();
    },
    refreshMenu() {
      const m = $('#menu');
      m.querySelectorAll('[data-mode]').forEach(b => {
        const on = b.dataset.mode === this.settings.mode;
        b.classList.toggle('on', on);
        b.querySelector('i').className = on ? 'fa-solid fa-circle-dot' : 'fa-regular fa-circle';
      });
      m.querySelector('[data-act="choose"]').hidden = this.settings.mode !== 'practice';
      m.querySelector('[data-act="level"]').hidden = this.settings.mode !== 'challenge';
      m.querySelector('.playname').textContent = this.settings.play === 'all' ? 'All plays' : this.settings.play;
      m.querySelector('.levelname').textContent = `Level ${this.settings.level} · ${RANKS[this.settings.level - 1]}`;
      m.querySelector('.nowplaying').textContent = this.nowPlaying ? `${this.nowPlaying} · shuffle` : 'Shuffle the tune';
      m.querySelector('[data-act="music"] b').textContent = this.settings.music ? 'On' : 'Off';
      m.querySelector('[data-act="voice"] b').textContent = this.settings.voice ? 'On' : 'Off';
      const pb = m.querySelector('[data-act="pause"]');
      pb.querySelector('span').textContent = this.status === 'paused' ? 'Resume' : 'Pause';
      pb.querySelector('i').className = this.status === 'paused' ? 'fa-solid fa-play' : 'fa-solid fa-pause';
      pb.disabled = !(this.status === 'playing' || this.status === 'paused');
      m.querySelector('[data-act="hint"]').disabled = this.status !== 'playing';
    },
    closeMenu() { $('#menu').classList.remove('open'); $('#menuBtn').classList.remove('open'); },
    saveSettings() { store.set('settings', this.settings); },

    /* ======================= the scroll ======================= */
    bindScroll() {
      $('.unroll').addEventListener('click', () => this.scrollNext());
    },

    scrollOpen() {
      this.bard.stop();
      $('#modal').className = 'open';
      $('.sheet-inner').innerHTML = '';
      $('.sheet').style.height = '0px';
      this.pending = [];
      $('.unroll').hidden = true;
      SS.Audio.unroll();
      this.updateHUD(true);
    },

    /* add a section; auto:false waits behind the down arrow */
    scrollAdd(html, { auto = true, onReveal = null } = {}) {
      const p = document.createElement('div');
      p.className = 'part'; p.innerHTML = html; p._onReveal = onReveal;
      if (auto) { $('.sheet-inner').appendChild(p); this.fit(); if (onReveal) onReveal(p); }
      else { this.pending.push(p); $('.unroll').hidden = false; }
      return p;
    },

    scrollNext() {
      const p = this.pending.shift();
      if (!p) return;
      $('.sheet-inner').appendChild(p);
      $('.unroll').hidden = !this.pending.length;
      SS.Audio.unroll();
      this.fit();
      if (p._onReveal) p._onReveal(p);
    },

    /* size the sheet to its content; if there is not room, roll away the oldest sections */
    fit() {
      requestAnimationFrame(() => {
        const inner = $('.sheet-inner');
        const stacked = window.innerWidth <= 640;
        const portraitH = stacked ? $('.portrait-wrap').getBoundingClientRect().height + 6 : 0;
        const max = window.innerHeight - 24 - 52 - portraitH - 8;
        const parts = [...inner.querySelectorAll('.part')];
        parts.forEach(p => p.classList.remove('rolled'));
        let i = 0;
        while (inner.scrollHeight > max && i < parts.length - 1) parts[i++].classList.add('rolled');
        $('.sheet').style.height = Math.min(inner.scrollHeight, max) + 'px';
      });
    },

    scrollClose() {
      this.bard.stop();
      $('#modal').className = '';
      this.updateHUD(true);
    },

    /* ---------- start menu ---------- */
    goHome(chooser) {
      if (this.status === 'playing') this.status = 'paused';
      $('#pauseVeil').classList.remove('open');
      const resumable = this.status === 'paused' || this.status === 'intro';
      this.showHome({ resumable, chooser });
    },

    resume() {
      this.scrollClose();
      if (this.status === 'paused') this.status = 'playing';
      this.refreshMenu();
    },

    showHome({ resumable = false, chooser = false } = {}) {
      this.scrollOpen();
      if (chooser) return this.showPlayChooser();
      const tiles = 'SNAKESPEARE'.split('').map((ch, i) => `<span class="tile" style="--i:${i}">${i === 0 ? '<i class="fa-solid fa-staff-snake" aria-label="S"></i>' : ch}</span>`).join('');
      const lv = this.settings.level, all = this.levelQuotes(lv), n = all.filter(p => this.isDone(p)).length;
      const levels = RANKS.map((r, i) => {
        const L = i + 1, locked = L > this.progress.max;
        return `<button class="lvl${L === lv ? ' on' : ''}" data-level="${L}" ${locked ? 'disabled' : ''} title="${locked ? 'Locked' : r}">
          <b>${L}</b><span>${locked ? '<i class="fa-solid fa-lock"></i>' : esc(r)}</span></button>`;
      }).join('');
      this.scrollAdd(`
        <div class="title-tiles">${tiles}</div>
        <ul class="rules">
          <li>Start at the <b>emerald square</b> and trace a line of Shakespeare, tile to neighbouring tile. Tap thy snake to step back.</li>
          <li>A false word turneth <span class="crimson">crimson</span>. The sea swalloweth the shore; three minutes on the glass. Be swift for more <b>ducats</b>.</li>
        </ul>
        <p class="rank">Thy rank: <b class="rank-name">${esc(RANKS[lv - 1])}</b> · level ${lv} · ${n} of ${all.length} mastered</p>
        <div class="levels">${levels}</div>
        <div class="actions">
          ${resumable ? '<button class="btn primary" data-resume><i class="fa-solid fa-play"></i> Resume</button>' : ''}
          <button class="btn ${resumable ? '' : 'primary'}" data-go="challenge"><i class="fa-solid fa-feather-pointed"></i> Bard's Challenge</button>
          <button class="btn" data-go="practice"><i class="fa-solid fa-book-open"></i> Quote Practice</button>
        </div>
        ${resumable ? '<p class="small-note">Choosing a mode starts a new phrase.</p>' : ''}`);
      const inner = $('.sheet-inner');
      const rb = inner.querySelector('[data-resume]');
      if (rb) rb.addEventListener('click', () => this.resume(), { once: true });
      inner.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => {
        this.settings.level = +b.dataset.level; this.saveSettings();
        inner.querySelectorAll('[data-level]').forEach(x => x.classList.toggle('on', x === b));
        const L = this.settings.level, A = this.levelQuotes(L), N = A.filter(p => this.isDone(p)).length;
        inner.querySelector('.rank').innerHTML = `Level ${L}: <b class="rank-name">${esc(RANKS[L - 1])}</b> · ${N} of ${A.length} mastered`;
        this.refreshMenu();
      }));
      inner.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
        SS.Audio.unlock();
        if (b.dataset.go === 'practice') this.showPlayChooser();
        else this.begin('challenge', this.settings.play);
      }, { once: true }));
    },

    showPlayChooser() {
      $('.sheet-inner').innerHTML = '';
      const btn = (name, count, cls = '') => `<button class="btn ${cls}" data-play="${esc(name)}">${esc(name === 'all' ? 'All plays' : name)}<small>${count} quote${count > 1 ? 's' : ''}</small></button>`;
      const plays = [...this.plays].sort((a, b) => b.count - a.count);
      this.scrollAdd(`
        <p class="lead"><b>Quote Practice</b>: which play wilt thou study?</p>
        <div class="plays">${btn('all', this.phrases.length, 'all primary')}${plays.map(p => btn(p.name, p.count)).join('')}</div>`);
      $('.sheet-inner').querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => this.begin('practice', b.dataset.play), { once: true }));
    },

    async begin(mode, play) {
      this.settings.mode = mode;
      if (mode === 'practice') this.settings.play = play || 'all';
      this.saveSettings(); this.refreshMenu();
      if (this.settings.music) SS.Audio.setMusic(true);
      $('.sheet-inner').querySelectorAll('button').forEach(b => (b.disabled = true));
      const w = line('welcome', 0);
      this.scrollAdd(`<p class="retort">${esc(w.text)}</p>`);
      await Promise.all([this.bard.say(w.key), wait(1100)]);
      $('#modal').className = '';
      this.phrase = null;
      this.newPuzzle();
      this.startPlaying();
    },

    /* ---------- end-of-game scroll: retort first, then (unrolled) the question and explanation ---------- */
    showResult(won) {
      const p = this.phrase;
      this.scrollOpen();
      const where = `${esc(p.scene || '')}${p.speaker ? ` · ${esc(p.speaker)}` : ''}`;
      const explainHTML = verdict => `
        ${verdict || ''}
        <p class="where">${esc(p.play)}${where ? ' · ' + where : ''}</p>
        <p class="context">${esc(p.explanation || '')}</p>
        <div class="actions">
          <button class="btn" data-home><i class="fa-solid fa-house"></i> Home</button>
          <button class="btn primary" data-next><i class="fa-solid fa-scroll"></i> Next Phrase</button>
        </div>`;
      const wireNext = part => {
        part.querySelector('[data-next]').addEventListener('click', () => this.nextPhrase(), { once: true });
        part.querySelector('[data-home]').addEventListener('click', () => this.goHome(), { once: true });
      };

      if (!won) {
        const t = line('timeout');
        this.scrollAdd(`
          <div class="score-line lost"><span class="plus">0</span> ducats <small>The tide came in · purse ${this.total.toLocaleString()}</small></div>
          <p class="quote">“${esc(p.phrase)}”</p>
          <p class="retort">${esc(t.text)}</p>`);
        this.bard.say(t.key);
        this.scrollAdd(explainHTML(), { auto: false, onReveal: wireNext });
        return;
      }

      const promo = this.promoted ? `<p class="promo"><i class="fa-solid fa-crown"></i> Promoted to <b>${esc(RANKS[this.promoted - 1])}</b>!</p>` : '';
      this.scrollAdd(`
        ${promo}
        <div class="score-line"><span class="plus">+${this.points}</span> ducats
          <small>${this.elapsed.toFixed(1)} s${this.hintsUsed ? ` · ${this.hintsUsed} hint${this.hintsUsed > 1 ? 's' : ''}` : ''} · purse ${this.total.toLocaleString()}</small></div>
        <p class="quote">“${esc(p.phrase)}”</p>
        <p class="retort">${esc(p.retort || '')}</p>`);
      const retortDone = this.bard.say('retort-' + p.Id);
      if (this.promoted) retortDone.then(() => this.bard.say(line('promoted', 0).key));

      if (this.settings.mode === 'practice') {
        this.scrollAdd(explainHTML(), { auto: false, onReveal: wireNext });
        return;
      }

      // Bard's Challenge: which of two plays?
      const others = [...new Set([...PLAY_POOL, ...this.plays.map(x => x.name)])].filter(n => n !== p.play);
      const options = SS.shuffle([p.play, others[pickI(others)]]);
      const q = line('question');
      this.scrollAdd(`
        <p class="ask">${esc(q.text)}</p>
        <div class="choices">${options.map(o => `<button class="btn" data-play="${esc(o)}">${esc(o)}</button>`).join('')}</div>`,
      { auto: false, onReveal: part => {
        this.bard.say(q.key);
        part.querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => {
          const right = b.dataset.play === p.play;
          part.querySelectorAll('[data-play]').forEach(x => { x.disabled = true; if (x.dataset.play === p.play) x.classList.add('right'); });
          if (!right) b.classList.add('wrong');
          if (right) { this.total += QUIZ_BONUS; store.set('total', this.total); this.updateHUD(true); }
          const v = line(right ? 'right' : 'wrong');
          const verdict = `<p class="verdict ${right ? 'ok' : 'no'}">${esc(v.text)}${right ? ` +${QUIZ_BONUS} ducats` : ''}</p>`;
          wireNext(this.scrollAdd(explainHTML(verdict)));
          this.bard.say(v.key);
        }, { once: true }));
      } });
    },

    nextPhrase() {
      this.bard.stop();
      $('#modal').className = '';
      this.newPuzzle();
      this.startPlaying();
    }
  };

  SS.Game = Game;
  SS.LINES = LINES;
  SS.RANKS = RANKS;
  window.addEventListener('DOMContentLoaded', () => Game.init());
})();

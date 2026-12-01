/* ==========================================================================
   SNAKESPEARE — game.js
   Game state, input, the rising tide, scoring, the phrase panel, the menu
   and Shakespeare's speeches.
   ========================================================================== */
(function () {
  const SS = window.SS;
  const key = SS.cellKey, DIRS = SS.DIRS;

  /* ---------- tuning ---------- */
  const TIME_LIMIT = 120;          // seconds per game
  const FULL_MARKS_TIME = 15;      // 1000 points if finished within this
  const MAX_POINTS = 1000;
  const TIDE_INTERVAL = 5;         // a square-sinking wave every 5 seconds
  const FIRST_WAVE_SHARE = 0.07;   // share of shore squares taken by the first wave
  const WAVE_SHARE = 0.12;         // ...and by each later wave
  const FLASH_TIME = 1.8;          // seconds a square flashes before it sinks
  const HINT_COST = 100;
  const QUIZ_BONUS = 100;

  const $ = s => document.querySelector(s);
  const store = {
    get(k, d) { try { const v = localStorage.getItem('snakespeare.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('snakespeare.' + k, JSON.stringify(v)); } catch (e) {} }
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Shakespeare's lines ---------- */
  const LINES = {
    farewell: 'Come, let us assay the measure of thy wit!',
    question: ['Yet dost thou reckon these words sprang from my quill?', 'Still! Did I, in sooth, give breath to this utterance?',
      'Dost thou believe these words were writ by mine own hand?', 'Perchance, came this speech from mine ink, or another\'s?',
      'Wouldst thou claim this verse as mine own crafting?', 'Say then, thinkest thou I did father this phrase?'],
    right: ['Thou hast spoken true!', 'Aye, thy wit hath struck the mark!', 'Rightly thou hast judged!', 'By my troth, thou art most astute!',
      'Verily, thy mind doth shine bright.', 'Well said! Thy judgment serveth thee well.'],
    wrong: ['Alack, thy guess falleth wide of the mark.', 'Forsooth, thy wit hath failed thee this time.', 'Fie! Thou art deceived.',
      'Woe! That was a false scent thou didst follow.', 'Nay, that be not the truth thou seek\'st.', 'Alas, thy answer strays from wisdom\'s path.'],
    timeout: ['Alas! The tide hath swallowed thy chances whole.', 'Time, that old thief, hath picked thy pocket clean.',
      'The sands are run, and so, alas, is thy turn.', 'O cruel clock! Thy hour is spent, yet here is the line thou sought.'],
    paused: 'The tide waits upon thee… for now.'
  };

  const Game = {
    /* ===================================================================== */
    async init() {
      this.board = new SS.Board($('#board'));
      this.bard = new SS.Bard($('.bard-slot'), 'assets/shakespeare.jpg');
      this.settings = Object.assign({ mode: 'challenge', music: true, voice: true }, store.get('settings', {}));
      this.total = store.get('total', 0);
      this.played = store.get('played', 0);
      SS.setVoice(this.settings.voice);
      SS.Audio.setMusic(false);   // music begins on the first click (browser rule)

      this.phrases = await SS.loadPhrases();
      this.bag = new SS.PhraseBag(this.phrases);
      this._xy = new Map();
      this.bindInput();
      this.buildMenu();
      this.newPuzzle();
      this.measureFocus();
      this.showWelcome();

      this.last = performance.now();
      requestAnimationFrame(t => this.loop(t));
    },

    cellXY(k) {
      let p = this._xy.get(k);
      if (!p) { const [x, y] = k.split(',').map(Number); p = { x, y }; this._xy.set(k, p); }
      return p;
    },

    /* ---------- new puzzle ---------- */
    newPuzzle() {
      this.phrase = this.bag.next();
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
      this.renderPhrase();
      this.updateHUD(true);
      const s = this.cellXY(this.startKey), c = this.board.centre(s.x, s.y);
      this.measureFocus();
      this.board.snapTo(c.x, c.y);
    },

    startPlaying() {
      if (this.status !== 'ready') return;
      this.status = 'playing';
      this.elapsed = 0;
      this.updateHUD(true);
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
      this.spinning = this.route.length === 1 && (this.status === 'playing' || this.status === 'ready');
      // start squares' neighbours flash until the first wave
      if (this.route.length === 1 && this.elapsed < TIDE_INTERVAL && (this.status === 'playing' || this.status === 'ready')) {
        const s = this.cellXY(this.startKey);
        this.startFlash = new Set(DIRS.map(([dx, dy]) => key(s.x + dx, s.y + dy)).filter(k => this.land.has(k)));
      } else this.startFlash = null;

      const hp = this.board.headPoint(this, now);
      this.board.follow(hp.x, hp.y, dt);
      this.board.draw(this, now);
      requestAnimationFrame(tt => this.loop(tt));
    },

    /* ---------- the rising tide ---------- */
    tide() {
      // sink squares whose flashing time is up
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
      const n = shore.length ? Math.max(1, Math.ceil(shore.length * share)) : 0;
      shore.slice(0, n).forEach(c => doom.add(c));
      // b) one wrong square beside the head — only if the head has at least two unpicked neighbours
      const h = this.cellXY(this.route[this.route.length - 1]);
      const around = DIRS.map(([dx, dy]) => this.land.get(key(h.x + dx, h.y + dy))).filter(c => c && !this.routeIndex.has(c.key));
      if (around.length >= 2) {
        const removable = around.filter(c => !c.isPath && c.doomAt == null);
        if (removable.length && !removable.some(c => doom.has(c))) doom.add(pick(removable));
      }
      doom.forEach(c => (c.doomAt = this.elapsed + FLASH_TIME));
      this.waves++;
    },

    /* ---------- moving the snake ---------- */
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
      const hk = this.route[this.route.length - 1], h = this.cellXY(hk);
      if (Math.abs(c.x - h.x) + Math.abs(c.y - h.y) !== 1) return;
      if (this.blockedWord >= 0) { this.nudgeBlocked(); return; }
      if (this.route.length >= this.info.letters.length) return;
      c.doomAt = null;  // picking a flashing square rescues it
      this.headAnim = { fx: h.x, fy: h.y, t0: performance.now() / 1000 };
      this.route.push(k);
      this.routeIndex.set(k, this.route.length - 1);
      this.spinning = false;
      SS.Audio.step();
      this.evaluate(true);
    },

    truncate(idx) {
      const hk = this.route[this.route.length - 1], h = this.cellXY(hk);
      while (this.route.length > idx + 1) this.routeIndex.delete(this.route.pop());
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

    /* is the word containing letter index k (fully picked) right? */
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

    nudgeBlocked() { SS.Audio.bad(); this.shakePanel(); },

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
      this.total += this.points; this.played++;
      store.set('total', this.total); store.set('played', this.played);
      this.land.forEach(c => (c.doomAt = null));
      SS.Audio.fanfare();
      this.panelState('won');
      this.updateHUD(true);
      setTimeout(() => this.showWinScreen(), 1300);
    },

    lose() {
      this.status = 'lost';
      this.land.forEach(c => (c.doomAt = null));
      this.revealPath = true; this.played++;
      store.set('played', this.played);
      this.renderSlots(true);
      this.panelState('lost');
      this.updateHUD(true);
      SS.Audio.bad();
      setTimeout(() => this.showTimeoutScreen(), 1600);
    },

    /* ======================= phrase panel ======================= */
    renderPhrase() {
      const el = $('#phrase');
      el.innerHTML = '';
      el.style.width = '';
      $('#phrasePanel').className = '';
      const nodes = [];
      this.slots = [];
      for (const tok of this.info.tokens) {
        if (!tok.word) continue;
        const w = document.createElement('span');
        w.className = 'word';
        for (const ch of tok.chars) {
          const s = document.createElement('span');
          if (ch.li >= 0) { s.className = 'slot'; s.textContent = ''; this.slots[ch.li] = s; }
          else { s.className = 'punct'; s.textContent = ch.ch; }
          w.appendChild(s);
        }
        nodes.push(w);
      }
      // measure each word, then break into lines of roughly equal width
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
      let line = null, cur = -1;
      nodes.forEach((n, i) => {
        const w = widths[i];
        if (cur < 0 || cur + gap + w > hi + 0.5) {
          line = document.createElement('div'); line.className = 'line'; el.appendChild(line); cur = w;
        } else cur += gap + w;
        line.appendChild(n);
      });
      this.renderSlots();
      requestAnimationFrame(() => this.measureFocus());
    },

    renderSlots(reveal) {
      if (!this.slots) return;
      const L = this.info.letters;
      this.slots.forEach((s, i) => {
        let cls = 'slot', txt = '';
        const wi = this.info.wordOf[i], w = this.info.words[wi];
        const wordDone = w.end < this.route.length, wordOk = wordDone && this.blockedWord !== wi;
        if (reveal) {
          // time's up: keep the words they got, show the rest in gold
          if (wordOk) { cls += ' ok'; txt = L[i]; } else { cls += ' rev'; txt = L[i]; }
        } else if (i < this.route.length) {
          const c = this.land.get(this.route[i]);
          txt = c ? c.letter : '';
          cls += wordDone ? (wordOk ? ' ok' : ' bad') : ' pend';
        }
        s.className = cls; s.textContent = txt;
      });
    },

    panelState(st) { $('#phrasePanel').className = st; },
    shakePanel() {
      const p = $('#phrasePanel');
      p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake');
    },

    /* where on screen the snake's head should sit: middle of the clear area */
    measureFocus() {
      const top = $('#phrasePanel').getBoundingClientRect().bottom;
      const bottom = $('#hud').getBoundingClientRect().top;
      this.board.setFocus(window.innerWidth / 2, (top + bottom) / 2);
    },

    /* ======================= HUD ======================= */
    updateHUD(force) {
      const left = Math.max(0, TIME_LIMIT - (this.status === 'ready' ? 0 : this.elapsed));
      const secs = Math.ceil(left);
      const worth = this.status === 'won' ? this.points : (this.status === 'lost' ? 0 : this.pointsNow());
      if (!force && secs === this._secs && worth === this._worth) return;
      this._secs = secs; this._worth = worth;
      const m = Math.floor(secs / 60), s = secs % 60;
      $('#timeText').textContent = `${m}:${String(s).padStart(2, '0')}`;
      const frac = left / TIME_LIMIT;
      const ring = $('#timerRing');
      ring.style.strokeDashoffset = (1 - frac) * 100;
      ring.style.stroke = frac > 0.5 ? '#2f9e6a' : frac > 0.2 ? '#d99a1e' : '#b0172d';
      $('#worth').textContent = worth.toLocaleString();
      $('#total').textContent = this.total.toLocaleString();
      $('#hintBtn').disabled = this.status !== 'playing';
      $('#undoBtn').disabled = this.status !== 'playing';
    },

    /* ======================= input ======================= */
    bindInput() {
      const cv = $('#board');
      cv.addEventListener('pointerdown', e => {
        e.preventDefault();
        SS.Audio.unlock();
        const r = cv.getBoundingClientRect();
        const cell = this.board.cellAt(e.clientX - r.left, e.clientY - r.top);
        this.tap(cell.x, cell.y);
      });
      window.addEventListener('keydown', e => {
        if ($('#modal').classList.contains('open')) return;
        const k = e.key;
        if (k === 'ArrowUp' || k === 'w' || k === 'W') this.arrow(0, -1);
        else if (k === 'ArrowDown' || k === 's' || k === 'S') this.arrow(0, 1);
        else if (k === 'ArrowLeft' || k === 'a' || k === 'A') this.arrow(-1, 0);
        else if (k === 'ArrowRight' || k === 'd' || k === 'D') this.arrow(1, 0);
        else if (k === 'Backspace' || k === 'Delete') this.undo();
        else if (k === 'p' || k === 'P') this.togglePause();
        else if (k === 'Escape') this.closeMenu();
        else return;
        e.preventDefault();
      });
      $('#undoBtn').addEventListener('click', () => this.undo());
      $('#hintBtn').addEventListener('click', () => this.useHint());
      $('#resumeBtn').addEventListener('click', () => this.togglePause());
      window.addEventListener('resize', () => { this.renderPhrase(); });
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
      this.toast(p === this.route.length ? `The gilded square is next (−${HINT_COST})` : `Thou hast strayed — return to the gilded square (−${HINT_COST})`);
      this.updateHUD(true);
    },

    toast(msg) {
      const t = $('#toast');
      t.textContent = msg; t.classList.add('show');
      clearTimeout(this._toastT);
      this._toastT = setTimeout(() => t.classList.remove('show'), 2600);
    },

    togglePause() {
      if (this.status === 'playing') {
        this.status = 'paused';
        $('#pauseVeil').classList.add('open');
        this.closeMenu();
      } else if (this.status === 'paused') {
        this.status = 'playing';
        $('#pauseVeil').classList.remove('open');
      }
      this.refreshMenu();
    },

    /* ======================= menu ======================= */
    buildMenu() {
      const m = $('#menu');
      m.innerHTML = `
        <div class="menu-title">SNAKESPEARE</div>
        <button class="menu-item" data-act="new"><i class="fa-solid fa-scroll"></i>New Phrase</button>
        <button class="menu-item" data-act="pause"><i class="fa-solid fa-pause"></i><span>Pause</span></button>
        <button class="menu-item" data-act="hint"><i class="fa-solid fa-lightbulb"></i>Hint <small>(−${HINT_COST} pts)</small></button>
        <div class="menu-sep">Play mode</div>
        <button class="menu-item radio" data-mode="challenge"><i class="fa-regular fa-circle"></i>Bard's Challenge<small>Who penned it? Guess after each phrase</small></button>
        <button class="menu-item radio" data-mode="practice"><i class="fa-regular fa-circle"></i>Quote Practice<small>Just the quotes — no follow-up question</small></button>
        <div class="menu-sep">Sound</div>
        <button class="menu-item toggle" data-act="music"><i class="fa-solid fa-music"></i>Music<b></b></button>
        <button class="menu-item toggle" data-act="voice"><i class="fa-solid fa-comment-dots"></i>Shakespeare's voice<b></b></button>
        <div class="menu-sep"></div>
        <button class="menu-item" data-act="help"><i class="fa-solid fa-circle-question"></i>How to play</button>
        <button class="menu-item" data-act="reset"><i class="fa-solid fa-rotate-left"></i>Reset total score</button>`;
      $('#menuBtn').addEventListener('click', e => { e.stopPropagation(); m.classList.toggle('open'); $('#menuBtn').classList.toggle('open'); this.refreshMenu(); });
      document.addEventListener('pointerdown', e => { if (!m.contains(e.target) && e.target !== $('#menuBtn') && !$('#menuBtn').contains(e.target)) this.closeMenu(); });
      m.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        SS.Audio.unlock();
        if (b.dataset.mode) {
          this.settings.mode = b.dataset.mode; this.saveSettings(); this.refreshMenu();
          this.toast(b.dataset.mode === 'practice' ? 'Quote Practice: no authorship question' : 'Bard\'s Challenge: guess the author after each phrase');
          return;
        }
        const a = b.dataset.act;
        if (a === 'new') { this.closeMenu(); this.bard.stop(); this.closeModal(); $('#pauseVeil').classList.remove('open'); this.newPuzzle(); this.startPlaying(); }
        else if (a === 'pause') this.togglePause();
        else if (a === 'hint') { this.closeMenu(); this.useHint(); }
        else if (a === 'music') { this.settings.music = !this.settings.music; SS.Audio.setMusic(this.settings.music); this.saveSettings(); this.refreshMenu(); }
        else if (a === 'voice') { this.settings.voice = !this.settings.voice; SS.setVoice(this.settings.voice); this.saveSettings(); this.refreshMenu(); }
        else if (a === 'help') { this.closeMenu(); if (this.status === 'playing') this.togglePause(); this.showWelcome(true); }
        else if (a === 'reset') {
          // tap twice to confirm (no browser dialogs)
          if (!b.classList.contains('confirm')) {
            b.classList.add('confirm'); b.lastChild.textContent = 'Tap again to reset';
            clearTimeout(this._resetT);
            this._resetT = setTimeout(() => { b.classList.remove('confirm'); b.lastChild.textContent = 'Reset total score'; }, 3000);
            return;
          }
          b.classList.remove('confirm'); b.lastChild.textContent = 'Reset total score';
          this.total = 0; this.played = 0; store.set('total', 0); store.set('played', 0); this.updateHUD(true);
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
      m.querySelector('[data-act="music"] b').textContent = this.settings.music ? 'On' : 'Off';
      m.querySelector('[data-act="voice"] b').textContent = this.settings.voice ? 'On' : 'Off';
      m.querySelector('[data-act="voice"]').disabled = !SS.voiceAvailable;
      const pb = m.querySelector('[data-act="pause"]');
      pb.querySelector('span').textContent = this.status === 'paused' ? 'Resume' : 'Pause';
      pb.querySelector('i').className = this.status === 'paused' ? 'fa-solid fa-play' : 'fa-solid fa-pause';
      pb.disabled = !(this.status === 'playing' || this.status === 'paused');
      m.querySelector('[data-act="hint"]').disabled = this.status !== 'playing';
    },
    closeMenu() { $('#menu').classList.remove('open'); $('#menuBtn').classList.remove('open'); },
    saveSettings() { store.set('settings', this.settings); },

    /* ======================= modal screens ======================= */
    openModal(html, cls) {
      const md = $('#modal');
      $('.bubble-body').innerHTML = html;
      md.className = 'open ' + (cls || '');
    },
    closeModal() { $('#modal').className = ''; },

    showWelcome(fromMenu) {
      const tiles = 'SNAKESPEARE'.split('').map((ch, i) => `<span class="tile" style="--i:${i}">${ch}</span>`).join('');
      this.openModal(`
        <div class="title-tiles">${tiles}</div>
        <ul class="rules">
          <li>Begin where the <b>emerald square</b> doth lie, and trace the hidden phrase from tile to neighbouring tile.</li>
          <li>Each word must ring true ere thou may proceed — a false word turneth <span class="crimson">crimson</span>. Tap a square of thy snake to go back.</li>
          <li>The sea doth swallow the shore every few breaths. Swift wit is richly paid: a <b>thousand points</b> within fifteen seconds, nought after two minutes.</li>
        </ul>
        <div class="actions">
          <button class="btn primary" data-go="challenge"><i class="fa-solid fa-feather-pointed"></i> Bard's Challenge</button>
          <button class="btn" data-go="practice"><i class="fa-solid fa-book-open"></i> Quote Practice</button>
        </div>
        <p class="small-note">Bard's Challenge asketh thee after each phrase whether Shakespeare penned it. Quote Practice is the phrases alone.</p>
        <p class="farewell"></p>`, 'welcome');
      $('.bubble-body').querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
        this.settings.mode = b.dataset.go; this.saveSettings(); this.refreshMenu();
        SS.Audio.unlock();
        if (this.settings.music) SS.Audio.setMusic(true);
        $('.bubble-body .actions').classList.add('gone');
        const f = $('.bubble-body .farewell'); f.textContent = LINES.farewell; f.classList.add('show');
        this.bard.say(LINES.farewell).then(() => {
          this.closeModal();
          if (this.status === 'paused') this.togglePause();
          else this.startPlaying();
        });
      }, { once: true }));
    },

    async showWinScreen() {
      const p = this.phrase;
      this.openModal(`
        <div class="score-banner"><span class="plus">+${this.points}</span> points
          <small>${this.elapsed.toFixed(1)} s${this.hintsUsed ? ` · ${this.hintsUsed} hint${this.hintsUsed > 1 ? 's' : ''}` : ''} · total ${this.total.toLocaleString()}</small></div>
        <p class="speech">${esc(p.response || 'Well played, good friend!')}</p>
        <div class="followup"></div>`, 'result');
      const minShow = new Promise(r => setTimeout(r, 2200));
      await Promise.all([this.bard.say(p.response || 'Well played, good friend!'), minShow]);
      if (this.status !== 'won') return;
      if (this.settings.mode === 'challenge') this.askAuthor();
      else this.showInfo();
    },

    askAuthor() {
      const f = $('.followup');
      const q = pick(LINES.question);
      f.innerHTML = `<p class="question">${esc(q)}</p>
        <div class="actions"><button class="btn primary" data-a="yes">YEA</button><button class="btn" data-a="no">NAY</button></div>`;
      f.classList.add('show');
      this.bard.say(q);
      f.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        const isShakes = /^william shakespeare$/i.test((this.phrase.author || '').trim());
        const right = (b.dataset.a === 'yes') === isShakes;
        if (right) { this.total += QUIZ_BONUS; store.set('total', this.total); this.updateHUD(true); }
        const line = pick(right ? LINES.right : LINES.wrong);
        this.showInfo({ right, line });
        this.bard.say(line);
      }, { once: true }));
    },

    showInfo(fb) {
      const p = this.phrase, f = $('.followup');
      f.innerHTML = `
        ${fb ? `<p class="feedback ${fb.right ? 'ok' : 'no'}">${esc(fb.line)}${fb.right ? ` <b>+${QUIZ_BONUS}</b>` : ''}</p>` : ''}
        <div class="info">
          <p class="quote">“${esc(p.phrase)}”</p>
          <p class="author">— ${esc(p.author || 'Unknown')}</p>
          ${p.combined ? `<p class="combined">${esc(p.combined)}</p>` : ''}
        </div>
        <div class="actions"><button class="btn primary" data-next><i class="fa-solid fa-scroll"></i> Next Phrase</button></div>`;
      f.classList.add('show');
      f.querySelector('[data-next]').addEventListener('click', () => this.nextPhrase(), { once: true });
    },

    async showTimeoutScreen() {
      const line = pick(LINES.timeout);
      this.openModal(`
        <div class="score-banner lost"><span class="plus">0</span> points <small>The tide came in · total ${this.total.toLocaleString()}</small></div>
        <p class="speech">${esc(line)}</p>
        <div class="followup"></div>`, 'result');
      await this.bard.say(line);
      if (this.status !== 'lost') return;
      this.showInfo();
    },

    nextPhrase() {
      this.bard.stop();
      this.closeModal();
      this.newPuzzle();
      this.startPlaying();
    }
  };

  SS.Game = Game;
  window.addEventListener('DOMContentLoaded', () => Game.init());
})();

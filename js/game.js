/* ==========================================================================
   SNAKESPEARE — game.js
   Game state, input, the rising tide, scoring, the phrase panel, the menu,
   and Shakespeare's scroll (the unwinding parchment for all messages).
   ========================================================================== */
(function () {
  const SS = window.SS;
  const key = SS.cellKey, DIRS = SS.DIRS;

  /* ---------- tuning ---------- */
  const TIME_LIMIT = 120;          // two minutes at most; shorter quotes get less (see newPuzzle)
  const FULL_MARKS_TIME = 15;      // all ten ducats if finished within this
  const MAX_COINS = 10;            // ducats on offer per phrase
  const TIDE_INTERVAL = 6;         // a sinking wave every 6 seconds
  const START_STEP = 0.4;          // the start square's land neighbours light in turn: right, down, left, up …
  const START_ORDER = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const START_ROUNDS = 4;          // … four times round (sea squares skipped); the tide's first wait begins after that
  const FLASH_TIME = 1.2;          // a shore square turns to sea (sea-blue diagonals) over this long, then sinks
  const HEAD_SINK_TIME = 2.0;      // a square beside the head goes under more slowly
  const ERODE_SPARE = 0;           // the tide takes the last spare square just as the glass runs out
  const ISLAND_GROWTH = false;     // resting: islands that grew slowly over the early rounds (now only the first phrase is small)
  const HEAD_SINK_CHANCE = 0.12;   // how often a wave also takes a square beside the head (else only shore squares anywhere)
  const TIME_MIN = 120, TIME_MAX = 240;   // the glass: 2 minutes for the shortest quotes, up to 4 for the longest
  const HINTS_ENABLED = false;     // hints are shelved for now (code kept; set true to bring them back)
  const HINT_COST = 1;             // ducats per hint (the first hint of each phrase is free)
  /* the phrase panel is a torn scrap of parchment: a ragged clip-path round its edge (stable for each quote) */
  function tearPaper(el, seed) {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return;
    let s = seed || 12345;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const pts = [], depth = 5;
    const edge = (x0, y0, x1, y1, nx, ny) => {
      const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 8));
      for (let i = 0; i < n; i++) {
        const t = i / n, j = (i === 0 ? 2 : rnd() * depth) + (rnd() < 0.08 ? 3 : 0);   // now and then a deeper nick
        pts.push(`${(x0 + (x1 - x0) * t + nx * j).toFixed(1)}px ${(y0 + (y1 - y0) * t + ny * j).toFixed(1)}px`);
      }
    };
    edge(0, 0, w, 0, 0, 1); edge(w, 0, w, h, -1, 0); edge(w, h, 0, h, 0, -1); edge(0, h, 0, 0, 1, 0);
    el.style.setProperty('--torn', `polygon(${pts.join(',')})`);
  }
  SS.tearPaper = tearPaper;

  // phones get their own, bigger layout (html.phone in the CSS)
  const isPhone = () => innerWidth <= 600 ||
    (Math.min(screen.width, screen.height) <= 600 && matchMedia('(pointer: coarse)').matches && innerWidth < innerHeight);
  /* Some phone browsers and app previews lay the page out wider than the screen and shrink it to fit,
     which makes everything tiny. uiScale() measures that shrink so the bar, scrolls and pop-ups can be
     enlarged by the same amount (html.scaled, --ui in the CSS). */
  const uiScale = () => {
    const sw = Math.min(screen.width, screen.height), k = innerWidth / sw;
    return matchMedia('(pointer: coarse)').matches && sw <= 600 && k > 1.2 ? Math.min(k, 3) : 1;
  };
  const setPhone = () => {
    const h = document.documentElement, k = uiScale();
    h.classList.toggle('phone', isPhone());
    h.classList.toggle('scaled', k > 1);
    h.style.setProperty('--ui', k.toFixed(3));
    h.style.setProperty('--stage-w', ((innerWidth - 8) / k).toFixed(1) + 'px');   // the scroll's width before enlarging
    // phone scrolls keep a clear margin from both edges (rollers included), whatever the mode
    const side = Math.round(Math.min(30, Math.max(18, (innerWidth / k) * 0.055)));
    h.style.setProperty('--scroll-w', (innerWidth / k - 2 * side).toFixed(1) + 'px');
  };
  setPhone();
  const WRONG_PATH_TIME = 2;       // seconds on a wrong path before the snake slides back
  const DOUBLE_TAP_MS = 450;       // two taps on the head within this = step back
  const QUESTION_PAUSE = 350;      // ms between the retort and the spoken question
  // letters revealed in each word, by the quote's level: [words of 3-4 letters, 5-6 letters, 7 or more]
  const REVEALS = [null, [1, 2, 3], [1, 2, 3], [1, 2, 2], [1, 1, 2], [0, 1, 2], [0, 1, 2], [0, 1, 1], [0, 1, 1], [0, 1, 1], [0, 1, 1]];
  const AUTO_HELPERS = false;               // the old automatic helper letters (by word length and level) are off
  const START_SHOW_LEVEL = 1;               // up to this level, the first word's helpers show as play begins
  const COACH_NOTES = false;                // the step-by-step coach notes (kept, but resting: easy first rounds teach instead)
  // the title screen's self-playing examples (checked against the MIT Complete Works; none is in the quote bank)
  const DEMO_LINES = [
    ['Sweets to the sweet', 'Hamlet'], ['Love all, trust a few', "All's Well That Ends Well"], ['Cold comfort', 'King John'],
    ['The game is up', 'Cymbeline'], ['It is the east', 'Romeo and Juliet'], 
    ["The world's mine oyster", 'The Merry Wives of Windsor'], ['Budge an inch', 'The Taming of the Shrew'],
    ['Too much of a good thing', 'As You Like It']];
  const DEMO_MAX_ROWS = 6, DEMO_MAX_COLS = 11;   // the example island is no taller or wider than this, if one can be found
  // whose portrait hangs in the frame
  const PERSONA = {
    en: { name: 'shakespeare', src: 'assets/shakespeare.jpg', alt: 'William Shakespeare', plaque: 'W. SHAKESPEARE', left: -30 },
    fr: { name: 'lafontaine', src: 'assets/lafontaine.jpg', alt: 'Jean de La Fontaine', plaque: 'J. DE LA FONTAINE', left: -6 },
    // Baguettelle's hostess: used once assets/madame.jpg exists (until then La Fontaine stands in)
    frLady: { name: 'madame', src: 'assets/madame.jpg', alt: 'Madame de Sévigné', plaque: 'MME DE SÉVIGNÉ', left: -6 }
  };
  const FR_REVIEW = 3, FR_TOUR = 8;   // the sayings games: levels of 8 (see sayings.js / french.js); reviews of 3; tour laps of 8
  const FR_QUIZ_EVERY = 8;                  // Baguettelle: after every 8 sayings, a quick quiz on those 8 (one of them met before)
  const FR_GAP = 5;                         // Baguettelle: a saying doesn't come round again within 5 phrases
  // helper squares that surface in the sea: tap one (or leave it) to reveal a letter of the current word
  const lc1 = t => !t || /^I\b|^[A-Z]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);   // not 'I …' or 'OK …'
  const SURF_FIRST = 10;                     // the first surfaces 10 s into play
  const SURF_IN = 4, SURF_HOLD = 8, SURF_OUT = 2;   // fade in, stay, fade out (seconds); tappable throughout
  const SURF_MAX = 11;                       // about a dozen float round each island, so one is always in reach…
  const SURF_USES = 5;                       // …but only five can be used: the fifth takes all the rest away
  const SURF_REST = [1, 5];                  // after sinking, a helper rests 1–5 s and surfaces somewhere else
  const SURF_START = [2, 12];                // each first surfaces at its own time in the first seconds (not in step)
  const HELPER_BONUS = 5, CLEAN_BONUS = 1;   // +5 for using no helpers (one less for each used); +1 for no wrong turns
  const NUDGE_AFTER = 5;                    // first round: if the first square isn't tapped within 5 s, a note points to it
  const SPEAK_CHATTER = false;              // spoken reactions, questions and replies (off for a faster game; quote + retort only)
  // what a new rank takes away, said on promotion
  const PROMO_NOTES = {};                   // (the notes on fewer automatic helpers went with them)
  const OVERTIME_COST = 1;         // ducats to carry on after the glass runs out
  const INTRO_HOLD = 1;            // seconds showing the whole island
  const INTRO_ZOOM = 3;            // seconds zooming in: fast at first, slowing at the end
  const QUIZ_BONUS = 1;            // ducats for naming the play

  // plays used as wrong answers in the Bard's Challenge (as well as those in the quote bank)
  const PLAY_POOL = ['Hamlet', 'Macbeth', 'Romeo and Juliet', 'Julius Caesar', "A Midsummer Night's Dream", 'The Merchant of Venice',
    'Othello', 'King Lear', 'The Tempest', 'Twelfth Night', 'Much Ado About Nothing', 'As You Like It'];

  /* names and places that would give away the play, if they appear in the quote or the retort */
  const GIVEAWAYS = {
    'Macbeth': ['Macbeth', 'Banquo', 'Duncan', 'Macduff', 'Cawdor', 'Scotland', 'Glamis'],
    'Romeo and Juliet': ['Romeo', 'Juliet', 'Montague', 'Montagues', 'Capulet', 'Capulets', 'Verona', 'Tybalt', 'Mercutio', 'Rosaline'],
    'Hamlet': ['Hamlet', 'Horatio', 'Yorick', 'Denmark', 'Ophelia', 'Polonius', 'Elsinore'],
    'Julius Caesar': ['Caesar', 'Brutus', 'Brute', 'Cassius', 'Romans', 'Roman', 'Rome', 'Antony'],
    "A Midsummer Night's Dream": ['Puck', 'Oberon', 'Titania', 'Athens', 'Hermia', 'Helena', 'Lysander', 'Demetrius'],
    'The Merchant of Venice': ['Shylock', 'Portia', 'Antonio', 'Venice', 'Bassanio', 'Jessica'],
    'Much Ado About Nothing': ['Benedick', 'Beatrice', 'Claudio', 'Messina'],
    'The Tempest': ['Prospero', 'Miranda', 'Caliban', 'Ariel', 'Ferdinand'],
    'Twelfth Night': ['Viola', 'Olivia', 'Orsino', 'Malvolio', 'Illyria', 'Feste'],
    'Othello': ['Othello', 'Iago', 'Desdemona', 'Emilia', 'Moor', 'Cassio'],
    'King Lear': ['Lear', 'Cordelia', 'Goneril', 'Regan', 'Gloucester'],
    'As You Like It': ['Rosalind', 'Orlando', 'Arden', 'Jaques', 'Touchstone'],
    'Henry V': ['Harry', 'Henry', 'Agincourt', 'Crispin', 'Harfleur'],
    'Richard III': ['Richard', 'Bosworth', 'Gloucester', 'York'],
    'Richard II': ['Richard', 'Gaunt', 'Bolingbroke'],
    'Henry IV, Part 1': ['Falstaff', 'Hal', 'Hotspur', 'Henry'],
    'Henry IV, Part 2': ['Falstaff', 'Hal', 'Henry'],
    'Antony and Cleopatra': ['Antony', 'Cleopatra', 'Egypt', 'Nile', 'Cydnus'],
    'The Taming of the Shrew': ['Kate', 'Katherina', 'Petruchio', 'Bianca'],
    "The Winter's Tale": ['Leontes', 'Hermione', 'Perdita', 'Sicilia'],
    'Measure for Measure': ['Angelo', 'Isabella', 'Claudio', 'Vienna']
  };
  function givesAwayPlay(p) {
    const words = new Set(((p.phrase || '') + ' ' + (p.retort || '')).toLowerCase().match(/[a-z]+/g) || []);
    return (GIVEAWAYS[p.play] || []).some(n => words.has(n.toLowerCase()));
  }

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
    intro: ['Start at the emerald square and trace the line of Shakespeare. The sea swalloweth the shore, and the glass runneth fast, so be swift for more ducats.'],
    welcome: ['Come, let us begin!'],
    question: ['Which play, good friend?', 'Name the play, if thou canst!', 'Whence came these words?'],
    who: ['Who spake these words?', 'Whose tongue gave breath to this?', 'And who, pray, said it?'],
    right: ['Aye, thou hast it!', 'Well judged, by my troth!', 'Bravely answered!', 'Thou art a scholar, sirrah!',
      'Even so! Thy wit is sharp.', 'Right, as sure as Thames is wet!'],
    wrong: ['Alack, not that one!', 'Nay, thou art wide of the mark!', 'Fie! A false scent.', 'O, thou art deceived!',
      'Not so, good friend. Read on.', 'Out upon it! The other play.'],
    timeout: ['Alas, the sands are run!', 'Thy time is spent!', 'The glass is empty, friend!', 'Time, that old thief, hath caught thee!'],
    reveal: ['Here is the line thou sought.', 'Mark it well for next time.'],
    promoted: ['Promoted! Mind thy manners now.']
  };
  /* the first reaction on completing a line, by how quickly it was done (shown and spoken: praise-<set>-<n>.mp3) */
  const PRAISE = {
    swift: ['Swift as a shooting star!', 'Fleeter than Puck!', 'Lightning in a bottle!', 'Quick as thought itself!'],
    good: ['Nobly traced!', 'Well done, good friend!', 'A fine piece of work!', 'Neatly woven!'],
    slow: ['Slow, but sure!', 'Better late than never!', 'Thou got there, i\' faith!', 'Patience is a virtue!'],
    overtime: ['Won by sheer persistence!', 'Dogged as a bulldog!', 'Never say die!']
  };
  const line = (group, i = pickI(LINES[group])) => ({ text: LINES[group][i], key: `line-${group}-${i + 1}` });

  const Game = {
    /* ===================================================================== */
    async init() {
      { const im = new Image(); im.onload = () => { this.madameOK = true; }; im.src = PERSONA.frLady.src; }   // is Madame's portrait here?
      this.board = new SS.Board($('#board'));
      this.bard = new SS.Bard($('.bard-slot'), 'assets/shakespeare.jpg');
      // the words for each line, for the device's voice (the recorded clips are resting)
      this.bard.textOf = k => {
        let m;
        if ((m = /^quote-(.+)$/.exec(k))) { const p = (this.phrases || []).find(x => String(x.Id) === m[1]); return p && p.phrase; }
        if ((m = /^retort-(.+)$/.exec(k))) { const p = (this.phrases || []).find(x => String(x.Id) === m[1]); return p && p.retort; }
        if ((m = /^line-(.+)-(\d+)$/.exec(k))) { const g = LINES[m[1]]; return g && g[+m[2] - 1]; }
        return null;
      };
      this.settings = Object.assign({ mode: 'challenge', play: 'all', music: true, voice: true, sfx: true, mute: false, level: 1, follow: false,
        game: 'en', frMode: 'challenge', frLevel: 1, frPractice: 'all' }, store.get('settings', {}));
      this.loadedLang = this.sayLang();
      this.frProgress = Object.assign({ max: 1, done: [] }, store.get(this.sk('Progress'), {}));
      if (!store.get('frV47') && this.loadedLang === 'fr') {                      // v47: levels of 8 now — restart the old level progress (purse kept)
        this.frProgress = { max: 1, done: this.frProgress.done || [] }; store.set(this.sk('Progress'), this.frProgress);
        this.settings.frLevel = 1; store.set(this.sk('Round'), null); store.set('frV47', 1);
      }
      this.progress = Object.assign({ max: 1, done: [] }, store.get('progress', {}));
      if (!store.get('followV2', false)) { this.settings.follow = false; store.set('followV2', true); store.set('settings', this.settings); }
      this.total = store.get('total', 0);
      this.timeLimit = TIME_LIMIT;
      const panel = $('#phrasePanel');
      if (window.ResizeObserver) new ResizeObserver(() => tearPaper(panel, this.tearSeed)).observe(panel);
      if (store.get('scale', 1) < 2) { this.total = Math.round(this.total / 100); store.set('total', this.total); store.set('scale', 2); }  // old 1000-point scores
      this.loadPurse();                                  // ducats, or écus if Baguettelle was last played
      SS.setVoice(this.settings.voice && !this.settings.mute);
      SS.Audio.setSfx(this.settings.sfx);
      SS.Audio.setMute(this.settings.mute);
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
      this.newPuzzle();
      this.measureFocus();
      this.showSplash();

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
      this.tried = this.tried || new Set();
      const fresh = all.filter(p => !this.isDone(p));
      const untried = fresh.filter(p => !this.tried.has(String(p.Id)));
      let pool = untried.length ? untried : fresh.length ? fresh : all;   // missed or skipped quotes come round again
      if (pool.length > 1 && this.phrase) pool = pool.filter(p => p !== this.phrase);
      // the guided first phrase: one of the shorter ones
      if (this.tutorial) { const short = pool.filter(p => SS.analysePhrase(p.phrase).letters.length <= 16); if (short.length) pool = short; }
      return pool[pickI(pool)];
    },

    caption() {
      const c = $('#rankCaption');
      if (this.settings.mode === 'french') {
        const again = this.phrase && this.phrase.isRepeat ? ' · encore une fois' : '';
        if (!this.frChallengeOn()) { const sc = this.settings.frPractice; c.textContent = `${this.L().name} practice · ${sc === 'all' ? 'all sayings' : 'level ' + sc}${again}`; return; }
        const r = this.frRound() || {}, n = (r.done || []).length;
        if (r.kind === 'review') { c.textContent = `${this.W().review} · ${n + 1} of ${r.ids.length}`; return; }
        if (r.kind === 'endless') { c.textContent = `${this.W().tour} · ${n + 1} of ${FR_TOUR}`; return; }
        const lv = r.level || this.settings.frLevel;
        c.textContent = `${this.W().level} ${lv} · ${this.ranks()[lv - 1]} · ${Math.min(n + 1, this.levelSize(lv))} of ${this.levelSize(lv)}`; return;
      }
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
      // the very first phrase a player tries is a guided one (see the coach)
      // which of a player's rounds this is (1, 2, 3 ...): the islands of level 1 start tiny and grow slowly
      const played = store.get('rounds', store.get('tutored2', false) ? 2 : store.get('tutored', false) ? 1 : 0);
      this.stage = Math.min(999, played + 1);
      this.tutorial = this.stage === 1;                 // round 1: no glass, no ducats, no tide
      this.tutorial2 = this.stage === 2;                // round 2: the glass and ducats begin; round 3: the tide
      this.flashTime = FLASH_TIME;
      // Baguettelle (French sayings): phrase practice, no rounds, no glass
      this.french = this.settings.mode === 'french' && !this.demo;
      this.piece = this.french ? this.L().piece : null;      // baguette, bratwurst, chorizo or racing car
      if (this.demo || this.french) { this.stage = 999; this.tutorial = this.tutorial2 = false; }
      this.phrase = this.demo ? this.demoPhrase() : this.french ? this.frenchPick() : this.pickPhrase();
      if (!this.demo) (this.tried = this.tried || new Set()).add(String(this.phrase.Id));
      this.info = SS.analysePhrase(this.phrase.phrase);
      // a player's first two rounds are easy islands: 1 = just the line and a few side squares; 2 = modest
      // level 1 quotes are on easier islands, growing round by round to about 70% of full size by the end of
      // the level; from level 2, full islands
      const last = this.levelQuotes(1).length;
      // island size: the very first phrase of each game gets the tiny island; after that, full islands
      // (the slowly growing islands of the early rounds are resting: ISLAND_GROWTH)
      const growEn = (parseInt(this.phrase.level, 10) || 1) === 1 ? Math.min(this.stage, last) : 0, frN = store.get(this.sayLang() + 'Rounds', 0);
      const easy = this.demo ? 3
        : this.french ? (ISLAND_GROWTH ? Math.min(8, 2 + frN) : frN === 0 ? 1 : 0)
        : (ISLAND_GROWTH ? growEn : this.stage === 1 ? 1 : 0);
      let pz = SS.buildPuzzle(this.info, easy, last, this.french ? this.sayLang() : 'en');
      // the title screen's example prefers a low, wide island (no taller than 6 squares), so it can be shown large
      if (this.demo) {
        const span = (p, ax) => { let a = Infinity, b = -Infinity; for (const c of p.land.values()) { a = Math.min(a, c[ax]); b = Math.max(b, c[ax]); } return b - a + 1; };
        const over = p => Math.max(0, span(p, 'y') - DEMO_MAX_ROWS) + Math.max(0, span(p, 'x') - DEMO_MAX_COLS);
        let best = pz;
        for (let i = 0; i < 60 && over(best) > 0; i++) { const t = SS.buildPuzzle(this.info, 3, last); if (over(t) < over(best)) best = t; }
        pz = best;
      }
      // which word each letter belongs to (the traced line shades each word a little differently)
      this.wordAt = []; this.info.words.forEach((w, wi) => { for (let i = w.start; i <= w.end; i++) this.wordAt[i] = wi; });
      this.reach = null; this.reachSig = '';
      this.land = pz.land;
      this.everLand = new Set(pz.land.keys());
      this.seaDist = SS.Board.seaDistances(this.everLand);
      this.pathKeys = pz.pathKeys;
      this.startKey = pz.startKey;
      this.route = [this.startKey];
      this.routeIndex = new Map([[this.startKey, 0]]);
      this.blockedWord = -1; this.wrongRange = null;
      this.status = 'ready';
      const s0 = this.cellXY(this.startKey);
      this.startRing = START_ORDER.map(([dx, dy]) => key(s0.x + dx, s0.y + dy)).filter(k => pz.land.has(k));
      this.startSeq = 0;                                // (the circling start squares are retired)
      // the glass: 2 minutes for the shortest quotes up to 4 for the longest, in steps of 5 s
      const rk = this.french ? this.sayLang() : 'en'; this.lenRanges = this.lenRanges || {};
      if (!this.lenRanges[rk]) { const ls = (this.french ? this.deck() : this.phrases).map(p => SS.analysePhrase(p.phrase).letters.length); this.lenRanges[rk] = [Math.min(...ls), Math.max(...ls)]; }
      const [l0, l1] = this.lenRanges[rk], f = l1 > l0 ? (this.info.letters.length - l0) / (l1 - l0) : 0;
      this.timeLimit = Math.round((TIME_MIN + f * (TIME_MAX - TIME_MIN)) / 5) * 5;
      this.elapsed = 0; this.nextWave = TIDE_INTERVAL; this.waves = 0;
      // the tide's budget: every square off the line gone just as the glass runs out
      const spare = [...pz.land.values()].filter(c => !c.isPath).length;
      this.erodePerWave = spare / Math.max(1, (this.timeLimit + ERODE_SPARE - TIDE_INTERVAL) / TIDE_INTERVAL);
      this.erodeCarry = 0;
      this.sinking = []; this.hint = null; this.hintsUsed = 0;
      this.headAnim = null; this.spinning = true; this.lastAngle = 0;
      this.won = false; this.revealPath = false; this.startFlash = null;
      this.points = 0; this.promoted = 0; this.overtime = false; this.coinsShown = MAX_COINS;
      this.practice = this.settings.mode === 'practice';   // practice: no glass, no ducats
      this.frChallenge = this.french && this.frChallengeOn();   // Le Défi: glass, tide and écus; Baguettelle practice: none
      this.untimed = this.practice || this.tutorial || (this.french && !this.frChallenge);        // the guided first phrase has no glass and no tide either
      document.body.classList.toggle('practice', this.untimed);
      document.body.classList.toggle('tut-phrase', this.tutorial);   // first round: the phrase appears once its first word is traced
      this.nudged = false; this.noteUp = false; this.lastTap = 0;
      this.wrongT = 0; this.retracting = false; this.retractT = 0; this.lastHeadTap = 0;
      if (!this.demo && !this.french) this.bard.preload(['quote-' + this.phrase.Id, 'retort-' + this.phrase.Id]);
      this.coachN = 0; this.coachOver = false; this.coachHadReveal = false; this.coachFlash = null;
      $('#coach .coach-text').textContent = '';
      $('#coach').classList.remove('show');
      this.noHelp = false;
      this.surf = []; this.nextSurf = SURF_FIRST; this.surfTaps = {}; this.surfUsed = false; this.bonus = false;   // sea helpers: none yet; first at 10 s
      this.surfCount = 0; this.wrongTurns = 0; this.bonusHelp = 0; this.bonusClean = 0;
      this.helpSlots = Array.from({ length: SURF_MAX }, () => ({ next: SURF_START[0] + Math.random() * (SURF_START[1] - SURF_START[0]), live: null, used: false }));
      this.rings = []; this.aids = this.planAids();
      $('#pauseVeil')?.classList.remove('open');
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
      this.nowPlaying = SS.Audio.randomise(this.tuneFamily());   // a different tune and instrument for each phrase
      this.introView = this.islandView();
      this.board.setZoom(this.introView.zoom);
      this.board.snapTo(this.introView.x, this.introView.y);
      this.refreshMenu();
      this.updateHUD(true);
    },

    // skip the rest of the opening glide and start the game now (the view lands where it would have)
    endIntro() { if (this.status !== 'intro') return; this.introT = INTRO_HOLD + INTRO_ZOOM + 1; this.runIntro(0); },
    runIntro(dt) {
      if ($('#modal').classList.contains('open')) return;   // hold while a scroll is showing
      this.introT += dt;
      const from = this.introView, s = this.cellXY(this.startKey);
      const tx = s.x + 0.5, ty = s.y + 0.5;
      // land at the zoom the player last left it at (their own pinch or scroll), whatever the island
      const toZoom = Math.min(SS.Board.MAX_ZOOM, Math.max(SS.Board.MIN_ZOOM, this.settings.zoom || 1));
      const t = Math.max(0, Math.min(1, (this.introT - INTRO_HOLD) / INTRO_ZOOM));
      const e = 1 - Math.pow(1 - t, 3.5);   // fast at first, settling gently at the end
      this.board.setZoom(from.zoom * Math.pow(toZoom / from.zoom, e));
      this.board.snapTo(from.x + (tx - from.x) * e, from.y + (ty - from.y) * e);
      if (t >= 1) { this.status = 'playing'; this.elapsed = 0; this.free = false; this.refreshMenu(); this.updateHUD(true); this.checkAids(); if (COACH_NOTES && this.tutorial) this.coachStart(); else if (COACH_NOTES && this.tutorial2) this.coach2Say('Now the glass runneth: the swifter thou art, the more ducats thou winnest.'); this.stageNote(); }
    },

    /* ---------- main loop ---------- */
    loop(t) {
      const dt = Math.min(0.1, (t - this.last) / 1000);
      this.last = t;
      const now = t / 1000;
      if (this.status === 'playing') {
        this.elapsed += dt;
        this.tide();   // the shore keeps sinking even untimed; it stops by itself once only the route is left
        if (!this.overtime && this.elapsed >= this.timeLimit && !this.untimed) this.timeUp();
        this.checkWrongPath(dt);
        this.updateHUD();
      }
      // the head (or the baguette) spins until the first square of the line is chosen
      this.spinning = this.route.length === 1 && (this.status === 'ready' || this.status === 'intro' || this.status === 'playing');
      this.startFlash = null;
      if (this.status === 'demo') this.runDemo(dt);
      // a helper square surfaces in the sea now and then
      if (this.status === 'playing' && !this.demo) this.surfaceTick();
      // first round: no tap within 5 s of play beginning, so a note encourages the first move
      if (this.tutorial && !this.nudged && this.status === 'playing' && this.route.length === 1 && this.elapsed > NUDGE_AFTER) {
        this.nudged = true;
        $('#coach .coach-text').textContent = 'Tap a square beside thy snake\'s head to begin the line.';
        $('#coach').classList.add('show');
      }
      // squares out of reach for the current word are washed out (recomputed when the line or the island changes)
      const sig = this.status + ':' + (this.route ? this.reachKey() : '') + ':' + (this.land ? this.land.size : 0);
      if (sig !== this.reachSig) { this.reachSig = sig; this.reach = this.computeReach(); }

      if (this.status === 'intro') this.runIntro(dt);
      else if (!this.free && (this.settings.follow || now < (this.snapUntil || 0))) { const hc = this.board.headCell(this, now); this.board.follow(hc.x, hc.y, dt); }
      this.board.draw(this, now);
      requestAnimationFrame(tt => this.loop(tt));
    },

    /* ---------- the rising tide ---------- */
    tide() {
      if (this.stage <= 2) return;                    // rounds 1 and 2: the sea stays calm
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
      // as many as the budget allows this wave; now and then two or three joined squares go together
      this.erodeCarry += this.erodePerWave;
      let n = Math.floor(this.erodeCarry);
      this.erodeCarry -= n;
      const spareNext = c => DIRS.map(([dx, dy]) => this.land.get(key(c.x + dx, c.y + dy)))
        .filter(o => o && !o.isPath && o.doomAt == null && !doom.has(o) && !this.routeIndex.has(o.key));
      for (const c of shore) {
        if (n <= 0) break;
        if (doom.has(c)) continue;
        doom.add(c); n--;
        let last = c;
        for (const p of [0.3, 0.35]) {                 // a double about 3 times in 10, a triple about 1 in 10
          if (n <= 0 || Math.random() > p) break;
          const nb = spareNext(last); if (!nb.length) break;
          last = nb[pickI(nb)]; doom.add(last); n--;
        }
      }
      shore.forEach(c => { if (doom.has(c)) c.doomDur = FLASH_TIME; });
      // b) sometimes, one wrong square beside the head (only if it has at least two unpicked neighbours);
      //    it comes out of the same budget, so the island is still gone as the glass runs out
      const h = this.cellXY(this.route[this.route.length - 1]);
      const around = DIRS.map(([dx, dy]) => this.land.get(key(h.x + dx, h.y + dy))).filter(c => c && !this.routeIndex.has(c.key));
      if (around.length >= 2 && Math.random() < HEAD_SINK_CHANCE) {
        const removable = around.filter(c => !c.isPath && c.doomAt == null);
        if (removable.length && !removable.some(c => doom.has(c))) { const c = removable[pickI(removable)]; c.doomDur = HEAD_SINK_TIME; doom.add(c); this.erodeCarry -= 1; }
      }
      doom.forEach(c => { c.doomDur = c.doomDur || FLASH_TIME; c.doomAt = this.elapsed + c.doomDur; });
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
    /* a seagull when zooming out, a pig's snort when zooming in (at most every 1.5 s) */
    zoomSound(factor) {
      return;   // zoom sounds removed
      const now = performance.now();
      if (now - (this._zLastT || 0) > 600) this._zAcc = 0;
      this._zLastT = now;
      this._zAcc = (this._zAcc || 0) + Math.log(factor);
      if (Math.abs(this._zAcc) < 0.25 || now - (this._zSfxT || 0) < 1500) return;
      this._zSfxT = now;
      this._zAcc < 0 ? SS.Audio.gull() : SS.Audio.snort();
      this._zAcc = 0;
    },
    saveZoom() { this.settings.zoom = Math.round(this.board.zoom * 100) / 100; this.saveSettings(); },

    tap(x, y) {
      if (this.status !== 'playing') return;
      this.lastTap = this.elapsed;
      const k = key(x, y);
      const h = this.surf && this.surf.find(s => s.key === k);
      if (h) return this.takeSurfacer(h);
      const idx = this.route.indexOf(k);
      if (idx >= 0) {
        if (idx < this.route.length - 1) this.truncate(idx);
        else if (idx > 0) {                         // the head: a double tap steps back one square
          const now = performance.now();
          if (now - this.lastHeadTap < DOUBLE_TAP_MS) { this.lastHeadTap = 0; this.undo(); }
          else this.lastHeadTap = now;
        }
        return;
      }
      this.extend(k);
    },

    /* Letter reveals. For each word of 5+ letters (after the first word), one letter of the word before it is a
       trigger: reaching it on the true route lights up one letter of the long word (never its first two) in
       emerald. A phrase with no such word still gets one, on a 4-letter word, or failing that a 3-letter word. */
    planAids() {
      const W = this.info.words, aids = [], used = new Set();
      if (!AUTO_HELPERS) return aids;                    // helper letters now come only from the squares that surface in the sea
      const n = this.info.letters.length, cap = Math.floor(n * 0.5);
      const len = w => w.end - w.start + 1;
      const lvl = parseInt(this.phrase && this.phrase.level, 10) || 1;
      const table = REVEALS[Math.min(lvl, REVEALS.length - 1)];          // [3-4 letters, 5-6, 7+]
      const howMany = w => { const L = len(w); return L < 3 ? 0 : L <= 4 ? table[0] : L <= 6 ? table[1] : table[2]; };
      // reveal k letters of word w (from index `from`, never its first letter), all when the head lands on `trigger`
      const add = (trigger, w, k, from = w.start + 1) => {
        const free = []; for (let i = from; i <= w.end; i++) if (!used.has(i)) free.push(i);
        SS.shuffle(free).slice(0, k).forEach(i => { if (aids.length < cap) { aids.push({ trigger, reveal: i, fired: false }); used.add(i); } });
      };
      if (W.length) {
        // the first word has no word before it: on the easiest level its letters show from the start;
        // otherwise, if it is long, its second letter (the first square chosen) is the trigger
        const w = W[0], k = howMany(w);
        if (k && lvl <= START_SHOW_LEVEL) add(0, w, k, w.start + 2);
        else if (k && len(w) >= 5) add(w.start + 1, w, k, Math.max(w.start + 2, w.end - k));
      }
      // every other word: the trigger is the last letter of the word before
      for (let wi = 1; wi < W.length; wi++) { const k = howMany(W[wi]); if (k) add(W[wi - 1].end, W[wi], k); }
      // no help at all? one letter of a 4-letter word, or failing that a 3-letter word
      if (!aids.length) for (const min of [4, 3]) {
        const cands = []; for (let wi = 1; wi < W.length; wi++) if (len(W[wi]) >= min) cands.push(wi);
        if (cands.length) { const wi = cands[pickI(cands)]; add(W[wi - 1].end, W[wi], 1, W[wi].start + 2); break; }
      }
      return aids;
    },

    checkAids() {
      if (!this.aids || (this.status !== 'playing' && this.status !== 'demo')) return;
      const fw = this.firstWrong();
      for (const a of this.aids) {
        // fires only as the head lands on the trigger letter (in the word just before), on the true route
        if (a.fired || this.route.length - 1 !== a.trigger || fw >= 0) continue;
        a.fired = true;
        const c = this.land.get(this.pathKeys[a.reveal]);
        if (!c || this.routeIndex.has(c.key)) continue;
        c.revealed = true; c.revealedAt = performance.now() / 1000;
        if (this.tutorial) this.coachRevealed();
        this.rings.push({ x: c.x, y: c.y, t0: performance.now() / 1000 });
        SS.Audio.good();
      }
    },

    /* index of the first square that leaves the true path (-1 if the route is all good) */
    firstWrong() {
      for (let i = 1; i < this.route.length; i++) if (this.route[i] !== this.pathKeys[i]) return i;
      return -1;
    },

    /* two seconds after first stepping off the true path, the snake slides back to the last good square */
    checkWrongPath(dt) {
      const fw = this.firstWrong();
      if (fw < 0) { this.wrongT = 0; this.retracting = false; this.wrongNow = false; return; }
      if (!this.wrongNow) { this.wrongNow = true; this.wrongTurns++; }   // a wrong turn: no clean-path bonus this phrase
      if (!this.retracting) {
        this.wrongT += dt;
        if (this.wrongT >= WRONG_PATH_TIME) { this.retracting = true; this.retractT = 0; this.toast('Back to the last true square'); }
        return;
      }
      this.retractT -= dt;
      if (this.retractT > 0) return;
      this.retractT = 0.24;                          // one square at a time, unhurried
      this.truncate(this.route.length - 2);
      SS.Audio.step();
      if (this.firstWrong() < 0) { this.retracting = false; this.wrongT = 0; }
    },

    extend(k) {
      const c = this.land.get(k);
      if (!c || this.routeIndex.has(k) || this.retracting) return;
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
      this.checkAids();
      if (COACH_NOTES && (this.tutorial || this.tutorial2)) this.coachMoved();
      if (this.nudged || this.noteUp) { $('#coach').classList.remove('show'); this.coachFlash = null; this.noteUp = false; }
      // first round: the phrase box appears once the first word is traced correctly
      if (document.body.classList.contains('tut-phrase') && this.firstWrong() < 0 && this.route.length - 1 >= this.info.words[0].end)
        document.body.classList.remove('tut-phrase');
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
        else if (k === this.info.letters.length - 1) { if (!this.demo) this.win(); }
        else SS.Audio.good();
      }
    },

    /* ---------- scoring ---------- */
    /* ten ducats; one slips away at 15 s, then the other nine at even steps until the glass runs out */
    coinsByTime(t) {
      if (t < FULL_MARKS_TIME) return MAX_COINS;
      const step = (this.timeLimit - FULL_MARKS_TIME) / (MAX_COINS - 1);
      return Math.max(0, MAX_COINS - 1 - Math.floor((t - FULL_MARKS_TIME) / step));
    },
    coinsNow() {
      if (this.overtime) return 0;
      const t = this.status === 'ready' || this.status === 'intro' ? 0 : this.elapsed;
      return Math.max(0, this.coinsByTime(t) - Math.max(0, this.hintsUsed - 1) * HINT_COST);
    },

    /* ---------- end of game ---------- */
    win() {
      this.status = 'won'; this.won = true;
      this.roundDone();
      if (this.french) {                          // Baguettelle: count the rounds (islands grow) and note the saying for the quiz
        store.set(this.sayLang() + 'Rounds', store.get(this.sayLang() + 'Rounds', 0) + 1);
        (this.frBatch = this.frBatch || []).push(this.phrase.Id);
        const seen = this.frSeen(); if (!seen.includes(this.phrase.Id)) { seen.push(this.phrase.Id); store.set(this.sk('Seen'), seen); }
      }
      if (this.frChallenge) return this.frWin();
      if (this.practice || this.french) {
        this.points = 0; this.promoted = 0;
        this.land.forEach(c => (c.doomAt = null));
        SS.Audio.fanfare(); this.panelState('won'); this.updateHUD(true);
        setTimeout(() => { if (this.status === 'won') this.showResult(true); }, 1300);
        return;
      }
      this.points = this.tutorial ? 0 : this.coinsNow();   // the guided first phrase wins no ducats
      this.addBonuses();
      this.counting = true;                       // the purse display counts up as coins arrive
      this.total += this.points;
      this.saveTotal();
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
      const coins = this.tutorial ? [] : [...document.querySelectorAll('#coins .coin:not(.gone)')].reverse();   // top of the stack first
      setTimeout(() => {
        this.payCoins(coins).then(() => {
          this.counting = false; this.updateHUD(true);
          setTimeout(() => { if (this.status === 'won' && !$('#modal').classList.contains('open')) this.showResult(true); }, 450);   // not over the home scroll
        });
      }, 500);
    },

    /* Le Défi: écus by time (doubled if no sea helper was tapped), the saying learnt, promotion when a level is all learnt */
    frWin() {
      this.points = this.coinsNow();
      this.addBonuses();
      this.counting = true;
      this.total += this.points; this.saveTotal();
      this.promoted = 0;                                   // (levels are passed by their quiz now)
      const id = this.phrase.Id;
      if (!this.frProgress.done.includes(id)) this.frProgress.done.push(id);
      store.set(this.sk('Progress'), this.frProgress);
      const r = this.frRound();
      if (r && !r.done.includes(id)) { r.done.push(id); this.frSetRound(r); }
      this.caption();
      this.land.forEach(c => (c.doomAt = null));
      SS.Audio.fanfare(); this.panelState('won'); this.updateHUD(true);
      const coins = [...document.querySelectorAll('#coins .coin:not(.gone)')].reverse();
      setTimeout(() => {
        this.payCoins(coins).then(() => {
          this.counting = false; this.updateHUD(true);
          setTimeout(() => { if (this.status === 'won' && !$('#modal').classList.contains('open')) this.showResult(true); }, 450);   // not over the home scroll
        });
      }, 500);
    },

    /* coins travel one after another, like a line of carts, into the purse, which counts up as each lands */
    /* bonuses on a won phrase (timed and earning): +5 for no sea helpers, one less for each used; +1 for no wrong turns */
    addBonuses() {
      this.bonusHelp = this.bonusClean = 0;
      if (this.points > 0) {
        this.bonusHelp = Math.max(0, HELPER_BONUS - this.surfCount);
        this.bonusClean = this.wrongTurns === 0 ? CLEAN_BONUS : 0;
      }
      this.bonus = this.bonusHelp + this.bonusClean > 0;
      this.points += this.bonusHelp + this.bonusClean;
    },
    bonusNote() {
      const h = this.bonusHelp, c = this.bonusClean, out = [];
      if (h) out.push(this.surfCount ? `+${h} helper bonus (${this.surfCount} used)` : `+${h} no helpers`);
      if (c) out.push('+1 no wrong turns');
      return out.length ? ' · ' + out.join(' · ') : '';
    },
    /* the coins fly to the purse: first the coins for time, then the helper bonus, then the clean-path coin, each on its own */
    payCoins(coins) {
      const purse = $('#total'), base = this.points - this.bonusHelp - this.bonusClean;
      let shown = this.total - this.points;
      const again = n => {                                                // n coins of the stack reappear and fly in
        const set = coins.slice(-Math.min(n, coins.length)); set.forEach(c => c.classList.remove('gone'));
        const per = n / set.length;
        return new Promise(r => setTimeout(r, 320)).then(() => this.flyCoins(set, purse, shown, per)).then(() => { shown += n; });
      };
      return this.flyCoins(coins, purse, shown, coins.length ? base / coins.length : 1).then(() => { shown += base; })
        .then(() => coins.length && this.bonusHelp ? again(this.bonusHelp) : null)
        .then(() => coins.length && this.bonusClean ? again(this.bonusClean) : null)
        .then(() => { purse.textContent = this.total.toLocaleString(); });
    },
    flyCoins(els, target, startTotal, per = 1) {
      return new Promise(res => {
        if (!els.length) return res();
        const tr = target.getBoundingClientRect();
        let shown = startTotal, landed = 0;
        const gap = Math.min(150, 1500 / els.length);
        els.forEach((el, i) => {
          const r = el.getBoundingClientRect();
          const f = document.createElement('div');
          f.className = 'flycoin';
          f.style.left = r.left + 'px'; f.style.top = r.top + 'px';
          document.body.appendChild(f);
          el.classList.add('gone');
          const dx = tr.left + tr.width / 2 - (r.left + r.width / 2), dy = tr.top + tr.height / 2 - (r.top + r.height / 2);
          const frames = [];
          for (let k = 0; k <= 12; k++) {
            const u = k / 12, lift = -Math.sin(Math.PI * u) * 46;
            frames.push({ transform: `translate(${dx * u}px, ${dy * u + lift}px) rotateY(${u * 540}deg) scale(${1 + Math.sin(Math.PI * u) * 0.35})`, opacity: u > 0.92 ? 0.2 : 1 });
          }
          const a = f.animate(frames, { duration: 560, delay: i * gap, easing: 'ease-in', fill: 'forwards' });
          a.onfinish = () => {
            f.remove();
            target.textContent = Math.round(shown += per).toLocaleString();
            target.classList.remove('bump'); void target.offsetWidth; target.classList.add('bump');
            SS.Audio.coin(1 + landed * 0.03);
            if (++landed === els.length) res();
          };
        });
      });
    },

    /* the glass has run out: pay a ducat to carry on untimed, or see the answer */
    timeUp() {
      this.status = 'timeup';
      this.land.forEach(c => (c.doomAt = null));
      SS.Audio.bad();
      this.updateHUD(true);
      setTimeout(() => {
        if (this.status !== 'timeup') return;
        this.scrollOpen();
        document.body.classList.add('quiz-open');          // the bar stays live over this scroll too
        const fr = this.french;
        const FT = fr ? this.W().timeout : [], CN = fr ? this.W().coin1 : 'ducat';
        const t = fr ? { text: FT[pickI(FT)] } : line('timeout');
        if (fr) this.sayPersona();
        const can = this.total >= OVERTIME_COST;
        const part = this.scrollAdd(`
          <p class="retort">${esc(t.text)}</p>
          <p class="lead">${fr ? `Carry on without the glass for ${OVERTIME_COST} ${CN}, or see the saying?` : `Carry on without the glass for ${OVERTIME_COST} ducat, or see the line?`}</p>
          <div class="icon-row">
            ${this.iconBtn('reveal', 'fa-eye', 'Show me the line')}
            ${this.iconBtn('carry', 'fa-hourglass-half', 'Carry on for ' + OVERTIME_COST + ' ducat', 'primary')}
          </div>
          ${can ? '' : `<p class="small-note">${fr ? `Your purse is empty, ${this.W().friend}.` : 'Thy purse is empty, friend.'}</p>`}`);
        if (fr) this.frSay([t.text]); else this.bard.say(t.key);
        if (!can) part.querySelector('[data-tool="carry"]').disabled = true;
        this.armIcons(part, {
          reveal: { tip: fr ? `Tap again to see the saying (no ${this.W().coin} this time).` : 'Tap again to see the line (no ducats this time).', act: () => { this.scrollClose(); this.lose(); } },
          carry: { tip: `Tap again to carry on without the glass, for ${OVERTIME_COST} ${CN}.`, act: () => {
            this.total -= OVERTIME_COST; this.saveTotal();
            this.overtime = true; this.status = 'playing';
            this.scrollClose(); this.refreshMenu(); this.updateHUD(true);
            this.toast(fr ? `No glass now, but the sea still creeps in. ${this.W().take}` : 'No glass now, but the sea still creeps in. Take thy time.');
          } }
        });
      }, 700);
    },

    lose() {
      this.status = 'lost';
      this.roundDone();
      this.land.forEach(c => (c.doomAt = null));
      this.revealPath = true;
      this.renderSlots(true);
      this.panelState('lost');
      this.updateHUD(true);
      setTimeout(() => { if (this.status === 'lost') this.showResult(false); }, 1600);
    },

    /* ======================= phrase panel ======================= */
    renderPhrase() {
      const el = $('#phrase');
      el.innerHTML = '';
      // on phones the letters are as big as the line allows: shorter quotes get bigger letters
      const nL = this.info.letters.length;
      el.style.fontSize = this.demo ? (isPhone() ? 'calc(5.4vw * var(--sp-ph, 1))' : '24px')   // the title screen's example (sized by fitSplash)
        : isPhone() ? (nL <= 16 ? '7vw' : nL <= 28 ? '6.3vw' : nL <= 42 ? '5.7vw' : '5.2vw') : '';
      // reading glasses on the phrase: half as large again (the lines re-break to fit)
      if (!this.demo && this.settings.bigPhrase) {
        if (isPhone()) el.style.fontSize = `calc(${el.style.fontSize} * 1.5)`;
        else { el.style.fontSize = ''; el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * 1.5) + 'px'; }
      }
      $('#phraseGlasses').classList.toggle('on', !!this.settings.bigPhrase);
      this.tearSeed = 1 + ((+this.phrase.Id || 7) * 7919) % 2147483000;   // each quote gets its own torn edge
      requestAnimationFrame(() => tearPaper($('#phrasePanel'), this.tearSeed));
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
      const panelCS = getComputedStyle(el.parentElement);
      const maxPanel = isPhone() ? innerWidth - (this.demo ? 96 : 26) : Math.min(innerWidth - 24, 920);   // the panel's max-width, less a margin (the title's example clears the full-screen button)
      const avail = maxPanel - 2 * parseFloat(panelCS.paddingLeft || 0) - 2;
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
        const S = this.info.shown || L;                 // letters as written, accents and all
        if (reveal) { cls += wordOk ? ' ok' : ' rev'; txt = S[i]; }
        else if (i < this.route.length) {
          const c = this.land.get(this.route[i]);
          txt = c ? (c.letter === L[i] ? S[i] : c.letter) : '';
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
      const left = Math.max(0, this.timeLimit - (this.status === 'ready' || this.status === 'intro' ? 0 : this.elapsed));
      const coins = this.status === 'won' || this.status === 'lost' || this.status === 'timeup' ? this.coinsShown : this.coinsNow();
      const ended = this.status === 'won' || this.status === 'lost';
      const sig = Math.round(left * 4) + '|' + this.status + '|' + this.total + '|' + coins + '|' + this.overtime + '|' + this.counting;
      if (!force && sig === this._hudSig) return;
      this._hudSig = sig;
      // hourglass: sand drains from the top bulb into the bottom one
      const frac = this.overtime ? 0 : left / this.timeLimit;
      const topY = 5 + (1 - frac) * 17.5, botH = (1 - frac) * 17.5;
      $('#sandTop').setAttribute('y', topY); $('#sandTop').setAttribute('height', Math.max(0, 23 - topY));
      $('#sandBot').setAttribute('y', 41 - botH); $('#sandBot').setAttribute('height', botH);
      $('#trickle').style.display = this.status === 'playing' && !this.overtime && frac > 0 ? '' : 'none';
      const hg = document.querySelector('.hourglass'), live = this.status === 'playing' && !this.overtime;
      hg.classList.toggle('warn', live && left <= 20 && left > 5);
      hg.classList.toggle('danger', (live && left <= 5) || this.status === 'timeup');
      hg.classList.toggle('spent', this.overtime);
      // the ducat stack
      if (!this.counting) {
        if (this.status === 'playing' && !this.untimed && coins < this.coinsShown) SS.Audio.coinLost();
        const per = this.noHelp ? 2 : 1;        // helpers off: each coin in the stack is worth two
        document.querySelectorAll('#coins .coin').forEach((c, i) => c.classList.toggle('gone', i >= Math.ceil(coins / per)));
        this.coinsShown = coins;
        $('#total').textContent = this.total.toLocaleString();
      }
      $('#coins').title = `${coins} ${this.coinName()} on offer`;
      $('#hintBtn').hidden = ended || !HINTS_ENABLED;
      $('#hintBtn').disabled = this.status !== 'playing';
      $('#followBtn').classList.toggle('on', !!this.settings.follow);
    },

    /* ======================= input ======================= */
    bindInput() {
      const cv = $('#board');
      /* tap a next square to move (instantly); drag anywhere else to look around; pinch to zoom */
      const pts = new Map();
      let drag = null, pinch = null;
      const B = this.board;
      const mid = () => { const [a, b] = [...pts.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; };
      const canLook = () => !$('#modal').classList.contains('open');
      cv.addEventListener('pointerdown', e => {
        e.preventDefault();
        SS.Audio.unlock();
        if (this.status === 'intro' && !$('#modal').classList.contains('open')) this.endIntro();   // no waiting for the glide
        if (!canLook()) return;
        try { cv.setPointerCapture(e.pointerId); } catch (err) {}
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pts.size === 2) { pinch = mid(); drag = null; return; }
        if (pts.size > 2) return;
        const cell = B.cellAt(e.clientX, e.clientY);
        if (this.isNextChoice(cell.x, cell.y) || (this.surf && this.surf.some(h => h.key === key(cell.x, cell.y)))) { this.tap(cell.x, cell.y); drag = null; return; }
        drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false, cell };
      });
      cv.addEventListener('pointermove', e => {
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pinch && pts.size >= 2) {
          const m = mid();
          B.zoomAt(m.d / pinch.d, m.x, m.y); this.zoomSound(m.d / pinch.d);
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
        if (e.ctrlKey) { const f = Math.exp(-e.deltaY * 0.01); B.zoomAt(f, e.clientX, e.clientY); this.zoomSound(f); }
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
        if (this.status === 'intro' && /^Arrow|^[wasdWASD]$/.test(k)) this.endIntro();
        if (k === 'ArrowUp' || k === 'w' || k === 'W') this.arrow(0, -1);
        else if (k === 'ArrowDown' || k === 's' || k === 'S') this.arrow(0, 1);
        else if (k === 'ArrowLeft' || k === 'a' || k === 'A') this.arrow(-1, 0);
        else if (k === 'ArrowRight' || k === 'd' || k === 'D') this.arrow(1, 0);
        else if (k === 'Backspace' || k === 'Delete') this.undo();
        else if ((k === '+' || k === '=' || k === '-' || k === '_') && this.status !== 'intro') {
          const f = k === '-' || k === '_' ? 1 / 1.2 : 1.2;
          this.board.zoomAt(f, this.board.focus.x, this.board.focus.y); this.zoomSound(f * f);
          this.saveZoom();
        }
        else if (k === 'Escape') this.closeSound();
        else return;
        e.preventDefault();
      });
      $('#homeBtn').addEventListener('click', () => { this.closeSound(); this.goHome(); });
      document.addEventListener('pointerdown', e => {
        if (!$('#soundPop').contains(e.target) && !$('#soundBtn').contains(e.target)) this.closeSound();
      });
      this.bindSound();
      // full screen (hidden where the browser doesn't allow it, e.g. iPhone Safari)
      // the installed app already opens full screen, so the button is only for the browser
      const fsOK = (document.fullscreenEnabled || document.webkitFullscreenEnabled) && !this.isInstalled();
      const fsBtn = $('#fsBtn');
      fsBtn.hidden = !fsOK;
      const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
      fsBtn.addEventListener('click', () => {
        const root = document.documentElement;
        const p = fsEl() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document)
                         : (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
        if (p && p.catch) p.catch(() => this.toast('Full screen is not allowed here'));
      });
      // the bar's button (and the home scroll's) shows expand or compress, so full screen can always be left again
      const fsIcon = () => { const c = fsEl() ? 'fa-solid fa-compress' : 'fa-solid fa-expand'; fsBtn.querySelector('i').className = c; document.querySelectorAll('[data-tool="fs"] i, [data-splash-fs] i, #splashFs i').forEach(i => (i.className = c)); };
      document.addEventListener('fullscreenchange', fsIcon);
      document.addEventListener('webkitfullscreenchange', fsIcon);
      $('#hintBtn').addEventListener('click', () => this.useHint());
      // reading glasses on every scroll: larger text (remembered); the scroll then scrolls if it needs to
      const big = on => { document.documentElement.classList.toggle('big-text', on); $('.read-btn').classList.toggle('on', on); };
      big(!!this.settings.bigText);
      $('#phraseGlasses').addEventListener('click', e => {
        e.stopPropagation();
        this.settings.bigPhrase = !this.settings.bigPhrase; this.saveSettings(); this.renderPhrase();
        this.toast(this.settings.bigPhrase ? 'Larger phrase' : 'Normal phrase');
      });
      $('.read-btn').addEventListener('click', () => {
        this.settings.bigText = !this.settings.bigText; this.saveSettings(); big(this.settings.bigText);
        if ($('#modal').classList.contains('splash')) this.fitSplash(); else this.fit();
        this.toast(this.settings.bigText ? 'Larger text' : 'Normal text');
      });
      // the crosshairs: one tap glides the view back to the snake's head; a second tap soon after
      // switches keeping the view on the snake on or off
      $('#followBtn').addEventListener('click', () => {
        const now = performance.now() / 1000;
        if (now - (this.lastFollowTap || 0) < 1.5) {
          this.settings.follow = !this.settings.follow; this.saveSettings();
          this.toast(this.settings.follow ? 'The view now follows thy snake' : 'The view stays where thou leav\'st it');
          this.lastFollowTap = 0;
        } else {
          this.lastFollowTap = now;
          if (!this.settings.follow) this.toast('Tap again to keep the view on thy snake');
        }
        this.free = false; this.snapUntil = now + 1.4;
        this.updateHUD(true);
      });
      this.toggleFullscreen = () => fsBtn.click();
      this.fsOK = !!fsOK;
      window.addEventListener('resize', () => { setPhone(); this.renderPhrase(); if ($('#modal').classList.contains('open')) this.fit(); this.fitSplash(); });
    },

    useHint() {
      if (!HINTS_ENABLED || this.status !== 'playing') return;
      let p = 0;
      while (p < this.route.length && this.route[p] === this.pathKeys[p]) p++;
      const target = p === this.route.length ? this.pathKeys[p] : this.pathKeys[p - 1];
      if (!target) return;
      this.hintsUsed++;
      this.hint = { key: target, until: performance.now() / 1000 + 3 };
      this.free = false;
      const cost = this.hintsUsed === 1 ? 'free' : `−${HINT_COST} ducat`;
      this.toast(p === this.route.length ? `The gilded square is next (${cost})` : `Thou hast strayed: return to the gilded square (${cost})`);
      this.updateHUD(true);
    },

    /* the part of the island in play for the current word: every square a word of its length could reach from
       the end of the word before (or from the start square). It stays the same while the word is traced, and
       changes when the next word begins (or as squares sink). The rest is washed out on the board. */
    reachKey() {
      const wi = this.wordAt[this.route.length];
      if (wi === undefined) return 'none';
      const a = wi === 0 ? 0 : this.info.words[wi - 1].end;
      return wi + ':' + (this.route[a] || '');
    },
    computeReach() {
      if (this.status !== 'playing' && this.status !== 'demo') return null;
      const wi = this.wordAt[this.route.length];
      if (wi === undefined) return null;
      const a = wi === 0 ? 0 : this.info.words[wi - 1].end;   // the square the word grows from
      if (!this.route[a]) return null;
      const steps = this.info.words[wi].end - a;
      const before = new Set(this.route.slice(0, a + 1));       // the earlier words' squares are spoken for
      const h = this.cellXY(this.route[a]);
      const seen = new Set([key(h.x, h.y)]), reach = new Set();
      let front = [[h.x, h.y]];
      for (let d = 1; d <= steps && front.length; d++) {
        const nxt = [];
        for (const [x, y] of front) for (const [dx, dy] of DIRS) {
          const k = key(x + dx, y + dy);
          if (seen.has(k) || !this.land.has(k) || before.has(k)) continue;
          seen.add(k); reach.add(k); nxt.push([x + dx, y + dy]);
        }
        front = nxt;
      }
      return reach;
    },

    /* ---- helper squares surfacing in the sea ----
       One surfaces 8 s into play, then another 5–15 s after the one before. Each fades in (1 s), stays (1 s) and fades
       out (1 s), rocking gently, and can be tapped at any point. Tapping one reveals a letter of the current word:
       first a later letter, then the next letter, then any other; ignore them and the phrase is all your own work. */
    /* five helpers, each on its own cycle: surface 2–3 squares off the island, stay, sink, rest a moment, surface
       somewhere else. They needn't be on screen. One that's used is gone for the rest of the phrase. */
    surfaceTick() {
      const t = this.elapsed, life = SURF_IN + SURF_HOLD + SURF_OUT;
      if (!this.helpSlots) return;
      this.surf = this.surf.filter(h => t - h.t0 < life);
      for (const sl of this.helpSlots) {
        if (sl.used || sl.live) { if (sl.live && !this.surf.includes(sl.live)) { sl.live = null; sl.next = t + SURF_REST[0] + Math.random() * (SURF_REST[1] - SURF_REST[0]); } continue; }
        if (t < sl.next || !this.helperTargets().length) continue;
        const spot = this.surfSpot(); if (!spot) { sl.next = t + 1; continue; }
        sl.live = { x: spot.x, y: spot.y, key: key(spot.x, spot.y), t0: t, seed: Math.random() * 6.28, slot: sl };
        this.surf.push(sl.live);
      }
    },
    // a sea square 2–3 squares from the island (never touching it, not even corner to corner), not under another helper
    surfSpot() {
      const ring = [], seen = new Set();
      this.land.forEach(c => { for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
        const k = key(c.x + dx, c.y + dy); if (seen.has(k)) continue; seen.add(k);
        if (this.land.has(k) || this.surf.some(h => h.key === k)) continue;
        const x = c.x + dx, y = c.y + dy;
        let d = 9; this.land.forEach(o => { d = Math.min(d, Math.max(Math.abs(o.x - x), Math.abs(o.y - y))); });
        if (d >= 2 && d <= 3) ring.push({ x, y });
      } });
      return ring.length ? ring[pickI(ring)] : null;
    },
    // the path positions still hidden in the current word (or the next word with any, if this one is all shown)
    helperTargets() {
      const fw = this.firstWrong(), n = fw < 0 ? this.route.length : fw;
      let wi = this.wordAt[n];
      while (wi !== undefined && wi < this.info.words.length) {
        const w = this.info.words[wi], from = wi === this.wordAt[n] ? n : w.start, out = [];
        for (let i = from; i <= w.end; i++) { const c = this.land.get(this.pathKeys[i]); if (c && !c.revealed && !this.routeIndex.has(c.key)) out.push(i); }
        if (out.length) return out.map(i => ({ i, wi, next: i === out[0] && (i === n || wi !== this.wordAt[n]) }));
        wi++;
      }
      return [];
    },
    // a sea helper tapped: reveal by the rule (later letter, then next letter, then any), with the usual sound
    // a helper tapped: a hidden letter of the current word (the next word if this one is all showing), any of them
    // but more often a later one
    takeSurfacer(h) {
      const T = this.helperTargets();
      if (!T.length) return;                                           // nothing left to show: it isn't used up
      this.surf = this.surf.filter(x => x !== h);
      if (h.slot) { h.slot.used = true; h.slot.live = null; }          // used: not replaced
      this.surfUsed = true; this.surfCount++;                          // each one used takes a point off the helper bonus
      const now = performance.now() / 1000;
      this.rings.push({ x: h.x, y: h.y, t0: now });
      if (this.surfCount >= SURF_USES) {                               // the fifth: every other helper sinks at once
        this.surf.forEach(o => this.rings.push({ x: o.x, y: o.y, t0: now }));
        this.surf = []; this.helpSlots.forEach(sl => { sl.used = true; sl.live = null; });
      }
      const w = T.map((_, k) => Math.pow(k + 1, 1.6));                 // later letters weigh more
      let r = Math.random() * w.reduce((a, b) => a + b, 0), pick = T[T.length - 1];
      for (let k = 0; k < T.length; k++) { r -= w[k]; if (r <= 0) { pick = T[k]; break; } }
      const c = this.land.get(this.pathKeys[pick.i]);
      c.revealed = true; c.revealedAt = now;
      this.rings.push({ x: c.x, y: c.y, t0: now });
      (this.zips = this.zips || []).push({ x0: h.x, y0: h.y, x1: c.x, y1: c.y, t0: now });   // a gold square flies from the helper to the letter
      SS.Audio.good();
    },
    helpersOn() { return true; },
    get surfTimes() { return [SURF_IN, SURF_HOLD, SURF_OUT]; },
    coinName() { return this.settings.mode === 'french' ? this.W().coin : 'ducats'; },

    /* ---------- the title screen's background: the game playing itself ----------
       A real puzzle (a short quote on a modest island), built and drawn by the same code as the game; the
       snake traces it a square at a time, helpers and all, then a new one begins. */
    demoPhrase() {
      // short, simple lines of Shakespeare that are not in the game itself (so nothing is given away),
      // taken in a shuffled order so each one is different
      if (!this.demoQueue || !this.demoQueue.length) this.demoQueue = SS.shuffle(DEMO_LINES.slice());
      const [phrase, play] = this.demoQueue.shift();
      return { Id: 'demo', phrase, level: '1', play, speaker: '' };
    },
    startDemo() {
      // the demo is silent: its sound effects are set aside until it stops
      if (!this._hushed) {
        this._hushed = {};
        ['step', 'good', 'bad', 'splash', 'coinLost', 'coin'].forEach(n => { this._hushed[n] = SS.Audio[n]; SS.Audio[n] = () => {}; });
      }
      this.demo = true;
      this.newPuzzle();
      this.status = 'demo'; this.demoT = -1.5; this.demoDone = 0;
      $('#demoPlay').textContent = ''; $('#demoPlay').classList.remove('show');
      document.body.classList.add('demo');
      this.board.setZoom(0.5);
      requestAnimationFrame(() => requestAnimationFrame(() => this.frameDemo()));   // once the phrase panel has its size
    },
    /* phone title screen: space round the edges, then the biggest text that leaves room for a six-row island */
    fitSplash() {
      const root = document.documentElement.style;
      if (!$('#modal').classList.contains('splash')) return;
      // the example phrase and its island get the top two fifths (at least); the title scroll starts below and the page scrolls
      if (isPhone()) {
        const vw = innerWidth;
        root.setProperty('--sp-side', Math.round(Math.min(34, Math.max(20, vw * 0.07))) + 'px');
        root.setProperty('--sp-bot', 'max(20px, env(safe-area-inset-bottom))');
        root.setProperty('--sp-k', 1.1); root.setProperty('--sp-ph', 1.1);
      }
      requestAnimationFrame(() => {
        const ph = $('#phrasePanel').getBoundingClientRect().bottom;
        this.splashGap = Math.round(Math.max(innerHeight * 0.42, ph + 190));
        root.setProperty('--sp-gap', this.splashGap + 'px');
        tearPaper($('#phrasePanel'), this.tearSeed); this.frameDemo();
      });
    },
    frameDemo() {
      if (!this.demo) return;
      // fit the island into the clear sky between the phrase panel and the title scroll
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const c of this.land.values()) { x0 = Math.min(x0, c.x); y0 = Math.min(y0, c.y); x1 = Math.max(x1, c.x); y1 = Math.max(y1, c.y); }
      const top = $('#phrasePanel').getBoundingClientRect().bottom + 8;
      const stage = $('#modal .stage'), bottom = (this.splashGap || (stage ? stage.getBoundingClientRect().top : innerHeight)) - 8;
      const h = Math.max(120, bottom - top);
      const zoom = this.board.fitZoom(x1 - x0 + 1.4, y1 - y0 + 1.4, innerWidth - 16, h);
      this.board.setZoom(zoom);
      // aim the camera's focus at the middle of that band, and centre the island on it
      this.board.setFocus(innerWidth / 2, top + h / 2);
      this.board.snapTo((x0 + x1 + 1) / 2, (y0 + y1 + 1) / 2);
      this.free = true;
    },
    runDemo(dt) {
      this.demoT += dt;
      if (this.route.length >= this.pathKeys.length) {          // finished: name the play, admire it, then another
        if (!this.demoDone) { $('#demoPlay').textContent = this.phrase.play; $('#demoPlay').classList.add('show'); }
        this.demoDone += dt;
        if (this.demoDone > 3.5) this.startDemo();
        return;
      }
      if (this.demoT < 0.6) return;
      this.demoT = 0;
      this.extend(this.pathKeys[this.route.length]);
      this.free = true;
      this.frameDemo();                                  // keeps the island framed if anything moved
    },
    stopDemo() {
      if (!this.demo) return;
      this.demo = false;
      if (this._hushed) { Object.assign(SS.Audio, this._hushed); this._hushed = null; }
      document.body.classList.remove('demo');
      $('#demoPlay').classList.remove('show');
      this.status = 'ready';
      this.measureFocus();
    },

    /* ---------- the coach: guides a player through their very first phrase ---------- */
    coachStart() {
      this.coachSeen = new Set(); this.coachOver = false; this.coachHadReveal = this.coachHadReveal || false;
      this.coachSay(1);
    },
    coachSay(n) {
      const s = this.cellXY(this.route[this.route.length - 1]);
      const around = SS.DIRS.map(([dx, dy]) => key(s.x + dx, s.y + dy)).filter(k => this.land.has(k) && !this.routeIndex.has(k));
      const STEPS = {
        1: ['Tap the glowing square beside thy snake\'s head.', [this.pathKeys[1]]],
        2: ['Mark the line above: it filleth in as thou tracest it. Now choose thy next letter from the squares that glow.', around],
        3: ['Fear not a wrong turn: it costeth naught, and the snake slips back within two seconds.', []],
        4: ['The bright squares are helpers: letters of the word to come.', []],
        5: ['Pinch to zoom, drag to look about, and tap the crosshairs to find thy snake again.', []]
      };
      if (n === 2) document.body.classList.remove('tut-phrase');
      this.coachN = n; this.coachSeen.add(n);
      $('#coach .coach-text').textContent = STEPS[n][0];
      $('#coach').classList.add('show');
      this.coachFlash = new Set(STEPS[n][1]);
    },
    /* one note per square chosen: each new square brings the next note (the helpers note waits until a
       helper has appeared); once all are said, the next square clears the last one away */
    coachMoved() {
      if (this.tutorial2) return this.coach2Moved();
      if (this.coachOver) return;
      if (this.coachN === 1) return this.coachSay(2);
      for (const n of [3, 4, 5]) if (!this.coachSeen.has(n) && (n !== 4 || this.coachHadReveal)) return this.coachSay(n);
      if (this.coachSeen.has(4)) return this.coachEnd();
      $('#coach').classList.remove('show'); this.coachFlash = null; this.coachN = 6;   // waiting for a helper to appear
    },
    coachRevealed() { this.coachHadReveal = true; },
    /* a phrase has ended: count it towards the easy first rounds */
    roundDone() {
      if (this.french) { $('#coach').classList.remove('show'); return; }   // Baguettelle doesn't count towards the easy rounds
      store.set('rounds', Math.max(store.get('rounds', 0), this.stage));
      $('#coach').classList.remove('show'); this.coachFlash = null; this.noteUp = false;
      if (COACH_NOTES && (this.tutorial || this.tutorial2)) this.coachEnd();
    },
    /* rounds 2 and 3 each bring something new, with one note that goes at the first square chosen */
    stageNote() {
      const NOTES = {
        2: 'Now the glass runneth: the swifter thou art, the more ducats thou winnest.',
        3: 'Now the sea swalloweth the shore: a square that darkeneth is about to sink.'
      };
      if (!NOTES[this.stage]) return;
      $('#coach .coach-text').textContent = NOTES[this.stage];
      $('#coach').classList.add('show');
      this.noteUp = true;
    },

    /* the second phrase: two notes, one per square, on what the first phrase left out */
    coach2Say(text) {
      $('#coach .coach-text').textContent = text;
      $('#coach').classList.add('show');
    },
    coach2Moved() {
      if (this.coachOver) return;
      this.coachN = (this.coachN || 0) + 1;
      if (this.coachN === 1) this.coach2Say('And now the sea swalloweth the shore: a square that darkeneth is about to sink.');
      else this.coachEnd();
    },
    coachEnd() {
      if (this.tutorial2) { store.set('tutored2', true); this.coachOver = true; $('#coach').classList.remove('show'); return; }
      this.coachOver = true; this.coachFlash = null;
      $('#coach').classList.remove('show');
      store.set('tutored', true);
    },

    /* a shower of confetti and gold for a promotion */
    celebrate() {
      const box = document.createElement('div');
      box.className = 'confetti';
      const colours = ['#f3e39a', '#c9a13b', '#3f9f5c', '#d3d73a', '#b0172d', '#ffffff', '#56a5d6'];
      for (let i = 0; i < 90; i++) {
        const p = document.createElement('i');
        p.style.left = (Math.random() * 100) + 'vw';
        p.style.background = colours[i % colours.length];
        p.style.animationDelay = (Math.random() * 0.9) + 's';
        p.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
        p.style.setProperty('--dx', (Math.random() * 40 - 20) + 'vw');
        p.style.setProperty('--r', (Math.random() * 1440 - 720) + 'deg');
        if (i % 5 === 0) p.className = 'coinbit';
        box.appendChild(p);
      }
      document.body.appendChild(box);
      SS.Audio.fanfare();
      setTimeout(() => SS.Audio.fanfare(), 700);
      setTimeout(() => box.remove(), 5000);
    },

    /* ---------- the app: installable from the home scroll (needs the hosted site; see README) ---------- */
    isInstalled() {
      return matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone === true;
    },
    isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); },
    canInstall() {
      if (this.isInstalled() || !/^https?:/.test(location.protocol) || window.top !== window) return false;
      return !!SS.installPrompt || this.isIOS();
    },
    install() {
      if (SS.installPrompt) {
        const p = SS.installPrompt; SS.installPrompt = null;
        p.prompt();
        p.userChoice.then(c => { if (c.outcome === 'accepted') this.toast('Phrase Islands is on thy home screen!'); });
      } else if (this.isIOS()) {
        this.toast('In Safari, tap Share, then “Add to Home Screen”.', 6000);
      }
    },

    toast(msg, ms = 2600) {
      const t = $('#toast');
      t.textContent = msg; t.classList.add('show');
      t.classList.toggle('top', $('#modal').classList.contains('open'));   // over a scroll, it pops up at the top
      clearTimeout(this._toastT);
      this._toastT = setTimeout(() => t.classList.remove('show'), ms);
    },

    /* (the old hamburger menu and pause are retired: the bar and the home screen do their jobs) */
    refreshMenu() { this.refreshSound(); },

    /* ======================= sound panel (bar button, or Sound in the menu) ======================= */
    bindSound() {
      $('#soundBtn').addEventListener('click', e => { e.stopPropagation(); SS.Audio.unlock(); $('#soundPop').classList.contains('open') ? this.closeSound() : this.openSound(); });
      $('#soundPop').addEventListener('click', e => {
        const b = e.target.closest('[data-snd]'); if (!b) return;
        SS.Audio.unlock();
        const S = this.settings, k = b.dataset.snd;
        if (k === 'mute') { S.mute = !S.mute; SS.Audio.setMute(S.mute); if (S.mute) this.bard.stop(); }
        else {
          if (S.mute) { S.mute = false; SS.Audio.setMute(false); }       // any other button turns sound back on
          if (k === 'music') { S.music = !S.music; SS.Audio.setMusic(S.music); }
          if (k === 'tune') { this.nowPlaying = SS.Audio.randomise(this.tuneFamily()); if (!S.music) { S.music = true; SS.Audio.setMusic(true); } }
          if (k === 'sfx') { S.sfx = !S.sfx; SS.Audio.setSfx(S.sfx); if (S.sfx) SS.Audio.coin(); }
          if (k === 'voice') { S.voice = !S.voice; if (!S.voice) this.bard.stop(); }
        }
        SS.setVoice(S.voice && !S.mute);
        this.saveSettings(); this.refreshMenu();
      });
    },
    openSound() { this.refreshSound(); $('#soundPop').classList.add('open'); $('#soundBtn').classList.add('open'); },
    closeSound() { $('#soundPop').classList.remove('open'); $('#soundBtn').classList.remove('open'); },
    refreshSound() {
      const S = this.settings, pop = $('#soundPop');
      const set = (k, on) => pop.querySelector(`[data-snd="${k}"]`).classList.toggle('off', !on);
      set('music', S.music && !S.mute); set('sfx', S.sfx && !S.mute); set('voice', S.voice && !S.mute);
      pop.querySelector('[data-snd="mute"]').classList.toggle('on', S.mute);
      pop.querySelector('[data-snd="mute"] span').textContent = S.mute ? 'Sound on' : 'All off';
      pop.querySelector('[data-snd="mute"] i').className = S.mute ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
      pop.querySelector('.now-playing').textContent = S.mute ? 'All sound is off' : S.music ? (this.nowPlaying ? 'Now playing: ' + this.nowPlaying : 'Music on') : 'Music off';
      $('#soundBtn i').className = S.mute ? 'fa-solid fa-volume-xmark' : S.music ? 'fa-solid fa-music' : 'fa-solid fa-volume-low';
    },

    saveSettings() { store.set('settings', this.settings); },

    /* ======================= the scroll ======================= */
    bindScroll() {
      $('.unroll').addEventListener('click', () => this.scrollNext());
    },

    scrollOpen() {
      this.bard.stop();
      $('#modal').className = 'open';
      document.body.classList.remove('quiz-open');
      $('.sheet-inner').innerHTML = '';
      $('.sheet').style.height = '0px';
      this.pending = [];
      $('.unroll').hidden = true;
      this.updateHUD(true);
    },

    /* add a section; auto:false waits behind the down arrow */
    scrollAdd(html, { auto = true, onReveal = null } = {}) {
      const p = document.createElement('div');
      p.className = 'part'; p.innerHTML = html; p._onReveal = onReveal;
      if (auto) { $('.sheet-inner').appendChild(p); this.fit(); this.fitButtons(p); if (onReveal) onReveal(p); }
      else { this.pending.push(p); $('.unroll').hidden = false; }
      return p;
    },

    scrollNext() {
      const p = this.pending.shift();
      if (!p) return;
      $('.sheet-inner').appendChild(p);
      $('.unroll').hidden = !this.pending.length;
      this.fit(); this.fitButtons(p);
      if (p._onReveal) p._onReveal(p);
    },

    /* a button's words stay on one line (a <small> line underneath may stand on its own): shrink them if need be */
    fitButtons(root = $('.sheet-inner')) {
      requestAnimationFrame(() => root.querySelectorAll('.btn:not(.icon):not([data-opt]), .chip').forEach(b => {
        b.style.fontSize = ''; b.classList.add('one-line');
        let f = parseFloat(getComputedStyle(b).fontSize), n = 0;
        while (b.scrollWidth > b.clientWidth + 1 && f > 9 && n++ < 20) { f *= 0.93; b.style.fontSize = f + 'px'; }
      }));
    },
    tuneFamily() { return this.french && this.sayLang() !== 'eng' ? this.sayLang() : 'en'; },
    /* size the sheet to its content; if there is not room, roll away the oldest sections */
    fit() {
      requestAnimationFrame(() => {
        const inner = $('.sheet-inner');
        const stacked = window.innerWidth <= 640 || isPhone();
        const k = uiScale();                                  // the scroll is enlarged by k on shrunk phone pages
        const portraitH = stacked ? $('.portrait-wrap').getBoundingClientRect().height + 6 : 0;
        const ms = getComputedStyle($('#modal')), pad = (parseFloat(ms.paddingTop) || 12) + (parseFloat(ms.paddingBottom) || 12);
        const max = (window.innerHeight - pad - portraitH) / k - 52 - 8;
        const parts = [...inner.querySelectorAll('.part')];
        parts.forEach(p => p.classList.remove('rolled'));
        // the title: the scroll opens fully and the page scrolls (its foot may start out of view)
        if ($('#modal').classList.contains('splash')) { $('.sheet').style.height = inner.scrollHeight + 'px'; return; }
        let i = 0;
        // (with the reading glasses on, nothing is folded away: the larger text simply scrolls)
        while (!this.settings.bigText && inner.scrollHeight > max && i < parts.length - 1) parts[i++].classList.add('rolled');
        $('.sheet').style.height = Math.min(inner.scrollHeight, max) + 'px';
        // anything still too tall can be swiped up and down (no scrollbar); show the newest part from its top
        const last = parts[parts.length - 1];
        if (last && inner.scrollHeight > max) $('.sheet').scrollTo({ top: last.offsetTop - 8, behavior: 'smooth' });
      });
    },

    scrollClose() {
      this.bard.stop();
      $('#modal').className = '';
      document.body.classList.remove('quiz-open');
      this.updateHUD(true);
    },

    /* ---------- start menu ---------- */
    goHome(chooser) {
      if (this.status === 'playing') this.status = 'paused';
      $('#coach').classList.remove('show');
      $('#pauseVeil')?.classList.remove('open');
      const resumable = this.status === 'paused' || this.status === 'intro';
      const g = this.settings.game;
      if (g === 'fr') return this.showFrHome({ resumable: resumable && this.settings.mode === 'french' && this.sayLang() === 'fr' });
      if (SS.LANGS[g]) return this.showLangHome(g, { resumable: resumable && this.settings.mode === 'french' && this.sayLang() === g });
      this.showHome({ resumable: resumable && this.settings.mode !== 'french', chooser });
    },

    resume() {
      this.scrollClose();
      if (this.status === 'paused') this.status = 'playing';
      if ((this.noteUp || (COACH_NOTES && (this.tutorial || this.tutorial2) && this.coachN !== 6 && !this.coachOver)) && $('#coach .coach-text').textContent) $('#coach').classList.add('show');
      this.refreshMenu();
    },

    /* the opening instructions, spoken once a session. Browsers block sound until the first tap, so if it
       could not play yet, it tries again on the first tap on the home scroll that isn't a button. */
    speakIntro() {
      if (this.introSaid || this.introPlaying) return;
      this.introPlaying = true;
      // once it has started it counts as said, even if a tap cuts it short: home doesn't repeat it
      this.bard.say(line('intro', 0).key, () => { this.introSaid = true; }).then(() => { this.introPlaying = false; });
    },
    sayIntro() {
      if (this.introSaid) return;
      this.speakIntro();
      if (this._introTap) return;
      this._introTap = e => {
        if (this.introSaid || e.target.closest('button')) return;
        if ($('#modal').classList.contains('open') && $('.sheet-inner .title-tiles')) { SS.Audio.unlock(); this.speakIntro(); }
      };
      $('#modal').addEventListener('pointerdown', this._introTap);
    },
    showHome({ resumable = false, chooser = false } = {}) {
      this.settings.game = 'en'; this.saveSettings(); this.loadPurse(); this.updateHUD(true); this.setTheme();
      this.scrollOpen();
      this.bard.setPersona(PERSONA.en);
      $('#modal').classList.add('home');   // on phones the home scroll leaves the portrait out, for room
      if (chooser) return this.showPlayChooser();
      const tiles = 'SNAKESPEARE'.split('').map((ch, i) => i === 0
        ? `<span class="tile jewel" style="--i:0"><i class="fa-solid fa-staff-snake" aria-label="S"></i></span>`
        : `<span class="tile" style="--i:${i};background:${SS.Board.landShade(i * 3 + 7, 41)}">${ch}</span>`).join('');
      const lv = this.settings.level, all = this.levelQuotes(lv), n = all.filter(p => this.isDone(p)).length;
      const levels = RANKS.map((r, i) => {
        const L = i + 1, locked = L > this.progress.max;
        const bonus = this.deck().some(p => p.bonus && p.level === L);       // the bonus level, after the last
        return `<button class="lvl${L === lv ? ' on' : ''}${bonus ? ' bonus' : ''}" data-level="${L}" ${locked ? 'disabled' : ''} title="${locked ? 'Locked' : (bonus ? 'Bonus level · ' : '') + r}">
          <b>${L}</b><span>${locked ? '<i class="fa-solid fa-lock"></i>' : esc(r)}</span></button>`;
      }).join('');
      const midGame = this.status !== 'ready' && this.settings.mode !== 'french';
      const tool = (name, icon, label) => this.iconBtn(name, icon, label);
      this.scrollAdd(`
        <div class="title-tiles">${tiles}</div>
        <ul class="rules">
          <li>Start at the <b>emerald square</b> and trace the line of Shakespeare.</li>
          <li>The sea swalloweth the shore and the glass runneth fast, so be swift for more <b>ducats</b>.</li>
        </ul>
        <p class="rank">Thy rank: <b class="rank-name">${esc(RANKS[lv - 1])}</b> · level ${lv} · ${n} of ${all.length} mastered</p>
        <div class="levels">${levels}</div>
        <div class="modes">
          <button class="btn primary" data-go="challenge"><i class="fa-solid fa-feather-pointed"></i> Bard's Challenge</button>
        </div>
        <div class="home-tools">
          ${tool('games', 'fa-umbrella-beach', 'Phrase Islands')}
          ${tool('practice', 'fa-book-open', 'Practice')}
          ${resumable ? tool('resume', 'fa-play', 'Resume') : ''}
          ${midGame ? tool('new', 'fa-forward', 'New phrase') : ''}
          ${tool('reset', 'fa-rotate-left', 'Reset ducats and rank')}
          ${this.canInstall() ? tool('install', 'fa-download', 'Get the app') : ''}
          ${this.fsOK ? tool('fs', (document.fullscreenElement || document.webkitFullscreenElement) ? 'fa-compress' : 'fa-expand', 'Full screen on or off') : ''}
        </div>`);
      const inner = $('.sheet-inner');
      this.sayIntro();
      this.wireTools(inner, resumable);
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
        else if (b.dataset.go === 'french') this.showFrHome();
        else this.begin('challenge', this.settings.play);
      }, { once: true }));
    },

    /* round icon buttons on the scrolls. A button with a tip explains itself on the first tap (in a pop-up)
       and acts on the second; one without a tip acts at once. */
    iconBtn(name, icon, label, cls = '') {
      if (name === 'home') cls += ' home-theme';
      return `<button class="btn icon tool ${cls}" data-tool="${name}" aria-label="${esc(label)}" title="${esc(label)}"><i class="fa-solid ${icon}"></i></button>`;
    },
    armIcons(root, spec) {
      let armed = null;
      const clear = () => { armed = null; root.querySelectorAll('.tool').forEach(x => x.classList.remove('armed', 'confirm')); };
      root.querySelectorAll('.tool').forEach(b => {
        const sp = spec[b.dataset.tool];
        if (!sp) return;
        b.addEventListener('click', () => {
          if (b.disabled) return;
          const t = b.dataset.tool;
          if (!sp.tip || armed === t) { clear(); clearTimeout(this._tipT); $('#toast').classList.remove('show'); sp.act(b); return; }
          clear(); armed = t;
          b.classList.add('armed'); if (sp.warn) b.classList.add('confirm');
          this.toast(sp.tip, 5000);
          clearTimeout(this._tipT); this._tipT = setTimeout(clear, 5000);
        });
      });
    },

    /* the icon buttons under the home scroll */
    wireTools(inner, resumable) {
      this.armIcons(inner, {
        resume: { tip: 'Tap again to return to thy phrase.', act: () => this.resume() },
        new: { tip: 'Tap again for a new phrase. This one stays unmastered and will come round again.',
          act: () => { if (this.settings.music) SS.Audio.setMusic(true); this.nextPhrase(); } },
        games: { tip: 'Tap again for the Phrase Islands title, to choose a game.', act: () => this.toGames() },
        practice: { tip: 'Tap again for Quote Practice: no glass, no ducats.', act: () => { SS.Audio.unlock(); this.showPlayChooser(); } },
        reset: { tip: 'Tap again to start afresh: empty purse, Scullion, level 1, and the easy rounds again.', warn: true, act: () => {
          this.total = 0; this.saveTotal();
          this.progress = { max: 1, done: [] }; this.saveProgress();
          store.set('rounds', 0); store.set('tutored', false); store.set('tutored2', false);   // and the easy first rounds come back
          this.settings.level = 1; this.saveSettings();
          this.caption(); this.updateHUD(true);
          this.toast('Back to Scullion, with an empty purse');
          this.showHome({ resumable, chooser: false });
        } },
        guide: { tip: 'Tap again to play the two easy first rounds again.', act: () => {
          store.set('tutored', false); store.set('tutored2', false);
          this.toast('Thy next two phrases are the easy ones');
        } },
        install: { act: () => this.install() },            // the browser asks about installing itself
        fs: { act: () => this.toggleFullscreen() }
      });
    },

    /* ---------- Baguettelle: French sayings ---------- */
    // Madame in the frame (La Fontaine stands in if her portrait is missing)
    frPersona() { return this.madameOK ? PERSONA.frLady : PERSONA.fr; },
    // which sayings game: fr (Baguettelle), de (Sprichwurst), es (Dichorizo), it (Linguine)
    sayLang() { return this.settings.sayLang || 'fr'; },
    sk(name) { return this.sayLang() + name; },          // per-game store keys: frProgress, deRound, esMist, itTotal …
    nLevels() { return Math.max(...this.deck().map(p => p.level || 1)); },
    levelSize(L) { return this.frLevelSayings(L).length; },
    ranks() { return this.L().ranks; },
    W() { return this.L().w; },
    // switch to a sayings game: its own level, progress and round (each game keeps its own)
    switchLang(lang) {
      const S = this.settings; S.sayLevels = S.sayLevels || {};
      if (this.loadedLang === lang) { S.sayLang = lang; return; }
      if (this.loadedLang) S.sayLevels[this.loadedLang] = S.frLevel;
      S.sayLang = lang; S.frLevel = S.sayLevels[lang] || 1;
      this.frProgress = Object.assign({ max: 1, done: [] }, store.get(lang + 'Progress', {}));
      this.frR = undefined; this.frRecent = []; this.frBatch = []; this.loadedLang = lang; this.quipBag = null;
      this.saveSettings();
    },
    L() { return SS.LANGS[this.sayLang()]; },
    deck() { return SS.SAYINGS[this.sayLang()] || SS.FRENCH; },
    // Madame for Baguettelle; the other games have no portrait yet
    sayPersona() { $('#modal').classList.add('no-bard'); this.setTheme(); },
    // the game in play, for its home buttons (a faint flag, or Snakespeare's green)
    setTheme() { const g = this.settings.game; document.body.dataset.game = SS.LANGS[g] ? g : 'en'; },
    frKnown() { return []; },                     // (setting sayings aside is resting; store 'frKnown' is left alone)
    frSeen() { return store.get(this.sk('Seen'), []); },
    frLevelSayings(lv) { return this.deck().filter(p => p.level === lv); },
    frIsDone(p) { return this.frProgress.done.includes(p.Id); },
    frChallengeOn() { return this.settings.frMode !== 'practice'; },
    // each game keeps its own purse: ducats for Snakespeare, écus for Baguettelle
    purseKey() { const g = this.settings.game; return g === 'fr' ? 'frTotal' : g && g !== 'en' ? g + 'Total' : 'total'; },
    loadPurse() { this.total = store.get(this.purseKey(), 0); },
    saveTotal() { store.set(this.purseKey(), this.total); },
    // Baguettelle's own home: its title, rank and levels, Le Défi (levels, glass, écus), Practice, and the way back to Snakespeare
    showLangHome(lang, opts = {}) { return this.showFrHome(Object.assign({}, opts, { lang })); },
    showFrHome({ resumable = false, lang = 'fr' } = {}) {
      this.switchLang(lang);
      const LG = this.L(), Wd = this.W();
      this.settings.game = lang; this.saveSettings(); this.loadPurse(); this.updateHUD(true);
      this.scrollOpen();
      this.sayPersona();
      $('#modal').classList.add('home');
      const tiles = LG.name.replace(/ /g, '').toUpperCase().split('').map((ch, i) => `<span class="tile" style="background:${LG.tiles[i % 3]};color:${LG.ink[i % 3]}">${ch}</span>`).join('');
      const R = this.ranks(), lv = this.settings.frLevel;
      const roundOf = L => { const r = this.frRound(); return r && r.kind === 'level' && r.level === L ? r.done.length : 0; };
      const top = R[R.length - 1];
      const rankLine = L => L > this.nLevels() ? `${Wd.rank} : <b class="rank-name">${esc(top)}</b> · ${esc(Wd.tour)}`
        : `${Wd.rank} : <b class="rank-name">${esc(R[this.frProgress.max > this.nLevels() ? this.nLevels() - 1 : this.frProgress.max - 1])}</b> · level ${L} · ${roundOf(L)} of ${this.levelSize(L)} traced`;
      const levels = R.map((r, i) => {
        const L = i + 1, locked = L > this.frProgress.max;
        const bonus = this.deck().some(p => p.bonus && p.level === L);       // the bonus level, after the last
        return `<button class="lvl${L === lv ? ' on' : ''}${bonus ? ' bonus' : ''}" data-level="${L}" ${locked ? 'disabled' : ''} title="${locked ? 'Locked' : (bonus ? 'Bonus level · ' : '') + r}">
          <b>${L}</b><span>${locked ? '<i class="fa-solid fa-lock"></i>' : esc(r)}</span></button>`;
      }).join('') + (this.frProgress.max > this.nLevels() ? `<button class="lvl tour${lv > this.nLevels() ? ' on' : ''}" data-level="${this.nLevels() + 1}"><b><i class="fa-solid fa-earth-europe"></i></b><span>${esc(Wd.tour)}</span></button>` : '');
      const known = this.frKnown().length;
      const midGame = this.settings.mode === 'french' && this.status !== 'ready';
      const tool = (name, icon, label) => this.iconBtn(name, icon, label);
      this.scrollAdd(`
        <div class="title-tiles">${tiles}</div>
        <ul class="rules">
          <li>Start at the <b>emerald square</b> and trace ${/^[AEIOU]/.test(LG.lang) ? "an" : "a"} ${LG.lang} saying, then guess what it means.</li>
          <li>The tide creeps in and the glass runs fast, so be swift for more <b>${esc(Wd.coin)}</b>.</li>
        </ul>
        <p class="rank">${rankLine(lv)}</p>
        <div class="levels fr-levels">${levels}</div>
        <div class="modes">
          <button class="btn primary" data-go="frchallenge">${this.flagHTML(lang)} <span class="lbl">${esc(Wd.challenge)}${lang === 'eng' ? '' : '<small>the challenge</small>'}</span></button>
        </div>
        <div class="home-tools">
          ${tool('games', 'fa-umbrella-beach', 'Phrase Islands')}
          ${tool('practice', 'fa-book-open', 'Practice')}
          ${resumable ? tool('resume', 'fa-play', 'Resume') : ''}
          ${midGame ? tool('new', 'fa-forward', 'New phrase') : ''}
          ${tool('reset', 'fa-rotate-left', `Reset ${Wd.coin} and rank`)}
          ${this.canInstall() ? tool('install', 'fa-download', 'Get the app') : ''}
          ${this.fsOK ? tool('fs', (document.fullscreenElement || document.webkitFullscreenElement) ? 'fa-compress' : 'fa-expand', 'Full screen on or off') : ''}
        </div>`);
      const inner = $('.sheet-inner');
      this.armIcons(inner, {
        resume: { tip: 'Tap again to return to your saying.', act: () => this.resume() },
        new: { tip: 'Tap again for a new saying. This one will come round again.',
          act: () => { if (this.settings.music) SS.Audio.setMusic(true); this.nextPhrase(); } },
        games: { tip: 'Tap again for the Phrase Islands title, to choose a game.', act: () => this.toGames() },
        practice: { tip: `Tap again for Practice: no glass, no ${Wd.coin}.`, act: () => { SS.Audio.unlock(); this.showFrPracticeChooser(); } },
        reset: { tip: `Tap again to start ${LG.name} afresh: no ${Wd.coin}, ${R[0]}, level 1.`, warn: true, act: () => {
          this.total = 0; this.saveTotal();
          this.frProgress = { max: 1, done: [] }; store.set(this.sk('Progress'), this.frProgress);
          this.frSetRound(null); store.set(this.sk('Mist'), {});
          store.set(this.sk('Rounds'), 0); this.settings.frLevel = 1; this.saveSettings();
          this.updateHUD(true); this.toast(`Back to ${R[0]}, with an empty purse`);
          this.showFrHome({ lang });
        } },
        install: { act: () => this.install() },
        fs: { act: () => this.toggleFullscreen() }
      });
      inner.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => {
        this.settings.frLevel = +b.dataset.level; this.saveSettings();
        inner.querySelectorAll('[data-level]').forEach(x => x.classList.toggle('on', x === b));
        const L = this.settings.frLevel, r = this.frRound();
        if (!r || r.kind === 'review' || (r.kind === 'level' && r.level !== L) || (r.kind === 'endless') !== (L > this.nLevels())) this.frSetRound(this.frNewRound());
        inner.querySelector('.rank').innerHTML = rankLine(L);
      }));
      const back = inner.querySelector('[data-fr-back]');
      if (back) back.addEventListener('click', () => { store.set('frKnown', []); back.parentNode.textContent = 'All the sayings are back in the mix.'; });
      inner.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
        SS.Audio.unlock();
        const g = b.dataset.go;
        if (g === 'snakespeare') { this.settings.game = 'en'; this.saveSettings(); this.showHome({ resumable: false }); }
        else if (g === 'frpractice') this.showFrPracticeChooser();
        else this.begin('french', { frMode: 'challenge', sayLang: lang });
      }, { once: true }));
    },
    // a little flag for each sayings game
    flagHTML(lang) { return `<span class="flag flag-${lang}" aria-hidden="true"></span>`; },
    // Practice: no glass, no écus; all the sayings or one level's
    showFrPracticeChooser() {
      $('.sheet-inner').innerHTML = '';
      const R = this.ranks();
      this.scrollAdd(`
        <p class="lead"><b>Practice</b>: no glass, no ${esc(this.W().coin)}. Which sayings?</p>
        <div class="plays">
          <button class="btn all primary" data-frp="all">All the sayings<small>${this.deck().length} sayings</small></button>
          ${R.slice(0, this.nLevels()).map((r, i) => `<button class="btn" data-frp="${i + 1}">Level ${i + 1} · ${esc(r)}<small>${this.levelSize(i + 1)} sayings</small></button>`).join('')}
        </div>
        <div class="icon-row">${this.iconBtn('back', 'fa-arrow-left', 'Back')}</div>`);
      this.armIcons($('.sheet-inner'), { back: { act: () => this.showLangHome(this.sayLang()) } });
      $('.sheet-inner').querySelectorAll('[data-frp]').forEach(b => b.addEventListener('click', () =>
        this.begin('french', { frMode: 'practice', frPractice: b.dataset.frp === 'all' ? 'all' : +b.dataset.frp, sayLang: this.sayLang() }), { once: true }));
    },
    /* ---- Le Défi's rounds ----
       A level is 8 sayings: each traced once (a saying the sea takes comes back later), then a quiz on those 8 in which
       any wrong answer comes round again (a redemption question) until every one is right; then the next level.
       Reaching level 3 offers a review round (3 islands: the sayings missed most so far), which can be skipped; each
       later level offers an optional review of 3 earlier sayings. After level 10: the Grand Tour, endlessly — 8 sayings
       from all 80, then a quiz on 8 more from all 80 (not the same 8), and round again, still earning écus. */
    frEndlessOn() { return this.settings.frLevel > this.nLevels(); },
    frRound() { if (this.frR === undefined) this.frR = store.get(this.sk('Round'), null); return this.frR; },
    frSetRound(r) { this.frR = r; store.set(this.sk('Round'), r); },
    frNewRound() {
      const L = this.settings.frLevel;
      return L > this.nLevels() ? { kind: 'endless', ids: this.frTourIds(), done: [] } : { kind: 'level', level: L, done: [] };
    },
    frEnsureRound() {
      let r = this.frRound(), L = this.settings.frLevel;
      const fits = r && (r.kind === 'review' || (r.kind === 'level' && r.level === L && L <= this.nLevels()) || (r.kind === 'endless' && L > this.nLevels()));
      if (!fits) { r = this.frNewRound(); this.frSetRound(r); }
      return r;
    },
    frMist() { return store.get(this.sk('Mist'), {}); },
    frMiss(id) { const m = this.frMist(); m[id] = (m[id] || 0) + 1; store.set(this.sk('Mist'), m); },
    // the sayings missed most (ties at random) among those allowed
    frHardest(pool, n) {
      const m = this.frMist();
      return SS.shuffle(pool.slice()).sort((a, b) => (m[b.Id] || 0) - (m[a.Id] || 0)).slice(0, n);
    },
    // review: after level 2, the 3 missed most so far; later, the one missed most plus two others, all from earlier levels
    frReviewIds(newLevel) {
      const known = this.frKnown();
      const earlier = this.deck().filter(p => p.level < newLevel && !known.includes(p.Id));
      const pool = earlier.length >= FR_REVIEW ? earlier : this.deck().filter(p => p.level < newLevel);
      if (newLevel <= 3) return this.frHardest(pool, FR_REVIEW).map(p => p.Id);
      const hard = this.frHardest(pool, 1);
      const rest = SS.shuffle(pool.filter(p => !hard.includes(p))).slice(0, FR_REVIEW - hard.length);
      return SS.shuffle([...hard, ...rest]).map(p => p.Id);
    },
    // the Grand Tour: 8 from all 80, a few of them among the missed most
    frTourIds(not = []) {
      const known = this.frKnown();
      let pool = this.deck().filter(p => !known.includes(p.Id) && !not.includes(p.Id));
      if (pool.length < FR_TOUR) pool = this.deck().filter(p => !not.includes(p.Id));
      const hard = this.frHardest(pool, 3).filter(p => (this.frMist()[p.Id] || 0) > 0);
      const rest = SS.shuffle(pool.filter(p => !hard.includes(p))).slice(0, FR_TOUR - hard.length);
      return SS.shuffle([...hard, ...rest]).map(p => p.Id);
    },
    // the next saying
    frenchPick() {
      this.frRecent = this.frRecent || [];
      const known = this.frKnown(), batch = this.frBatch || [];
      let pick, again = false;
      if (this.frChallengeOn()) {
        const r = this.frEnsureRound();
        let pool = (r.kind === 'level' ? this.frLevelSayings(r.level).map(p => p.Id) : r.ids)
          .filter(id => !r.done.includes(id)).map(id => this.deck().find(p => p.Id === id));
        if (pool.length > 1 && this.phrase) pool = pool.filter(p => p.Id !== this.phrase.Id);   // a missed one returns, not straight away
        if (!pool.length) pool = this.frLevelSayings(Math.min(this.settings.frLevel, this.nLevels()));
        pick = pool[pickI(pool)];
        again = r.kind !== 'level';
      } else {                                         // practice: any of the chosen ones, not among the last few
        const scope = this.settings.frPractice || 'all', inScope = p => scope === 'all' || p.level === scope;
        let pool = this.deck().filter(p => inScope(p) && !known.includes(p.Id));
        if (!pool.length) pool = this.deck().filter(inScope);
        const fresh = pool.filter(p => !this.frRecent.includes(p.Id) && !batch.includes(p.Id));
        if (fresh.length) pool = fresh;
        pick = pool[pickI(pool)];
      }
      this.frRecent.push(pick.Id); while (this.frRecent.length > FR_GAP) this.frRecent.shift();
      return Object.assign({ play: '', speaker: '' }, pick, { isRepeat: again });
    },
    // after a saying's result: on to the next, or the quiz when a round's sayings are all traced
    frAfterResult() {
      if (!this.frChallenge) {
        if ((this.frBatch || []).length >= FR_QUIZ_EVERY) { const ids = [...new Set(this.frBatch)]; this.frBatch = []; return this.frQuiz(ids, 'practice'); }
        return this.nextPhrase();
      }
      const r = this.frRound();
      if (r && r.kind === 'level' && r.done.length >= this.levelSize(r.level)) return this.frQuiz(r.done.slice(), 'level');
      if (r && r.kind === 'endless' && r.done.length >= FR_TOUR) return this.frQuiz(this.frTourIds(r.ids), 'endless');
      if (r && r.kind === 'review' && r.done.length >= r.ids.length) {
        this.frSetRound(this.frNewRound());
        const L = this.settings.frLevel;
        this.toast(L > this.nLevels() ? `Review done: on with the ${this.W().tour}` : `Review done: level ${L}, ${this.ranks()[L - 1]}`);
      }
      this.nextPhrase();
    },
    // the quiz: three choices each; a wrong answer comes round again as a redemption question until all are right.
    // In Le Défi an écu for each answer right first time.
    frQuiz(ids, kind) {
      const paid = kind !== 'practice';
      const rid = this.resultId = (this.resultId || 0) + 1;
      const queue = SS.shuffle(ids.slice()).map(id => ({ id, redo: false }));
      const total = queue.length;
      let first = 0, answered = 0;
      const ask = () => {
        if (rid !== this.resultId) return;
        const sheet = $('.sheet-inner'); sheet.innerHTML = '';
        if (!queue.length) return this.frQuizDone(kind, first, total);
        const q = queue.shift(), p = this.deck().find(x => x.Id === q.id);
        const opts = SS.shuffle([{ t: p.meaning, ok: true }, ...SS.shuffle(p.alts.slice()).slice(0, 2).map(t => ({ t, ok: false }))]);
        const dots = Array.from({ length: total }, (_, i) => `<i class="${i < answered ? 'done' : i === answered && !q.redo ? 'now' : ''}"></i>`).join('');
        this.scrollAdd(`
          <p class="lead fr-quiz-head"><b>${q.redo ? 'Redemption' : esc(this.W().quiz)}</b> <span class="fr-dots">${dots}</span></p>
          ${q.redo ? `<p class="fr-aside">One you missed: ${esc(this.W().second)}.</p>` : ''}
          <p class="quote fr-quote">${this.L().q[0]}${esc(p.phrase)}${this.L().q[1]}</p>
          <div class="choices three">${opts.map((o, i) => `<button class="btn" data-q="${i}">${esc(o.t)}</button>`).join('')}</div>`);
        this.frSay([p.phrase]);
        sheet.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
          const o = opts[+b.dataset.q];
          sheet.querySelectorAll('[data-q]').forEach(x => { x.disabled = true; const ox = opts[+x.dataset.q]; if (ox.ok) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
          if (o.ok) {
            SS.Audio.good();
            if (!q.redo) { first++; if (paid) this.bonusCoin(b); }
          } else {
            SS.Audio.bad(); this.frMiss(q.id);
            queue.push({ id: q.id, redo: true });                            // it comes round again
          }
          if (!q.redo) answered++;
          setTimeout(ask, o.ok ? 1100 : 2000);
        }, { once: true }));
      };
      this.scrollOpen();
      document.body.classList.add('quiz-open');
      this.sayPersona();
      ask();
    },
    // the quiz is all right at last: the level is passed (or the tour goes round again); offer a review where due
    frQuizDone(kind, first, total) {
      const R = this.ranks(), f = first / total;
      const QE = this.W().quizEnd;
      const say = (first === total ? QE[0] : f >= 0.75 ? QE[1] : f >= 0.5 ? QE[2] : QE[3]).replace(/\{N\}/g, total);
      let promo = '', choices = '', next = 'next';
      if (kind === 'level') {
        const L = this.frRound().level;
        if (L === this.frProgress.max) this.frProgress.max = L + 1;           // the next level opens
        store.set(this.sk('Progress'), this.frProgress);
        const N = Math.max(this.frProgress.max, L + 1);
        this.settings.frLevel = Math.min(N, this.nLevels() + 1); this.saveSettings();
        const newL = this.settings.frLevel;
        if (L === this.nLevels()) {
          promo = `<div class="promo"><div class="promo-crown"><i class="fa-solid fa-crown"></i></div><p class="promo-title">${esc(R[R.length - 1])} !</p>
            <p class="promo-rank">All ${this.nLevels()} levels passed. Now <b>${esc(this.W().tour)}</b>: all ${this.deck().length} sayings, round and round.</p></div>`;
          choices = `<div class="fr-next"><button class="btn primary" data-fr-next="go">Start: ${esc(this.W().tour)}</button></div>`;
        } else {
          promo = `<div class="promo"><div class="promo-crown"><i class="fa-solid fa-crown"></i></div><p class="promo-title">Level ${newL} !</p>
            <p class="promo-rank">${esc(this.W().now)} <b>${esc(R[newL - 1])}</b></p></div>`;
          const review = newL >= 3;
          choices = review
            ? `<p class="fr-aside">${newL === 3 ? 'A review first: three islands with the sayings you have found hardest.' : 'A quick review? Three islands with sayings from earlier levels.'}</p>
               <div class="fr-next"><button class="btn primary" data-fr-next="review"><i class="fa-solid fa-rotate"></i> Review 3 sayings</button>
               <button class="btn" data-fr-next="go">Skip review</button></div>`
            : `<div class="fr-next"><button class="btn primary" data-fr-next="go">On to level ${newL}</button></div>`;
        }
        this.celebrate();
        next = null;
      }
      const end = this.scrollAdd(`
        ${promo}
        <p class="lead"><b>${kind === 'endless' ? esc(this.W().tour) + ' quiz' : esc(this.W().quiz)}</b></p>
        <p class="fr-score">${first} / ${total}</p>
        <p class="fr-aside">right first time${kind !== 'practice' && first ? ` · +${first} ${first > 1 ? this.W().coin : this.W().coin1}` : ''}</p>
        <p class="retort">${esc(say)}</p>
        ${choices}
        <div class="icon-row">${this.iconBtn('home', 'fa-house', 'Home')}${next ? this.iconBtn('next', 'fa-forward', 'Next phrase', 'primary beckon') : ''}</div>`);
      this.frSay(kind === 'level' && this.settings.frLevel <= this.nLevels() ? [say, `${this.W().now} ${R[this.settings.frLevel - 1]}.`] : [say]);
      let leaving = false;
      const go = r => { if (leaving) return; leaving = true; if (r) this.frSetRound(r); this.nextPhrase(); };
      if (kind === 'endless') this.frSetRound(this.frNewRound());               // the next lap of the tour
      end.querySelectorAll('[data-fr-next]').forEach(b => b.addEventListener('click', () => {
        const L = this.settings.frLevel;
        go(b.dataset.frNext === 'review' ? { kind: 'review', level: L, ids: this.frReviewIds(Math.min(L, this.nLevels() + 1)), done: [] } : this.frNewRound());
      }));
      this.armIcons(end, {
        home: { tip: 'Tap again to go back to the start.', act: () => { leaving = true; if (kind === 'level') this.frSetRound(this.frNewRound()); this.goHome(); } },
        next: { act: () => go(null) }
      });
    },

    // one of a saying's scenes, not the same as last time
    frScene(p) {
      this.frSceneLast = this.frSceneLast || {};
      let i = pickI(p.scenes);
      if (p.scenes.length > 1 && i === this.frSceneLast[p.Id]) i = (i + 1 + pickI(p.scenes.slice(1))) % p.scenes.length;
      this.frSceneLast[p.Id] = i;
      return p.scenes[i];
    },
    frSay(lines) { const v = this.L().voice; return this.bard.speakTTS(lines.map(x => Array.isArray(x) ? x : [x, v])); },
    // after a saying: Madame's quip, then what does it mean? (the meaning or one of several plausible others), then the saying in use
    showFrenchResult(won = true) {
      const p = this.phrase, rid = this.resultId = (this.resultId || 0) + 1;
      this.scrollOpen();
      document.body.classList.add('quiz-open');
      this.sayPersona();
      const L = this.L(), fr = this.sayLang() === 'fr', eng = this.sayLang() === 'eng', [q0, q1] = L.q;
      const plain = eng || p.plain;            // no word-for-word line when it would give the meaning away (or it's English already)
      if (!won) { this.frMiss(p.Id); if (!this.frChallenge) (this.frBatch = this.frBatch || []).push(p.Id); }   // missed: it counts as a mistake (and in practice, for the quiz)
      const Q = L.praise, LOST = L.lost;
      if (this.quipLang !== this.sayLang()) { this.quipBag = null; this.quipLang = this.sayLang(); }
      this.quipBag = (this.quipBag && this.quipBag.length) ? this.quipBag : SS.shuffle(Q.map((_, i) => i));
      const quip = won ? Q[this.quipBag.pop()] : LOST[pickI(LOST)];   // every praise once before any comes round again
      const opts = SS.shuffle([{ t: p.meaning, ok: true }, { t: p.alts[pickI(p.alts)], ok: false }]);
      const R = this.ranks();
      const score = !this.frChallenge ? '' : won
        ? `<div class="score-line"><span class="plus">+${this.points}</span> ${esc(this.W().coin)} <small>${this.overtime ? 'untimed' : Math.round(this.elapsed) + ' s'}${this.bonusNote()} · purse ${this.total.toLocaleString()}</small></div>`
        : `<div class="score-line lost"><span class="plus">0</span> ${esc(this.W().coin)} <small>The tide came in · purse ${this.total.toLocaleString()}</small></div>`;
      const promo = this.promoted ? `<div class="promo">
          <div class="promo-crown"><i class="fa-solid fa-crown"></i></div>
          <p class="promo-title">${esc(this.W().promo)}</p>
          <p class="promo-rank">${esc(this.W().now)} <b>${esc(R[this.promoted - 1])}</b> · level ${this.promoted}</p>
        </div>` : '';
      if (this.promoted) this.celebrate();
      this.scrollAdd(`
        ${promo}${score}
        <p class="retort fr-praise">${esc(quip)}</p>
        <p class="quote fr-quote">${q0}${esc(p.phrase)}${q1}</p>
        ${plain ? '' : `<p class="fr-literal">“${esc(p.literal)}”</p>`}
        ${p.isRepeat ? '<p class="fr-aside"><i class="fa-solid fa-rotate"></i> ${esc(this.W().again)}: a saying you have met before.</p>' : ''}
        <p class="ask">${esc(L.ask)}${eng ? '' : ' <small>What does it mean?</small>'}</p>
        <div class="choices">${opts.map((o, i) => `<button class="btn" data-opt="${i}">${esc(o.t)}</button>`).join('')}</div>`);
      // praise, the saying, word for word (in the game's own voice, English words and all), then: what does it mean?
      const said = plain ? [quip, p.phrase, L.ask] : [quip, p.phrase, p.literal, L.ask];
      this.frSay(this.promoted ? [`${this.W().promo} ${this.W().now} ${R[this.promoted - 1]}.`, ...said] : said);
      const part = $('.sheet-inner');
      part.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
        if (rid !== this.resultId) return;
        const o = opts[+b.dataset.opt];
        part.querySelectorAll('[data-opt]').forEach(x => { x.disabled = true; const ox = opts[+x.dataset.opt]; if (ox.ok) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); });
        o.ok ? SS.Audio.good() : (SS.Audio.bad(), this.frMiss(p.Id));
        const RIGHT = L.right.filter(r => r !== quip), WRONG = L.wrong;   // never the same praise twice in a row
        const verdict = o.ok ? RIGHT[pickI(RIGHT)] : WRONG[pickI(WRONG)];
        const scene = this.frScene(p);
        const end = this.scrollAdd(`
          <p class="verdict">${esc(verdict)}</p>
          <p class="gloss"><span class="fr-again">${q0}${esc(p.phrase)}${q1}</span>${plain ? '' : `<span class="lit">“${esc(p.literal)}”, or,</span>`}<b>${esc(plain ? p.meaning : lc1(p.meaning))}</b></p>
          <div class="fr-context">${scene.map(([fr, en]) => `<p class="fr-line"><span class="fr">${esc(fr)}</span>${en && !eng ? `<span class="en">${esc(en)}</span>` : ''}</p>`).join('')}</div>
          <div class="fr-opts">
            ${eng ? '' : '<button class="chip" data-scene-en><i class="fa-solid fa-language"></i><span>Hear it in English</span></button>'}
            <button class="chip" data-scene-again><i class="fa-solid fa-rotate-right"></i><span>${eng ? 'Hear it again' : `Repeat in ${esc(L.lang)}`}</span></button>
            ${p.origin ? '<button class="chip" data-origin><i class="fa-solid fa-book"></i><span>Origin</span></button>' : ''}
          </div>
          ${p.origin ? `<div class="fr-origin" hidden><p><b>Where it comes from</b> ${esc(p.origin)}</p>${p.english && !eng ? `<p><b>In English</b> <i>${esc(p.english)}</i></p>` : ''}</div>` : ''}
          <div class="icon-row">${this.iconBtn('home', 'fa-house', 'Home')}${this.iconBtn('next', 'fa-forward', 'Next phrase', 'primary beckon')}</div>`);
        // the scene in French (Madame) or in English (an English voice): the choice is remembered
        // the scene is read in the game's language; "Hear it in English" reads it in English, "Repeat" in the language again
        const ctx = end.querySelector('.fr-context');
        const enBtn = end.querySelector('[data-scene-en]');
        const speakScene = (first, en = false) => {
          ctx.classList.toggle('english', en);
          if (enBtn) enBtn.classList.toggle('on', en);
          const lines = scene.map(([nat, e]) => en ? [e, 'en-GB'] : [nat, L.voice]);
          // first time: the verdict, the saying, then in English what it says word for word "or" what it means
          // all in the game's own voice: English is spoken in an English voice only when the scene is switched to English
          const intro = plain ? [verdict, [p.phrase, L.voice], [p.meaning, L.voice]]
            : [verdict, [p.phrase, L.voice], [`${p.literal}, or, ${lc1(p.meaning)}`, L.voice]];
          this.frSay(first ? [...intro, ...lines] : lines);
        };
        if (enBtn) enBtn.addEventListener('click', () => speakScene(false, true));
        end.querySelector('[data-scene-again]').addEventListener('click', () => speakScene(false, false));
        // the saying's origin, and the nearest English saying
        const oBtn = end.querySelector('[data-origin]'), oBox = end.querySelector('.fr-origin');
        if (oBtn) oBtn.addEventListener('click', () => {
          oBox.hidden = !oBox.hidden; oBtn.classList.toggle('on', !oBox.hidden);
          if (!oBox.hidden) oBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
        speakScene(true);
        let leaving = false;
        this.armIcons(end, {
          home: { tip: 'Tap again to go back to the start.', act: () => { leaving = true; this.goHome(); } },
          next: { act: () => {
            if (leaving) return; leaving = true;
            this.frAfterResult();
          } }
        });
      }, { once: true }));
    },
    // back to the opening title (the current phrase, if any, is left)
    toGames() { this.scrollClose(); this.status = 'ready'; this.showSplash(); },

    /* the opening title: one tap lets the browser play sound, so the instructions can then be spoken */
    showSplash() {
      SS.Audio.stopMusic();            // no music on the Phrase Islands title (it starts again with a game)
      this.scrollOpen();
      $('#modal').classList.add('splash');
      // Phrase Islands: the title, then a choice of game (each opens its own home)
      const row = (word, off) => word.split('').map((ch, i) =>
        `<span class="tile" style="--i:${i + off};background:${SS.Board.landShade((i + off) * 3 + 7, 41)}">${ch}</span>`).join('');
      this.scrollAdd(`
        <div class="title-tiles fig-row">${row('PHRASE', 0)}</div>
        <div class="title-tiles fig-row">${row('ISLANDS', 6)}</div>
        <p class="tagline">Phrases hidden in islands of letters: trace them before the tide takes the shore.</p>
        <div class="game-pick">
          ${['eng', 'fr', 'de', 'es', 'it'].map(g => `<button class="btn game-btn lang" data-game="${g}">${this.flagHTML(g)}
            <span><b>${SS.LANGS[g].name}</b><small>${SS.LANGS[g].lang} sayings</small></span></button>`).join('')}
          <button class="btn game-btn wide" data-game="en"><span class="tile jewel mini"><i class="fa-solid fa-staff-snake"></i></span>
            <span><b>Snakespeare</b><small>Shakespeare's quotes</small></span></button>
        </div>`);
      // full screen: a small button at the top right, off the scroll (shown only on the title screen)
      const sfs = $('#splashFs');
      if (sfs) { sfs.hidden = !this.fsOK; sfs.onclick = () => this.toggleFullscreen(); }
      $('.sheet-inner').querySelectorAll('[data-game]').forEach(b => {
        b.addEventListener('click', () => {
          // full screen is the standard: choosing a game switches to it where the phone allows (not iPhone Safari)
          if (this.fsOK && !(document.fullscreenElement || document.webkitFullscreenElement)) { try { this.toggleFullscreen(); } catch (e) {} }
          SS.Audio.unlock(); this.bard.unlock(); this.stopDemo();
          const g = b.dataset.game;
          g === 'fr' ? this.showFrHome() : SS.LANGS[g] ? this.showLangHome(g) : this.showHome();
        }, { once: true });
      });
      this.startDemo();
      this.fitSplash();
    },

    showPlayChooser() {
      $('.sheet-inner').innerHTML = '';
      const btn = (name, count, cls = '') => `<button class="btn ${cls}" data-play="${esc(name)}">${esc(name === 'all' ? 'All plays' : name)}<small>${count} quote${count > 1 ? 's' : ''}</small></button>`;
      const plays = [...this.plays].sort((a, b) => b.count - a.count);
      this.scrollAdd(`
        <p class="lead"><b>Quote Practice</b>: no glass, no ducats. Which play wilt thou study?</p>
        <div class="plays">${btn('all', this.phrases.length, 'all primary')}${plays.map(p => btn(p.name, p.count)).join('')}</div>
        <div class="icon-row">${this.iconBtn('back', 'fa-arrow-left', 'Back')}</div>`);
      this.armIcons($('.sheet-inner'), { back: { act: () => this.showHome({ resumable: false }) } });
      $('.sheet-inner').querySelectorAll('[data-play]').forEach(b => b.addEventListener('click', () => this.begin('practice', b.dataset.play), { once: true }));
    },

    async begin(mode, play) {
      this.settings.mode = mode;
      if (mode === 'practice') this.settings.play = play || 'all';
      if (mode === 'french') {                           // play = { frMode, frPractice, sayLang }
        const pl = Object.assign({ sayLang: 'fr' }, play || {});
        this.switchLang(pl.sayLang); Object.assign(this.settings, pl); this.settings.game = pl.sayLang;
        this.frBatch = []; this.frRepeated = false;      // a fresh round of 8
      }
      this.loadPurse(); this.updateHUD(true);
      this.saveSettings(); this.refreshMenu();
      if (this.settings.music) SS.Audio.setMusic(true);
      this.refreshSound();
      $('.sheet-inner').querySelectorAll('button').forEach(b => (b.disabled = true));
      const w = mode === 'french' ? { text: this.L().go } : line('welcome', 0);
      this.scrollAdd(`<p class="retort">${esc(w.text)}</p>`);
      await Promise.all([mode === 'french' ? this.frSay([this.L().go]) : this.bard.say(w.key), wait(1100)]);
      $('#modal').className = '';
      this.phrase = null;
      this.newPuzzle();
      this.startPlaying();
    },

    /* ---------- end-of-game scroll: retort first, then (unrolled) the question and explanation ---------- */
    showResult(won) {
      if (this.french) return this.showFrenchResult(won);
      const p = this.phrase;
      const rid = this.resultId = (this.resultId || 0) + 1;
      this.scrollOpen();
      document.body.classList.add('quiz-open');   // the bar stays in view and working over the result scroll
      const where = `${esc(p.scene || '')}${p.speaker ? ` · ${esc(p.speaker)}` : ''}`;
      const explainHTML = verdict => `
        ${verdict || ''}
        <p class="where">${esc(p.play)}${where ? ' · ' + where : ''}</p>
        <p class="context">${esc(p.explanation || '')}</p>
        <div class="icon-row">
          ${this.passageFor(p) ? this.iconBtn('read', 'fa-book-open', 'Read the scene') : ''}
          ${this.iconBtn('home', 'fa-house', 'Home')}
          ${this.iconBtn('next', 'fa-forward', 'Next phrase', 'primary beckon')}
        </div>`;
      let leaving = false;
      const next = () => { if (!leaving) { leaving = true; this.nextPhrase(); } };
      const wireNext = part => {
        this.armIcons(part, {
          read: { tip: 'Tap again to read the lines around this quote in the play.', act: b => {
            b.disabled = true;
            const pp = this.scrollAdd(this.passageHTML(p));
            this.armIcons(pp, { next: { act: next } });
          } },
          home: { tip: 'Tap again to go back to the start.', act: () => { leaving = true; this.goHome(); } },
          next: { act: next }                                  // the main way on: no second tap needed
        });
      };
      /* a two-way question; on answering, the explanation unrolls */
      const ask = (q, options, answer, onRight) => this.scrollAdd(`
        <p class="ask">${esc(q.text)}</p>
        <div class="choices">${options.map(o => `<button class="btn" data-opt="${esc(o)}">${esc(o)}</button>`).join('')}</div>`,
      { auto: false, onReveal: part => {
        let answered = false;
        // the question is spoken once the quote and retort have been, after a short pause
        if (SPEAK_CHATTER) (this.speech || Promise.resolve(false)).then(sp => sp ? wait(QUESTION_PAUSE) : null)
          .then(() => { if (!answered && rid === this.resultId) this.bard.say(q.key); });
        part.querySelectorAll('[data-opt]').forEach(b => b.addEventListener('click', () => {
          answered = true;
          const right = b.dataset.opt === answer;
          part.querySelectorAll('[data-opt]').forEach(x => { x.disabled = true; if (x.dataset.opt === answer) x.classList.add('right'); });
          if (!right) b.classList.add('wrong');
          if (right && onRight) onRight(b);
          const v = line(right ? 'right' : 'wrong');
          const bonus = right && onRight ? ` +${QUIZ_BONUS} ducat` : '';
          wireNext(this.scrollAdd(explainHTML(`<p class="verdict ${right ? 'ok' : 'no'}">${esc(v.text)}${bonus}</p>`)));
          if (SPEAK_CHATTER) this.bard.say(v.key);
        }, { once: true }));
      } });

      if (!won) {
        const t = line('reveal');
        this.scrollAdd(`
          <div class="score-line lost"><span class="plus">0</span> ducats <small>The tide came in · purse ${this.total.toLocaleString()}</small></div>
          <p class="quote">“${esc(p.phrase)}”</p>
          <p class="retort">${esc(t.text)}</p>`);
        this.speech = this.bard.sayAll(SPEAK_CHATTER ? [t.key, 'quote-' + p.Id] : ['quote-' + p.Id], 80);
        this.scrollAdd(explainHTML(), { auto: false, onReveal: wireNext });
        return;
      }

      const pr = this.praise();
      const promo = this.promoted ? `<div class="promo">
          <div class="promo-crown"><i class="fa-solid fa-crown"></i></div>
          <p class="promo-title">Promoted!</p>
          <p class="promo-rank">Thou art now <b>${esc(RANKS[this.promoted - 1])}</b> · level ${this.promoted}</p>
          ${PROMO_NOTES[this.promoted] ? `<p class="promo-note"><i class="fa-solid fa-circle-info"></i> ${esc(PROMO_NOTES[this.promoted])}</p>` : ''}
        </div>` : '';
      if (this.promoted) this.celebrate();
      const score = this.practice
        ? `<p class="practice-time">Traced in ${Math.round(this.elapsed)} seconds</p>`
        : this.tutorial ? `<p class="practice-time">Thy first line, traced! From the next, the glass runneth and ducats are won.</p>`
        : `<div class="score-line"><span class="plus">+${this.points}</span> ducat${this.points === 1 ? '' : 's'}
            <small>${this.overtime ? 'untimed' : this.elapsed.toFixed(1) + ' s'}${this.hintsUsed ? ` · ${this.hintsUsed} hint${this.hintsUsed > 1 ? 's' : ''}` : ''}${this.bonusNote()} · purse ${this.total.toLocaleString()}</small></div>`;
      const voiceHeard = this.settings.voice && !this.settings.mute;
      this.scrollAdd(`
        ${promo}
        <p class="praise">${esc(pr.text)}</p>
        ${score}
        <p class="quote">“${esc(p.phrase)}”</p>
        <p class="retort" ${voiceHeard ? 'hidden' : ''}>${esc(p.retort || '')}</p>`);
      this.speech = this.bard.sayAll(SPEAK_CHATTER
        ? [pr.key, 'quote-' + p.Id, 'retort-' + p.Id, this.promoted ? line('promoted', 0).key : null]
        : ['quote-' + p.Id, 'retort-' + p.Id], 0);
      // with the voice on, the retort is heard, not read; if its clip didn't play, the words appear after all
      if (voiceHeard) this.speech.then(() => {
        if (rid !== this.resultId || this.bard.heard['retort-' + p.Id]) return;
        const r = $('.sheet-inner .retort[hidden]'); if (r) { r.hidden = false; this.fit(); }
      });
      // the question unrolls by itself once he has spoken, or straight away when there is no voice (the arrow still works sooner)
      this.speech.then(() => { if (!this.promoted && rid === this.resultId && this.pending.length && $('#modal').classList.contains('open')) this.scrollNext(); });

      // a wrong answer must be someone else: not the same person under another title ("Richard, Duke of
      // Gloucester" and "King Richard III" are one man), so names sharing a word are left out
      const words = n => new Set(String(n).toLowerCase().split(/[^a-z]+/).filter(w => w.length > 2 && !['king', 'queen', 'duke', 'lord', 'lady', 'the', 'and', 'prince', 'earl', 'sir'].includes(w)));
      const mine = words(p.speaker);
      const other = n => n !== p.speaker && ![...words(n)].some(w => mine.has(w));
      const same = [...new Set(this.phrases.filter(x => x.play === p.play && other(x.speaker)).map(x => x.speaker))];
      const pool = same.length ? same : [...new Set(this.phrases.map(x => x.speaker).filter(other))];
      const whoOptions = () => SS.shuffle([p.speaker, pool[pickI(pool)]]);
      if (this.practice) { ask(line('who'), whoOptions(), p.speaker, null); return; }   // just for fun
      // Bard's Challenge (+1 ducat): which of two plays? But if the line or retort names someone from the play,
      // that would be too easy, so ask who said it instead.
      if (givesAwayPlay(p)) { ask(line('who'), whoOptions(), p.speaker, b => this.bonusCoin(b)); return; }
      const others = [...new Set([...PLAY_POOL, ...this.plays.map(x => x.name)])].filter(n => n !== p.play);
      ask(line('question'), SS.shuffle([p.play, others[pickI(others)]]), p.play, b => this.bonusCoin(b));
    },

    /* the lines around the quote, from the play itself */
    passageFor(p) { return (window.SS_PASSAGES || {})[String(p.Id)]; },
    passageHTML(p) {
      const blocks = this.passageFor(p) || [];
      const name = s => s.toLowerCase().replace(/(^|[\s(-])([a-z])/g, (m, a, b) => a + b.toUpperCase());
      const body = blocks.map(b => {
        const lines = b.lines.map((l, i) => {
          const hi = b.hi && i >= b.hi[0] && i <= b.hi[1];
          return `<span class="pl${hi ? ' hi' : ''}">${esc(l)}</span>`;
        }).join('');
        return `<div class="speech"><span class="spk">${esc(name(b.speaker || ''))}</span>${b.cutTop ? '<span class="pl cut">…</span>' : ''}${lines}${b.cutBottom ? '<span class="pl cut">…</span>' : ''}</div>`;
      }).join('');
      return `
        <p class="where">${esc(p.play)} · ${esc(p.scene || '')}</p>
        <div class="passage">${body}</div>
        <div class="icon-row">
          ${p.link ? `<a class="btn icon tool" href="${esc(p.link)}" target="_blank" rel="noopener" aria-label="The whole scene, online" title="The whole scene, online"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}
          ${this.iconBtn('next', 'fa-forward', 'Next phrase', 'primary beckon')}
        </div>
        <p class="small-note">Text: The Complete Works, MIT (public domain). Spellings may differ slightly from your edition.</p>`;
    },

    praise() {
      const g = this.overtime ? 'overtime' : this.elapsed < FULL_MARKS_TIME ? 'swift' : this.elapsed < this.timeLimit * 0.75 ? 'good' : 'slow';
      const i = pickI(PRAISE[g]);
      return { text: PRAISE[g][i], key: `praise-${g}-${i + 1}` };
    },

    /* the bonus ducat flies from the answer to the purse (the bar lifts above the scroll for a moment) */
    bonusCoin(fromEl) {
      this.total += QUIZ_BONUS; this.saveTotal();
      this.counting = true;
      const hud = $('#hud'); hud.classList.add('lifted');
      const src = document.createElement('div'); src.className = 'coin-src';
      const r = fromEl.getBoundingClientRect();
      src.style.left = (r.left + r.width / 2 - 11) + 'px'; src.style.top = (r.top + 4) + 'px';
      document.body.appendChild(src);
      this.flyCoins([src], $('#total'), this.total - QUIZ_BONUS).then(() => {
        src.remove(); this.counting = false; this.updateHUD(true);
        setTimeout(() => hud.classList.remove('lifted'), 700);
      });
    },

    nextPhrase() {
      this.bard.stop();
      $('#modal').className = '';
      document.body.classList.remove('quiz-open');
      this.newPuzzle();
      this.startPlaying();
    }
  };

  SS.Game = Game;
  SS.LINES = LINES;
  SS.RANKS = RANKS;
  window.addEventListener('DOMContentLoaded', () => Game.init());

  /* the app: catch the browser's install offer for the home scroll's "Get the app" button, and register the
     service worker that keeps the game working offline (only on the hosted site, not from disk) */
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); SS.installPrompt = e;
    const tools = document.querySelector('.home-tools');
    if (tools && !tools.querySelector('[data-tool="install"]')) {
      const b = document.createElement('button');
      b.className = 'btn icon tool'; b.dataset.tool = 'install'; b.title = 'Get the app'; b.setAttribute('aria-label', 'Get the app');
      b.innerHTML = '<i class="fa-solid fa-download"></i>';
      b.addEventListener('click', () => SS.Game.install());
      tools.insertBefore(b, tools.querySelector('[data-tool="fs"]'));
    }
  });
  window.addEventListener('appinstalled', () => { SS.installPrompt = null; document.querySelectorAll('[data-tool="install"]').forEach(b => b.remove()); });
  if ('serviceWorker' in navigator && /^https?:/.test(location.protocol) && window.top === window) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
})();

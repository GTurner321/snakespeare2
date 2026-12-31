/* ==========================================================================
   SNAKESPEARE — bard.js
   Shakespeare's portrait in an ornate gilt frame, and his voice.

   VOICE: recorded clips only. If assets/voice/<key>.mp3 exists it is played
   (the retort for each quote and a few short prompts, listed with their file
   names in assets/voice/lines.csv); if it does not, he stays silent.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  let voiceOn = true;
  // a moment of silence (a tiny wav) to wake the audio player on the first tap
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

  /* ---------- ornate frame (SVG over the portrait) ---------- */
  const CURL = 'M0 0c7-9 20-9 22 2c2 8-8 13-13 7c-3-4 1-9 5-6';
  const FRAME = `
  <svg class="frame-svg" viewBox="0 0 220 270" aria-hidden="true">
    <defs>
      <linearGradient id="gilt" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f7e08a"/><stop offset=".25" stop-color="#c99a2e"/>
        <stop offset=".5" stop-color="#fff0b0"/><stop offset=".75" stop-color="#b0811f"/><stop offset="1" stop-color="#f1d273"/>
      </linearGradient>
      <radialGradient id="boss" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#d4a73a"/><stop offset="1" stop-color="#7d5a12"/></radialGradient>
      <symbol id="curl" viewBox="-2 -12 28 26" overflow="visible"><path d="${CURL}" fill="none" stroke="#7d5a12" stroke-width="2.6" stroke-linecap="round"/><path d="${CURL}" fill="none" stroke="#fff3c0" stroke-width="1" stroke-linecap="round" opacity=".7"/></symbol>
      <symbol id="rose" viewBox="-12 -12 24 24" overflow="visible">
        <g fill="url(#boss)" stroke="#7d5a12" stroke-width=".8">
          ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="0" cy="-6.5" rx="3" ry="5" transform="rotate(${a})"/>`).join('')}
          <circle r="4.2"/>
        </g>
      </symbol>
    </defs>
    <!-- band with a window cut out -->
    <path fill="url(#gilt)" fill-rule="evenodd" d="M10 22H210V262H10Z M34 46V238H186V46Z"/>
    <rect x="14" y="26" width="192" height="232" fill="none" stroke="#7d5a12" stroke-width="1.6"/>
    <rect x="30" y="42" width="160" height="200" fill="none" stroke="#7d5a12" stroke-width="2"/>
    <rect x="32.5" y="44.5" width="155" height="195" fill="none" stroke="#fff3c0" stroke-width=".8" opacity=".8"/>
    <!-- bead moulding -->
    ${Array.from({ length: 15 }, (_, i) => `<circle cx="${40 + i * 10}" cy="34" r="1.6" fill="#8a6418"/><circle cx="${40 + i * 10}" cy="250" r="1.6" fill="#8a6418"/>`).join('')}
    ${Array.from({ length: 19 }, (_, i) => `<circle cx="22" cy="${50 + i * 10}" r="1.6" fill="#8a6418"/><circle cx="198" cy="${50 + i * 10}" r="1.6" fill="#8a6418"/>`).join('')}
    <!-- corner rosettes -->
    <use href="#rose" x="10" y="22" width="24" height="24"/><use href="#rose" x="186" y="22" width="24" height="24"/>
    <use href="#rose" x="10" y="238" width="24" height="24"/><use href="#rose" x="186" y="238" width="24" height="24"/>
    <!-- side swirls -->
    <use href="#curl" x="6" y="130" width="28" height="26" transform="rotate(-90 20 143)"/>
    <use href="#curl" x="186" y="130" width="28" height="26" transform="rotate(90 200 143) scale(1)"/>
    <!-- crest on top: mirrored scrolls round a shell -->
    <g transform="translate(110 22)">
      <path d="M-34 0C-30-12-16-16-8-10C-4-18 4-18 8-10C16-16 30-12 34 0Z" fill="url(#gilt)" stroke="#7d5a12" stroke-width="1.4"/>
      ${[-8, -4, 0, 4, 8].map(x => `<path d="M0 -2L${x * 1.6} -15" stroke="#7d5a12" stroke-width="1"/>`).join('')}
      <use href="#curl" x="-56" y="-12" width="28" height="26"/>
      <use href="#curl" x="28" y="-12" width="28" height="26" transform="scale(-1 1) translate(-84 0)"/>
    </g>
    <!-- name plaque -->
    <g transform="translate(110 250)">
      <rect x="-62" y="-9" width="124" height="18" rx="3" fill="url(#gilt)" stroke="#7d5a12" stroke-width="1.2"/>
      <text x="0" y="3.6" text-anchor="middle" textLength="108" lengthAdjust="spacingAndGlyphs" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="9.5" fill="#4d3507">W. SHAKESPEARE</text>
    </g>
  </svg>`;

  class Bard {
    constructor(container, src) {
      this.el = document.createElement('div');
      this.el.className = 'portrait-wrap';
      this.el.innerHTML = `<div class="portrait"><div class="window"><img src="${src}" alt="William Shakespeare"></div>${FRAME}</div>`;
      container.appendChild(this.el);
      this.token = 0;
      this.clip = null;
    }

    setSpeaking(on) { this.el.classList.toggle('speaking', on); SS.Audio && SS.Audio.duck(on); }

    /* say(key): play assets/voice/<key>.mp3 if it exists. Resolves true if it was heard to the end,
       false if missing, blocked, switched off or interrupted. */
    say(key, onStart) { return this.sayAll([key], 120, onStart); }

    /* sayAll(keys, gap): several clips one after another with a short breath between; anything new interrupts it */
    async sayAll(keys, gap = 120, onStart) {
      const my = ++this.token;
      this.cancel();
      this.heard = {};                        // which clips were actually played, by key
      this.onStart = onStart || null;
      let spoke = false;
      for (let i = 0; i < keys.length; i++) {
        if (my !== this.token || !voiceOn) break;
        if (!keys[i]) continue;
        if (spoke && gap) { await new Promise(r => setTimeout(r, gap)); if (my !== this.token) break; }
        if (await this.play(keys[i], my)) { spoke = true; this.heard[keys[i]] = true; }
      }
      if (my === this.token) this.setSpeaking(false);
      return spoke && my === this.token;
    }

    /* One audio player is used for every clip. Phones only let a page play sound from a player that was
       first started by a tap, so unlock() (called from the Enter button) wakes it; after that every clip
       plays through it. A clip that is still downloading gets up to 8 seconds to start. */
    player() {
      if (!this._player) { this._player = new Audio(); this._player.preload = 'auto'; }
      return this._player;
    }
    unlock() {
      const a = this.player();
      a.src = SILENCE; a.muted = true;
      a.play().then(() => { a.pause(); a.muted = false; }).catch(() => { a.muted = false; });
    }
    /* fetch clips ahead of time (the quote and retort, as a phrase starts) so they play without a wait */
    preload(keys) {
      if (!voiceOn || !/^https?:/.test(location.protocol)) return;
      keys.forEach(k => { if (k) fetch('assets/voice/' + k + '.mp3').catch(() => {}); });
    }

    play(key, my) {
      // Shakespeare's recorded clip; if it isn't there (or won't load), the device's English voice says the line instead
      if (!RECORDED) return this.playTTS(key, my);
      const fallback = () => this.playTTS(key, my);
      return new Promise(res => {
        const a = this.player();
        a.pause(); a.muted = false;
        a.src = 'assets/voice/' + key + '.mp3';
        this.clip = a;
        let started = false, done = false, onTime = () => {};
        const off = () => { a.removeEventListener('ended', onEnd); a.removeEventListener('error', onErr); a.removeEventListener('timeupdate', onTime); };
        const end = ok => { if (done) return; done = true; off(); if (this.finish === end) this.finish = null; res(ok); };
        const toTTS = () => { if (done) return; done = true; off(); a.pause(); if (this.finish === end) this.finish = null; fallback().then(res); };
        const onEnd = () => end(true), onErr = () => (started ? end(false) : toTTS());
        this.finish = end;
        a.addEventListener('ended', onEnd);
        a.addEventListener('error', onErr);
        a.play().then(() => {
          started = true;
          if (my === this.token) { this.setSpeaking(true); if (this.onStart) { this.onStart(); this.onStart = null; } }
        }).catch(() => toTTS());
        // clips end with a little silence: move on to the next one just before it, so lines follow closely
        onTime = () => { if (a.duration && a.duration - a.currentTime < 0.22) { a.removeEventListener('timeupdate', onTime); end(true); } };
        a.addEventListener('timeupdate', onTime);
        setTimeout(() => { if (!started && !done) toTTS(); }, 8000);
      });
    }

    /* one line in the device's voice: a man's voice (British where there is one), normal speed, slightly deeper */
    playTTS(key, my) {
      const synth = window.speechSynthesis, text = this.textOf && this.textOf(key);
      if (!synth || !text) return Promise.resolve(false);
      return new Promise(res => {
        const u = new SpeechSynthesisUtterance(text), voice = pickMale();
        u.lang = 'en-GB'; if (voice) u.voice = voice;
        // a known man's voice: just a touch deeper. A phone that offers only one unnamed voice (a Pixel, say, whose
        // Google voice is a woman's unless changed in the phone's settings) gets a much deeper pitch instead.
        u.rate = BARD_RATE; u.pitch = voice && voice._male ? BARD_PITCH : BARD_PITCH_DEEP;
        let done = false; const end = ok => { if (done) return; done = true; if (this.finish === end) this.finish = null; res(ok); };
        this.finish = end;
        u.onstart = () => { if (my === this.token) { this.setSpeaking(true); if (this.onStart) { this.onStart(); this.onStart = null; } } };
        u.onend = () => end(true); u.onerror = () => end(false);
        synth.speak(u);
      });
    }

    cancel() {
      if (this.clip) { this.clip.pause(); this.clip = null; }
      if (this.finish) this.finish(false);
      if (window.speechSynthesis) speechSynthesis.cancel();
    }
    stop() { this.token++; this.cancel(); this.setSpeaking(false); }

    /* whose portrait hangs in the frame: Shakespeare, or La Fontaine for Baguettelle */
    setPersona(p) {
      if (this.persona === p.name) return;
      this.persona = p.name;
      const img = this.el.querySelector('.window img');
      img.src = p.src; img.alt = p.alt; img.style.left = (p.left || -30) + 'px';
      const t = this.el.querySelector('.frame-svg text'); if (t) t.textContent = p.plaque;
    }

    /* speak with the device's own voice (no recordings): Baguettelle's lines, in a woman's voice.
       lines: [text, ...] or [[text, lang], ...] (a scene can be read in English); resolves when done,
       interrupted, or when there is no such voice. */
    speakTTS(lines, lang = 'fr-FR') {
      const my = ++this.token;
      this.cancel();
      const synth = window.speechSynthesis;
      if (!voiceOn || !synth || !lines.length) return Promise.resolve(false);
      return new Promise(res => {
        let i = 0;
        const next = () => {
          if (my !== this.token || i >= lines.length) { if (my === this.token) this.setSpeaking(false); return res(i > 0); }
          const item = lines[i++], text = Array.isArray(item) ? item[0] : item, lg = Array.isArray(item) ? item[1] : lang;
          const u = new SpeechSynthesisUtterance(text), voice = pickVoice(lg);
          u.lang = lg; if (voice) u.voice = voice; u.rate = lg.startsWith('fr') ? 0.92 : 0.98;
          u.onstart = () => { if (my === this.token) this.setSpeaking(true); };
          u.onend = u.onerror = () => setTimeout(next, 150);
          synth.speak(u);
        };
        next();
      });
    }
  }

  /* the best woman's voice on this device for the language: the natural ones first (Apple, Google,
     Microsoft), then any of that language. French for Madame; English (British first) for a scene in English. */
  const WOMEN = {
    fr: ['Amélie', 'Amelie', 'Audrey', 'Aurélie', 'Aurelie', 'Marie', 'Julie', 'Denise', 'Eloise', 'Vivienne', 'Google français', 'Thomas'],
    de: ['Anna', 'Petra', 'Helena', 'Katja', 'Marlene', 'Vicki', 'Google Deutsch'],
    es: ['Mónica', 'Monica', 'Paulina', 'Helena', 'Laura', 'Elvira', 'Lucia', 'Google español'],
    it: ['Alice', 'Federica', 'Elsa', 'Isabella', 'Paola', 'Google italiano'],
    en: ['Serena', 'Kate', 'Stephanie', 'Martha', 'Google UK English Female', 'Libby', 'Sonia', 'Hazel', 'Susan', 'Maisie', 'Fiona', 'Moira', 'Karen', 'Samantha', 'Zira']
  };
  // Shakespeare's voice: a man's voice at normal speed, a little deeper than usual; British men first, then any English man
  const RECORDED = true;                   // Shakespeare's recorded clips (assets/voice/*.mp3); any clip missing falls back to the device voice
  const BARD_RATE = 1, BARD_PITCH = 0.85, BARD_PITCH_DEEP = 0.62;
  const MEN = { en: ['Daniel', 'Arthur', 'Oliver', 'Google UK English Male', 'Ryan', 'George', 'Thomas', 'Alfie', 'Malcolm', 'Gordon',
    'gb-x-rjs', 'gb-x-gbb', 'gb-x-gbd', 'Aaron', 'Fred', 'Alex', 'Tom', 'Evan', 'Nathan', 'Rishi', 'Lee', 'David', 'Mark', 'Guy', 'Christopher', 'Eric', 'Brian',
    'us-x-iol', 'us-x-iom', 'us-x-tpd'] };
  const FEMALE = /female|woman|serena|kate|stephanie|martha|libby|sonia|hazel|susan|maisie|fiona|moira|karen|samantha|zira|victoria|allison|ava|tessa|veena|catherine|jenny|aria|natasha|gb-x-gba|gb-x-gbc|gb-x-gbg|us-x-sfg|us-x-tpc|us-x-tpf|us-x-iob|us-x-iog/i;
  function pickMale() {
    const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
    const lg = v => (v.lang || '').toLowerCase().replace('_', '-');
    const gb = vs.filter(v => lg(v) === 'en-gb'), en = vs.filter(v => lg(v).startsWith('en'));
    const male = v => { try { v._male = true; } catch (e) {} return v; };
    for (const pool of [gb, en]) for (const n of MEN.en) { const v = pool.find(x => x.name.includes(n) || (x.voiceURI || '').includes(n)); if (v) return male(v); }
    for (const pool of [gb, en]) { const v = pool.find(x => /\bmale\b/i.test(x.name) && !FEMALE.test(x.name)); if (v) return male(v); }
    return gb.find(x => !FEMALE.test(x.name)) || en.find(x => !FEMALE.test(x.name)) || gb[0] || en[0] || null;
  }
  function pickVoice(lang, names = WOMEN) {
    const vs = (window.speechSynthesis && speechSynthesis.getVoices()) || [];
    const pre = lang.slice(0, 2).toLowerCase();
    const ok = vs.filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(pre));
    const exact = ok.filter(v => (v.lang || '').toLowerCase().replace('_', '-') === lang.toLowerCase());
    for (const pool of [exact, ok]) for (const n of names[pre] || []) { const v = pool.find(x => x.name.includes(n)); if (v) return v; }
    return exact[0] || ok[0] || null;
  }
  if (window.speechSynthesis) speechSynthesis.getVoices();   // some browsers load the list lazily

  SS.Bard = Bard;
  SS.setVoice = on => { voiceOn = on; };
})();

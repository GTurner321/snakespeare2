/* ==========================================================================
   SNAKESPEARE — bard.js
   Shakespeare's portrait in an ornate gilt frame, and his voice.

   VOICE: if a recorded clip exists at assets/voice/<key>.mp3 it is played;
   otherwise the browser's built-in English voice is used, slowed and lowered
   to sound older. (Browser voices cannot do regional accents — for a West
   Country sea-dog, record the lines listed in assets/voice/lines.csv.)
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const synth = window.speechSynthesis;
  let voice = null, voiceOn = true;

  // prefer a British male voice; pitch/rate do the "old salt" work
  const PREFERRED = [/Google UK English Male/i, /Daniel/i, /Arthur/i, /Oliver/i, /Ryan/i, /Thomas/i, /George/i, /UK English Male/i, /Malcolm/i, /Harry/i];
  function pickVoice() {
    if (!synth) return;
    const vs = synth.getVoices();
    if (!vs.length) return;
    const gb = vs.filter(v => /en[-_]GB/i.test(v.lang));
    for (const re of PREFERRED) {
      const v = gb.find(v => re.test(v.name)) || vs.find(v => re.test(v.name) && /en/i.test(v.lang));
      if (v) { voice = v; return; }
    }
    voice = gb.find(v => !/female|woman|Serena|Kate|Martha|Libby|Sonia|Hazel|Susan|Fiona|Maisie/i.test(v.name)) || gb[0] || null;
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }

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
      <rect x="-48" y="-9" width="96" height="18" rx="3" fill="url(#gilt)" stroke="#7d5a12" stroke-width="1.2"/>
      <text y="4" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-weight="700" font-size="9.5" letter-spacing="1.6" fill="#4d3507">W. SHAKESPEARE</text>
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

    /* say(text, key): play assets/voice/<key>.mp3 if it exists, else speak with the browser voice */
    say(text, key) {
      const my = ++this.token;
      this.cancel();
      if (!voiceOn) return Promise.resolve();
      this.setSpeaking(true);
      const end = () => { if (my === this.token) this.setSpeaking(false); };
      return this.playClip(key, my).then(played => played ? null : this.tts(text, my)).then(end, end);
    }

    playClip(key, my) {
      if (!key) return Promise.resolve(false);
      return new Promise(res => {
        const a = new Audio('assets/voice/' + key + '.mp3');
        this.clip = a;
        let started = false;
        a.addEventListener('ended', () => res(true));
        a.addEventListener('error', () => res(started));
        a.play().then(() => { started = true; }).catch(() => res(false));
        setTimeout(() => { if (!started && my === this.token) { a.pause(); res(false); } }, 1500);
      });
    }

    tts(text, my) {
      if (!synth) return Promise.resolve();
      const words = text.split(/\s+/).length;
      const estimate = 1200 + words * 480;
      return new Promise(res => {
        const parts = text.replace(/—/g, ', ').match(/[^.!?;]+[.!?;]*/g) || [text];
        let i = 0, finished = false;
        const t0 = Date.now(), minTime = 500 + words * 260;
        const finish = () => {
          if (finished) return; finished = true; clearTimeout(guard);
          setTimeout(res, Math.max(0, minTime - (Date.now() - t0)));
        };
        const guard = setTimeout(finish, estimate * 1.6 + 3000);
        const next = () => {
          if (my !== this.token || i >= parts.length) return finish();
          const u = new SpeechSynthesisUtterance(parts[i++].trim());
          if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
          u.rate = 0.78; u.pitch = 0.62; u.volume = 1;   // slower and older-sounding
          u.onend = next; u.onerror = next;
          synth.speak(u);
        };
        next();
      });
    }

    cancel() {
      if (synth) synth.cancel();
      if (this.clip) { this.clip.pause(); this.clip = null; }
    }
    stop() { this.token++; this.cancel(); this.setSpeaking(false); }
  }

  SS.Bard = Bard;
  SS.setVoice = on => { voiceOn = on; if (!on && synth) synth.cancel(); };
  SS.voiceAvailable = !!synth;
})();

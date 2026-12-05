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
    say(key) { return this.sayAll([key]); }

    /* sayAll(keys, gap): several clips one after another with a short breath between; anything new interrupts it */
    async sayAll(keys, gap = 350) {
      const my = ++this.token;
      this.cancel();
      let spoke = false;
      for (let i = 0; i < keys.length; i++) {
        if (my !== this.token || !voiceOn) break;
        if (!keys[i]) continue;
        if (spoke && gap) { await new Promise(r => setTimeout(r, gap)); if (my !== this.token) break; }
        if (await this.play(keys[i], my)) spoke = true;
      }
      if (my === this.token) this.setSpeaking(false);
      return spoke && my === this.token;
    }

    play(key, my) {
      return new Promise(res => {
        const a = new Audio('assets/voice/' + key + '.mp3');
        this.clip = a;
        let started = false, done = false;
        const end = ok => { if (done) return; done = true; if (this.finish === end) this.finish = null; res(ok); };
        this.finish = end;
        a.addEventListener('ended', () => end(true));
        a.addEventListener('error', () => end(false));
        a.play().then(() => { started = true; if (my === this.token) this.setSpeaking(true); }).catch(() => end(false));
        setTimeout(() => { if (!started) { a.pause(); end(false); } }, 2000);
      });
    }

    cancel() {
      if (this.clip) { this.clip.pause(); this.clip = null; }
      if (this.finish) this.finish(false);
    }
    stop() { this.token++; this.cancel(); this.setSpeaking(false); }
  }

  SS.Bard = Bard;
  SS.setVoice = on => { voiceOn = on; };
})();

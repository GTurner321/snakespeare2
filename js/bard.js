/* ==========================================================================
   SNAKESPEARE — bard.js
   The talking Shakespeare: the portrait is split at the mouth line; while he
   speaks the top of his head flaps open (Terrance-and-Phillip style) and the
   whole head wobbles side to side. Speech uses the browser's built-in voices,
   preferring a British English (en-GB) voice.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const synth = window.speechSynthesis;
  let voice = null, voiceOn = true;

  // preferred "posh" British voices across macOS / iOS / Windows / Chrome / Edge
  const PREFERRED = [/Daniel/i, /Arthur/i, /Oliver/i, /Ryan.*Natural/i, /Thomas.*Natural/i, /Google UK English Male/i,
                     /Microsoft George/i, /Microsoft Ryan/i, /UK English Male/i, /Malcolm/i, /Harry/i];
  function pickVoice() {
    if (!synth) return;
    const vs = synth.getVoices();
    if (!vs.length) return;
    const gb = vs.filter(v => /en[-_]GB/i.test(v.lang));
    for (const re of PREFERRED) {
      const v = gb.find(v => re.test(v.name)) || vs.find(v => re.test(v.name) && /en/i.test(v.lang));
      if (v) { voice = v; return; }
    }
    voice = gb.find(v => !/female|woman|Serena|Kate|Martha|Libby|Sonia|Hazel|Susan|Fiona/i.test(v.name)) || gb[0] || null;
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }

  /* ---------- DOM ---------- */
  function build(src) {
    const el = document.createElement('div');
    el.className = 'bard';
    el.innerHTML = `
      <div class="bard-frame">
        <div class="bard-head">
          <img class="bard-jaw" alt="" src="${src}">
          <img class="bard-top" alt="William Shakespeare" src="${src}">
        </div>
      </div>`;
    return el;
  }

  class Bard {
    constructor(container, src) {
      this.el = build(src);
      container.appendChild(this.el);
      this.head = this.el.querySelector('.bard-head');
      this.top = this.el.querySelector('.bard-top');
      this.flapTimer = null;
      this.token = 0;
    }

    /* mouth flapping — irregular open/close like cut-out animation */
    startTalking() {
      this.el.classList.add('talking');
      const flap = () => {
        const open = !this.top.classList.contains('open');
        this.top.classList.toggle('open', open);
        if (open) this.top.style.setProperty('--gape', (5 + Math.random() * 7).toFixed(1) + 'deg');
        this.flapTimer = setTimeout(flap, open ? 110 + Math.random() * 110 : 70 + Math.random() * 120);
      };
      clearTimeout(this.flapTimer);
      flap();
    }
    stopTalking() {
      clearTimeout(this.flapTimer);
      this.top.classList.remove('open');
      this.el.classList.remove('talking');
    }

    /* speak text; resolves when finished (or cancelled) */
    say(text) {
      const my = ++this.token;
      this.cancelSpeech();
      this.startTalking();
      SS.Audio && SS.Audio.duck(true);
      const words = text.split(/\s+/).length;
      const estimate = 900 + words * 360;
      const done = () => {
        if (my !== this.token) return;
        this.stopTalking();
        SS.Audio && SS.Audio.duck(false);
      };

      if (!voiceOn || !synth) {
        return new Promise(res => setTimeout(() => { done(); res(); }, estimate));
      }
      return new Promise(res => {
        // Chrome cuts long utterances off, so speak sentence by sentence
        const parts = text.replace(/—/g, ', ').match(/[^.!?;]+[.!?;]*/g) || [text];
        let i = 0, finished = false;
        const t0 = Date.now(), minTime = 500 + words * 230; // never vanish instantly if a voice fails
        const finish = () => {
          if (finished) return; finished = true; clearTimeout(guard);
          const wait = Math.max(0, minTime - (Date.now() - t0));
          setTimeout(() => { done(); res(); }, wait);
        };
        const guard = setTimeout(finish, estimate * 1.6 + 3000);
        const next = () => {
          if (my !== this.token) return finish();
          if (i >= parts.length) return finish();
          const u = new SpeechSynthesisUtterance(parts[i++].trim());
          if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'en-GB';
          u.rate = 0.9; u.pitch = 0.82; u.volume = 1;
          u.onend = next; u.onerror = next;
          synth.speak(u);
        };
        next();
      });
    }

    cancelSpeech() { if (synth) synth.cancel(); }
    stop() { this.token++; this.cancelSpeech(); this.stopTalking(); SS.Audio && SS.Audio.duck(false); }
  }

  SS.Bard = Bard;
  SS.setVoice = on => { voiceOn = on; if (!on && synth) synth.cancel(); };
  SS.voiceAvailable = !!synth;
})();

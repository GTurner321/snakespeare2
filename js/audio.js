/* ==========================================================================
   SNAKESPEARE — audio.js
   Background music: "Greensleeves" (anon., 16th c.) played on a synthesised
   lute with a gentle bass, generated live with the Web Audio API — no audio
   files needed. Also small sound effects for correct/incorrect words.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  // [midi, beats] in 3/4.  null = rest.
  const PICKUP = [[69, 1]];
  const VERSE1 = [[72, 2], [74, 1], [76, 1.5], [77, .5], [76, 1], [74, 2], [71, 1], [67, 1.5], [69, .5], [71, 1],
                  [72, 2], [69, 1], [69, 1.5], [68, .5], [69, 1], [71, 2], [68, 1], [64, 2], [69, 1]];
  const VERSE2 = [[72, 2], [74, 1], [76, 1.5], [77, .5], [76, 1], [74, 2], [71, 1], [67, 1.5], [69, .5], [71, 1],
                  [72, 1.5], [71, .5], [69, 1], [68, 1.5], [66, .5], [68, 1], [69, 3], [69, 2], [null, 1]];
  const CHORUS1 = [[79, 3], [79, 1.5], [78, .5], [76, 1], [74, 2], [71, 1], [67, 1.5], [69, .5], [71, 1],
                   [72, 2], [69, 1], [69, 1.5], [68, .5], [69, 1], [71, 2], [68, 1], [64, 3]];
  const CHORUS2 = [[79, 3], [79, 1.5], [78, .5], [76, 1], [74, 2], [71, 1], [67, 1.5], [69, .5], [71, 1],
                   [72, 1.5], [71, .5], [69, 1], [68, 1.5], [66, .5], [68, 1], [69, 3], [69, 2], [69, 1]];
  // one bass root per bar (A2=45, C3=48, G2=43, E2=40)
  const A = 45, C = 48, G = 43, E = 40;
  const BASS = [A, C, G, E, A, A, E, E,   A, C, G, E, A, E, A, A,
                C, C, G, E, A, A, E, E,   C, C, G, E, A, E, A, A];
  const MELODY = [...VERSE1, ...VERSE2, ...CHORUS1, ...CHORUS2];
  const BEAT = 0.46; // seconds per crotchet

  let ctx = null, master = null, musicBus = null, sfxBus = null, reverb = null;
  let enabled = true, playing = false, timer = null;
  let events = [], loopLen = 0, idx = 0, loopStart = 0;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    // small hall reverb from generated noise
    reverb = ctx.createConvolver();
    const len = ctx.sampleRate * 1.8, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    reverb.buffer = buf;
    const wet = ctx.createGain(); wet.gain.value = 0.28;
    reverb.connect(wet).connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = 0.16;
    musicBus.connect(master); musicBus.connect(reverb);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.35;
    sfxBus.connect(master); sfxBus.connect(reverb);
    buildEvents();
    return ctx;
  }

  function buildEvents() {
    events = []; let t = 0;
    MELODY.forEach(([m, b]) => { if (m) events.push({ t, f: hz(m), dur: b, kind: 'mel' }); t += b; });
    loopLen = t;
    // bass: the loop starts on a downbeat, 3 beats per bar
    BASS.forEach((root, bar) => {
      events.push({ t: bar * 3, f: hz(root), dur: 2, kind: 'bass' });
      events.push({ t: bar * 3 + 2, f: hz(root + 7), dur: 1, kind: 'bass2' });
    });
    events.sort((a, b) => a.t - b.t);
  }

  /* plucked-string voice: bright attack, decaying low-pass, long tail */
  function pluck(f, when, { gain = 0.5, decay = 1.4, bright = 3200, bus } = {}) {
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
    o1.type = 'triangle'; o2.type = 'sawtooth';
    o1.frequency.value = f; o2.frequency.value = f * 1.003;
    const g2 = ctx.createGain(); g2.gain.value = 0.35;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.7;
    lp.frequency.setValueAtTime(bright, when);
    lp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.5), when + 0.35);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(gain, when + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, when + decay);
    o1.connect(lp); o2.connect(g2).connect(lp); lp.connect(env).connect(bus || musicBus);
    o1.start(when); o2.start(when); o1.stop(when + decay + 0.05); o2.stop(when + decay + 0.05);
  }

  function tick() {
    const ahead = ctx.currentTime + 0.35;
    for (;;) {
      if (idx >= events.length) { idx = 0; loopStart += loopLen * BEAT; }
      const ev = events[idx];
      const when = loopStart + ev.t * BEAT;
      if (when > ahead) break;
      if (when >= ctx.currentTime - 0.05) {
        if (ev.kind === 'mel') pluck(ev.f, when, { gain: 0.42, decay: Math.max(0.9, ev.dur * BEAT * 1.9), bright: 3400 });
        else if (ev.kind === 'bass') pluck(ev.f, when, { gain: 0.38, decay: 2.2, bright: 1200 });
        else pluck(ev.f, when, { gain: 0.16, decay: 1.2, bright: 1400 });
      }
      idx++;
    }
  }

  SS.Audio = {
    unlock() { if (ensure() && ctx.state === 'suspended') ctx.resume(); },
    startMusic() {
      if (!enabled || playing || !ensure()) return;
      this.unlock();
      playing = true;
      // the pickup note, then the loop
      const now = ctx.currentTime + 0.1;
      pluck(hz(PICKUP[0][0]), now, { gain: 0.42, decay: 1.0 });
      loopStart = now + BEAT; idx = 0;
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setValueAtTime(0.16, ctx.currentTime);
      timer = setInterval(tick, 90);
    },
    stopMusic() {
      playing = false;
      if (timer) clearInterval(timer);
      timer = null;
    },
    setMusic(on) { enabled = on; on ? this.startMusic() : this.stopMusic(); },
    get musicOn() { return enabled; },
    duck(on) {
      if (!ctx) return;
      const t = ctx.currentTime;
      musicBus.gain.cancelScheduledValues(t);
      musicBus.gain.setTargetAtTime(on ? 0.05 : 0.16, t, 0.25);
    },
    /* --- effects --- */
    good() {
      if (!ensure()) return; const t = ctx.currentTime + 0.01;
      pluck(hz(81), t, { gain: 0.5, decay: 0.8, bus: sfxBus }); pluck(hz(88), t + 0.09, { gain: 0.5, decay: 1.1, bus: sfxBus });
    },
    bad() {
      if (!ensure()) return; const t = ctx.currentTime + 0.01;
      pluck(hz(46), t, { gain: 0.7, decay: 0.6, bright: 600, bus: sfxBus }); pluck(hz(45), t + 0.12, { gain: 0.7, decay: 0.8, bright: 500, bus: sfxBus });
    },
    step() {
      if (!ensure()) return;
      pluck(hz(76 + Math.floor(Math.random() * 3) * 2), ctx.currentTime + 0.005, { gain: 0.12, decay: 0.3, bright: 2500, bus: sfxBus });
    },
    splash() {
      if (!ensure()) return;
      const t = ctx.currentTime, n = ctx.createBufferSource(), len = ctx.sampleRate * 0.5;
      const b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      n.buffer = b;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.8;
      const g = ctx.createGain(); g.gain.value = 0.08;
      n.connect(bp).connect(g).connect(sfxBus); n.start(t);
    },
    fanfare() {
      if (!ensure()) return; const t = ctx.currentTime + 0.02;
      [[69, 0], [73, .14], [76, .28], [81, .42], [76, .7], [81, .84]].forEach(([m, d]) =>
        pluck(hz(m), t + d, { gain: 0.45, decay: 1.4, bus: sfxBus }));
    }
  };
})();

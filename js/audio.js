/* ==========================================================================
   SNAKESPEARE — audio.js
   Background music generated live with the Web Audio API (no audio files):
   a choice of traditional tunes, each playable on a choice of period
   instruments. Also short sound effects.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  /* ---------- tunes: melody as [midi, beats] (null = rest), one bass root per bar ---------- */
  const A2 = 45, C3 = 48, D3 = 50, E2 = 40, F2 = 41, G2 = 43, Bb2 = 46;
  const TUNES = {
    greensleeves: {
      name: 'Greensleeves', beat: 0.46, bar: 3, pickup: [[69, 1]],
      melody: [
        [72, 2], [74, 1], [76, 1.5], [77, .5], [76, 1], [74, 2], [71, 1], [67, 1.5], [69, .5], [71, 1],
        [72, 2], [69, 1], [69, 1.5], [68, .5], [69, 1], [71, 2], [68, 1], [64, 2], [69, 1],
        [72, 2], [74, 1], [76, 1.5], [77, .5], [76, 1], [74, 2], [71, 1], [67, 1.5], [69, .5], [71, 1],
        [72, 1.5], [71, .5], [69, 1], [68, 1.5], [66, .5], [68, 1], [69, 3], [69, 2], [null, 1],
        [79, 3], [79, 1.5], [78, .5], [76, 1], [74, 2], [71, 1], [67, 1.5], [69, .5], [71, 1],
        [72, 2], [69, 1], [69, 1.5], [68, .5], [69, 1], [71, 2], [68, 1], [64, 3],
        [79, 3], [79, 1.5], [78, .5], [76, 1], [74, 2], [71, 1], [67, 1.5], [69, .5], [71, 1],
        [72, 1.5], [71, .5], [69, 1], [68, 1.5], [66, .5], [68, 1], [69, 3], [69, 2], [69, 1]],
      bass: [A2, C3, G2, E2, A2, A2, E2, E2, A2, C3, G2, E2, A2, E2, A2, A2,
             C3, C3, G2, E2, A2, A2, E2, E2, C3, C3, G2, E2, A2, E2, A2, A2]
    },
    scarborough: {
      name: 'Scarborough Fair', beat: 0.44, bar: 3, pickup: [],
      melody: [
        [62, 2], [62, 1], [69, 2], [69, 1], [64, 1.5], [65, .5], [64, 1], [62, 3],
        [null, 1], [69, 1], [72, 1], [74, 2], [72, 1], [69, 1], [71, 1], [67, 1], [69, 3],
        [null, 1], [74, 1], [74, 1], [74, 2], [72, 1], [69, 2], [69, 1], [67, 1], [65, 1], [64, 1],
        [60, 3], [62, 2], [69, 1], [67, 1], [65, 1], [64, 1], [62, 3]],
      bass: [D3, D3, C3, D3, F2, D3, G2, A2, D3, D3, F2, C3, C3, D3, C3, D3]
    },
    pavane: {
      name: "The Bard's Pavane", beat: 0.5, bar: 4, pickup: [],   // original, in Elizabethan style
      melody: [
        [62, 2], [65, 1], [67, 1], [69, 2], [69, 1], [67, 1], [65, 1.5], [64, .5], [62, 1], [65, 1], [64, 4],
        [69, 2], [72, 1], [74, 1], [72, 1], [69, 1], [67, 1], [65, 1], [64, 1.5], [65, .5], [62, 1], [61, 1], [62, 4],
        [65, 2], [67, 1], [69, 1], [70, 2], [69, 1], [67, 1], [69, 1], [65, 1], [67, 1], [64, 1], [65, 2], [69, 2],
        [74, 2], [72, 1], [69, 1], [67, 1], [69, 1], [65, 1], [64, 1], [62, 1], [64, 1], [61, 1.5], [62, .5], [62, 4]],
      bass: [D3, F2, D3, A2, F2, C3, A2, D3, F2, G2, C3, F2, D3, C3, A2, D3]
    },
    jig: {
      name: "The Sea-Dog's Jig", beat: 0.17, bar: 6, pickup: [],   // original; beats are quavers in 6/8
      melody: [
        [67, 2], [71, 1], [74, 2], [71, 1], [72, 2], [76, 1], [74, 2], [71, 1], [69, 2], [71, 1], [72, 1], [71, 1], [69, 1], [67, 2], [69, 1], [71, 2], [62, 1],
        [67, 2], [71, 1], [74, 2], [79, 1], [76, 2], [72, 1], [74, 2], [71, 1], [69, 1], [71, 1], [72, 1], [69, 2], [66, 1], [67, 3], [67, 2], [74, 1],
        [79, 2], [78, 1], [76, 2], [74, 1], [76, 2], [72, 1], [69, 2], [72, 1], [74, 2], [71, 1], [67, 2], [71, 1], [69, 3], [69, 2], [74, 1],
        [79, 2], [78, 1], [76, 2], [74, 1], [72, 2], [76, 1], [74, 2], [71, 1], [69, 1], [71, 1], [72, 1], [69, 2], [66, 1], [67, 3], [67, 3]],
      bass: [G2, C3, D3, G2, G2, C3, D3, G2, G2, C3, G2, D3, G2, C3, D3, G2]
    },
    sailor: {
      name: 'Drunken Sailor', beat: 0.3, bar: 4, pickup: [],
      melody: [
        [69, 1], [69, .5], [69, .5], [69, 1], [69, .5], [69, .5], [69, 1], [62, 1], [65, 1], [69, 1],
        [67, 1], [67, .5], [67, .5], [67, 1], [67, .5], [67, .5], [67, 1], [60, 1], [64, 1], [67, 1],
        [69, 1], [69, .5], [69, .5], [69, 1], [69, .5], [69, .5], [69, 1], [71, 1], [72, 1], [74, 1],
        [72, 1], [69, 1], [67, 1], [64, 1], [62, 2], [62, 2],
        [69, 2], [69, 1], [69, 1], [69, 1], [62, 1], [65, 1], [69, 1],
        [67, 2], [67, 1], [67, 1], [67, 1], [60, 1], [64, 1], [67, 1],
        [69, 2], [69, 1], [69, 1], [69, 1], [71, 1], [72, 1], [74, 1],
        [72, 1], [69, 1], [67, 1], [64, 1], [62, 2], [62, 2]],
      bass: [D3, D3, C3, C3, D3, D3, C3, D3, D3, D3, C3, C3, D3, D3, C3, D3]
    },
    londonBridge: {
      name: 'London Bridge', beat: 0.36, bar: 4, pickup: [],   // traditional, 17th century
      melody: [
        [67, 1.5], [69, .5], [67, 1], [65, 1], [64, 1], [65, 1], [67, 2], [62, 1], [64, 1], [65, 2], [64, 1], [65, 1], [67, 2],
        [67, 1.5], [69, .5], [67, 1], [65, 1], [64, 1], [65, 1], [67, 2], [62, 2], [67, 2], [64, 1], [60, 3],
        [79, 1.5], [81, .5], [79, 1], [77, 1], [76, 1], [77, 1], [79, 2], [74, 1], [76, 1], [77, 2], [76, 1], [77, 1], [79, 2],
        [79, 1.5], [81, .5], [79, 1], [77, 1], [76, 1], [77, 1], [79, 2], [74, 2], [79, 2], [76, 1], [72, 3]],
      bass: [C3, C3, G2, C3, C3, C3, G2, C3, C3, C3, G2, C3, C3, C3, G2, C3]
    },

    /* ----- French traditional songs, for Baguettelle (family: 'fr') ----- */
    frereJacques: {
      name: 'Frère Jacques', family: 'fr', beat: 0.34, bar: 4, pickup: [],
      melody: [
        [60, 1], [62, 1], [64, 1], [60, 1], [60, 1], [62, 1], [64, 1], [60, 1],
        [64, 1], [65, 1], [67, 2], [64, 1], [65, 1], [67, 2],
        [67, .5], [69, .5], [67, .5], [65, .5], [64, 1], [60, 1], [67, .5], [69, .5], [67, .5], [65, .5], [64, 1], [60, 1],
        [60, 1], [55, 1], [60, 2], [60, 1], [55, 1], [60, 2]],
      bass: [C3, C3, C3, C3, C3, C3, C3, C3]
    },
    auClair: {
      name: 'Au clair de la lune', family: 'fr', beat: 0.4, bar: 4, pickup: [],
      melody: [
        [60, 1], [60, 1], [60, 1], [62, 1], [64, 2], [62, 2], [60, 1], [64, 1], [62, 1], [62, 1], [60, 4],
        [60, 1], [60, 1], [60, 1], [62, 1], [64, 2], [62, 2], [60, 1], [64, 1], [62, 1], [62, 1], [60, 4],
        [62, 1], [62, 1], [62, 1], [62, 1], [57, 2], [57, 2], [62, 1], [60, 1], [59, 1], [57, 1], [55, 4],
        [60, 1], [60, 1], [60, 1], [62, 1], [64, 2], [62, 2], [60, 1], [64, 1], [62, 1], [62, 1], [60, 4]],
      bass: [C3, G2, C3, C3, C3, G2, C3, C3, G2, D3, G2, G2, C3, G2, C3, C3]
    },
    ahVous: {
      name: 'Ah ! vous dirai-je, maman', family: 'fr', beat: 0.38, bar: 4, pickup: [],
      melody: [
        [60, 1], [60, 1], [67, 1], [67, 1], [69, 1], [69, 1], [67, 2], [65, 1], [65, 1], [64, 1], [64, 1], [62, 1], [62, 1], [60, 2],
        [67, 1], [67, 1], [65, 1], [65, 1], [64, 1], [64, 1], [62, 2], [67, 1], [67, 1], [65, 1], [65, 1], [64, 1], [64, 1], [62, 2],
        [60, 1], [60, 1], [67, 1], [67, 1], [69, 1], [69, 1], [67, 2], [65, 1], [65, 1], [64, 1], [64, 1], [62, 1], [62, 1], [60, 2]],
      bass: [C3, F2, F2, G2, C3, G2, C3, G2, C3, F2, F2, G2]
    },
    alouette: {
      name: 'Alouette', family: 'fr', beat: 0.32, bar: 4, pickup: [],
      melody: [
        [60, .5], [62, .5], [64, 1], [64, 1], [62, .5], [60, .5], [62, .5], [64, .5], [60, 1], [55, 1], [null, 1],
        [60, .5], [62, .5], [64, 1], [64, 1], [62, .5], [60, .5], [62, .5], [64, .5], [60, 2], [null, 1]],
      bass: [C3, G2, C3, G2]
    },
    // German folk songs (Sprichwurst)
    entchen: {
      name: 'Alle meine Entchen', family: 'de', beat: 0.34, bar: 4, pickup: [],
      melody: [
        [60, 1], [62, 1], [64, 1], [65, 1], [67, 2], [67, 2],
        [69, 1], [69, 1], [69, 1], [69, 1], [67, 4],
        [69, 1], [69, 1], [69, 1], [69, 1], [67, 4],
        [65, 1], [65, 1], [65, 1], [65, 1], [64, 2], [64, 2],
        [62, 1], [62, 1], [62, 1], [62, 1], [60, 4]],
      bass: [C3, C3, F2, C3, F2, C3, F2, C3, G2, C3]
    },
    haenschen: {
      name: 'Hänschen klein', family: 'de', beat: 0.34, bar: 4, pickup: [],
      melody: [
        [67, 1], [64, 1], [64, 2], [65, 1], [62, 1], [62, 2],
        [60, 1], [62, 1], [64, 1], [65, 1], [67, 1], [67, 1], [67, 2],
        [67, 1], [64, 1], [64, 2], [65, 1], [62, 1], [62, 2],
        [60, 1], [64, 1], [67, 1], [67, 1], [60, 4]],
      bass: [C3, G2, C3, C3, C3, G2, C3, C3]
    },
    // a Spanish song (Dichorizo)
    cucaracha: {
      name: 'La cucaracha', family: 'es', beat: 0.3, bar: 4, pickup: [],
      melody: [
        [60, .5], [60, .5], [60, .5], [65, 1.5], [69, 1], [null, .5],
        [60, .5], [60, .5], [60, .5], [65, 1.5], [69, 2], [null, .5],
        [65, .5], [65, .5], [64, .5], [64, .5], [62, .5], [62, .5], [60, 3],
        [60, .5], [60, .5], [60, .5], [64, 1.5], [67, 1], [null, .5],
        [60, .5], [60, .5], [60, .5], [64, 1.5], [67, 2], [null, .5],
        [72, .5], [74, .5], [72, .5], [70, .5], [69, .5], [67, .5], [65, 3]],
      bass: [F2, F2, F2, C3, C3, C3, C3, F2]
    },
    // more French songs (Baguettelle)
    avignon: {
      name: "Sur le pont d'Avignon", family: 'fr', beat: 0.3, bar: 4, pickup: [],
      melody: [
        [60, 1], [60, 1], [60, 2], [62, 1], [62, 1], [62, 2], [64, 1], [65, 1], [67, 1], [60, 1], [64, 1], [62, 1], [60, 2],
        [60, 1], [60, 1], [60, 2], [62, 1], [62, 1], [62, 2], [64, 1], [65, 1], [67, 1], [60, 1], [62, 2], [55, 2], [60, 4]],
      bass: [C3, G2, C3, C3, C3, G2, G2, C3]
    },
    tabac: {
      name: "J'ai du bon tabac", family: 'fr', beat: 0.32, bar: 4, pickup: [],
      melody: [
        [60, 1], [62, 1], [64, 1], [60, 1], [62, 1], [62, .5], [64, .5], [65, 1], [65, 1], [64, 2], [64, 2],
        [60, 1], [62, 1], [64, 1], [60, 1], [62, 1], [62, .5], [64, .5], [65, 1], [67, 1], [60, 4]],
      bass: [C3, G2, F2, C3, C3, G2, G2, C3]
    },
    // more German songs (Sprichwurst)
    tannenbaum: {
      name: 'O Tannenbaum', family: 'de', beat: 0.42, bar: 3, pickup: [[62, 1]],
      melody: [
        [67, 1.5], [67, .5], [67, 1], [69, 1.5], [71, .5], [71, 1], [71, 1], [69, 1], [71, 1], [72, 2], [66, 1], [69, 1], [67, 2], [62, 1],
        [67, 1.5], [67, .5], [67, 1], [69, 1.5], [71, .5], [71, 1], [71, 1], [69, 1], [71, 1], [72, 2], [66, 1], [69, 1], [67, 3]],
      bass: [G2, D3, G2, C3, D3, G2, G2, D3, G2, C3, D3, G2]
    },
    kuckuck: {
      name: "Kuckuck, Kuckuck, ruft's aus dem Wald", family: 'de', beat: 0.36, bar: 3, pickup: [],
      melody: [
        [67, 1], [64, 2], [67, 1], [64, 2], [62, 1], [60, 1], [62, 1], [60, 3],
        [62, 1], [62, 1], [64, 1], [65, 2], [62, 1], [64, 1], [64, 1], [65, 1], [67, 2], [64, 1],
        [67, 1], [64, 2], [67, 1], [64, 2], [65, 1], [64, 1], [62, 1], [60, 3]],
      bass: [C3, C3, G2, C3, G2, G2, C3, C3, C3, C3, G2, C3]
    },
    fuchs: {
      name: 'Fuchs, du hast die Gans gestohlen', family: 'de', beat: 0.3, bar: 4, pickup: [],
      melody: [
        [60, 1], [62, 1], [64, 1], [65, 1], [67, 1], [67, 1], [67, 1], [67, 1],
        [69, 1], [65, 1], [72, 1], [69, 1], [67, 4],
        [69, 1], [65, 1], [72, 1], [69, 1], [67, 4],
        [67, 1], [65, 1], [65, 1], [65, 1], [65, 1], [64, 1], [64, 1], [64, 1],
        [64, 1], [62, 1], [64, 1], [62, 1], [60, 4]],
      bass: [C3, C3, F2, C3, F2, C3, G2, C3, G2, C3]
    },
    mond: {
      name: 'Der Mond ist aufgegangen', family: 'de', beat: 0.48, bar: 4, pickup: [],
      melody: [
        [60, 1], [62, 1], [60, 1], [65, 1], [64, 2], [62, 2], [60, 1], [62, 1], [64, 1], [62, 1], [60, 4],
        [64, 1], [65, 1], [67, 1], [67, 1], [69, 2], [67, 2], [65, 1], [64, 1], [62, 1], [64, 1], [60, 4]],
      bass: [C3, G2, C3, C3, C3, F2, G2, C3]
    },
    // more Spanish songs (Dichorizo)
    cielito: {
      name: 'Cielito lindo', family: 'es', beat: 0.34, bar: 3, pickup: [[67, 1]],
      melody: [
        [72, 2], [72, 1], [71, 1], [69, 1], [71, 1], [72, 3], [null, 1], [69, 1], [67, 1],
        [65, 2], [65, 1], [64, 1], [62, 1], [64, 1], [65, 3], [null, 1], [67, 1], [67, 1],
        [71, 2], [71, 1], [69, 1], [67, 1], [69, 1], [71, 3], [null, 1], [67, 1], [65, 1],
        [64, 2], [64, 1], [62, 1], [60, 1], [62, 1], [60, 3]],
      bass: [C3, C3, G2, G2, G2, G2, C3, C3, G2, G2, C3, C3]
    },
    arroz: {
      name: 'Arroz con leche', family: 'es', beat: 0.3, bar: 4, pickup: [],
      melody: [
        [67, 1], [67, 1], [64, 1], [60, 1], [64, 1], [67, 1], [67, 2],
        [69, 1], [67, 1], [65, 1], [64, 1], [62, 4],
        [65, 1], [65, 1], [62, 1], [59, 1], [62, 1], [65, 1], [65, 2],
        [67, 1], [65, 1], [64, 1], [62, 1], [60, 4]],
      bass: [C3, C3, F2, G2, G2, G2, G2, C3]
    },
    pollitos: {
      name: 'Los pollitos dicen', family: 'es', beat: 0.3, bar: 4, pickup: [],
      melody: [
        [60, 1], [60, 1], [67, 1], [67, 1], [69, 1], [69, 1], [67, 2],
        [65, 1], [65, 1], [64, 1], [64, 1], [62, 1], [62, 1], [60, 2],
        [67, 1], [67, 1], [65, 1], [65, 1], [64, 1], [64, 1], [62, 2],
        [67, 1], [67, 1], [65, 1], [65, 1], [64, 1], [62, 1], [60, 2]],
      bass: [C3, C3, F2, C3, C3, G2, C3, C3]
    },
    colores: {
      name: 'De colores', family: 'es', beat: 0.36, bar: 3, pickup: [],
      melody: [
        [60, 1], [64, 1], [67, 1], [67, 2], [67, 1], [69, 1], [67, 1], [65, 1], [64, 3],
        [62, 1], [65, 1], [69, 1], [69, 2], [69, 1], [71, 1], [69, 1], [67, 1], [65, 3],
        [64, 1], [67, 1], [72, 1], [72, 2], [71, 1], [69, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 3]],
      bass: [C3, C3, C3, C3, G2, G2, G2, G2, C3, C3, G2, C3]
    },
    // Italian songs (Gran Proverbio)
    funiculi: {
      name: 'Funiculì, funiculà', family: 'it', beat: 0.26, bar: 4, pickup: [],
      melody: [
        [67, 1], [67, 1], [67, 1], [67, 1], [72, 2], [72, 2], [71, 1], [71, 1], [71, 1], [71, 1], [67, 4],
        [67, 1], [67, 1], [67, 1], [67, 1], [71, 2], [71, 2], [69, 1], [69, 1], [69, 1], [69, 1], [72, 4],
        [76, 2], [74, 2], [72, 2], [71, 2], [69, 1], [71, 1], [72, 2], [67, 4]],
      bass: [C3, C3, G2, G2, G2, G2, F2, C3, C3, G2, C3, C3]
    },
    lucia: {
      name: 'Santa Lucia', family: 'it', beat: 0.42, bar: 3, pickup: [],
      melody: [
        [67, 1.5], [67, .5], [72, 1], [72, 2], [71, 1], [71, 1.5], [69, .5], [69, 1], [69, 3],
        [65, 1.5], [65, .5], [69, 1], [69, 2], [67, 1], [67, 1.5], [65, .5], [64, 1], [64, 3],
        [67, 1.5], [67, .5], [72, 1], [72, 2], [74, 1], [74, 1.5], [72, .5], [71, 1], [72, 3]],
      bass: [C3, C3, G2, F2, F2, C3, C3, C3, G2, C3]
    },
    solemio: {
      name: "'O sole mio", family: 'it', beat: 0.4, bar: 4, pickup: [],
      melody: [
        [67, 1], [69, 1], [71, 1.5], [69, .5], [67, 2], [64, 2], [65, 1], [67, 1], [69, 1.5], [67, .5], [65, 4],
        [64, 1], [65, 1], [67, 1.5], [65, .5], [64, 2], [62, 2], [64, 1], [62, 1], [60, 1.5], [59, .5], [60, 4]],
      bass: [C3, C3, F2, F2, C3, C3, G2, C3]
    },
    mobile: {
      name: 'La donna è mobile', family: 'it', beat: 0.3, bar: 3, pickup: [],
      melody: [
        [71, 1], [71, 1], [71, 1], [74, 1.5], [72, .5], [69, 1], [69, 1], [69, 1], [72, 1.5], [71, .5], [67, 1],
        [67, 1], [69, 1], [71, 1], [72, 1], [71, 1], [69, 1], [67, 3],
        [71, 1], [71, 1], [71, 1], [74, 1.5], [72, .5], [69, 1], [69, 1], [69, 1], [72, 1.5], [71, .5], [67, 1],
        [69, 1], [71, 1], [69, 1], [67, 3]],
      bass: [G2, D3, D3, G2, C3, G2, G2, D3, D3, G2, D3, G2]
    },
    tarantella: {
      name: 'Tarantella napoletana', family: 'it', beat: 0.2, bar: 6, pickup: [],
      melody: [
        [64, 1], [64, 1], [64, 1], [65, 2], [64, 1], [62, 1], [62, 1], [62, 1], [64, 2], [62, 1],
        [60, 1], [60, 1], [60, 1], [62, 2], [60, 1], [59, 3], [55, 3],
        [64, 1], [64, 1], [64, 1], [65, 2], [64, 1], [62, 1], [62, 1], [62, 1], [64, 2], [62, 1],
        [60, 2], [64, 1], [62, 2], [59, 1], [60, 6]],
      bass: [A2, E2, A2, E2, A2, E2, E2, A2]
    },
    barca: {
      name: 'Al pasar la barca', family: 'es', beat: 0.34, bar: 3, pickup: [],
      melody: [
        [64, 1], [67, 1], [67, 1], [67, 2], [65, 1], [64, 1], [65, 1], [62, 1], [62, 3],
        [62, 1], [65, 1], [65, 1], [65, 2], [64, 1], [62, 1], [64, 1], [60, 1], [60, 3],
        [64, 1], [67, 1], [67, 1], [69, 2], [67, 1], [65, 1], [64, 1], [62, 1], [60, 3]],
      bass: [C3, C3, G2, G2, G2, G2, C3, C3, C3, F2, G2, C3]
    },
    torna: {
      name: 'Quel mazzolin di fiori', family: 'it', beat: 0.34, bar: 3, pickup: [],
      melody: [
        [64, 1], [64, 1], [65, 1], [67, 2], [67, 1], [69, 1], [67, 1], [65, 1], [64, 3],
        [62, 1], [62, 1], [64, 1], [65, 2], [65, 1], [67, 1], [65, 1], [64, 1], [62, 3],
        [64, 1], [64, 1], [65, 1], [67, 2], [72, 1], [71, 1], [69, 1], [67, 1], [65, 1], [64, 1], [62, 1], [60, 3]],
      bass: [C3, C3, F2, C3, G2, G2, G2, C3, C3, F2, G2, C3]
    }
  };

  /* ---------- instruments ---------- */
  const INSTRUMENTS = { viol: 'viol', recorder: 'recorder', accordion: 'accordion', guitar: 'guitar', piano: 'piano', mandolin: 'mandolin' };

  let ctx = null, master = null, musicBus = null, sfxBus = null, reverb = null;
  let enabled = true, playing = false, timer = null, sfxOn = true, muted = false;
  let tuneKey = 'greensleeves', inst = 'viol';
  let events = [], loopLen = 0, idx = 0, loopStart = 0;
  const MUSIC_LEVEL = 0.16;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ctx.destination);
    reverb = ctx.createConvolver();
    const len = ctx.sampleRate * 1.8, buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
    }
    reverb.buffer = buf;
    const wet = ctx.createGain(); wet.gain.value = 0.28;
    reverb.connect(wet).connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = MUSIC_LEVEL;
    musicBus.connect(master); musicBus.connect(reverb);
    sfxBus = ctx.createGain(); sfxBus.gain.value = sfxOn ? 0.35 : 0;
    sfxBus.connect(master); sfxBus.connect(reverb);
    loadSamples();
    return ctx;
  }

  /* ---------- optional recorded effects ----------
     Any of these files placed in assets/sfx/ replaces the synthesised sound:
     scroll.mp3 (stone grinding), gull.mp3 (zoom out), snort.mp3 (zoom in), coin.mp3 */
  const SAMPLE_NAMES = ['scroll', 'gull', 'snort', 'coin'];
  const samples = {};
  function loadSamples() {
    if (!/^https?:/.test(location.protocol)) return;
    SAMPLE_NAMES.forEach(n => {
      fetch('assets/sfx/' + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject())
        .then(b => ctx.decodeAudioData(b)).then(buf => { samples[n] = buf; }).catch(() => {});
    });
  }
  function playSample(n, gain = 1) {
    if (!samples[n]) return false;
    if (!sfxOn) return true;
    const src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = samples[n]; g.gain.value = gain;
    src.connect(g).connect(master); src.start();
    return true;
  }
  function noiseBuffer(sec, brown) {
    const len = Math.ceil(ctx.sampleRate * sec), b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
    }
    return b;
  }

  function buildEvents() {
    const T = TUNES[tuneKey];
    events = []; let t = 0;
    T.melody.forEach(([m, b]) => { if (m) events.push({ t, f: hz(m), dur: b, kind: 'mel' }); t += b; });
    loopLen = t;
    // the bass line repeats bar by bar to fill the tune (and stops with it)
    for (let bar = 0; bar * T.bar < loopLen; bar++) {
      const root = T.bass[bar % T.bass.length], len = Math.min(T.bar, loopLen - bar * T.bar);
      events.push({ t: bar * T.bar, f: hz(root), dur: Math.max(0.5, len - 1), kind: 'bass' });
      if (len > 1) events.push({ t: bar * T.bar + len - 1, f: hz(root + 7), dur: 1, kind: 'bass2' });
    }
    events.sort((a, b) => a.t - b.t);
  }

  /* plucked string (lute / harpsichord) */
  function pluck(f, when, { gain = 0.5, decay = 1.4, bright = 3200, bus, wave2 = 'sawtooth', octave = false } = {}) {
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
    o1.type = 'triangle'; o2.type = wave2;
    o1.frequency.value = f; o2.frequency.value = f * (octave ? 2.004 : 1.003);
    const g2 = ctx.createGain(); g2.gain.value = octave ? 0.25 : 0.35;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.7;
    lp.frequency.setValueAtTime(bright, when);
    lp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 1.5), when + 0.35);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(gain, when + 0.005);
    env.gain.exponentialRampToValueAtTime(0.0001, when + decay);
    o1.connect(lp); o2.connect(g2).connect(lp); lp.connect(env).connect(bus || musicBus);
    o1.start(when); o2.start(when); o1.stop(when + decay + 0.05); o2.stop(when + decay + 0.05);
  }

  /* sustained voice (recorder / viol / concertina) */
  function sustain(f, when, dur, { gain = 0.3, attack = 0.04, release = 0.1, waves = ['sine'], detune = [0], cutoff = 3000, vib = 0, breath = 0 } = {}) {
    const env = ctx.createGain();
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cutoff; lp.Q.value = 0.5;
    env.gain.setValueAtTime(0.0001, when);
    env.gain.linearRampToValueAtTime(gain, when + attack);
    env.gain.setValueAtTime(gain * 0.85, when + Math.max(attack, dur - release));
    env.gain.linearRampToValueAtTime(0.0001, when + dur + release);
    lp.connect(env).connect(musicBus);
    let lfo = null;
    if (vib) { lfo = ctx.createOscillator(); lfo.frequency.value = 5.2; const lg = ctx.createGain(); lg.gain.value = f * vib; lfo.connect(lg); lfo._g = lg; lfo.start(when); lfo.stop(when + dur + release + 0.05); }
    waves.forEach((w, i) => {
      const o = ctx.createOscillator(); o.type = w; o.frequency.value = f; o.detune.value = detune[i] || 0;
      if (lfo) lfo._g.connect(o.frequency);
      const g = ctx.createGain(); g.gain.value = 1 / waves.length;
      o.connect(g).connect(lp); o.start(when); o.stop(when + dur + release + 0.05);
    });
    if (breath) {
      const n = ctx.createBufferSource(), L = Math.ceil(ctx.sampleRate * 0.12), b = ctx.createBuffer(1, L, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / L);
      n.buffer = b; const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 2;
      const g = ctx.createGain(); g.gain.value = breath; n.connect(bp).connect(g).connect(musicBus); n.start(when);
    }
  }

  function play(ev, when) {
    const BEAT = TUNES[tuneKey].beat;
    const dur = ev.dur * BEAT * 0.92;
    const mel = ev.kind === 'mel', bass2 = ev.kind === 'bass2';
    switch (inst) {
      case 'harpsichord':
        pluck(ev.f, when, mel ? { gain: 0.32, decay: Math.max(0.6, dur * 1.3), bright: 6500, octave: true } : { gain: bass2 ? 0.14 : 0.3, decay: 1.3, bright: 2500, octave: true });
        break;
      case 'recorder':
        if (mel) sustain(ev.f * 2, when, dur, { gain: 0.22, attack: 0.035, release: 0.07, waves: ['sine', 'triangle'], cutoff: 4000, vib: 0.004, breath: 0.05 });
        else sustain(ev.f, when, dur, { gain: bass2 ? 0.1 : 0.2, attack: 0.06, release: 0.15, waves: ['triangle'], cutoff: 900 });
        break;
      case 'viol':
        if (mel) sustain(ev.f, when, dur, { gain: 0.2, attack: 0.09, release: 0.18, waves: ['sawtooth', 'sawtooth'], detune: [-4, 4], cutoff: 1900, vib: 0.005 });
        else sustain(ev.f, when, dur, { gain: bass2 ? 0.1 : 0.22, attack: 0.1, release: 0.2, waves: ['sawtooth'], cutoff: 700 });
        break;
      case 'accordion':       // a musette accordion: three reeds, slightly apart, for that café shimmer
        if (mel) sustain(ev.f, when, dur, { gain: 0.15, attack: 0.03, release: 0.07, waves: ['sawtooth', 'square', 'sawtooth'], detune: [-11, 0, 11], cutoff: 2400, vib: 0.002 });
        else sustain(ev.f, when, dur * (bass2 ? 1 : 0.55), { gain: bass2 ? 0.08 : 0.15, attack: 0.02, release: 0.06, waves: ['square', 'sawtooth'], detune: [-4, 4], cutoff: 800 });
        break;
      case 'piano':           // a soft piano: struck, bright at first, a long gentle fade
        if (mel) { pluck(ev.f, when, { gain: 0.3, decay: Math.max(1.1, dur * 2.4), bright: 4200, wave2: 'sine', octave: true }); }
        else pluck(ev.f, when, { gain: bass2 ? 0.12 : 0.26, decay: bass2 ? 1.0 : 1.9, bright: 1400, wave2: 'sine' });
        break;
      case 'mandolin':        // a mandolin: quick repeated plucks on the longer notes
        if (mel) { const n = Math.max(1, Math.round(dur / 0.11)); for (let i = 0; i < n; i++) pluck(ev.f, when + i * dur / n, { gain: i ? 0.18 : 0.3, decay: 0.35, bright: 3800, octave: true }); }
        else pluck(ev.f, when, { gain: bass2 ? 0.12 : 0.28, decay: 1.2, bright: 1200, wave2: 'triangle' });
        break;
      case 'guitar':          // a nylon-string guitar, plucked
        if (mel) pluck(ev.f, when, { gain: 0.4, decay: Math.max(0.7, dur * 1.8), bright: 2600, wave2: 'triangle' });
        else pluck(ev.f, when, { gain: bass2 ? 0.15 : 0.34, decay: bass2 ? 0.9 : 1.6, bright: 1100, wave2: 'triangle' });
        break;
      case 'concertina':
        if (mel) sustain(ev.f, when, dur, { gain: 0.16, attack: 0.03, release: 0.06, waves: ['square', 'square', 'sawtooth'], detune: [-7, 7, 0], cutoff: 2600 });
        else sustain(ev.f, when, dur, { gain: bass2 ? 0.08 : 0.16, attack: 0.03, release: 0.08, waves: ['square', 'square'], detune: [-5, 5], cutoff: 900 });
        break;
      default: // lute
        if (mel) pluck(ev.f, when, { gain: 0.42, decay: Math.max(0.9, dur * 2), bright: 3400 });
        else pluck(ev.f, when, { gain: bass2 ? 0.16 : 0.38, decay: bass2 ? 1.2 : 2.2, bright: bass2 ? 1400 : 1200 });
    }
  }

  function tick() {
    const BEAT = TUNES[tuneKey].beat;
    const ahead = ctx.currentTime + 0.35;
    for (;;) {
      if (idx >= events.length) { idx = 0; loopStart += loopLen * BEAT; }
      const ev = events[idx];
      const when = loopStart + ev.t * BEAT;
      if (when > ahead) break;
      if (when >= ctx.currentTime - 0.05) play(ev, when);
      idx++;
    }
  }

  SS.Audio = {
    TUNES: Object.fromEntries(Object.entries(TUNES).map(([k, v]) => [k, v.name])),
    INSTRUMENTS,
    unlock() { if (ensure() && ctx.state === 'suspended') ctx.resume(); },
    startMusic() {
      if (!enabled || playing || !ensure()) return;
      this.unlock();
      playing = true;
      buildEvents();
      const T = TUNES[tuneKey], now = ctx.currentTime + 0.12;
      let lead = 0;
      T.pickup.forEach(([m, b]) => { play({ f: hz(m), dur: b, kind: 'mel' }, now + lead * T.beat); lead += b; });
      loopStart = now + lead * T.beat; idx = 0;
      musicBus.gain.cancelScheduledValues(ctx.currentTime);
      musicBus.gain.setValueAtTime(MUSIC_LEVEL, ctx.currentTime);
      timer = setInterval(tick, 90);
    },
    stopMusic() {
      playing = false;
      if (timer) clearInterval(timer);
      timer = null;
    },
    restart() { const was = playing; this.stopMusic(); if (was || enabled) this.startMusic(); },
    setMusic(on) { enabled = on; on ? this.startMusic() : this.stopMusic(); },
    setTune(k) { if (TUNES[k]) { tuneKey = k; if (playing) { this.stopMusic(); this.startMusic(); } } },
    setInstrument(k) { if (INSTRUMENTS[k]) inst = k; },
    get musicOn() { return enabled; },
    setSfx(on) { sfxOn = on; if (ctx) sfxBus.gain.setTargetAtTime(on ? 0.35 : 0, ctx.currentTime, 0.02); },
    setMute(on) { muted = on; if (ctx) master.gain.setTargetAtTime(on ? 0 : 0.9, ctx.currentTime, 0.03); },
    /* a different tune on a random instrument (called for each new phrase) */
    randomise(family = 'en') {
      // English tunes on viol or recorder; French songs (Baguettelle) on accordion or the same recorder (flute)
      // each game's own songs: accordion, recorder and piano; mandolin for the Italian ones
      let keys = Object.keys(TUNES).filter(k => k !== tuneKey && (TUNES[k].family || 'en') === family);
      if (!keys.length) keys = Object.keys(TUNES).filter(k => (TUNES[k].family || 'en') === family);   // only one tune: play it again
      if (!keys.length) keys = Object.keys(TUNES).filter(k => k !== tuneKey && !TUNES[k].family);
      tuneKey = keys[Math.floor(Math.random() * keys.length)];
      const pick = a => a[Math.floor(Math.random() * a.length)];
      inst = family === 'fr' ? pick(['accordion', 'accordion', 'recorder', 'piano'])
        : family === 'de' ? pick(['accordion', 'recorder', 'piano'])
        : family === 'es' ? pick(['recorder', 'piano', 'viol'])
        : family === 'it' ? pick(['mandolin', 'mandolin', 'accordion', 'piano'])
        : pick(['viol', 'recorder']);
      if (playing) { this.stopMusic(); this.startMusic(); }
      return this.nowPlaying();
    },
    nowPlaying() { return TUNES[tuneKey].name + ' on the ' + INSTRUMENTS[inst]; },
    duck(on) {
      if (!ctx) return;
      const t = ctx.currentTime;
      musicBus.gain.cancelScheduledValues(t);
      musicBus.gain.setTargetAtTime(on ? 0.05 : MUSIC_LEVEL, t, 0.25);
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
    /* the scroll unrolling: a heavy stone grinding round */
    unroll() {
      if (!ensure() || playSample('scroll', 0.8)) return;
      const t = ctx.currentTime, dur = 0.95;
      // low rumble
      const rum = ctx.createBufferSource(); rum.buffer = noiseBuffer(dur, true);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
      const rg = ctx.createGain();
      rg.gain.setValueAtTime(0.0001, t); rg.gain.linearRampToValueAtTime(0.55, t + 0.12);
      rg.gain.setValueAtTime(0.5, t + dur - 0.25); rg.gain.linearRampToValueAtTime(0.0001, t + dur);
      // wobble as the stone turns
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 7 + Math.random() * 4; lg.gain.value = 0.25;
      lfo.connect(lg).connect(rg.gain); lfo.start(t); lfo.stop(t + dur);
      rum.connect(lp).connect(rg).connect(sfxBus); rum.start(t);
      // gritty crunch: bursts of mid noise
      const grit = ctx.createBufferSource(), gb = noiseBuffer(dur, false), gd = gb.getChannelData(0);
      let env = 0;
      for (let i = 0; i < gd.length; i++) { if (Math.random() < 0.0009) env = 0.6 + Math.random() * 0.4; env *= 0.9975; gd[i] *= env; }
      grit.buffer = gb;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 0.9;
      const gg = ctx.createGain(); gg.gain.value = 0.5;
      grit.connect(bp).connect(gg).connect(sfxBus); grit.start(t);
    },
    /* zooming out: a seagull's cry */
    gull() {
      if (!ensure() || playSample('gull', 0.7)) return;
      const t0 = ctx.currentTime + 0.02;
      [[0, 1], [0.34, 1.08], [0.62, 0.95]].forEach(([d, k]) => {
        const t = t0 + d, o = ctx.createOscillator(), o2 = ctx.createOscillator();
        o.type = 'sawtooth'; o2.type = 'square';
        [o, o2].forEach(x => {
          x.frequency.setValueAtTime(1250 * k, t);
          x.frequency.linearRampToValueAtTime(1950 * k, t + 0.07);
          x.frequency.exponentialRampToValueAtTime(820 * k, t + 0.27);
        });
        o2.detune.value = 12;
        const vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 32; vg.gain.value = 45;
        vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2200; bp.Q.value = 1.6;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.11, t + 0.03);
        g.gain.setValueAtTime(0.1, t + 0.18); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
        o.connect(bp); o2.connect(bp); bp.connect(g).connect(sfxBus);
        [o, o2, vib].forEach(x => { x.start(t); x.stop(t + 0.32); });
      });
    },
    /* zooming in: a pig's snort */
    snort() {
      if (!ensure() || playSample('snort', 0.8)) return;
      const t0 = ctx.currentTime + 0.02;
      [[0, 0.22], [0.27, 0.16]].forEach(([d, len]) => {
        const t = t0 + d;
        const n = ctx.createBufferSource(); n.buffer = noiseBuffer(len + 0.05, false);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 5;
        bp.frequency.setValueAtTime(320, t); bp.frequency.linearRampToValueAtTime(650, t + len * 0.6); bp.frequency.linearRampToValueAtTime(420, t + len);
        const rasp = ctx.createGain(); rasp.gain.value = 0;
        const am = ctx.createOscillator(), ag = ctx.createGain(); am.type = 'square'; am.frequency.value = 38; ag.gain.value = 0.5;
        am.connect(ag).connect(rasp.gain);
        const growl = ctx.createOscillator(); growl.type = 'sawtooth'; growl.frequency.setValueAtTime(95, t); growl.frequency.linearRampToValueAtTime(130, t + len);
        const glp = ctx.createBiquadFilter(); glp.type = 'lowpass'; glp.frequency.value = 500;
        const gg = ctx.createGain(); gg.gain.value = 0.25;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.9, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
        n.connect(bp).connect(rasp); growl.connect(glp).connect(gg).connect(rasp);
        rasp.connect(g).connect(sfxBus);
        n.start(t); [am, growl].forEach(x => { x.start(t); x.stop(t + len + 0.05); });
      });
    },
    /* a ducat landing in the purse */
    coin(pitch = 1) {
      if (!ensure() || playSample('coin', 0.5)) return;
      const t = ctx.currentTime + 0.005;
      [[2350, 0.16], [3550, 0.1], [5200, 0.06]].forEach(([f, a]) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = f * pitch * (0.98 + Math.random() * 0.04);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        o.connect(g).connect(sfxBus); o.start(t); o.stop(t + 0.3);
      });
    },
    /* a coin slipping off the stack as time passes */
    coinLost() { this.coin(0.62); },
    fanfare() {
      if (!ensure()) return; const t = ctx.currentTime + 0.02;
      [[69, 0], [73, .14], [76, .28], [81, .42], [76, .7], [81, .84]].forEach(([m, d]) =>
        pluck(hz(m), t + d, { gain: 0.45, decay: 1.4, bus: sfxBus }));
    }
  };
})();

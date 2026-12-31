/* ==========================================================================
   PHRASE ISLANDS — langs.js
   The five sayings games' settings (their sayings are in js/lang/*.js):
     eng Fish & Quips    English sayings    battered fish with chips
     fr  Baguettelle     French sayings     a baguette
     de  Sprichwurst     German sayings     a bratwurst with ketchup and mustard
     es  Dichorizo       Spanish sayings    a chorizo, with the odd slice
     it  Linguine        Italian sayings    a bowl of pasta turning on the first square, one strand of linguine wriggling out
   Each has 12 levels of 8, then a bonus level of 8 (level 13), then the endless Grand Tour.
   SS.LANGS holds each game's name, colours, voice and the words its host uses.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  // the sayings themselves are in js/lang/fr.js, de.js, es.js, it.js
  SS.SAYINGS = SS.SAYINGS || {}; SS.SAYINGS.fr = SS.FRENCH;

  // the words each game's host uses around Le Défi and its quizzes, and the rank names
  const W = {
    eng: { coin: 'shillings', coin1: 'shilling', challenge: 'The Challenge', rank: 'Your rank', level: 'Level', review: 'Review', tour: 'Round Britain',
      quiz: 'Quick quiz!', again: 'Once more', second: 'a second chance', now: 'You are now', promo: 'Promotion!',
      friend: 'old chap', take: 'Take your time.',
      timeout: ["Time's up!", 'Oh dear… the glass is empty.', 'Too late! The sand has run out.', "That's your lot… for now."],
      quizEnd: ['Perfect! {N} out of {N} first time.', 'Very good! And the rest put right.', 'Not bad. All put right in the end.', 'Chin up! Every one right at last.'] },
    fr: { coin: 'écus', coin1: 'écu', challenge: 'Le Défi', rank: 'Votre rang', level: 'Niveau', review: 'Révision', tour: 'Grand Tour',
      quiz: 'Petit quiz !', again: 'Encore une fois', second: 'une deuxième chance', now: 'Vous êtes maintenant', promo: 'Promotion !',
      friend: 'mon ami', take: 'Prenez votre temps.',
      timeout: ['Le temps est écoulé !', 'Oh là là… the glass is empty.', 'Trop tard ! The sand has run out.', 'C’est fini… for now.'],
      quizEnd: ['Parfait ! {N} out of {N} first time.', 'Très bien ! And the rest redeemed.', 'Pas mal. All put right in the end.', 'Courage ! Every one right at last.'] },
    de: { coin: 'Taler', coin1: 'Taler', challenge: 'Die Herausforderung', rank: 'Dein Rang', level: 'Stufe', review: 'Wiederholung', tour: 'Große Rundreise',
      quiz: 'Kleines Quiz!', again: 'Noch einmal', second: 'eine zweite Chance', now: 'Du bist jetzt', promo: 'Beförderung!',
      friend: 'mein Freund', take: 'Lass dir Zeit.',
      timeout: ['Die Zeit ist um!', 'Oje… the glass is empty.', 'Zu spät! The sand has run out.', 'Aus und vorbei… for now.'],
      quizEnd: ['Perfekt! {N} out of {N} first time.', 'Sehr gut! And the rest redeemed.', 'Nicht schlecht. All put right in the end.', 'Kopf hoch! Every one right at last.'] },
    es: { coin: 'doblones', coin1: 'doblón', challenge: 'El Desafío', rank: 'Tu rango', level: 'Nivel', review: 'Repaso', tour: 'La Gran Vuelta',
      quiz: '¡Quiz rápido!', again: 'Otra vez', second: 'una segunda oportunidad', now: 'Ahora eres', promo: '¡Ascenso!',
      friend: 'amigo', take: 'Tómate tu tiempo.',
      timeout: ['¡Se acabó el tiempo!', '¡Ay!… the glass is empty.', '¡Demasiado tarde! The sand has run out.', 'Se terminó… for now.'],
      quizEnd: ['¡Perfecto! {N} out of {N} first time.', '¡Muy bien! And the rest redeemed.', 'No está mal. All put right in the end.', '¡Ánimo! Every one right at last.'] },
    it: { coin: 'fiorini', coin1: 'fiorino', challenge: 'La Sfida', rank: 'Il tuo grado', level: 'Livello', review: 'Ripasso', tour: "Il Giro d'Italia",
      quiz: 'Quiz lampo!', again: 'Ancora una volta', second: 'una seconda possibilità', now: 'Ora sei', promo: 'Promozione!',
      friend: 'amico mio', take: 'Prenditi il tuo tempo.',
      timeout: ['Tempo scaduto!', 'Ahimè… the glass is empty.', 'Troppo tardi! The sand has run out.', 'È finita… for now.'],
      quizEnd: ['Perfetto! {N} out of {N} first time.', 'Benissimo! And the rest redeemed.', 'Non male. All put right in the end.', 'Coraggio! Every one right at last.'] }
  };
  const RANKS = {
    eng: ['Day-tripper', 'Rambler', 'Apprentice', 'Regular', 'Bon viveur', 'Gourmet', 'Connoisseur', 'Wit', 'Scholar', 'Sage', 'Master', 'Laureate'],
    fr: SS.FRENCH_RANKS.slice(),
    de: ['Tourist', 'Spaziergänger', 'Lehrling', 'Stammgast', 'Genießer', 'Feinschmecker', 'Kenner', 'Schöngeist', 'Gelehrter', 'Weiser', 'Meister', 'Dichter und Denker'],
    es: ['Turista', 'Paseante', 'Aprendiz', 'Habitual', 'Vividor', 'Gastrónomo', 'Conocedor', 'Ingenioso', 'Erudito', 'Sabio', 'Maestro', 'Académico'],
    it: ['Turista', 'Passeggiatore', 'Apprendista', 'Cliente fisso', 'Buongustaio', 'Intenditore', 'Conoscitore', "Bell'ingegno", 'Erudito', 'Saggio', 'Maestro', 'Accademico']
  };
  // levels of eight, in the order the sayings are listed (easiest first); any spare sayings make the last levels nine or ten long.
  // The bonus sayings make one more level after the last (and its own rank: a legend).
  const BONUS = { eng: 'Legend', fr: 'Immortel', de: 'Legende', es: 'Leyenda', it: 'Leggenda' };
  ['eng', 'de', 'es', 'it'].forEach(l => {
    const list = SS.SAYINGS[l].filter(p => !p.bonus), n = Math.max(1, Math.floor(list.length / 8)), spare = list.length - 8 * n;
    const size = k => 8 + (k >= n - spare ? 1 : 0) + (spare > n && k >= 2 * n - spare ? 1 : 0);
    let k = 0, used = 0;
    list.forEach(p => { if (used >= size(k)) { k++; used = 0; } p.level = Math.min(n, k + 1); used++; });
    // the level names: spread the dozen so the last level carries the grandest
    if (n < RANKS[l].length) RANKS[l] = Array.from({ length: n }, (_, i) => RANKS[l][Math.round(i * (RANKS[l].length - 1) / Math.max(1, n - 1))]);
  });
  Object.keys(BONUS).forEach(l => {
    const top = Math.max(...SS.SAYINGS[l].filter(p => !p.bonus).map(p => p.level || 1));
    if (SS.SAYINGS[l].some(p => p.bonus)) { SS.SAYINGS[l].forEach(p => { if (p.bonus) p.level = top + 1; }); RANKS[l] = RANKS[l].slice(0, top).concat(BONUS[l]); }
  });
  // A word-for-word version that is itself the English idiom ("Better late than never", "Head in the clouds"), or close
  // to the meaning, would give the answer away: those sayings are shown without it (p.plain), in the question and the answer.
  // A saying can set plain: true or plain: false itself to override this.
  const STOP = new Set("a an the to be is it of in on and or you your one s are with for at by its that this not no".split(' '));
  const words = t => (t || '').toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).map(w => w.replace(/'s$/, '')).filter(w => w && !STOP.has(w));
  const sim = (a, b) => { const A = new Set(words(a)), B = new Set(words(b)); if (!A.size || !B.size) return 0; let n = 0; A.forEach(w => { if (B.has(w)) n++; }); return n / Math.min(A.size, B.size); };
  const KEEP = new Set(['fr72', 'de22', 'de60', 'de69', 'es79', 'es80', 'es99']);   // checked by hand: the literal doesn't give it away
  ['fr', 'de', 'es', 'it'].forEach(l => SS.SAYINGS[l].forEach(p => {
    if (KEEP.has(p.Id)) p.plain = false;
    if (p.plain === undefined) p.plain = sim(p.literal, p.english) >= 0.6 || sim(p.literal, p.meaning) >= 0.6;
  }));
  SS.SAYINGS.eng.forEach(p => { p.plain = true; });
  SS.LANG_WORDS = W; SS.LANG_RANKS = RANKS;

  // each game: name, title colours, the piece, voice, quote marks, and the host's words
  SS.LANGS = {
    eng: { name: 'Fish & Quips', lang: 'English', voice: 'en-GB', piece: 'fish', tiles: ['#6f7fa6', '#f6f0e0', '#c26d6a'], ink: ['#fdf8e8', '#4a5470', '#fdf8e8'],
      q: ['“', '”'], ask: 'What does it mean?', go: 'Off we go!',
      praise: ['Well done!', 'Smashing!', 'Brilliant!', 'Lovely stuff!', 'Splendid!', 'Jolly good!', 'Nicely done!', 'Cracking!', 'Marvellous!', 'Top notch!', 'Sterling work!', 'Champion!'],
      right: ['Spot on!', 'Exactly!', 'Quite right!', 'Bang on!', 'Bingo!'], wrong: ['Not quite.', 'Afraid not.', 'Close, but no.', 'Oh dear, no.'],
      lost: ['Oh dear! The tide got there first.', 'Washed away! Here it is anyway.', 'Bad luck! Here it is.'] },
    fr: { name: 'Baguettelle', lang: 'French', voice: 'fr-FR', piece: 'baguette', tiles: ['#7088b4', '#f6f0e0', '#c26d6a'], ink: ['#fdf8e8', '#4a5470', '#fdf8e8'],
      q: ['« ', ' »'], ask: "Qu'est-ce que ça veut dire ?", go: 'Allons-y !' },
    de: { name: 'Sprichwurst', lang: 'German', voice: 'de-DE', piece: 'bratwurst', tiles: ['#5d5853', '#c26d6a', '#d6bd78'], ink: ['#fdf8e8', '#fdf8e8', '#4a3a1a'],
      q: ['„', '“'], ask: 'Was bedeutet das?', go: "Los geht's!",
      praise: ['Super!', 'Toll!', 'Prima!', 'Klasse!', 'Wunderbar!', 'Sehr gut!', 'Spitze!', 'Bravo!', 'Ausgezeichnet!', 'Nicht schlecht!'],
      right: ['Genau!', 'Richtig!', 'Stimmt!', 'Perfekt!', 'Jawohl!'], wrong: ['Leider nein.', 'Falsch!', 'Nicht ganz…', 'Oje, nein.'],
      lost: ['Schade! Das Meer war schneller.', 'Oje, die Flut! Hier ist der Spruch.', 'Pech gehabt! Hier ist er trotzdem.'] },
    es: { name: 'Dichorizo', lang: 'Spanish', voice: 'es-ES', piece: 'chorizo', tiles: ['#c26d6a', '#dfc37e', '#c26d6a'], ink: ['#fdf8e8', '#5a4420', '#fdf8e8'],
      q: ['«', '»'], ask: '¿Qué significa?', go: '¡Vamos!',
      praise: ['¡Muy bien!', '¡Genial!', '¡Estupendo!', '¡Perfecto!', '¡Olé!', '¡Fenomenal!', '¡Bravo!', '¡Qué bien!', '¡Fantástico!', '¡Bien hecho!'],
      right: ['¡Exacto!', '¡Correcto!', '¡Eso es!', '¡Así es!'], wrong: ['Pues no.', '¡Qué va!', 'Casi… pero no.', 'Lo siento, no.'],
      lost: ['¡Qué pena! El mar fue más rápido.', '¡Ay, la marea! Aquí está el dicho.', 'No pasa nada. Aquí está.'] },
    it: { name: 'Linguine', lang: 'Italian', voice: 'it-IT', piece: 'pasta', tiles: ['#7aa684', '#f6f0e0', '#c26d6a'], ink: ['#fdf8e8', '#3f5444', '#fdf8e8'],
      q: ['«', '»'], ask: 'Che cosa vuol dire?', go: 'Andiamo!',
      praise: ['Bravo!', 'Benissimo!', 'Ottimo!', 'Perfetto!', 'Fantastico!', 'Bello!', 'Magnifico!', 'Grande!', 'Bene!', 'Splendido!'],
      right: ['Esatto!', 'Giusto!', 'Proprio così!', 'Corretto!'], wrong: ['Purtroppo no.', 'Sbagliato!', 'Quasi… ma no.', 'Eh no!'],
      lost: ['Peccato! Il mare è stato più veloce.', 'Ahi, la marea! Ecco il proverbio.', 'Non importa. Eccolo.'] }
  };
  // every game carries its words and ranks; Baguettelle's praise and verdicts come from french.js
  Object.keys(SS.LANGS).forEach(k => { SS.LANGS[k].w = SS.LANG_WORDS[k]; SS.LANGS[k].ranks = SS.LANG_RANKS[k]; });
  Object.assign(SS.LANGS.fr, { praise: SS.FRENCH_QUIPS, right: SS.FRENCH_RIGHT, wrong: SS.FRENCH_WRONG, lost: SS.FRENCH_LOST });
})();

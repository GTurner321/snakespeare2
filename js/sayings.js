/* ==========================================================================
   PHRASE ISLANDS — sayings.js
   The other sayings games, built like Baguettelle (practice only for now; levels and quizzes to come):
     de  Sprichwurst     German sayings     a bratwurst with ketchup and mustard
     es  Dichorizo       Spanish sayings    a chorizo, with the odd slice
     it  Gran Proverbio  Italian sayings    a red racing car trailing the flag
   Each saying: phrase, literal, meaning, alts (wrong meanings), scenes ([native, English] lines), origin, english.
   SS.LANGS holds each game's name, colours, voice and the words its host uses.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const S = (id, phrase, literal, meaning, alts, scenes, origin, english) => ({ Id: id, phrase, literal, meaning, alts, scenes, origin, english, level: 1 });

  const DE = [
    S('de1', "Ich verstehe nur Bahnhof", "I only understand 'station'", "I don't understand a thing",
      ["I want to go home", "I'm in a hurry", "I'm lost"], [
      [["Verstehst du die Hausaufgaben?", "Do you understand the homework?"], ["Ich verstehe nur Bahnhof.", "It's all Greek to me."]],
      [["Der Techniker erklärt das neue Handy…", "The technician is explaining the new phone…"], ["…und ich verstehe nur Bahnhof.", "…and I don't understand a word."]]],
      "Often traced to soldiers at the end of the First World War: all they wanted to hear about was the station and the train home.", "It's all Greek to me"),
    S('de2', "Da steppt der Bär", "The bear tap-dances there", "It's where the party is",
      ["It's dangerous there", "Everyone is asleep", "It's very cold there"], [
      [["Kommst du heute Abend zur Party?", "Are you coming to the party tonight?"], ["Natürlich! Da steppt der Bär!", "Of course! That's where it's all happening!"]],
      [["Wie war das Stadtfest?", "How was the town festival?"], ["Da hat der Bär gesteppt. Bis drei Uhr morgens.", "It was buzzing. Until three in the morning."]]],
      "Probably from the dancing bears once shown at fairs: where a bear was dancing, there was a crowd and a good time.", "That's where it's all happening"),
    S('de3', "Tomaten auf den Augen haben", "To have tomatoes on your eyes", "To miss something obvious",
      ["To be very tired", "To be crying", "To be blushing"], [
      [["Wo ist meine Brille?", "Where are my glasses?"], ["Auf deinem Kopf! Hast du Tomaten auf den Augen?", "On your head! Are you blind?"]],
      [["Er hat das Stoppschild nicht gesehen.", "He didn't see the stop sign."], ["Er hatte wohl Tomaten auf den Augen.", "He must have been blind."]]],
      "Perhaps from red, swollen eyes after too little sleep, which see nothing clearly.", "Can't see what's right in front of you"),
    S('de4', "Das ist nicht mein Bier", "That's not my beer", "That's not my problem",
      ["I don't like that", "That's not my turn", "I didn't order that"], [
      [["Der Drucker ist schon wieder kaputt!", "The printer is broken again!"], ["Das ist nicht mein Bier. Ruf den Techniker.", "Not my problem. Call the technician."]],
      [["Dein Bruder hat sein Zimmer nicht aufgeräumt.", "Your brother hasn't tidied his room."], ["Das ist nicht mein Bier.", "That's not my problem."]]],
      "Your own beer is your business; someone else's is not.", "Not my cup of tea (or not my problem)"),
    S('de5', "Schwein haben", "To have pig", "To be lucky",
      ["To be greedy", "To be messy", "To be in trouble"], [
      [["Ich habe den letzten Zug gerade noch erwischt.", "I only just caught the last train."], ["Da hast du aber Schwein gehabt!", "You were lucky!"]],
      [["Er hat im Lotto gewonnen!", "He won the lottery!"], ["Der hat Schwein!", "Lucky him!"]]],
      "One story says the loser at medieval contests got a pig as a booby prize — still something worth having. Pigs are lucky symbols in Germany.", "To be lucky"),
    S('de6', "Die Daumen drücken", "To press the thumbs", "To keep your fingers crossed",
      ["To be stubborn", "To push hard", "To be nervous"], [
      [["Morgen habe ich meine Prüfung.", "My exam is tomorrow."], ["Ich drücke dir die Daumen!", "I'll keep my fingers crossed for you!"]],
      [["Hoffentlich regnet es nicht beim Picknick.", "I hope it doesn't rain at the picnic."], ["Daumen drücken!", "Fingers crossed!"]]],
      "Thought by some to go back to the Romans: a thumb held down could spare a defeated gladiator.", "Fingers crossed"),
    S('de7', "Jetzt geht es um die Wurst", "Now it's about the sausage", "This is the moment that counts",
      ["It's time to eat", "Now we can relax", "It's all a joke"], [
      [["Letzte Minute, und es steht eins zu eins!", "Last minute, and it's one-all!"], ["Jetzt geht es um die Wurst!", "This is the moment that counts!"]],
      [["Morgen ist das große Vorstellungsgespräch.", "Tomorrow is the big interview."], ["Dann geht es um die Wurst.", "Then it's crunch time."]]],
      "At village fairs, a sausage was a prize in races and games: now the prize is at stake.", "It's crunch time"),
    S('de8', "Alles hat ein Ende, nur die Wurst hat zwei", "Everything has an end, only the sausage has two", "All good things come to an end",
      ["Always save some food for later", "Every story has two sides", "Share everything with a friend"], [
      [["Die Ferien sind schon vorbei?", "The holidays are over already?"], ["Alles hat ein Ende, nur die Wurst hat zwei.", "All good things come to an end."]],
      [["Das Konzert war so schön. Schade, dass es aus ist.", "The concert was so lovely. Shame it's over."], ["Tja, alles hat ein Ende, nur die Wurst hat zwei.", "Well, all good things come to an end."]]],
      "A jokey saying, made popular by a 1980s German song.", "All good things come to an end")
  ];

  const ES = [
    S('es1', "Estar en las nubes", "To be in the clouds", "To be daydreaming",
      ["To be very happy", "To be flying somewhere", "To be very proud"], [
      [["¿Me estás escuchando?", "Are you listening to me?"], ["Perdona, estaba en las nubes.", "Sorry, I was miles away."]],
      [["Juan ha puesto sal en el café.", "Juan has put salt in his coffee."], ["Siempre está en las nubes.", "He's always daydreaming."]]],
      "The same picture as in English and French: someone dreaming among the clouds.", "To have your head in the clouds"),
    S('es2', "Ser pan comido", "To be eaten bread", "To be really easy",
      ["To be old news", "To be very cheap", "To be finished"], [
      [["¿Es difícil el examen?", "Is the exam hard?"], ["¡Qué va! Es pan comido.", "Not at all! It's a piece of cake."]],
      [["¿Puedes arreglar la bicicleta?", "Can you fix the bike?"], ["Pan comido.", "Easy."]]],
      "Bread that's already eaten needs no more effort.", "A piece of cake"),
    S('es3', "Tomar el pelo", "To take the hair", "To tease someone",
      ["To give someone a haircut", "To steal from someone", "To make someone angry"], [
      [["¡Te ha tocado la lotería!", "You've won the lottery!"], ["¿De verdad? ¿O me estás tomando el pelo?", "Really? Or are you pulling my leg?"]],
      [["Mi abuelo dice que tiene doscientos años.", "My grandad says he's two hundred years old."], ["Te está tomando el pelo.", "He's teasing you."]]],
      "Perhaps from pulling someone's hair as a playful prank.", "To pull someone's leg"),
    S('es4', "Estar como una cabra", "To be like a goat", "To be a bit crazy",
      ["To be very stubborn", "To be very hungry", "To be very strong"], [
      [["Mi vecino baila en el jardín a las tres de la mañana.", "My neighbour dances in the garden at three in the morning."], ["Está como una cabra.", "He's a bit crazy."]],
      [["Quiero nadar en el mar en enero.", "I want to swim in the sea in January."], ["¡Estás como una cabra!", "You're mad!"]]],
      "Goats leap about in wild, sudden ways.", "Mad as a hatter"),
    S('es5', "No tener pelos en la lengua", "To have no hairs on your tongue", "To say exactly what you think",
      ["To be very shy", "To be a fussy eater", "To tell lies"], [
      [["Tu abuela le dijo al alcalde que era aburrido.", "Your grandma told the mayor he was boring."], ["No tiene pelos en la lengua.", "She doesn't mince her words."]],
      [["¿Qué opinas de mi peinado?", "What do you think of my hairstyle?"], ["Ya sabes que no tengo pelos en la lengua…", "You know I always say what I think…"]]],
      "Nothing on the tongue holds the words back.", "Not to mince your words"),
    S('es6', "Ponerse las pilas", "To put your batteries in", "To get your act together",
      ["To charge your phone", "To get very angry", "To have a rest"], [
      [["Mañana es el examen y no he estudiado.", "The exam is tomorrow and I haven't studied."], ["¡Pues ponte las pilas!", "Then get your act together!"]],
      [["El equipo va perdiendo dos a cero.", "The team is losing two-nil."], ["Tienen que ponerse las pilas.", "They need to get going."]]],
      "A modern saying: a toy or torch with fresh batteries springs back to life.", "To get your act together"),
    S('es7', "Más vale tarde que nunca", "Better late than never", "Better late than never",
      ["Never put off till tomorrow", "Slow and steady wins the race", "There's no rush"], [
      [["¡Por fin llegas! La cena está fría.", "Here you are at last! Dinner's cold."], ["Más vale tarde que nunca.", "Better late than never."]],
      [["Mi padre aprende a nadar a los setenta años.", "My dad is learning to swim at seventy."], ["Más vale tarde que nunca.", "Better late than never."]]],
      "An ancient saying, found in Latin as 'potius sero quam numquam'.", "Better late than never"),
    S('es8', "Meter la pata", "To put your paw in", "To make an embarrassing mistake",
      ["To get your feet wet", "To walk very slowly", "To step on someone's foot"], [
      [["Le pregunté a Ana por su novio… y ya no tiene novio.", "I asked Ana about her boyfriend… and she doesn't have one any more."], ["¡Has metido la pata!", "You've put your foot in it!"]],
      [["Dije la sorpresa delante del cumpleañero.", "I told the surprise in front of the birthday boy."], ["Metiste la pata.", "You blew it."]]],
      "Perhaps an animal putting its paw into a trap.", "To put your foot in it")
  ];

  const IT = [
    S('it1', "In bocca al lupo", "Into the wolf's mouth", "Good luck!",
      ["Watch out!", "Be careful what you say", "Hurry up!"], [
      [["Domani ho l'esame.", "Tomorrow I have the exam."], ["In bocca al lupo! — Crepi!", "Good luck! — Thanks!"]],
      [["Stasera canto davanti a tutta la scuola.", "Tonight I'm singing in front of the whole school."], ["In bocca al lupo!", "Break a leg!"]]],
      "Probably a hunters' wish. The answer is always 'Crepi!' (may the wolf die!), never 'grazie'.", "Break a leg"),
    S('it2', "Non vedo l'ora", "I don't see the hour", "I can't wait",
      ["I don't know the time", "I'm in no hurry", "I've lost my watch"], [
      [["Sabato andiamo al mare.", "On Saturday we're going to the seaside."], ["Non vedo l'ora!", "I can't wait!"]],
      [["Arriva la nonna domani.", "Grandma arrives tomorrow."], ["Non vedo l'ora di vederla.", "I can't wait to see her."]]],
      "Wanting a moment so much you can't see the hour arrive soon enough.", "I can't wait"),
    S('it3', "Avere le mani in pasta", "To have your hands in the dough", "To be involved in everything",
      ["To be a good cook", "To be very messy", "To be very busy at work"], [
      [["Chi organizza la festa del paese?", "Who organises the village festival?"], ["Mario. Ha le mani in pasta dappertutto.", "Mario. He has a finger in every pie."]],
      [["Come ha avuto i biglietti?", "How did he get the tickets?"], ["Ha le mani in pasta.", "He has his contacts."]]],
      "A baker with hands in the dough is part of the work, right in the middle of it.", "To have a finger in every pie"),
    S('it4', "Essere al verde", "To be at the green", "To have no money",
      ["To be feeling sick", "To be very young", "To be out in the countryside"], [
      [["Vieni al cinema stasera?", "Coming to the cinema tonight?"], ["Non posso, sono al verde.", "I can't, I'm broke."]],
      [["Fine del mese…", "End of the month…"], ["…e siamo tutti al verde.", "…and we're all broke."]]],
      "One story says candles used for timing auctions had green-painted bottoms: when the flame reached the green, time (and money) was up.", "To be broke"),
    S('it5', "Acqua in bocca", "Water in your mouth", "Keep it a secret",
      ["I'm very thirsty", "Don't talk while eating", "That looks delicious"], [
      [["Domani c'è la festa a sorpresa per Luca.", "Tomorrow there's a surprise party for Luca."], ["Acqua in bocca!", "Mum's the word!"]],
      [["Ti dico un segreto, ma acqua in bocca.", "I'll tell you a secret, but keep it to yourself."], ["Promesso.", "Promise."]]],
      "Nobody can speak with a mouthful of water. A folk tale tells of a gossip told to hold water in her mouth whenever she wanted to talk.", "Mum's the word"),
    S('it6', "Chi dorme non piglia pesci", "Who sleeps doesn't catch fish", "You have to get going to get results",
      ["Fishing is a waste of time", "Sleep is good for you", "Be patient and wait"], [
      [["Sono le dieci e sei ancora a letto!", "It's ten o'clock and you're still in bed!"], ["Chi dorme non piglia pesci.", "The early bird catches the worm."]],
      [["Le iscrizioni chiudono oggi.", "Sign-ups close today."], ["Allora sbrigati: chi dorme non piglia pesci.", "Then hurry: you snooze, you lose."]]],
      "Fishermen go out before dawn; a sleeping one catches nothing.", "The early bird catches the worm"),
    S('it7', "Tutto fa brodo", "Everything makes broth", "Every little helps",
      ["Soup is good for you", "Too many cooks spoil the broth", "Waste not, want not"], [
      [["Ho trovato solo due euro per il regalo.", "I only found two euros for the present."], ["Tutto fa brodo.", "Every little helps."]],
      [["So dire solo tre parole in italiano.", "I can only say three words in Italian."], ["Tutto fa brodo!", "It all counts!"]]],
      "Into the broth pot goes every scrap: it all adds flavour.", "Every little helps"),
    S('it8', "Prendere due piccioni con una fava", "To catch two pigeons with one bean", "To get two things done at once",
      ["To be very lucky", "To share fairly", "To be very greedy"], [
      [["Vado in posta e poi compro il pane.", "I'm going to the post office and then buying bread."], ["Prendi due piccioni con una fava.", "Two jobs in one trip."]],
      [["Studio l'italiano guardando i film.", "I study Italian by watching films."], ["Due piccioni con una fava!", "Two birds with one stone!"]]],
      "From bird-catching: one bean as bait, two pigeons in the trap.", "To kill two birds with one stone")
  ];

  SS.SAYINGS = { fr: SS.FRENCH, de: DE, es: ES, it: IT };

  // each game: name, title colours, the piece, voice, quote marks, and the host's words
  SS.LANGS = {
    fr: { name: 'Baguettelle', lang: 'French', voice: 'fr-FR', piece: 'baguette', tiles: ['#7088b4', '#f6f0e0', '#c26d6a'], ink: ['#fdf8e8', '#4a5470', '#fdf8e8'],
      q: ['« ', ' »'], ask: "Qu'est-ce que ça veut dire ?", go: 'Allons-y !', coin: 'écus' },
    de: { name: 'Sprichwurst', lang: 'German', voice: 'de-DE', piece: 'bratwurst', tiles: ['#4a4a4a', '#c0504d', '#d9b44a'], ink: ['#fdf8e8', '#fdf8e8', '#3a2a10'],
      q: ['„', '“'], ask: 'Was bedeutet das?', go: "Los geht's!",
      praise: ['Super!', 'Toll!', 'Prima!', 'Klasse!', 'Wunderbar!', 'Sehr gut!', 'Spitze!', 'Bravo!', 'Ausgezeichnet!', 'Nicht schlecht!'],
      right: ['Genau!', 'Richtig!', 'Stimmt!', 'Perfekt!', 'Jawohl!'], wrong: ['Leider nein.', 'Falsch!', 'Nicht ganz…', 'Oje, nein.'],
      lost: ['Schade! Das Meer war schneller.', 'Oje, die Flut! Hier ist der Spruch.', 'Pech gehabt! Hier ist er trotzdem.'] },
    es: { name: 'Dichorizo', lang: 'Spanish', voice: 'es-ES', piece: 'chorizo', tiles: ['#c0504d', '#e2b84e', '#c0504d'], ink: ['#fdf8e8', '#5a3a10', '#fdf8e8'],
      q: ['«', '»'], ask: '¿Qué significa?', go: '¡Vamos!',
      praise: ['¡Muy bien!', '¡Genial!', '¡Estupendo!', '¡Perfecto!', '¡Olé!', '¡Fenomenal!', '¡Bravo!', '¡Qué bien!', '¡Fantástico!', '¡Bien hecho!'],
      right: ['¡Exacto!', '¡Correcto!', '¡Eso es!', '¡Así es!'], wrong: ['Pues no.', '¡Qué va!', 'Casi… pero no.', 'Lo siento, no.'],
      lost: ['¡Qué pena! El mar fue más rápido.', '¡Ay, la marea! Aquí está el dicho.', 'No pasa nada. Aquí está.'] },
    it: { name: 'Gran Proverbio', lang: 'Italian', voice: 'it-IT', piece: 'car', tiles: ['#5e9e6e', '#f6f0e0', '#c26d6a'], ink: ['#fdf8e8', '#3a5040', '#fdf8e8'],
      q: ['«', '»'], ask: 'Che cosa vuol dire?', go: 'Andiamo!',
      praise: ['Bravo!', 'Benissimo!', 'Ottimo!', 'Perfetto!', 'Fantastico!', 'Bello!', 'Magnifico!', 'Grande!', 'Bene!', 'Splendido!'],
      right: ['Esatto!', 'Giusto!', 'Proprio così!', 'Corretto!'], wrong: ['Purtroppo no.', 'Sbagliato!', 'Quasi… ma no.', 'Eh no!'],
      lost: ['Peccato! Il mare è stato più veloce.', 'Ahi, la marea! Ecco il proverbio.', 'Non importa. Eccolo.'] }
  };
})();

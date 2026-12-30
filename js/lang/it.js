/* ==========================================================================
   PHRASE ISLANDS — lang/it.js · Gran Proverbio (Italian sayings)
   Each: phrase, literal, meaning, alts (wrong meanings), scenes ([Italian, English] lines), origin, english.
   Levels of eight follow the order here (easiest first); see langs.js.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const S = (n, phrase, literal, meaning, alts, scenes, origin, english) => ({ Id: 'it' + n, phrase, literal, meaning, alts, scenes, origin, english });
  (SS.SAYINGS = SS.SAYINGS || {}).it = [
    S(1, "In bocca al lupo", "Into the wolf's mouth", "Good luck!",
      ["Watch out!", "Be careful what you say", "Hurry up!"], [
      [["Domani ho l'esame.", "Tomorrow I have the exam."], ["In bocca al lupo! — Crepi!", "Good luck! — Thanks!"]],
      [["Stasera canto davanti a tutta la scuola.", "Tonight I'm singing in front of the whole school."], ["In bocca al lupo!", "Break a leg!"]],
      [["Oggi è il mio primo giorno di lavoro.", "Today is my first day at work."], ["In bocca al lupo! Andrà benissimo.", "Good luck! It'll go brilliantly."]]],
      "Probably a hunters' wish. The answer is always 'Crepi!' (may the wolf die!), never 'grazie'.", "Break a leg"),
    S(2, "Non vedo l'ora", "I don't see the hour", "I can't wait",
      ["I don't know the time", "I'm in no hurry", "I've lost my watch"], [
      [["Sabato andiamo al mare.", "On Saturday we're going to the seaside."], ["Non vedo l'ora!", "I can't wait!"]],
      [["Arriva la nonna domani.", "Grandma arrives tomorrow."], ["Non vedo l'ora di vederla.", "I can't wait to see her."]],
      [["Fra una settimana cominciano le vacanze.", "The holidays start in a week."], ["Non vedo l'ora!", "I can't wait!"]]],
      "Wanting a moment so much you can't see the hour arrive soon enough.", "I can't wait"),
    S(3, "Avere le mani in pasta", "To have your hands in the dough", "To be involved in everything",
      ["To be a good cook", "To be very messy", "To be very busy at work"], [
      [["Chi organizza la festa del paese?", "Who organises the village festival?"], ["Mario. Ha le mani in pasta dappertutto.", "Mario. He has a finger in every pie."]],
      [["Come ha avuto i biglietti?", "How did he get the tickets?"], ["Ha le mani in pasta.", "He has his contacts."]],
      [["Mia zia ha le mani in pasta in tutto il quartiere.", "My aunt is involved in everything in the neighbourhood."], ["Sa tutto di tutti.", "She knows everything about everyone."]]],
      "A baker with hands in the dough is part of the work, right in the middle of it.", "To have a finger in every pie"),
    S(4, "Essere al verde", "To be at the green", "To have no money",
      ["To be feeling sick", "To be very young", "To be out in the countryside"], [
      [["Vieni al cinema stasera?", "Coming to the cinema tonight?"], ["Non posso, sono al verde.", "I can't, I'm broke."]],
      [["Fine del mese…", "End of the month…"], ["…e siamo tutti al verde.", "…and we're all broke."]],
      [["Dopo le vacanze sono completamente al verde.", "After the holidays I'm completely broke."], ["Allora pizza a casa!", "Then it's pizza at home!"]]],
      "One story says candles used for timing auctions had green-painted bottoms: when the flame reached the green, time (and money) was up.", "To be broke"),
    S(5, "Acqua in bocca", "Water in your mouth", "Keep it a secret",
      ["I'm very thirsty", "Don't talk while eating", "That looks delicious"], [
      [["Domani c'è la festa a sorpresa per Luca.", "Tomorrow there's a surprise party for Luca."], ["Acqua in bocca!", "Mum's the word!"]],
      [["Ti dico un segreto, ma acqua in bocca.", "I'll tell you a secret, but keep it to yourself."], ["Promesso.", "Promise."]],
      [["Ho comprato un cucciolo per la mamma.", "I've bought a puppy for Mum."], ["Acqua in bocca fino a domenica!", "Not a word until Sunday!"]]],
      "Nobody can speak with a mouthful of water. A folk tale tells of a gossip told to hold water in her mouth whenever she wanted to talk.", "Mum's the word"),
    S(6, "Chi dorme non piglia pesci", "Who sleeps doesn't catch fish", "You have to get going to get results",
      ["Fishing is a waste of time", "Sleep is good for you", "Be patient and wait"], [
      [["Sono le dieci e sei ancora a letto!", "It's ten o'clock and you're still in bed!"], ["Chi dorme non piglia pesci.", "The early bird catches the worm."]],
      [["Le iscrizioni chiudono oggi.", "Sign-ups close today."], ["Allora sbrigati: chi dorme non piglia pesci.", "Then hurry: you snooze, you lose."]],
      [["I biglietti sono già finiti?", "The tickets have already sold out?"], ["Eh sì. Chi dorme non piglia pesci.", "Yes. You snooze, you lose."]]],
      "Fishermen go out before dawn; a sleeping one catches nothing.", "The early bird catches the worm"),
    S(7, "Tutto fa brodo", "Everything makes broth", "Every little helps",
      ["Soup is good for you", "Too many cooks spoil the broth", "Waste not, want not"], [
      [["Ho trovato solo due euro per il regalo.", "I only found two euros for the present."], ["Tutto fa brodo.", "Every little helps."]],
      [["So dire solo tre parole in italiano.", "I can only say three words in Italian."], ["Tutto fa brodo!", "It all counts!"]],
      [["Ho corso solo dieci minuti oggi.", "I only ran for ten minutes today."], ["Tutto fa brodo.", "Every little helps."]]],
      "Into the broth pot goes every scrap: it all adds flavour.", "Every little helps"),
    S(8, "Prendere due piccioni con una fava", "To catch two pigeons with one bean", "To get two things done at once",
      ["To be very lucky", "To share fairly", "To be very greedy"], [
      [["Vado in posta e poi compro il pane.", "I'm going to the post office and then buying bread."], ["Prendi due piccioni con una fava.", "Two jobs in one trip."]],
      [["Studio l'italiano guardando i film.", "I study Italian by watching films."], ["Due piccioni con una fava!", "Two birds with one stone!"]],
      [["Porto il cane al parco e incontro i miei amici.", "I take the dog to the park and meet my friends."], ["Due piccioni con una fava.", "Two birds with one stone."]]],
      "From bird-catching: one bean as bait, two pigeons in the trap.", "To kill two birds with one stone"),
    S(9, "Costare un occhio della testa", "To cost an eye from your head", "To cost a fortune",
      ["To be hard to see", "To give you a headache", "To be worth looking at"], [
      [["Questa borsa costa un occhio della testa!", "This bag costs a fortune!"], ["Allora la guardiamo e basta.", "Then we'll just look at it."]],
      [["Un caffè a Venezia mi è costato un occhio della testa.", "A coffee in Venice cost me a fortune."], ["Ma la vista era gratis.", "But the view was free."]],
      [["Il meccanico? Un occhio della testa.", "The mechanic? An arm and a leg."], ["La prossima volta, la bicicletta.", "Next time, the bike."]]],
      "Your eyes are among the most precious things you have — the same picture as in French and Spanish.", "To cost an arm and a leg"),
    S(10, "Avere la testa tra le nuvole", "To have your head among the clouds", "To be daydreaming",
      ["To be very tall", "To be very proud", "To feel dizzy"], [
      [["Hai messo il latte nell'armadio.", "You've put the milk in the cupboard."], ["Scusa, ho la testa tra le nuvole.", "Sorry, I'm miles away."]],
      [["Marco guarda fuori dalla finestra da un'ora.", "Marco has been looking out of the window for an hour."], ["Ha la testa tra le nuvole. È innamorato.", "He's daydreaming. He's in love."]],
      [["Perché hai due calzini diversi?", "Why are you wearing odd socks?"], ["La mattina ho sempre la testa tra le nuvole.", "I'm always daydreaming in the morning."]]],
      "The same picture as in English: someone dreaming among the clouds.", "To have your head in the clouds"),
    S(11, "Essere in gamba", "To be in leg", "To be smart and capable",
      ["To be a fast runner", "To be on your feet all day", "To be very tall"], [
      [["La nuova insegnante è molto in gamba.", "The new teacher is really capable."], ["Sì, spiega benissimo.", "Yes, she explains brilliantly."]],
      [["Mio nonno a novant'anni è ancora in gamba.", "My grandad is still sharp at ninety."], ["Che bello!", "How lovely!"]],
      [["Sei proprio in gamba! Hai finito tutto in un'ora.", "You're really good! You finished it all in an hour."], ["Grazie!", "Thanks!"]]],
      "Someone steady on their legs can handle whatever comes.", "On the ball"),
    S(12, "Fare una bella figura", "To make a beautiful figure", "To make a good impression",
      ["To be good at drawing", "To lose weight", "To dress up for a party"], [
      [["Domani conosco i genitori della mia ragazza.", "Tomorrow I'm meeting my girlfriend's parents."], ["Porta dei fiori. Farai una bella figura.", "Take some flowers. You'll make a good impression."]],
      [["Il nostro coro ha fatto una bella figura al concerto.", "Our choir did really well at the concert."], ["Bravi tutti!", "Well done, everyone!"]],
      [["Ho dimenticato il nome del direttore.", "I forgot the head teacher's name."], ["Non proprio una bella figura…", "Not exactly a great impression…"]]],
      "'La bella figura' — looking good and behaving well in public — matters a lot in Italian life.", "To make a good impression"),
    S(13, "Piove a catinelle", "It's raining by the basinful", "It's pouring with rain",
      ["It's very windy", "The roof is leaking", "It's a lovely day"], [
      [["Andiamo al parco?", "Shall we go to the park?"], ["Piove a catinelle!", "It's pouring!"]],
      [["Piove a catinelle e ho dimenticato l'ombrello.", "It's pouring and I've forgotten my umbrella."], ["Prendi il mio.", "Take mine."]],
      [["Il cane non vuole uscire.", "The dog doesn't want to go out."], ["Piove a catinelle. Il cane è più furbo di noi.", "It's pouring. The dog is cleverer than us."]]],
      "Rain falling as if poured from washing basins.", "It's raining cats and dogs"),
    S(14, "Rompere il ghiaccio", "To break the ice", "To get a conversation started",
      ["To go skating", "To make a cold drink", "To have an argument"], [
      [["Nessuno parla alla festa.", "Nobody is talking at the party."], ["Racconta una barzelletta per rompere il ghiaccio.", "Tell a joke to break the ice."]],
      [["Il primo giorno di scuola è difficile.", "The first day of school is hard."], ["Un gioco aiuta a rompere il ghiaccio.", "A game helps break the ice."]],
      [["Il cane ha rotto il ghiaccio: ora siamo tutti amici.", "The dog broke the ice: now we're all friends."], ["Bravo cane!", "Good dog!"]]],
      "Ships broke the winter ice to open a way through; the same picture as in English.", "To break the ice"),
    S(15, "Avere un diavolo per capello", "To have a devil for every hair", "To be furious",
      ["To have messy hair", "To be very naughty", "To be very clever"], [
      [["Il treno è in ritardo di due ore.", "The train is two hours late."], ["E papà ha un diavolo per capello.", "And Dad is fuming."]],
      [["Non parlare con il capo oggi.", "Don't talk to the boss today."], ["Perché? — Ha un diavolo per capello.", "Why? — He's in a terrible mood."]],
      [["Qualcuno ha mangiato la mia torta!", "Somebody's eaten my cake!"], ["Ha un diavolo per capello.", "She's furious."]]],
      "So angry that a little devil seems to sit on every hair.", "To be hopping mad"),
    S(16, "Essere come il prezzemolo", "To be like parsley", "To turn up everywhere",
      ["To be very healthy", "To be very green", "To be easy to forget"], [
      [["C'è anche Paolo a questa festa?", "Paolo is at this party too?"], ["Certo, è come il prezzemolo: sta dappertutto.", "Of course, he turns up everywhere."]],
      [["Il mio fratellino è come il prezzemolo.", "My little brother is everywhere."], ["Anche in bagno!", "Even in the bathroom!"]],
      [["Questa canzone è come il prezzemolo: la senti ovunque.", "This song is everywhere: you hear it all over the place."], ["Sì, basta!", "Yes, enough!"]]],
      "Parsley goes into almost every Italian dish.", "To pop up everywhere"),
    S(17, "Non avere peli sulla lingua", "To have no hairs on your tongue", "To say exactly what you think",
      ["To be very shy", "To be a fussy eater", "To tell lies"], [
      [["Mia nonna ha detto al sindaco che è noioso.", "My grandma told the mayor he's boring."], ["Non ha peli sulla lingua.", "She doesn't mince her words."]],
      [["Come mi sta questo cappello?", "How does this hat look on me?"], ["Sai che non ho peli sulla lingua…", "You know I always say what I think…"]],
      [["Il nuovo allenatore non ha peli sulla lingua.", "The new coach says exactly what he thinks."], ["Almeno è chiaro.", "At least he's clear."]]],
      "Nothing on the tongue holds the words back — the same saying as in Spanish.", "Not to mince your words"),
    S(18, "Prendere lucciole per lanterne", "To take fireflies for lanterns", "To get completely the wrong idea",
      ["To be afraid of the dark", "To stay up late", "To be easily impressed"], [
      [["Pensavo che la festa fosse oggi!", "I thought the party was today!"], ["Hai preso lucciole per lanterne: è domani.", "You've got the wrong idea: it's tomorrow."]],
      [["Credevo che fosse il direttore, ma era il cuoco.", "I thought he was the head teacher, but he was the cook."], ["Lucciole per lanterne!", "Totally wrong!"]],
      [["Non prendere lucciole per lanterne: quello non è un orso, è un cane grande.", "Don't get the wrong idea: that's not a bear, it's a big dog."], ["Meno male!", "Thank goodness!"]]],
      "Mistaking the tiny lights of fireflies for real lanterns on a dark night.", "To get the wrong end of the stick"),
    S(19, "Fare orecchie da mercante", "To make merchant's ears", "To pretend not to hear",
      ["To listen carefully", "To be good at selling", "To gossip"], [
      [["Bambini, a letto!", "Children, bed!"], ["Fanno orecchie da mercante, come sempre.", "They're pretending not to hear, as always."]],
      [["Ho chiesto un aumento al capo.", "I asked the boss for a pay rise."], ["E lui ha fatto orecchie da mercante?", "And he turned a deaf ear?"]],
      [["Il gatto fa orecchie da mercante quando lo chiamo.", "The cat ignores me when I call him."], ["Tranne quando apri il tonno.", "Except when you open the tuna."]]],
      "A market trader hears only what suits the sale.", "To turn a deaf ear"),
    S(20, "Tutto il mondo è paese", "The whole world is a village", "People are the same everywhere",
      ["Travel is too expensive", "There's no place like home", "The world is very small"], [
      [["Anche in Giappone i bambini non vogliono fare i compiti!", "Even in Japan, children don't want to do their homework!"], ["Tutto il mondo è paese.", "People are the same everywhere."]],
      [["A Londra la gente si lamenta del tempo, come qui.", "In London people complain about the weather, like here."], ["Tutto il mondo è paese.", "It's the same the world over."]],
      [["I nonni di tutto il mondo dicono «ai miei tempi…».", "Grandparents all over the world say 'in my day…'."], ["Tutto il mondo è paese!", "People are the same everywhere!"]]],
      "However far you go, you find the same ways as in your own village.", "It's the same the world over"),
    S(21, "Chi va piano va sano e va lontano", "Who goes slowly goes safely and goes far", "Slow and steady wins the race",
      ["Always drive carefully", "Walking is healthy", "Long journeys are tiring"], [
      [["Corri, corri, siamo in ritardo!", "Run, run, we're late!"], ["Chi va piano va sano e va lontano.", "Slow and steady wins the race."]],
      [["Imparo cinque parole al giorno.", "I learn five words a day."], ["Benissimo. Chi va piano va sano e va lontano.", "Excellent. Slow and steady wins the race."]],
      [["La tartaruga ha vinto la gara!", "The tortoise won the race!"], ["Chi va piano va sano e va lontano.", "Slow and steady wins the race."]]],
      "An old travellers' proverb: rushing leads to accidents.", "Slow and steady wins the race"),
    S(22, "L'abito non fa il monaco", "The habit doesn't make the monk", "Don't judge by appearances",
      ["Dress for the job you want", "Good manners cost nothing", "Practise what you preach"], [
      [["Quel signore in ciabatte è il proprietario?", "That man in slippers is the owner?"], ["Sì. L'abito non fa il monaco.", "Yes. Don't judge by appearances."]],
      [["Questo ristorante sembra brutto.", "This restaurant looks shabby."], ["L'abito non fa il monaco. Assaggia la pasta!", "Don't judge a book by its cover. Taste the pasta!"]],
      [["Ha un vestito elegantissimo, ma è maleducato.", "He has a very smart suit, but he's rude."], ["L'abito non fa il monaco.", "Clothes don't make the man."]]],
      "The same medieval saying as in French: wearing a monk's habit doesn't make you a monk.", "Don't judge a book by its cover"),
    S(23, "Meglio tardi che mai", "Better late than never", "Better late than never",
      ["Never put off till tomorrow", "Slow and steady wins the race", "There's no rush"], [
      [["Finalmente sei arrivato! La cena è fredda.", "You've finally arrived! Dinner's cold."], ["Meglio tardi che mai.", "Better late than never."]],
      [["Mio padre impara a nuotare a settant'anni.", "My dad is learning to swim at seventy."], ["Meglio tardi che mai.", "Better late than never."]],
      [["Ti restituisco il libro dopo cinque anni.", "I'm returning your book after five years."], ["Meglio tardi che mai!", "Better late than never!"]]],
      "Ancient: the Roman historian Livy wrote 'potius sero quam numquam'.", "Better late than never"),
    S(24, "Ogni morte di papa", "Every death of a pope", "Very rarely",
      ["Every Sunday", "On special holidays", "When someone is sad"], [
      [["Tuo fratello ti telefona spesso?", "Does your brother phone you often?"], ["Ogni morte di papa.", "Once in a blue moon."]],
      [["Il mio vicino sorride ogni morte di papa.", "My neighbour smiles once in a blue moon."], ["Forse oggi è il giorno!", "Maybe today's the day!"]],
      [["Vado al cinema ogni morte di papa.", "I go to the cinema very rarely."], ["Allora vieni con noi stasera!", "Then come with us tonight!"]]],
      "A new pope is chosen only when the old one dies, which happens only every few years.", "Once in a blue moon"),
    S(25, "Rosso di sera, bel tempo si spera", "Red in the evening, good weather is hoped for", "A red sunset means fine weather tomorrow",
      ["Red clothes bring luck", "Evenings are the best time", "Always hope for the best"], [
      [["Guarda il cielo, è tutto rosso!", "Look at the sky, it's all red!"], ["Rosso di sera, bel tempo si spera. Domani spiaggia!", "Red sky at night. Beach tomorrow!"]],
      [["Il pescatore guarda il tramonto.", "The fisherman looks at the sunset."], ["Rosso di sera, bel tempo si spera.", "Red sky at night, shepherd's delight."]],
      [["Domani c'è la gita.", "The school trip is tomorrow."], ["Il cielo è rosso. Rosso di sera, bel tempo si spera!", "The sky is red. Red sky at night, shepherd's delight!"]]],
      "Weather lore: a red evening sky often means dry air coming from the west.", "Red sky at night, shepherd's delight"),
    S(26, "Chi trova un amico trova un tesoro", "Who finds a friend finds a treasure", "A true friend is worth more than riches",
      ["Friends often share money", "Treasure is hard to find", "Look after your belongings"], [
      [["Mi ha aiutato a traslocare tutto il giorno.", "He helped me move house all day."], ["Chi trova un amico trova un tesoro.", "A friend in need is a friend indeed."]],
      [["Siamo amiche dalla scuola materna.", "We've been friends since nursery school."], ["Chi trova un amico trova un tesoro.", "A true friend is a treasure."]],
      [["Il mio cane mi aspetta sempre alla porta.", "My dog always waits for me at the door."], ["Chi trova un amico trova un tesoro.", "A good friend is a treasure."]]],
      "An old proverb, going back to the Bible: 'a faithful friend is a sturdy shelter; whoever finds one has found a treasure'.", "A friend in need is a friend indeed"),
    S(27, "Non tutte le ciambelle riescono col buco", "Not all ring cakes come out with a hole", "Not everything turns out perfectly",
      ["Don't eat too many cakes", "Baking is hard", "There's always something missing"], [
      [["La mia torta è tutta storta.", "My cake is all lopsided."], ["Non tutte le ciambelle riescono col buco.", "You can't win them all."]],
      [["Il disegno non è venuto bene.", "The drawing didn't come out well."], ["Pazienza, non tutte le ciambelle riescono col buco.", "Never mind, not everything turns out perfect."]],
      [["Abbiamo perso, ma abbiamo giocato bene.", "We lost, but we played well."], ["Non tutte le ciambelle riescono col buco.", "You can't win them all."]]],
      "Even a good baker's ring cakes sometimes come out without their hole.", "You can't win them all"),
    S(28, "Dalle stelle alle stalle", "From the stars to the stables", "From the top to the bottom",
      ["From night to morning", "From the city to the country", "From rich to famous"], [
      [["Prima campioni, ora ultimi in classifica.", "Champions before, now bottom of the table."], ["Dalle stelle alle stalle.", "From hero to zero."]],
      [["Ieri un hotel a cinque stelle, oggi la tenda.", "Yesterday a five-star hotel, today a tent."], ["Dalle stelle alle stalle!", "From the sublime to the ridiculous!"]],
      [["Ha vinto il primo premio e poi ha perso il portafoglio.", "He won first prize and then lost his wallet."], ["Dalle stelle alle stalle.", "From the top to the bottom."]]],
      "A play on two words that sound alike: 'stelle' (stars) and 'stalle' (stables).", "From hero to zero"),
    S(29, "Paese che vai, usanza che trovi", "Country you go to, custom you find", "Follow local customs wherever you are",
      ["Travel broadens the mind", "Every country has its food", "Pack lightly"], [
      [["In Giappone ci si toglie le scarpe in casa.", "In Japan you take off your shoes indoors."], ["Paese che vai, usanza che trovi.", "When in Rome, do as the Romans do."]],
      [["Qui cenano alle sei di sera!", "They have dinner at six in the evening here!"], ["Paese che vai, usanza che trovi.", "Different places, different customs."]],
      [["Al mercato bisogna contrattare.", "You have to haggle at the market."], ["Paese che vai, usanza che trovi.", "When in Rome…"]]],
      "Every place has its own ways; the traveller adapts.", "When in Rome, do as the Romans do"),
    S(30, "Il mattino ha l'oro in bocca", "The morning has gold in its mouth", "Getting up early pays off",
      ["Breakfast is the best meal", "Morning breath is terrible", "The sunrise is beautiful"], [
      [["Perché ti alzi alle cinque?", "Why do you get up at five?"], ["Il mattino ha l'oro in bocca.", "The early bird catches the worm."]],
      [["Il fornaio comincia alle quattro.", "The baker starts at four."], ["Il mattino ha l'oro in bocca.", "The early bird catches the worm."]],
      [["Alzati! Il mattino ha l'oro in bocca!", "Get up! The early bird catches the worm!"], ["E la sera ha il letto in bocca.", "And the evening has bed in its mouth."]]],
      "From the Latin 'Aurora habet aurum in ore', the same root as the German 'Morgenstund hat Gold im Mund'.", "The early bird catches the worm"),
    S(31, "Essere una buona forchetta", "To be a good fork", "To love eating and eat a lot",
      ["To have good table manners", "To be a good cook", "To be useful"], [
      [["Tuo zio ha preso tre piatti di pasta!", "Your uncle had three plates of pasta!"], ["Eh, è una buona forchetta.", "Well, he loves his food."]],
      [["Cosa cucino per Marco?", "What shall I cook for Marco?"], ["Tanto, è una buona forchetta.", "Lots, he's a hearty eater."]],
      [["Il bambino ha finito tutto?", "Has the little one finished everything?"], ["Sì, è proprio una buona forchetta!", "Yes, he's a real trencherman!"]]],
      "A fork that's always busy belongs to someone who loves their food.", "To be a hearty eater"),
    S(32, "Avere la puzza sotto il naso", "To have a stink under your nose", "To be snooty",
      ["To have a cold", "To be very nosy", "To smell bad"], [
      [["La nuova vicina non saluta mai.", "The new neighbour never says hello."], ["Ha la puzza sotto il naso.", "She's stuck-up."]],
      [["Non mangia mai al bar con noi.", "He never eats at the café with us."], ["Ha un po' la puzza sotto il naso.", "He's a bit of a snob."]],
      [["Quel ristorante tratta male i clienti.", "That restaurant treats customers badly."], ["Sì, i camerieri hanno la puzza sotto il naso.", "Yes, the waiters are snooty."]]],
      "A snob turns up their nose as if everyone around them smells.", "To look down your nose"),
    S(33, "Cadere dalle nuvole", "To fall from the clouds", "To be completely taken by surprise",
      ["To have a bad accident", "To be daydreaming", "To be very lucky"], [
      [["Domani c'è l'esame!", "The exam is tomorrow!"], ["Cosa? Cado dalle nuvole!", "What? This is news to me!"]],
      [["Quando gli ho detto della festa, è caduto dalle nuvole.", "When I told him about the party, he was dumbfounded."], ["Non sapeva niente?", "He didn't know anything?"]],
      [["Non fare finta di cadere dalle nuvole.", "Don't pretend you had no idea."], ["Ma davvero non lo sapevo!", "But I really didn't know!"]]],
      "Like someone dropping to earth from the sky, with no idea of what's been happening below.", "To be caught off guard"),
    S(34, "Gatta ci cova", "A cat is brooding on it", "Something fishy is going on",
      ["Someone is lazy", "There's a pet in the house", "Something is about to hatch"], [
      [["I bambini sono troppo silenziosi…", "The children are too quiet…"], ["Qui gatta ci cova.", "Something's up."]],
      [["Un'auto nuova a metà prezzo?", "A new car at half price?"], ["Gatta ci cova.", "I smell a rat."]],
      [["Il capo è stranamente gentile oggi.", "The boss is strangely nice today."], ["Mmh, gatta ci cova.", "Hmm, something's going on."]]],
      "A cat sitting very still may be hiding something underneath it.", "I smell a rat"),
    S(35, "Non è farina del tuo sacco", "It's not flour from your own sack", "It's not your own work",
      ["It's not your business", "It's not good enough", "You're not a baker"], [
      [["Ecco il mio tema!", "Here's my essay!"], ["Bello, ma non è farina del tuo sacco.", "Nice, but it's not your own work."]],
      [["Questa idea è geniale!", "This idea is brilliant!"], ["Confessa, non è farina del tuo sacco.", "Come on, you didn't think of that."]],
      [["Ha copiato il progetto da internet.", "He copied the project off the internet."], ["Si vede che non è farina del suo sacco.", "You can tell it isn't his own work."]]],
      "A miller kept each customer's flour in their own sack; flour from someone else's sack wasn't yours.", "It's not your own work"),
    S(36, "Mettere il carro davanti ai buoi", "To put the cart in front of the oxen", "To do things in the wrong order",
      ["To work on a farm", "To be very slow", "To be in charge"], [
      [["Ho già scelto il vestito per la laurea.", "I've already picked my graduation outfit."], ["Ma devi ancora fare gli esami! Non mettere il carro davanti ai buoi.", "But you've still got exams! Don't put the cart before the horse."]],
      [["Compriamo i mobili prima della casa?", "Shall we buy furniture before the house?"], ["No, è mettere il carro davanti ai buoi.", "No, that's the wrong way round."]],
      [["Abbiamo stampato i biglietti, ma non c'è un locale.", "We've printed the tickets but there's no venue."], ["Avete messo il carro davanti ai buoi!", "You've put the cart before the horse!"]]],
      "Oxen must pull the cart; put the cart in front and nothing moves.", "To put the cart before the horse"),
    S(37, "Essere al settimo cielo", "To be in the seventh heaven", "To be extremely happy",
      ["To live on a high floor", "To be very proud", "To be dreaming"], [
      [["Hai saputo? Giulia si sposa!", "Have you heard? Giulia's getting married!"], ["Sì, è al settimo cielo.", "Yes, she's over the moon."]],
      [["Com'è andato il colloquio?", "How did the interview go?"], ["Mi hanno preso! Sono al settimo cielo!", "They took me! I'm on cloud nine!"]],
      [["La squadra ha vinto lo scudetto.", "The team won the league."], ["I tifosi sono al settimo cielo.", "The fans are in seventh heaven."]]],
      "In medieval astronomy the heavens were layered spheres; the highest was closest to God.", "To be on cloud nine"),
    S(38, "Avere le mani bucate", "To have holes in your hands", "To spend money too easily",
      ["To be clumsy", "To be hurt", "To be very generous with time"], [
      [["Ho già finito lo stipendio.", "I've already spent my whole salary."], ["Hai proprio le mani bucate!", "Money burns a hole in your pocket!"]],
      [["Mia sorella compra scarpe ogni settimana.", "My sister buys shoes every week."], ["Ha le mani bucate.", "She's a big spender."]],
      [["Non dare la carta di credito a Paolo.", "Don't give Paolo the credit card."], ["Giusto, ha le mani bucate.", "Right, money slips through his fingers."]]],
      "Money runs straight through hands that have holes in them.", "Money burns a hole in your pocket"),
    S(39, "Fare il passo più lungo della gamba", "To take a step longer than your leg", "To take on more than you can manage",
      ["To walk very fast", "To trip over", "To be ambitious in sport"], [
      [["Ha comprato una Ferrari a rate.", "He bought a Ferrari on instalments."], ["Ha fatto il passo più lungo della gamba.", "He bit off more than he could chew."]],
      [["Mi iscrivo a tre corsi e lavoro a tempo pieno.", "I'm signing up for three courses and working full time."], ["Non fare il passo più lungo della gamba.", "Don't overstretch yourself."]],
      [["Il ristorante ha aperto altre cinque sedi.", "The restaurant opened five more branches."], ["E ora è in crisi: passo più lungo della gamba.", "And now it's in trouble: it overreached."]]],
      "A stride longer than your leg can manage ends with you on the ground.", "To bite off more than you can chew"),
    S(40, "Chi la fa l'aspetti", "Whoever does it should expect it", "What goes around comes around",
      ["Patience is rewarded", "Always wait your turn", "Hard work pays off"], [
      [["Mi ha fatto uno scherzo e ora gliene faccio uno io.", "He played a trick on me and now I'm playing one on him."], ["Chi la fa l'aspetti!", "What goes around comes around!"]],
      [["Rideva di tutti, ora tutti ridono di lui.", "He laughed at everyone; now everyone's laughing at him."], ["Chi la fa l'aspetti.", "He had it coming."]],
      [["Mi ha rubato il posto e ora gliel'hanno rubato a lei.", "She stole my seat and now someone's stolen hers."], ["Chi la fa l'aspetti!", "Serves her right!"]]],
      "Whoever plays a trick ('la fa') should expect the same back ('l'aspetti').", "What goes around comes around"),
    S(41, "Il diavolo fa le pentole ma non i coperchi", "The devil makes the pots but not the lids", "Wrongdoing always comes out in the end",
      ["Cooking is hard work", "Bad workmen blame their tools", "Always finish what you start"], [
      [["Ha mentito per mesi, poi l'hanno scoperto.", "He lied for months, then he was found out."], ["Il diavolo fa le pentole ma non i coperchi.", "The truth always comes out."]],
      [["Pensava di non essere visto…", "He thought nobody saw him…"], ["…ma il diavolo fa le pentole ma non i coperchi.", "…but you can't hide it forever."]],
      [["Hanno trovato le caramelle sotto il letto.", "They found the sweets under the bed."], ["Il diavolo fa le pentole…", "You always get found out…"]]],
      "The devil can help you cook up a scheme, but gives you no lid to hide it with.", "The truth will out"),
    S(42, "Tra il dire e il fare c'è di mezzo il mare", "Between saying and doing there's the sea", "It's easier said than done",
      ["Travel by sea is slow", "Promises are easy to keep", "Talk before you act"], [
      [["Da domani mi alzo alle sei.", "From tomorrow I'm getting up at six."], ["Tra il dire e il fare c'è di mezzo il mare.", "Easier said than done."]],
      [["Il sindaco ha promesso nuove strade.", "The mayor has promised new roads."], ["Tra il dire e il fare…", "Talk is cheap…"]],
      [["Imparerò a suonare il violino in un mese.", "I'll learn the violin in a month."], ["Mmh, tra il dire e il fare c'è di mezzo il mare.", "Hmm, that's easier said than done."]]],
      "A rhyming proverb ('fare', 'mare'): a whole sea lies between a promise and its doing.", "Easier said than done"),
    S(43, "Sputare il rospo", "To spit out the toad", "To finally say what's bothering you",
      ["To be rude", "To feel sick", "To tell a lie"], [
      [["Che cos'hai? Dai, sputa il rospo!", "What's wrong? Come on, out with it!"], ["Va bene: ho rotto la tua bici.", "All right: I broke your bike."]],
      [["È tutto il giorno che è nervoso.", "He's been on edge all day."], ["Prima o poi sputerà il rospo.", "Sooner or later he'll come clean."]],
      [["Ho sputato il rospo e ho detto la verità a mia madre.", "I got it off my chest and told my mother the truth."], ["E come l'ha presa?", "And how did she take it?"]]],
      "A secret sits in your throat like a nasty toad until you spit it out.", "To get it off your chest"),
    S(44, "Avere un chiodo fisso", "To have a fixed nail", "To have an obsession",
      ["To be stubborn about DIY", "To have a headache", "To stay in one place"], [
      [["Parla sempre di calcio.", "He's always talking about football."], ["È il suo chiodo fisso.", "It's his obsession."]],
      [["Sogno ancora quel viaggio in Giappone.", "I still dream about that trip to Japan."], ["Ormai è un chiodo fisso!", "It's become an obsession!"]],
      [["Mia figlia vuole un cane da mesi.", "My daughter has wanted a dog for months."], ["Ha un chiodo fisso.", "She's got her heart set on it."]]],
      "An idea hammered in like a nail, that you can't pull out of your head.", "To have a one-track mind"),
    S(45, "Essere un pesce fuor d'acqua", "To be a fish out of water", "To feel out of place",
      ["To be a poor swimmer", "To be very thirsty", "To be in danger"], [
      [["Com'è stata la festa elegante?", "How was the posh party?"], ["Ero un pesce fuor d'acqua.", "I was a fish out of water."]],
      [["Il primo giorno nella nuova scuola…", "The first day at the new school…"], ["…mi sentivo un pesce fuor d'acqua.", "…I felt totally out of place."]],
      [["Mio padre in discoteca?", "My dad at a nightclub?"], ["Un pesce fuor d'acqua!", "A fish out of water!"]]],
      "A fish out of water flaps helplessly, as people do somewhere they don't belong.", "A fish out of water"),
    S(46, "Chi si accontenta gode", "Whoever is content is happy", "Be happy with what you have",
      ["Don't trust easy offers", "Enjoy life while you can", "Laughter is healthy"], [
      [["Volevo la pizza, ma c'è solo pane e formaggio.", "I wanted pizza, but there's only bread and cheese."], ["Chi si accontenta gode!", "Make the most of it!"]],
      [["La camera è piccola ma ha la vista sul mare.", "The room is small but has a sea view."], ["Chi si accontenta gode.", "Count your blessings."]],
      [["Abbiamo pareggiato, non vinto.", "We drew, we didn't win."], ["Un punto è un punto: chi si accontenta gode.", "A point's a point: be grateful."]]],
      "An everyday proverb: wanting less leaves more room to enjoy what you've got.", "Count your blessings"),
    S(47, "Fare la scarpetta", "To make the little shoe", "To mop up the sauce with bread",
      ["To go shopping for shoes", "To dance", "To tidy up"], [
      [["Che buono questo sugo!", "This sauce is so good!"], ["Allora fai la scarpetta!", "Then mop it up with some bread!"]],
      [["Al ristorante elegante non si fa la scarpetta.", "You don't wipe your plate at a posh restaurant."], ["A casa della nonna sì, però!", "At Grandma's you do, though!"]],
      [["Il piatto è pulitissimo.", "The plate is spotless."], ["Ho fatto la scarpetta.", "I wiped it clean with bread."]]],
      "Probably because the bread, pushed round the plate, scoops up the sauce like a little shoe.", "To wipe your plate clean"),
    S(48, "Stare con le mani in mano", "To stay with your hands in your hands", "To sit around doing nothing",
      ["To pray", "To hold hands", "To be very careful"], [
      [["Tutti lavorano e tu stai con le mani in mano?", "Everyone's working and you're sitting there doing nothing?"], ["Scusa, vengo ad aiutare!", "Sorry, I'll come and help!"]],
      [["In pensione non riesce a stare con le mani in mano.", "In retirement he can't sit idle."], ["Infatti fa il volontario.", "That's why he volunteers."]],
      [["Il computer non funziona…", "The computer isn't working…"], ["…e noi stiamo con le mani in mano.", "…and we're twiddling our thumbs."]]],
      "Hands clasped together are hands that aren't working.", "To twiddle your thumbs"),
    S(49, "Ride bene chi ride ultimo", "He laughs well who laughs last", "Don't celebrate too early",
      ["Laughter is the best medicine", "Jokes are funnier late", "Never laugh at others"], [
      [["Ci hanno battuto all'andata.", "They beat us in the first leg."], ["Ride bene chi ride ultimo!", "He who laughs last laughs longest!"]],
      [["Tutti ridevano del mio orto.", "Everyone laughed at my vegetable patch."], ["E ora tutti vogliono i tuoi pomodori. Ride bene chi ride ultimo.", "And now everyone wants your tomatoes. Who's laughing now?"]],
      [["Sei ancora indietro nella gara.", "You're still behind in the race."], ["Ride bene chi ride ultimo.", "It's not over yet."]]],
      "Shared across Europe: only at the end do you know who has the last laugh.", "He who laughs last laughs best"),
    S(50, "Non c'è rosa senza spine", "There's no rose without thorns", "Every good thing has its drawbacks",
      ["Gardens need care", "Beauty is dangerous", "Never pick flowers"], [
      [["Il lavoro nuovo è bello, ma lontano.", "The new job is great, but far away."], ["Non c'è rosa senza spine.", "Every rose has its thorns."]],
      [["Abbiamo un cucciolo! Però non dormo più.", "We've got a puppy! But I don't sleep any more."], ["Non c'è rosa senza spine.", "Nothing's perfect."]],
      [["Vivere al mare è fantastico, tranne d'agosto.", "Living by the sea is great, except in August."], ["Eh, non c'è rosa senza spine.", "Well, there's always a catch."]]],
      "An ancient image: the loveliest flower comes with thorns.", "Every rose has its thorn")
  ];
})();

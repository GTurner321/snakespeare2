/* ==========================================================================
   PHRASE ISLANDS — lang/de.js · Sprichwurst (German sayings)
   Each: phrase, literal, meaning, alts (wrong meanings), scenes ([German, English] lines), origin, english.
   Levels of eight follow the order here (easiest first); see langs.js.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const S = (n, phrase, literal, meaning, alts, scenes, origin, english) => ({ Id: 'de' + n, phrase, literal, meaning, alts, scenes, origin, english });
  (SS.SAYINGS = SS.SAYINGS || {}).de = [
    S(1, "Ich verstehe nur Bahnhof", "I only understand 'station'", "I don't understand a thing",
      ["I want to go home", "I'm in a hurry", "I'm lost"], [
      [["Verstehst du die Hausaufgaben?", "Do you understand the homework?"], ["Ich verstehe nur Bahnhof.", "It's all Greek to me."]],
      [["Der Techniker erklärt das neue Handy…", "The technician is explaining the new phone…"], ["…und ich verstehe nur Bahnhof.", "…and I don't understand a word."]],
      [["Opa erklärt die Regeln von seinem Kartenspiel.", "Grandpa is explaining the rules of his card game."], ["Nach zehn Minuten verstehe ich immer noch nur Bahnhof.", "After ten minutes I still don't understand a thing."]]],
      "Often traced to soldiers at the end of the First World War: all they wanted to hear about was the station and the train home.", "It's all Greek to me"),
    S(2, "Da steppt der Bär", "The bear tap-dances there", "It's where the party is",
      ["It's dangerous there", "Everyone is asleep", "It's very cold there"], [
      [["Kommst du heute Abend zur Party?", "Are you coming to the party tonight?"], ["Natürlich! Da steppt der Bär!", "Of course! That's where it's all happening!"]],
      [["Wie war das Stadtfest?", "How was the town festival?"], ["Da hat der Bär gesteppt. Bis drei Uhr morgens.", "It was buzzing. Until three in the morning."]],
      [["Warum ist es bei den Nachbarn so laut?", "Why is it so loud at the neighbours'?"], ["Geburtstag. Da steppt heute der Bär.", "A birthday. It's party time over there tonight."]]],
      "Probably from the dancing bears once shown at fairs: where a bear was dancing, there was a crowd and a good time.", "That's where it's all happening"),
    S(3, "Tomaten auf den Augen haben", "To have tomatoes on your eyes", "To miss something obvious",
      ["To be very tired", "To be crying", "To be blushing"], [
      [["Wo ist meine Brille?", "Where are my glasses?"], ["Auf deinem Kopf! Hast du Tomaten auf den Augen?", "On your head! Are you blind?"]],
      [["Er hat das Stoppschild nicht gesehen.", "He didn't see the stop sign."], ["Er hatte wohl Tomaten auf den Augen.", "He must have been blind."]],
      [["Ich finde die Butter nicht.", "I can't find the butter."], ["Sie steht direkt vor dir. Tomaten auf den Augen?", "It's right in front of you. Can't you see?"]]],
      "Perhaps from red, swollen eyes after too little sleep, which see nothing clearly.", "Can't see what's right in front of you"),
    S(4, "Das ist nicht mein Bier", "That's not my beer", "That's not my problem",
      ["I don't like that", "That's not my turn", "I didn't order that"], [
      [["Der Drucker ist schon wieder kaputt!", "The printer is broken again!"], ["Das ist nicht mein Bier. Ruf den Techniker.", "Not my problem. Call the technician."]],
      [["Dein Bruder hat sein Zimmer nicht aufgeräumt.", "Your brother hasn't tidied his room."], ["Das ist nicht mein Bier.", "That's not my problem."]],
      [["Wer gießt die Blumen, wenn die Nachbarn weg sind?", "Who waters the flowers when the neighbours are away?"], ["Nicht mein Bier. Frag Mama.", "Not my problem. Ask Mum."]]],
      "Your own beer is your business; someone else's is not.", "Not my problem"),
    S(5, "Schwein haben", "To have pig", "To be lucky",
      ["To be greedy", "To be messy", "To be in trouble"], [
      [["Ich habe den letzten Zug gerade noch erwischt.", "I only just caught the last train."], ["Da hast du aber Schwein gehabt!", "You were lucky!"]],
      [["Er hat im Lotto gewonnen!", "He won the lottery!"], ["Der hat Schwein!", "Lucky him!"]],
      [["Der Lehrer war krank, und der Test fiel aus.", "The teacher was ill, and the test was cancelled."], ["Schwein gehabt!", "Lucky you!"]]],
      "One story says the loser at medieval contests got a pig as a booby prize — still something worth having. Pigs are lucky symbols in Germany.", "To be lucky"),
    S(6, "Die Daumen drücken", "To press the thumbs", "To keep your fingers crossed",
      ["To be stubborn", "To push hard", "To be nervous"], [
      [["Morgen habe ich meine Prüfung.", "My exam is tomorrow."], ["Ich drücke dir die Daumen!", "I'll keep my fingers crossed for you!"]],
      [["Hoffentlich regnet es nicht beim Picknick.", "I hope it doesn't rain at the picnic."], ["Daumen drücken!", "Fingers crossed!"]],
      [["Heute spielt unsere Mannschaft im Finale.", "Our team is playing in the final today."], ["Wir drücken alle die Daumen!", "We're all keeping our fingers crossed!"]]],
      "Thought by some to go back to the Romans: a thumb held down could spare a defeated gladiator.", "Fingers crossed"),
    S(7, "Jetzt geht es um die Wurst", "Now it's about the sausage", "This is the moment that counts",
      ["It's time to eat", "Now we can relax", "It's all a joke"], [
      [["Letzte Minute, und es steht eins zu eins!", "Last minute, and it's one-all!"], ["Jetzt geht es um die Wurst!", "This is the moment that counts!"]],
      [["Morgen ist das große Vorstellungsgespräch.", "Tomorrow is the big interview."], ["Dann geht es um die Wurst.", "Then it's crunch time."]],
      [["Der letzte Elfmeter…", "The last penalty…"], ["Jetzt geht es um die Wurst. Und um den Pokal.", "This is it. And the cup too."]]],
      "At village fairs, a sausage was a prize in races and games: now the prize is at stake.", "It's crunch time"),
    S(8, "Alles hat ein Ende, nur die Wurst hat zwei", "Everything has an end, only the sausage has two", "All good things come to an end",
      ["Always save some food for later", "Every story has two sides", "Share everything with a friend"], [
      [["Die Ferien sind schon vorbei?", "The holidays are over already?"], ["Alles hat ein Ende, nur die Wurst hat zwei.", "All good things come to an end."]],
      [["Das Konzert war so schön. Schade, dass es aus ist.", "The concert was so lovely. Shame it's over."], ["Tja, alles hat ein Ende, nur die Wurst hat zwei.", "Well, all good things come to an end."]],
      [["Unser letzter Tag am Meer…", "Our last day at the seaside…"], ["Alles hat ein Ende, nur die Wurst hat zwei. Nächstes Jahr wieder!", "All good things come to an end. Next year again!"]]],
      "A jokey saying, made popular by a 1980s German song.", "All good things come to an end"),
    S(9, "Das ist mir Wurst", "That's sausage to me", "I don't mind either way",
      ["I'm very hungry", "That's my favourite", "That's too expensive"], [
      [["Pizza oder Nudeln?", "Pizza or pasta?"], ["Das ist mir Wurst. Hauptsache Essen.", "I don't mind. As long as there's food."]],
      [["Sollen wir um sieben oder um acht gehen?", "Shall we go at seven or eight?"], ["Mir ist das Wurst.", "It's all the same to me."]],
      [["Rot oder blau für dein Zimmer?", "Red or blue for your room?"], ["Ehrlich gesagt: Das ist mir Wurst.", "Honestly: I couldn't care less."]]],
      "A sausage has two identical ends, so it doesn't matter which you start from.", "I don't mind"),
    S(10, "Auf dem Holzweg sein", "To be on the timber track", "To be on the wrong track",
      ["To be going for a walk", "To be working very hard", "To be on holiday"], [
      [["Ich glaube, der Gärtner war der Dieb.", "I think the gardener was the thief."], ["Da bist du auf dem Holzweg. Er war im Urlaub.", "You're on the wrong track. He was on holiday."]],
      [["Wenn ich mehr Zucker nehme, wird der Kuchen besser.", "If I use more sugar, the cake will be better."], ["Da bist du auf dem Holzweg.", "You're barking up the wrong tree."]],
      [["Die Polizei war lange auf dem Holzweg.", "The police were on the wrong track for a long time."], ["Und der echte Täter war der Hund.", "And the real culprit was the dog."]]],
      "A 'Holzweg' was a track woodcutters used to drag out timber: it stopped deep in the forest and led nowhere.", "To be barking up the wrong tree"),
    S(11, "Den Nagel auf den Kopf treffen", "To hit the nail on the head", "To be exactly right",
      ["To hurt yourself", "To be very strong", "To do some DIY"], [
      [["Er ist nicht faul, er ist nur müde.", "He's not lazy, he's just tired."], ["Da hast du den Nagel auf den Kopf getroffen.", "You've hit the nail on the head."]],
      [["Das Problem ist das Geld.", "The problem is the money."], ["Genau! Nagel auf den Kopf.", "Exactly! Spot on."]],
      [["Mit einem Satz hat sie den Nagel auf den Kopf getroffen.", "In one sentence she got it exactly right."], ["Und alle haben genickt.", "And everyone nodded."]]],
      "A carpenter who hits the nail exactly on its head drives it straight in.", "To hit the nail on the head"),
    S(12, "Ins Fettnäpfchen treten", "To step in the little pot of fat", "To say something embarrassing by mistake",
      ["To slip over", "To cook something greasy", "To get very angry"], [
      [["Ich habe gesagt, ihr Hut sieht komisch aus.", "I said her hat looked funny."], ["Und es war ein Geschenk von ihrer Oma? Da bist du ins Fettnäpfchen getreten!", "And it was a present from her granny? You put your foot in it!"]],
      [["Ich habe dem Chef gesagt, dass seine Krawatte hässlich ist.", "I told the boss his tie was ugly."], ["Großes Fettnäpfchen!", "Big blunder!"]],
      [["Mein Opa tritt bei jedem Familienfest ins Fettnäpfchen.", "My grandpa puts his foot in it at every family party."], ["Das gehört schon zur Tradition.", "It's part of the tradition now."]]],
      "Farmhouses kept a pot of fat by the door for greasing boots; stepping in it left greasy prints and an angry housewife.", "To put your foot in it"),
    S(13, "Um den heißen Brei herumreden", "To talk around the hot porridge", "To avoid saying something directly",
      ["To complain about food", "To talk too fast", "To talk with your mouth full"], [
      [["Also… das Auto… und die Garage…", "So… the car… and the garage…"], ["Red nicht um den heißen Brei herum! Was ist passiert?", "Stop beating about the bush! What happened?"]],
      [["Er redet seit zehn Minuten um den heißen Brei herum.", "He's been avoiding the point for ten minutes."], ["Er will dich zum Essen einladen.", "He wants to ask you out to dinner."]],
      [["Ohne um den heißen Brei herumzureden: Du bist zu spät.", "To put it simply: you're late."], ["Ja, ich weiß.", "Yes, I know."]]],
      "Like a cat circling a bowl of hot porridge, wanting it but not daring to start.", "To beat about the bush"),
    S(14, "Die Katze im Sack kaufen", "To buy the cat in the sack", "To buy something without seeing it first",
      ["To buy a pet", "To get a bargain", "To keep a secret"], [
      [["Ich habe ein Auto im Internet gekauft, ohne es zu sehen.", "I bought a car online without seeing it."], ["Du hast die Katze im Sack gekauft!", "You bought a pig in a poke!"]],
      [["Wir sollten die Wohnung erst ansehen.", "We should look at the flat first."], ["Ja, ich kaufe doch nicht die Katze im Sack.", "Yes, I'm not buying it sight unseen."]],
      [["Das Überraschungspaket war voller Socken.", "The surprise parcel was full of socks."], ["So ist das mit der Katze im Sack.", "That's what happens when you buy blind."]]],
      "Tricksters at markets sold a 'piglet' in a sack that turned out to be a cat.", "To buy a pig in a poke"),
    S(15, "Jemandem einen Bären aufbinden", "To tie a bear onto someone", "To fool someone with a made-up story",
      ["To give someone a heavy job", "To scare someone", "To give someone a present"], [
      [["Unser Lehrer war früher Astronaut.", "Our teacher used to be an astronaut."], ["Da hat er dir einen Bären aufgebunden.", "He's pulling your leg."]],
      [["Mein Bruder sagt, Karotten machen unsichtbar.", "My brother says carrots make you invisible."], ["Er bindet dir einen Bären auf.", "He's having you on."]],
      [["Lass dir keinen Bären aufbinden!", "Don't let anyone fool you!"], ["Keine Sorge, ich glaube nichts.", "Don't worry, I believe nothing."]]],
      "Probably from 'bären', an old word for carrying a load: loading someone up with nonsense.", "To pull someone's leg"),
    S(16, "Etwas auf die lange Bank schieben", "To push something onto the long bench", "To keep putting something off",
      ["To make room for someone", "To keep something safe", "To share something"], [
      [["Wann machst du deine Steuererklärung?", "When are you doing your tax return?"], ["Ich schiebe sie auf die lange Bank.", "I keep putting it off."]],
      [["Der Zahnarzttermin…", "The dentist appointment…"], ["Nicht schon wieder auf die lange Bank schieben!", "Don't put it off again!"]],
      [["Die Hausaufgaben liegen seit Montag da.", "The homework has been lying there since Monday."], ["Typisch: alles auf die lange Bank.", "Typical: everything put off."]]],
      "Courts once stored waiting files in long chests, called 'Bänke': a case pushed there could wait for years.", "To put something on the back burner"),
    S(17, "Ich glaub, mein Schwein pfeift", "I think my pig is whistling", "I can't believe it!",
      ["I'm feeling unwell", "I need to go home", "What a lovely song!"], [
      [["Der Kühlschrank ist schon wieder leer!", "The fridge is empty again!"], ["Ich glaub, mein Schwein pfeift!", "I don't believe it!"]],
      [["Er hat die Prüfung bestanden, ohne zu lernen.", "He passed the exam without studying."], ["Ich glaub, mein Schwein pfeift.", "You're kidding me."]],
      [["Der Bus kommt pünktlich!", "The bus is on time!"], ["Ich glaub, mein Schwein pfeift!", "Well, I never!"]]],
      "A modern joke saying: as unlikely as a whistling pig.", "Well, I never!"),
    S(18, "Den Wald vor lauter Bäumen nicht sehen", "Not to see the forest for all the trees", "To miss the big picture",
      ["To get lost in the woods", "To be short-sighted", "To love nature"], [
      [["Ich habe hundert Notizen, aber ich weiß nicht, worum es geht.", "I have a hundred notes, but I don't know what it's about."], ["Du siehst den Wald vor lauter Bäumen nicht.", "You can't see the wood for the trees."]],
      [["Wo ist der Schlüssel? Ich habe alles durchsucht!", "Where's the key? I've searched everywhere!"], ["Er steckt in der Tür. Wald und Bäume…", "It's in the door. Wood and trees…"]],
      [["So viele Details, und keiner sieht das Problem.", "So many details, and nobody sees the problem."], ["Den Wald vor lauter Bäumen nicht sehen.", "Can't see the wood for the trees."]]],
      "Looking so closely at each tree that you fail to notice you're in a forest.", "Can't see the wood for the trees"),
    S(19, "Unter vier Augen", "Under four eyes", "In private, just the two of you",
      ["Wearing glasses", "Keeping a close watch", "In front of everyone"], [
      [["Kann ich dich unter vier Augen sprechen?", "Can I speak to you in private?"], ["Klar. Was ist los?", "Sure. What's up?"]],
      [["Der Chef will mich unter vier Augen sehen.", "The boss wants to see me alone."], ["Oje. Viel Glück!", "Oh dear. Good luck!"]],
      [["Das sage ich dir nur unter vier Augen.", "I'm only telling you this between us."], ["Ich schweige wie ein Grab.", "My lips are sealed."]]],
      "Two people, four eyes: nobody else looking on.", "Between you and me"),
    S(20, "Hals- und Beinbruch!", "Neck and leg break!", "Good luck!",
      ["Be careful!", "Get well soon!", "Watch your step!"], [
      [["Morgen ist meine Führerscheinprüfung.", "Tomorrow is my driving test."], ["Hals- und Beinbruch!", "Good luck!"]],
      [["Ich gehe jetzt auf die Bühne.", "I'm going on stage now."], ["Hals- und Beinbruch!", "Break a leg!"]],
      [["Wir fahren zum ersten Mal Ski.", "We're skiing for the first time."], ["Hals- und Beinbruch! Aber bitte nicht wörtlich.", "Good luck! But not literally, please."]]],
      "Possibly from the Yiddish 'hatslokhe un brokhe' (success and blessing), which sounded like 'Hals und Bruch' to German ears.", "Break a leg!"),
    S(21, "Mit jemandem ein Hühnchen rupfen", "To pluck a little chicken with someone", "To have a complaint to settle with someone",
      ["To cook dinner together", "To share a secret", "To make friends"], [
      [["Wer hat meinen Kuchen gegessen?", "Who ate my cake?"], ["Ich glaube, du musst mit deinem Bruder ein Hühnchen rupfen.", "I think you've got a bone to pick with your brother."]],
      [["Mit dem Schiedsrichter habe ich noch ein Hühnchen zu rupfen!", "I've got a bone to pick with the referee!"], ["Beruhig dich, es ist nur ein Spiel.", "Calm down, it's only a game."]],
      [["Du hast mein Fahrrad kaputt gemacht.", "You broke my bike."], ["Okay, rupf ruhig dein Hühnchen mit mir.", "OK, go ahead and have it out with me."]]],
      "Plucking a chicken takes a long time; settling an argument can too.", "To have a bone to pick with someone"),
    S(22, "Sich zum Affen machen", "To make yourself into a monkey", "To make a fool of yourself",
      ["To climb very well", "To eat lots of bananas", "To be very cheeky"], [
      [["Er hat im Restaurant laut gesungen.", "He sang loudly in the restaurant."], ["Er hat sich zum Affen gemacht.", "He made a fool of himself."]],
      [["Soll ich auf der Party tanzen?", "Should I dance at the party?"], ["Klar, mach dich ruhig zum Affen!", "Sure, go and make a fool of yourself!"]],
      [["Ich mache mich nicht zum Affen für ein Foto.", "I'm not making a fool of myself for a photo."], ["Nur ein kleines Foto!", "Just one little photo!"]]],
      "Behaving like a monkey performing for a crowd.", "To make a fool of yourself"),
    S(23, "Die Kirche im Dorf lassen", "To leave the church in the village", "Not to exaggerate",
      ["To go to church", "To stay at home", "To keep traditions"], [
      [["Das ist die schlimmste Pizza der Welt!", "That's the worst pizza in the world!"], ["Lass mal die Kirche im Dorf. Sie ist nur ein bisschen kalt.", "Let's not go overboard. It's just a bit cold."]],
      [["Wir brauchen eine Riesenparty mit hundert Gästen!", "We need a huge party with a hundred guests!"], ["Lass die Kirche im Dorf.", "Let's keep things in proportion."]],
      [["Wegen einer Fliege rufst du die Feuerwehr?", "You're calling the fire brigade because of a fly?"], ["Okay, okay, die Kirche bleibt im Dorf.", "OK, OK, I'll calm down."]]],
      "Religious processions that went too far, carrying the church's treasures out of the village, were told to stay home.", "Let's not get carried away"),
    S(24, "Alles in Butter", "Everything in butter", "Everything's fine",
      ["It's all very rich", "Everything's slippery", "It's all gone wrong"], [
      [["Wie geht's dir nach dem Umzug?", "How are you after the move?"], ["Alles in Butter!", "All good!"]],
      [["Ist das Auto wieder repariert?", "Is the car repaired again?"], ["Ja, alles in Butter.", "Yes, everything's fine."]],
      [["Wir haben uns gestritten, aber jetzt ist alles in Butter.", "We argued, but now everything's fine."], ["Das freut mich.", "I'm glad."]]],
      "Fragile glass was once packed in butter for travel: if it arrived 'in butter', it was safe and sound.", "Everything's hunky-dory"),
    S(25, "Da liegt der Hund begraben", "That's where the dog is buried", "That's the real heart of the problem",
      ["That's where it happened", "That's a sad story", "That's a secret place"], [
      [["Er will helfen, aber er hat keine Zeit.", "He wants to help, but he has no time."], ["Da liegt der Hund begraben.", "That's the crux of it."]],
      [["Das Rezept ist gut, aber der Ofen ist zu heiß.", "The recipe is good, but the oven is too hot."], ["Aha, da liegt der Hund begraben!", "Aha, so that's the problem!"]],
      [["Alle wollen gewinnen, aber niemand will trainieren.", "Everyone wants to win, but nobody wants to train."], ["Genau da liegt der Hund begraben.", "That's exactly where the problem lies."]]],
      "Perhaps from the hidden treasure that a buried dog was said to guard: the thing that really matters.", "That's the crux of the matter"),
    S(26, "Wer A sagt, muss auch B sagen", "Whoever says A must also say B", "If you start something, finish it",
      ["Always learn the alphabet", "Think before you speak", "Answer politely"], [
      [["Ich will nicht mehr Klavier lernen.", "I don't want to learn the piano any more."], ["Wer A sagt, muss auch B sagen. Das Konzert ist nächste Woche!", "You started, so finish. The concert is next week!"]],
      [["Wir haben angefangen zu streichen…", "We started painting…"], ["…also müssen wir auch fertig machen. Wer A sagt…", "…so we have to finish. In for a penny…"]],
      [["Du hast den Hund gewollt.", "You wanted the dog."], ["Ich weiß. Wer A sagt, muss auch B sagen. Ich gehe Gassi.", "I know. I'll see it through. I'll walk him."]]],
      "Once you've begun the alphabet, you carry on to the next letter.", "In for a penny, in for a pound"),
    S(27, "Ende gut, alles gut", "End good, all good", "If it ends well, it was all worth it",
      ["The end is always the best part", "Nothing lasts for ever", "Finish quickly"], [
      [["Der Zug hatte Verspätung, aber wir sind angekommen.", "The train was late, but we got there."], ["Ende gut, alles gut.", "All's well that ends well."]],
      [["Der Kuchen ist verbrannt, aber das Eis war lecker.", "The cake burnt, but the ice cream was delicious."], ["Ende gut, alles gut!", "All's well that ends well!"]],
      [["Wir haben uns verlaufen, aber den Gipfel gefunden.", "We got lost, but found the summit."], ["Ende gut, alles gut.", "All's well that ends well."]]],
      "An old proverb; Shakespeare's play 'All's Well That Ends Well' is 'Ende gut, alles gut' in German.", "All's well that ends well"),
    S(28, "Morgenstund hat Gold im Mund", "The morning hour has gold in its mouth", "Getting up early pays off",
      ["Breakfast is the best meal", "Morning breath is terrible", "The sunrise is beautiful"], [
      [["Warum stehst du um fünf Uhr auf?", "Why do you get up at five?"], ["Morgenstund hat Gold im Mund!", "The early bird catches the worm!"]],
      [["Der Bäcker hat schon um vier Uhr angefangen.", "The baker started at four."], ["Morgenstund hat Gold im Mund.", "The early bird catches the worm."]],
      [["Steh auf! Morgenstund hat Gold im Mund!", "Get up! The early bird catches the worm!"], ["Und Abendstund hat Schlaf im Mund.", "And the evening hour has sleep in its mouth."]]],
      "From a Latin saying, 'Aurora habet aurum in ore': the dawn has gold in its mouth.", "The early bird catches the worm"),
    S(29, "Übung macht den Meister", "Practice makes the master", "Practice makes perfect",
      ["Masters never practise", "A good teacher is everything", "Work smarter, not harder"], [
      [["Ich kann immer noch nicht jonglieren.", "I still can't juggle."], ["Übung macht den Meister.", "Practice makes perfect."]],
      [["Mein erstes Brot sah aus wie ein Stein.", "My first loaf looked like a stone."], ["Übung macht den Meister!", "Practice makes perfect!"]],
      [["Wie spielst du so gut Gitarre?", "How do you play the guitar so well?"], ["Übung macht den Meister. Jeden Tag eine Stunde.", "Practice makes perfect. An hour every day."]]],
      "From the guilds: an apprentice became a master craftsman only after years of practice.", "Practice makes perfect"),
    S(30, "Lügen haben kurze Beine", "Lies have short legs", "Lies are soon found out",
      ["Liars are always short", "Lies spread quickly", "Small lies don't matter"], [
      [["Er hat gesagt, er war krank, aber wir haben ihn im Kino gesehen.", "He said he was ill, but we saw him at the cinema."], ["Lügen haben kurze Beine.", "Lies don't get you far."]],
      [["Wer hat die Vase kaputt gemacht? — Der Hund!", "Who broke the vase? — The dog!"], ["Wir haben keinen Hund. Lügen haben kurze Beine.", "We don't have a dog. Lies are soon found out."]],
      [["Sag lieber die Wahrheit.", "Better to tell the truth."], ["Ja, Lügen haben kurze Beine.", "Yes, lies never get far."]]],
      "A lie can't run far before the truth catches up with it.", "The truth will out"),
    S(31, "Die Nase voll haben", "To have your nose full", "To be fed up",
      ["To have a cold", "To be very curious", "To have eaten too much"], [
      [["Schon wieder Regen!", "Rain again!"], ["Ich habe die Nase voll vom Wetter.", "I'm fed up with this weather."]],
      [["Machst du noch Überstunden?", "Are you still doing overtime?"], ["Nein, ich habe die Nase voll davon.", "No, I've had enough of it."]],
      [["Die Kinder streiten seit einer Stunde.", "The children have been arguing for an hour."], ["Und ich habe langsam die Nase voll!", "And I'm getting fed up!"]]],
      "Probably from a blocked nose: when it's full, you can't take in any more.", "To be fed up to the back teeth"),
    S(32, "Kein Blatt vor den Mund nehmen", "To put no leaf in front of your mouth", "To speak your mind",
      ["To keep a secret", "To eat with your fingers", "To whisper"], [
      [["Wie fandest du mein Essen?", "What did you think of my cooking?"], ["Ich nehme kein Blatt vor den Mund: zu salzig.", "I'll be honest: too salty."]],
      [["Oma sagt immer, was sie denkt.", "Grandma always says what she thinks."], ["Ja, sie nimmt kein Blatt vor den Mund.", "Yes, she doesn't mince her words."]],
      [["Der neue Trainer ist sehr direkt.", "The new coach is very direct."], ["Er nimmt wirklich kein Blatt vor den Mund.", "He really says it like it is."]]],
      "Old actors are said to have held a leaf before their faces to say bold things without being recognised; whoever needs no leaf speaks openly.", "Not to mince your words"),
    S(33, "Einen Kater haben", "To have a tomcat", "To have a hangover",
      ["To own a pet", "To be in a bad mood", "To have scratches"], [
      [["Warum trägst du eine Sonnenbrille?", "Why are you wearing sunglasses?"], ["Ich habe einen Kater. Die Party war lang.", "I've got a hangover. The party went on for ages."]],
      [["Kommt Thomas zum Frühstück?", "Is Thomas coming to breakfast?"], ["Nein, er hat einen fürchterlichen Kater.", "No, he's got a terrible hangover."]],
      [["Trink lieber Wasser.", "Better drink some water."], ["Sonst hast du morgen einen Kater.", "Or you'll have a hangover tomorrow."]]],
      "Probably student slang from the 1800s: 'Katarrh', a heavy head cold, turned into the similar-sounding 'Kater', a tomcat.", "To be hungover"),
    S(34, "Das ist nur ein Katzensprung", "That's only a cat's jump", "It's very close by",
      ["It's very dangerous", "It's over quickly", "It's a small mistake"], [
      [["Ist der Bahnhof weit?", "Is the station far?"], ["Nein, das ist nur ein Katzensprung.", "No, it's just round the corner."]],
      [["Sollen wir mit dem Auto fahren?", "Shall we take the car?"], ["Zum Bäcker? Das ist nur ein Katzensprung!", "To the bakery? It's only a stone's throw!"]],
      [["Wohnt deine Schwester in der Nähe?", "Does your sister live nearby?"], ["Ja, nur einen Katzensprung von hier.", "Yes, just a hop from here."]]],
      "A cat's leap is short: you can cover the distance in a moment.", "It's a stone's throw away"),
    S(35, "Schmetterlinge im Bauch haben", "To have butterflies in your tummy", "To be in love",
      ["To be nervous before a test", "To feel sick", "To be hungry"], [
      [["Warum lächelst du die ganze Zeit?", "Why are you smiling all the time?"], ["Ich habe Schmetterlinge im Bauch.", "I'm head over heels."]],
      [["Wie war das Date?", "How was the date?"], ["Wunderbar. Ich habe immer noch Schmetterlinge im Bauch.", "Wonderful. I'm still walking on air."]],
      [["Er schaut sie die ganze Zeit an.", "He keeps looking at her."], ["Der hat wohl Schmetterlinge im Bauch.", "He must be smitten."]]],
      "The fluttering feeling of new love; careful, in English 'butterflies' means nerves.", "To be head over heels"),
    S(36, "Jemandem auf den Keks gehen", "To go on someone's biscuit", "To get on someone's nerves",
      ["To steal someone's snack", "To visit someone", "To make someone laugh"], [
      [["Mein Bruder singt den ganzen Tag.", "My brother sings all day."], ["Das geht mir echt auf den Keks.", "It really gets on my nerves."]],
      [["Hör auf, immer zu fragen!", "Stop asking all the time!"], ["Du gehst mir auf den Keks!", "You're driving me up the wall!"]],
      [["Diese Werbung kommt alle fünf Minuten.", "That advert comes on every five minutes."], ["Die geht allen auf den Keks.", "It's getting on everyone's nerves."]]],
      "Twentieth-century slang: 'Keks' is a jokey word for the head, so it's something that gets into your head.", "To get on someone's nerves"),
    S(37, "Eine Extrawurst bekommen", "To get an extra sausage", "To get special treatment",
      ["To get a second helping", "To win a prize", "To be very lucky"], [
      [["Warum darf Paul länger aufbleiben?", "Why is Paul allowed to stay up later?"], ["Er bekommt immer eine Extrawurst!", "He always gets special treatment!"]],
      [["Kann ich mein Essen ohne Zwiebeln haben?", "Can I have my food without onions?"], ["Na gut, heute bekommst du eine Extrawurst.", "All right, today you get special treatment."]],
      [["Der Chef ist bei allen gleich streng.", "The boss is equally strict with everyone."], ["Ja, bei ihm bekommt niemand eine Extrawurst.", "Yes, nobody gets favours from him."]]],
      "A sausage made specially, just for one customer: a treat the others don't get.", "To get special treatment"),
    S(38, "Perlen vor die Säue werfen", "To throw pearls before the pigs", "To waste good things on people who don't appreciate them",
      ["To be very generous", "To feed animals", "To lose your jewellery"], [
      [["Ich habe meinem Bruder Opernkarten geschenkt.", "I gave my brother opera tickets."], ["Er hasst Oper. Das sind Perlen vor die Säue.", "He hates opera. That's pearls before swine."]],
      [["Soll ich den teuren Wein mitbringen?", "Shall I bring the expensive wine?"], ["Nein, das wären Perlen vor die Säue.", "No, it would be wasted on them."]],
      [["Er hat ihr ein Gedicht geschrieben…", "He wrote her a poem…"], ["…aber sie hat es nicht einmal gelesen. Perlen vor die Säue.", "…but she didn't even read it. Wasted on her."]]],
      "From the Bible (Matthew 7:6): 'neither cast ye your pearls before swine'.", "To cast pearls before swine"),
    S(39, "Hunde, die bellen, beißen nicht", "Dogs that bark don't bite", "People who make threats rarely act on them",
      ["Be careful of dogs", "Noisy people are dangerous", "Never trust a quiet dog"], [
      [["Der Nachbar hat wieder geschimpft.", "The neighbour was shouting again."], ["Keine Sorge. Hunde, die bellen, beißen nicht.", "Don't worry. He's all bark and no bite."]],
      [["Der Chef droht, uns alle zu entlassen!", "The boss is threatening to fire us all!"], ["Ach was. Hunde, die bellen, beißen nicht.", "Oh, come on. Barking dogs don't bite."]],
      [["Mein großer Bruder schreit immer so.", "My big brother always shouts like that."], ["Aber er tut nichts. Hunde, die bellen, beißen nicht.", "But he never does anything. All bark, no bite."]]],
      "An old proverb found across Europe, even in Latin: a dog busy barking is not biting.", "All bark and no bite"),
    S(40, "Der Apfel fällt nicht weit vom Stamm", "The apple doesn't fall far from the trunk", "Children are like their parents",
      ["Fruit is best fresh", "Families live close together", "Small things matter"], [
      [["Lisa spielt so gut Klavier wie ihre Mutter.", "Lisa plays the piano as well as her mother."], ["Der Apfel fällt nicht weit vom Stamm.", "Like mother, like daughter."]],
      [["Sein Vater war auch immer zu spät.", "His father was always late too."], ["Tja, der Apfel fällt nicht weit vom Stamm.", "Well, the apple doesn't fall far from the tree."]],
      [["Mein Sohn will auch Koch werden.", "My son wants to be a chef too."], ["Der Apfel fällt nicht weit vom Stamm!", "Like father, like son!"]]],
      "Apples drop close to the tree they grew on, as children grow up close to their parents' ways.", "The apple doesn't fall far from the tree"),
    S(41, "Aller Anfang ist schwer", "Every beginning is hard", "Starting something new is always difficult",
      ["Don't begin what you can't finish", "Mornings are difficult", "Never give up"], [
      [["Ich kann noch gar nicht Gitarre spielen.", "I can't play the guitar at all yet."], ["Geduld. Aller Anfang ist schwer.", "Be patient. Everyone starts somewhere."]],
      [["Die erste Woche im neuen Job war anstrengend.", "The first week in the new job was tiring."], ["Das ist normal. Aller Anfang ist schwer.", "That's normal. Beginnings are always hard."]],
      [["Mein Deutsch ist noch so schlecht!", "My German is still so bad!"], ["Aller Anfang ist schwer. Weiter so!", "The first steps are the hardest. Keep going!"]]],
      "A very old saying, already in Latin: 'omne initium difficile est'.", "The first step is always the hardest"),
    S(42, "Zwei Fliegen mit einer Klappe schlagen", "To swat two flies with one flap", "To achieve two things with one action",
      ["To be very quick", "To be cruel", "To fail twice"], [
      [["Ich gehe zu Fuß zur Arbeit.", "I walk to work."], ["Sport und kein Stau: zwei Fliegen mit einer Klappe.", "Exercise and no traffic: two birds with one stone."]],
      [["Wir besuchen Oma und gehen danach einkaufen.", "We'll visit Grandma and go shopping afterwards."], ["Gut, so schlagen wir zwei Fliegen mit einer Klappe.", "Good, that kills two birds with one stone."]],
      [["Ich lerne Spanisch mit spanischen Filmen.", "I learn Spanish with Spanish films."], ["Zwei Fliegen mit einer Klappe!", "Two birds with one stone!"]]],
      "The 'Klappe' is a fly swatter: one lucky swat gets two flies. The fairy tale of the brave little tailor killed seven at one blow.", "To kill two birds with one stone"),
    S(43, "Klappe zu, Affe tot", "Lid shut, monkey dead", "That's that, it's all over",
      ["Be quiet", "Something has gone badly wrong", "The zoo is closed"], [
      [["Haben wir alles für die Reise?", "Have we got everything for the trip?"], ["Koffer zu – Klappe zu, Affe tot!", "Case shut – that's that, done!"]],
      [["Und der Vertrag?", "And the contract?"], ["Unterschrieben. Klappe zu, Affe tot.", "Signed. Job done."]],
      [["Die letzte Prüfung ist geschrieben.", "The last exam is done."], ["Klappe zu, Affe tot. Jetzt Ferien!", "That's that. Holidays now!"]]],
      "A popular story says it comes from travelling showmen: when their monkey died, the lid of the show-box stayed shut and the show was over.", "Job done, end of story"),
    S(44, "Mir fällt ein Stein vom Herzen", "A stone falls from my heart", "What a relief",
      ["I'm heartbroken", "I'm very tired", "I'm falling in love"], [
      [["Der Arzt sagt, es ist nichts Schlimmes.", "The doctor says it's nothing serious."], ["Da fällt mir ein Stein vom Herzen!", "That's a weight off my mind!"]],
      [["Du hast die Prüfung bestanden!", "You passed the exam!"], ["Mir fällt ein Stein vom Herzen.", "What a relief."]],
      [["Der Hund ist wieder da!", "The dog's back!"], ["Gott sei Dank, mir fällt ein Stein vom Herzen.", "Thank goodness, what a relief."]]],
      "Worry sits on the heart like a heavy stone; when it's gone, the stone drops away.", "A weight off my mind"),
    S(45, "Das Leben ist kein Ponyhof", "Life isn't a pony farm", "Life isn't always easy",
      ["Life is too short", "Animals are hard work", "Holidays are over"], [
      [["Ich will nicht schon wieder früh aufstehen!", "I don't want to get up early again!"], ["Tja, das Leben ist kein Ponyhof.", "Well, life's not a bed of roses."]],
      [["Warum muss ich die Hausaufgaben machen?", "Why do I have to do my homework?"], ["Weil das Leben kein Ponyhof ist.", "Because life isn't all fun and games."]],
      [["Mein Chef hat meinen Urlaub abgesagt.", "My boss cancelled my holiday."], ["Das Leben ist eben kein Ponyhof.", "Life's not always a picnic."]]],
      "Modern German: a pony farm is a little girl's dream holiday, and real life is not that.", "Life is not a bed of roses"),
    S(46, "Wo ein Wille ist, ist auch ein Weg", "Where there's a will, there's also a way", "If you want something enough, you'll find a way",
      ["Always make a will", "Every road leads somewhere", "Follow the path"], [
      [["Ich habe kein Geld für die Reise.", "I don't have money for the trip."], ["Spar ein bisschen. Wo ein Wille ist, ist auch ein Weg.", "Save a little. Where there's a will, there's a way."]],
      [["Sie hat mit sechzig noch studiert!", "She went to university at sixty!"], ["Wo ein Wille ist, ist auch ein Weg.", "If you want it enough, you'll find a way."]],
      [["Der Schrank passt nicht durch die Tür.", "The wardrobe won't go through the door."], ["Doch, wo ein Wille ist, ist auch ein Weg!", "Yes it will, where there's a will there's a way!"]]],
      "Shared with English; found in print since the 1600s.", "Where there's a will, there's a way"),
    S(47, "Sich wie ein Schneekönig freuen", "To be as pleased as a snow king", "To be absolutely delighted",
      ["To feel very cold", "To be proud and bossy", "To love winter sports"], [
      [["Wie hat Max auf das Fahrrad reagiert?", "How did Max react to the bike?"], ["Er hat sich gefreut wie ein Schneekönig.", "He was over the moon."]],
      [["Endlich Ferien!", "Holidays at last!"], ["Ich freue mich wie ein Schneekönig.", "I'm thrilled to bits."]],
      [["Oma hat einen Brief von ihrer Enkelin bekommen.", "Grandma got a letter from her granddaughter."], ["Sie freut sich wie ein Schneekönig.", "She's tickled pink."]]],
      "The 'Schneekönig' is an old name for the wren, a tiny bird that sings cheerfully even in snow.", "To be over the moon"),
    S(48, "Den Teufel an die Wand malen", "To paint the devil on the wall", "To imagine the worst and so tempt fate",
      ["To be very artistic", "To blame someone unfairly", "To decorate a house"], [
      [["Was ist, wenn das Flugzeug abstürzt?", "What if the plane crashes?"], ["Mal nicht den Teufel an die Wand!", "Don't tempt fate!"]],
      [["Bestimmt regnet es bei der Hochzeit.", "It's bound to rain at the wedding."], ["Mal doch nicht gleich den Teufel an die Wand.", "Don't always expect the worst."]],
      [["Vielleicht verliere ich meinen Job…", "Maybe I'll lose my job…"], ["Hör auf, den Teufel an die Wand zu malen.", "Stop imagining the worst."]]],
      "From the old belief that drawing or naming the devil could summon him.", "Don't tempt fate"),
    S(49, "Viele Köche verderben den Brei", "Many cooks spoil the porridge", "Too many people working on one thing ruin it",
      ["Big families eat a lot", "Cooking is hard work", "Good food takes time"], [
      [["Fünf Leute planen die Party.", "Five people are planning the party."], ["Oje. Viele Köche verderben den Brei.", "Oh dear. Too many cooks spoil the broth."]],
      [["Alle wollen am Plakat mitarbeiten.", "Everyone wants to work on the poster."], ["Lieber nicht. Viele Köche verderben den Brei.", "Better not. Too many cooks."]],
      [["Die Suppe schmeckt komisch.", "The soup tastes funny."], ["Jeder hat etwas hineingetan. Viele Köche verderben den Brei!", "Everyone put something in. Too many cooks spoil the broth!"]]],
      "Shared with English since the 1500s: a dish stirred by many hands goes wrong.", "Too many cooks spoil the broth"),
    S(50, "Tote Hose", "Dead trousers", "Nothing going on at all",
      ["Something is old-fashioned", "Somebody is very tired", "A big mistake"], [
      [["Wie ist das Nachtleben hier?", "What's the nightlife like here?"], ["Am Montag? Tote Hose.", "On a Monday? Dead as a doornail."]],
      [["War viel los im Club?", "Was the club busy?"], ["Nein, total tote Hose.", "No, completely dead."]],
      [["Im Dorf gibt es nur eine Bäckerei…", "The village only has one bakery…"], ["…und abends ist tote Hose.", "…and in the evenings there's nothing going on."]]],
      "Twentieth-century slang; its origin is uncertain, but it means somewhere lifeless and dull.", "Dead as a doornail")
  ];
})();

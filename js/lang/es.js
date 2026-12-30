/* ==========================================================================
   PHRASE ISLANDS — lang/es.js · Dichorizo (Spanish sayings)
   Each: phrase, literal, meaning, alts (wrong meanings), scenes ([Spanish, English] lines), origin, english.
   Levels of eight follow the order here (easiest first); see langs.js.
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const S = (n, phrase, literal, meaning, alts, scenes, origin, english) => ({ Id: 'es' + n, phrase, literal, meaning, alts, scenes, origin, english });
  (SS.SAYINGS = SS.SAYINGS || {}).es = [
    S(1, "Estar en las nubes", "To be in the clouds", "To be daydreaming",
      ["To be very happy", "To be flying somewhere", "To be very proud"], [
      [["¿Me estás escuchando?", "Are you listening to me?"], ["Perdona, estaba en las nubes.", "Sorry, I was miles away."]],
      [["Juan ha puesto sal en el café.", "Juan has put salt in his coffee."], ["Siempre está en las nubes.", "He's always daydreaming."]],
      [["La profesora te ha preguntado dos veces.", "The teacher asked you twice."], ["¿De verdad? Estaba en las nubes.", "Really? I was in a world of my own."]]],
      "The same picture as in English and French: someone dreaming among the clouds.", "To have your head in the clouds"),
    S(2, "Ser pan comido", "To be eaten bread", "To be really easy",
      ["To be old news", "To be very cheap", "To be finished"], [
      [["¿Es difícil el examen?", "Is the exam hard?"], ["¡Qué va! Es pan comido.", "Not at all! It's a piece of cake."]],
      [["¿Puedes arreglar la bicicleta?", "Can you fix the bike?"], ["Pan comido.", "Easy."]],
      [["Montar este mueble es pan comido.", "Putting this furniture together is a piece of cake."], ["Entonces, ¿por qué sobran diez tornillos?", "Then why are there ten screws left over?"]]],
      "Bread that's already eaten needs no more effort.", "A piece of cake"),
    S(3, "Tomar el pelo", "To take the hair", "To tease someone",
      ["To give someone a haircut", "To steal from someone", "To make someone angry"], [
      [["¡Te ha tocado la lotería!", "You've won the lottery!"], ["¿De verdad? ¿O me estás tomando el pelo?", "Really? Or are you pulling my leg?"]],
      [["Mi abuelo dice que tiene doscientos años.", "My grandad says he's two hundred years old."], ["Te está tomando el pelo.", "He's teasing you."]],
      [["No me tomes el pelo. Los gatos no hablan.", "Don't pull my leg. Cats don't talk."], ["El mío sí. Dice «miau».", "Mine does. It says 'miaow'."]]],
      "Perhaps from pulling someone's hair as a playful prank.", "To pull someone's leg"),
    S(4, "Estar como una cabra", "To be like a goat", "To be a bit crazy",
      ["To be very stubborn", "To be very hungry", "To be very strong"], [
      [["Mi vecino baila en el jardín a las tres de la mañana.", "My neighbour dances in the garden at three in the morning."], ["Está como una cabra.", "He's a bit crazy."]],
      [["Quiero nadar en el mar en enero.", "I want to swim in the sea in January."], ["¡Estás como una cabra!", "You're mad!"]],
      [["Mi tía tiene once gatos y un loro.", "My aunt has eleven cats and a parrot."], ["Está un poco como una cabra, pero es muy simpática.", "She's a bit crazy, but very nice."]]],
      "Goats leap about in wild, sudden ways.", "Mad as a hatter"),
    S(5, "No tener pelos en la lengua", "To have no hairs on your tongue", "To say exactly what you think",
      ["To be very shy", "To be a fussy eater", "To tell lies"], [
      [["Tu abuela le dijo al alcalde que era aburrido.", "Your grandma told the mayor he was boring."], ["No tiene pelos en la lengua.", "She doesn't mince her words."]],
      [["¿Qué opinas de mi peinado?", "What do you think of my hairstyle?"], ["Ya sabes que no tengo pelos en la lengua…", "You know I always say what I think…"]],
      [["El nuevo jefe no tiene pelos en la lengua.", "The new boss says exactly what he thinks."], ["Por lo menos sabemos lo que piensa.", "At least we know where we stand."]]],
      "Nothing on the tongue holds the words back.", "Not to mince your words"),
    S(6, "Ponerse las pilas", "To put your batteries in", "To get your act together",
      ["To charge your phone", "To get very angry", "To have a rest"], [
      [["Mañana es el examen y no he estudiado.", "The exam is tomorrow and I haven't studied."], ["¡Pues ponte las pilas!", "Then get your act together!"]],
      [["El equipo va perdiendo dos a cero.", "The team is losing two-nil."], ["Tienen que ponerse las pilas.", "They need to get going."]],
      [["Las vacaciones se acabaron. ¡A ponerse las pilas!", "The holidays are over. Time to get going!"], ["Cinco minutos más…", "Five more minutes…"]]],
      "A modern saying: a toy or torch with fresh batteries springs back to life.", "To get your act together"),
    S(7, "Más vale tarde que nunca", "Better late than never", "Better late than never",
      ["Never put off till tomorrow", "Slow and steady wins the race", "There's no rush"], [
      [["¡Por fin llegas! La cena está fría.", "Here you are at last! Dinner's cold."], ["Más vale tarde que nunca.", "Better late than never."]],
      [["Mi padre aprende a nadar a los setenta años.", "My dad is learning to swim at seventy."], ["Más vale tarde que nunca.", "Better late than never."]],
      [["Te devuelvo el libro que me prestaste hace cinco años.", "I'm returning the book you lent me five years ago."], ["Más vale tarde que nunca.", "Better late than never."]]],
      "An ancient saying, found in Latin as 'potius sero quam numquam'.", "Better late than never"),
    S(8, "Meter la pata", "To put your paw in", "To make an embarrassing mistake",
      ["To get your feet wet", "To walk very slowly", "To step on someone's foot"], [
      [["Le pregunté a Ana por su novio… y ya no tiene novio.", "I asked Ana about her boyfriend… and she doesn't have one any more."], ["¡Has metido la pata!", "You've put your foot in it!"]],
      [["Dije la sorpresa delante del cumpleañero.", "I told the surprise in front of the birthday boy."], ["Metiste la pata.", "You blew it."]],
      [["Llamé «señora» al director.", "I called the head teacher 'madam'."], ["¡Qué manera de meter la pata!", "What a blunder!"]]],
      "Perhaps an animal putting its paw into a trap.", "To put your foot in it"),
    S(9, "Costar un ojo de la cara", "To cost an eye from your face", "To cost a fortune",
      ["To be hard to find", "To be worth seeing", "To be very ugly"], [
      [["¿Cuánto costó tu móvil nuevo?", "How much did your new phone cost?"], ["Un ojo de la cara.", "An arm and a leg."]],
      [["Las entradas del concierto cuestan un ojo de la cara.", "The concert tickets cost a fortune."], ["Pues lo vemos en la tele.", "Then we'll watch it on TV."]],
      [["Este jamón cuesta un ojo de la cara.", "This ham costs a fortune."], ["Pero está buenísimo.", "But it's delicious."]]],
      "Your eyes are among the most precious things you have.", "To cost an arm and a leg"),
    S(10, "Echar una mano", "To throw a hand", "To lend a hand",
      ["To wave goodbye", "To give up", "To throw something away"], [
      [["¿Me echas una mano con las maletas?", "Can you give me a hand with the suitcases?"], ["Claro. ¿Qué llevas aquí? ¿Piedras?", "Of course. What's in here? Rocks?"]],
      [["Los vecinos nos echaron una mano con la mudanza.", "The neighbours gave us a hand with the move."], ["Hay que invitarlos a cenar.", "We must invite them for dinner."]],
      [["Papá, ¿me echas una mano con los deberes?", "Dad, can you help me with my homework?"], ["Claro… ¡ay, son de matemáticas! Pregunta a mamá.", "Of course… oh, it's maths! Ask Mum."]]],
      "Throwing your hand in to help, like the English 'lend a hand'.", "To lend a hand"),
    S(11, "Tirar la toalla", "To throw the towel", "To give up",
      ["To go to the beach", "To do the washing", "To lose your temper"], [
      [["Este puzle es imposible.", "This puzzle is impossible."], ["No tires la toalla todavía.", "Don't give up yet."]],
      [["Después de tres intentos, tiró la toalla.", "After three attempts, he gave up."], ["Yo habría seguido.", "I'd have kept going."]],
      [["¡Nunca tiramos la toalla!", "We never give up!"], ["Eso dice el entrenador cada semana.", "The coach says that every week."]]],
      "From boxing: a trainer throws the towel into the ring to stop the fight.", "To throw in the towel"),
    S(12, "Ser uña y carne", "To be nail and flesh", "To be inseparable",
      ["To be enemies", "To be very similar", "To be family"], [
      [["Pablo y Lucía siempre están juntos.", "Pablo and Lucía are always together."], ["Son uña y carne.", "They're inseparable."]],
      [["Mi perro y mi gato son uña y carne.", "My dog and my cat are inseparable."], ["¡Qué raro!", "How unusual!"]],
      [["Desde el colegio, somos uña y carne.", "Since school, we've been inseparable."], ["Como dos guisantes en una vaina.", "Like two peas in a pod."]]],
      "A fingernail and the flesh beneath it can't be pulled apart.", "Thick as thieves"),
    S(13, "Estar hasta las narices", "To be up to the nostrils", "To be completely fed up",
      ["To have a cold", "To be very nosy", "To be full after eating"], [
      [["Otra vez llueve.", "It's raining again."], ["Estoy hasta las narices de la lluvia.", "I'm sick and tired of the rain."]],
      [["El vecino pone música a las dos de la mañana.", "The neighbour plays music at two in the morning."], ["Estamos hasta las narices.", "We're fed up to the back teeth."]],
      [["Hasta las narices de deberes.", "Fed up with homework."], ["Solo te queda uno.", "You've only got one left."]]],
      "Full right up to the nose, with no room left for any more.", "Fed up to the back teeth"),
    S(14, "Dar en el clavo", "To hit the nail", "To be exactly right",
      ["To hurt yourself", "To build something", "To make a mistake"], [
      [["Creo que el problema es el dinero.", "I think the problem is money."], ["Has dado en el clavo.", "You've hit the nail on the head."]],
      [["¿Un libro para el abuelo? ¡Has dado en el clavo!", "A book for Grandad? You've got it exactly right!"], ["Le encanta leer.", "He loves reading."]],
      [["Con una sola frase, dio en el clavo.", "With a single sentence, she was spot on."], ["Y todos aplaudieron.", "And everyone clapped."]]],
      "A carpenter who hits the nail squarely drives it straight in.", "To hit the nail on the head"),
    S(15, "Ponerse rojo como un tomate", "To go red as a tomato", "To blush deeply",
      ["To get sunburnt", "To get very angry", "To eat too much"], [
      [["Cuando le cantaron «Cumpleaños feliz»…", "When they sang 'Happy Birthday' to him…"], ["…se puso rojo como un tomate.", "…he went as red as a beetroot."]],
      [["La profesora leyó mi poema en voz alta.", "The teacher read my poem out loud."], ["Y te pusiste rojo como un tomate.", "And you went bright red."]],
      [["¿Por qué estás rojo como un tomate?", "Why are you red as a tomato?"], ["¡Porque he corrido diez kilómetros!", "Because I've run ten kilometres!"]]],
      "A ripe tomato is about the reddest thing in the kitchen.", "To go as red as a beetroot"),
    S(16, "Ir al grano", "To go to the grain", "To get to the point",
      ["To go shopping", "To go to the farm", "To get lost"], [
      [["Bueno, pues, verás, el coche, el garaje…", "Well, you see, the car, the garage…"], ["Ve al grano. ¿Qué ha pasado?", "Get to the point. What happened?"]],
      [["Voy al grano: necesito tu ayuda.", "I'll get straight to the point: I need your help."], ["¿Para qué?", "What for?"]],
      [["Me gusta este profesor; va al grano.", "I like this teacher; he gets to the point."], ["Y la clase termina antes.", "And the lesson finishes earlier."]]],
      "Getting past the straw and chaff to the grain, the part that matters.", "To cut to the chase"),
    S(17, "Estar más sano que una manzana", "To be healthier than an apple", "To be very healthy",
      ["To eat a lot of fruit", "To be very sweet", "To be very old"], [
      [["Tu abuelo tiene noventa años y corre cada día.", "Your grandad is ninety and runs every day."], ["Está más sano que una manzana.", "He's as fit as a fiddle."]],
      [["Después de las vacaciones, estoy más sano que una manzana.", "After the holidays, I'm in great shape."], ["Se nota.", "It shows."]],
      [["El médico dice que estás más sano que una manzana.", "The doctor says you're in perfect health."], ["¡Qué bien!", "Great!"]]],
      "Apples have long been a symbol of good health.", "As fit as a fiddle"),
    S(18, "Buscarle tres pies al gato", "To look for three feet on the cat", "To overcomplicate things",
      ["To look for a lost pet", "To be very curious", "To be very lucky"], [
      [["¿Y si el tren llega antes? ¿Y si llueve? ¿Y si…?", "And what if the train is early? What if it rains? What if…?"], ["No le busques tres pies al gato.", "Don't overcomplicate it."]],
      [["Es fácil: aprieta el botón verde.", "It's easy: press the green button."], ["Ah. Le estaba buscando tres pies al gato.", "Ah. I was making it too complicated."]],
      [["Siempre le busca tres pies al gato.", "He always makes things complicated."], ["Y al final, el gato tiene cuatro.", "And in the end, the cat has four."]]],
      "Originally 'five feet': looking for something that isn't there. A cat has four feet, so three are easy to find — and pointless to look for.", "To make a mountain out of a molehill"),
    S(19, "No hay mal que por bien no venga", "There's no bad that doesn't come for good", "Good can come from bad",
      ["Bad things always happen", "Be careful what you wish for", "Never give up"], [
      [["Perdí el autobús, pero conocí a mi mejor amigo en la parada.", "I missed the bus, but I met my best friend at the stop."], ["No hay mal que por bien no venga.", "Every cloud has a silver lining."]],
      [["Se canceló el viaje, y nos quedamos en la playa.", "The trip was cancelled, so we stayed at the beach."], ["No hay mal que por bien no venga.", "Good came out of it."]],
      [["Me rompí la pierna y aprendí a tocar la guitarra.", "I broke my leg and learnt to play the guitar."], ["No hay mal que por bien no venga.", "Every cloud has a silver lining."]]],
      "An old proverb: even bad luck can bring something good.", "Every cloud has a silver lining"),
    S(20, "Llover a cántaros", "To rain by the jugful", "To pour with rain",
      ["To be very hot", "To drink a lot", "To be windy"], [
      [["¿Vamos al parque?", "Shall we go to the park?"], ["Está lloviendo a cántaros.", "It's pouring with rain."]],
      [["Llovía a cántaros y no tenía paraguas.", "It was pouring and I had no umbrella."], ["¡Estás empapado!", "You're soaked!"]],
      [["Dicen que mañana va a llover a cántaros.", "They say it's going to pour tomorrow."], ["Entonces, película y palomitas.", "Then it's a film and popcorn."]]],
      "Rain coming down as if poured from big clay jugs.", "It's raining cats and dogs"),
    S(21, "Quedarse de piedra", "To be left as stone", "To be stunned",
      ["To stay very still", "To be very strong", "To fall asleep"], [
      [["Cuando vi la nota del examen, me quedé de piedra.", "When I saw my exam mark, I was stunned."], ["¿Buena o mala?", "Good or bad?"]],
      [["Abrió la puerta y estaban todos sus amigos.", "She opened the door and all her friends were there."], ["Se quedó de piedra.", "She was speechless."]],
      [["El perro entró en la cocina con el pastel.", "The dog came into the kitchen with the cake."], ["Y nos quedamos de piedra.", "And we were dumbstruck."]]],
      "So shocked you can't move, as if turned to stone.", "To be dumbstruck"),
    S(22, "Hablar por los codos", "To talk through your elbows", "To talk non-stop",
      ["To talk in your sleep", "To whisper", "To talk with your hands"], [
      [["Mi tía habla por los codos.", "My aunt never stops talking."], ["Una hora al teléfono, y ni respiró.", "An hour on the phone, without taking a breath."]],
      [["¿Por qué te castigó la profesora?", "Why did the teacher tell you off?"], ["Porque hablo por los codos en clase.", "Because I chatter non-stop in class."]],
      [["Este loro habla por los codos.", "This parrot talks non-stop."], ["Y siempre dice lo mismo.", "And always says the same thing."]]],
      "Talking so much that it seems even your elbows join in.", "To talk the hind legs off a donkey"),
    S(23, "Estar en su salsa", "To be in your sauce", "To be in your element",
      ["To be in trouble", "To be cooking", "To be very messy"], [
      [["Mira a la abuela en la fiesta del pueblo.", "Look at Grandma at the village fiesta."], ["Está en su salsa.", "She's in her element."]],
      [["En el escenario, Marta está en su salsa.", "On stage, Marta is in her element."], ["Nació para cantar.", "She was born to sing."]],
      [["Con un balón en los pies, está en su salsa.", "With a ball at his feet, he's in his element."], ["Pero en matemáticas, no tanto.", "But in maths, not so much."]]],
      "Like food that tastes best in its own sauce.", "To be in your element"),
    S(24, "Dar gato por liebre", "To give cat for hare", "To trick someone into buying something worse",
      ["To swap pets", "To be very generous", "To win a race"], [
      [["Compré un reloj de oro por diez euros.", "I bought a gold watch for ten euros."], ["Te han dado gato por liebre. Es de plástico.", "You've been conned. It's plastic."]],
      [["En este mercado, cuidado: te dan gato por liebre.", "Careful in this market: they'll cheat you."], ["Gracias por el aviso.", "Thanks for the warning."]],
      [["Este «jamón ibérico» no sabe a nada.", "This 'Iberian ham' tastes of nothing."], ["Nos han dado gato por liebre.", "We've been sold a pup."]]],
      "Old inns were said to serve cat in the stew and call it hare.", "To sell someone a pup"),
    S(25, "A buen hambre no hay pan duro", "To good hunger there's no hard bread", "When you're hungry, anything tastes good",
      ["Always keep bread fresh", "Hunger makes you angry", "Share your food"], [
      [["Solo queda pan de ayer.", "There's only yesterday's bread left."], ["A buen hambre no hay pan duro.", "Hunger is the best sauce."]],
      [["Después de la excursión, nos comimos hasta las galletas viejas.", "After the hike, we even ate the old biscuits."], ["A buen hambre no hay pan duro.", "When you're hungry, anything tastes good."]],
      [["¿Te gustan las espinacas?", "Do you like spinach?"], ["Hoy sí. A buen hambre no hay pan duro.", "Today I do. When you're hungry, anything goes."]]],
      "An old proverb from times when stale bread was all there was.", "Hunger is the best sauce"),
    S(26, "Más vale pájaro en mano que ciento volando", "A bird in the hand is worth more than a hundred flying", "Keep what you have rather than risk it for more",
      ["Birds are better free", "Always aim high", "Count your blessings"], [
      [["¿Acepto este trabajo o espero uno mejor?", "Do I take this job or wait for a better one?"], ["Más vale pájaro en mano que ciento volando.", "A bird in the hand is worth two in the bush."]],
      [["Te doy diez euros ahora o quizás veinte mañana.", "I'll give you ten euros now or maybe twenty tomorrow."], ["Diez ahora. Más vale pájaro en mano…", "Ten now. A bird in the hand…"]],
      [["Siempre elige lo seguro.", "He always picks the safe option."], ["Más vale pájaro en mano que ciento volando.", "A bird in the hand is worth two in the bush."]]],
      "From falconry and bird-catching: one bird caught beats a whole flock in the sky.", "A bird in the hand is worth two in the bush"),
    S(27, "En boca cerrada no entran moscas", "Flies don't get into a closed mouth", "It's often wiser to keep quiet",
      ["Close your mouth when you eat", "Flies are everywhere", "Speak up for yourself"], [
      [["¿Le digo al jefe lo que pienso de su idea?", "Shall I tell the boss what I think of his idea?"], ["En boca cerrada no entran moscas.", "Least said, soonest mended."]],
      [["Casi le cuento el secreto a mi hermana.", "I nearly told my sister the secret."], ["En boca cerrada no entran moscas.", "Better to keep quiet."]],
      [["No dije nada en la reunión.", "I didn't say anything in the meeting."], ["Bien hecho. En boca cerrada no entran moscas.", "Well done. Silence is golden."]]],
      "Keep your mouth shut and nothing unwanted gets in — or out.", "Silence is golden"),
    S(28, "Al mal tiempo, buena cara", "To bad weather, a good face", "Stay cheerful when things go wrong",
      ["Wrap up warm in winter", "Look your best", "The weather will change"], [
      [["Se ha cancelado el vuelo.", "The flight has been cancelled."], ["Al mal tiempo, buena cara. Vamos a cenar.", "Chin up. Let's go for dinner."]],
      [["Perdimos el partido, pero sonreímos.", "We lost the match, but we smiled."], ["Al mal tiempo, buena cara.", "Grin and bear it."]],
      [["Llueve el día de la boda.", "It's raining on the wedding day."], ["Al mal tiempo, buena cara. ¡Bailamos dentro!", "Keep smiling. We'll dance inside!"]]],
      "Meeting bad weather — and bad luck — with a smile.", "Grin and bear it"),
    S(29, "Quien mucho abarca, poco aprieta", "Who embraces a lot squeezes little", "Take on too much and you do nothing well",
      ["Hug your friends often", "Work hard every day", "Share the work"], [
      [["Estoy en cinco clubs y no tengo tiempo para nada.", "I'm in five clubs and have no time for anything."], ["Quien mucho abarca, poco aprieta.", "Jack of all trades, master of none."]],
      [["Quiere aprender piano, chino y kárate a la vez.", "He wants to learn piano, Chinese and karate at once."], ["Quien mucho abarca, poco aprieta.", "Don't bite off more than you can chew."]],
      [["Mejor hacer una cosa bien que diez mal.", "Better to do one thing well than ten badly."], ["Exacto. Quien mucho abarca, poco aprieta.", "Exactly. Spread too thin and nothing gets done."]]],
      "Arms stretched round too much can't hold any of it tightly.", "Don't bite off more than you can chew"),
    S(30, "Dime con quién andas y te diré quién eres", "Tell me who you walk with and I'll tell you who you are", "People judge you by your friends",
      ["Always walk with a friend", "Tell the truth", "Strangers can be friends"], [
      [["Sus amigos siempre se meten en líos.", "His friends always get into trouble."], ["Dime con quién andas y te diré quién eres.", "You're known by the company you keep."]],
      [["¿Por qué quieres que me junte con ellos?", "Why do you want me to hang out with them?"], ["Porque son buena gente. Dime con quién andas…", "Because they're good people. Birds of a feather…"]],
      [["Mi perro anda con el gato del vecino.", "My dog hangs around with the neighbour's cat."], ["Por eso duerme todo el día. Dime con quién andas…", "That's why he sleeps all day. You are who you hang out with…"]]],
      "An old proverb, found in Don Quixote among many others.", "A man is known by the company he keeps"),
    S(31, "Estar hecho polvo", "To be made of dust", "To be exhausted",
      ["To be very dirty", "To be very old", "To be broken"], [
      [["¿Qué tal el maratón?", "How was the marathon?"], ["Bien, pero estoy hecho polvo.", "Good, but I'm shattered."]],
      [["¿Salimos esta noche?", "Shall we go out tonight?"], ["Imposible, estoy hecha polvo.", "No way, I'm worn out."]],
      [["Has trabajado doce horas.", "You've worked twelve hours."], ["Sí, estoy hecho polvo.", "Yes, I'm dead on my feet."]]],
      "Ground down to dust, with no strength left to hold together.", "To be shattered"),
    S(32, "Ser la oveja negra", "To be the black sheep", "To be the odd one out who disappoints the family",
      ["To be very shy", "To be lucky", "To be the youngest child"], [
      [["Todos mis primos son médicos…", "All my cousins are doctors…"], ["…y yo toco la guitarra en la calle. Soy la oveja negra.", "…and I busk on the street. I'm the black sheep."]],
      [["¿Por qué tu tío no viene a las fiestas?", "Why doesn't your uncle come to parties?"], ["Es la oveja negra de la familia.", "He's the black sheep of the family."]],
      [["Siempre me castigan a mí.", "I'm always the one who gets punished."], ["Porque eres la oveja negra, ja, ja.", "Because you're the black sheep, ha ha."]]],
      "A black fleece could not be dyed, so a black sheep was worth less than the white flock.", "To be the black sheep"),
    S(33, "Tener mala leche", "To have bad milk", "To be bad-tempered or spiteful",
      ["To have a stomach ache", "To be unlucky", "To be a bad cook"], [
      [["El jefe hoy grita a todos.", "The boss is shouting at everyone today."], ["Tiene muy mala leche por las mañanas.", "He's in a foul mood in the mornings."]],
      [["Me ha escondido las llaves para fastidiarme.", "He hid my keys to annoy me."], ["¡Qué mala leche!", "How nasty!"]],
      [["Ese conductor no me dejó pasar.", "That driver didn't let me through."], ["Algunos tienen muy mala leche.", "Some people are just mean."]]],
      "From the old belief that a child took its character from its wet nurse's milk.", "To be in a foul mood"),
    S(34, "Ponerse las botas", "To put on your boots", "To eat a lot, or to do very well out of something",
      ["To go for a long walk", "To get ready for work", "To be very brave"], [
      [["¿Qué tal la paella de tu abuela?", "How was your grandma's paella?"], ["Riquísima. ¡Me puse las botas!", "Delicious. I stuffed myself!"]],
      [["Hay barra libre en la boda.", "There's a free bar at the wedding."], ["Pues vamos a ponernos las botas.", "Then let's make the most of it."]],
      [["Vendió todos los helados en agosto.", "He sold all his ice creams in August."], ["Se puso las botas este verano.", "He made a killing this summer."]]],
      "Once only the well-off wore leather riding boots; putting them on meant you were doing well.", "To stuff yourself"),
    S(35, "Pedir peras al olmo", "To ask the elm tree for pears", "To expect the impossible",
      ["To be very hungry", "To ask for help", "To garden badly"], [
      [["Quiero que mi gato aprenda a sentarse.", "I want my cat to learn to sit."], ["Eso es pedir peras al olmo.", "You're asking the impossible."]],
      [["Espero que mi hermano limpie su cuarto.", "I'm hoping my brother will tidy his room."], ["No pidas peras al olmo.", "Don't hold your breath."]],
      [["¿Un piso céntrico, grande y barato?", "A flat that's central, big and cheap?"], ["¡Eso es pedirle peras al olmo!", "That's asking for the moon!"]]],
      "An elm will never grow pears, however long you wait.", "To get blood out of a stone"),
    S(36, "Ser un cero a la izquierda", "To be a zero on the left", "To count for nothing",
      ["To be bad at maths", "To be left-handed", "To be at the start of a queue"], [
      [["En las reuniones nadie me escucha.", "No one listens to me in meetings."], ["Te tratan como un cero a la izquierda.", "They treat you as if you don't count."]],
      [["¿Y tu opinión?", "And your opinion?"], ["Aquí soy un cero a la izquierda.", "Around here I'm a nobody."]],
      [["El nuevo jugador nunca recibe el balón.", "The new player never gets the ball."], ["Es un cero a la izquierda en el equipo.", "He's a nobody in the team."]]],
      "A zero to the left of a number adds nothing: 05 is still 5.", "To be a nobody"),
    S(37, "Tener la sartén por el mango", "To hold the frying pan by the handle", "To be in control",
      ["To be a good cook", "To be very careful", "To be in trouble"], [
      [["¿Quién decide en esta empresa?", "Who makes the decisions in this company?"], ["La directora tiene la sartén por el mango.", "The director calls the shots."]],
      [["Ganamos tres a cero en el descanso.", "We're three-nil up at half time."], ["Tenemos la sartén por el mango.", "We're in control."]],
      [["En casa, ¿quién manda?", "Who's the boss at home?"], ["Mi madre tiene la sartén por el mango.", "My mother rules the roost."]]],
      "Whoever holds the handle controls the pan; anyone else gets burned.", "To call the shots"),
    S(38, "Dormirse en los laureles", "To fall asleep on your laurels", "To stop trying after a success",
      ["To nap in the garden", "To be very famous", "To win easily"], [
      [["Aprobé el primer examen con un diez.", "I got full marks in the first exam."], ["Bien, pero no te duermas en los laureles.", "Good, but don't rest on your laurels."]],
      [["El equipo ganó la liga y luego perdió todo.", "The team won the league then lost everything."], ["Se durmieron en los laureles.", "They rested on their laurels."]],
      [["Mi tienda va muy bien.", "My shop's doing very well."], ["Pues sigue así, sin dormirte en los laureles.", "Keep it up, and don't get complacent."]]],
      "Winners in ancient Greece and Rome were crowned with laurel; sleeping on them means living on old glory.", "To rest on your laurels"),
    S(39, "Hacer la vista gorda", "To make your sight fat", "To pretend not to notice",
      ["To need glasses", "To stare rudely", "To eat too much"], [
      [["El profesor vio que copiaba…", "The teacher saw him copying…"], ["…pero hizo la vista gorda.", "…but turned a blind eye."]],
      [["Mi perro duerme en el sofá.", "My dog sleeps on the sofa."], ["Y tú haces la vista gorda.", "And you look the other way."]],
      [["El guardia no dijo nada del aparcamiento.", "The guard said nothing about the parking."], ["Hizo la vista gorda, por suerte.", "Luckily he turned a blind eye."]]],
      "'Gorda' here means thick and blurry: eyes that choose not to see clearly.", "To turn a blind eye"),
    S(40, "Ojos que no ven, corazón que no siente", "Eyes that don't see, heart that doesn't feel", "What you don't know can't hurt you",
      ["Love is blind", "Seeing is believing", "Close your eyes to sleep"], [
      [["¿Le digo a mamá que rompí su taza?", "Shall I tell Mum I broke her cup?"], ["Ojos que no ven, corazón que no siente…", "What she doesn't know won't hurt her…"]],
      [["No mires las noticias antes de dormir.", "Don't watch the news before bed."], ["Tienes razón: ojos que no ven, corazón que no siente.", "You're right: out of sight, out of mind."]],
      [["¿Sabe tu novia que gastaste tanto?", "Does your girlfriend know you spent so much?"], ["No. Ojos que no ven, corazón que no siente.", "No. What the eye doesn't see…"]]],
      "An old Spanish proverb, close to the English 'what the eye doesn't see, the heart doesn't grieve over'.", "What the eye doesn't see, the heart doesn't grieve over"),
    S(41, "Del dicho al hecho hay mucho trecho", "From the saying to the deed there's a long way", "It's easier said than done",
      ["Promises are always kept", "Long journeys are tiring", "Actions are quick"], [
      [["Mañana empiezo a correr todos los días.", "Tomorrow I start running every day."], ["Del dicho al hecho hay mucho trecho.", "Easier said than done."]],
      [["El alcalde prometió un parque nuevo.", "The mayor promised a new park."], ["Ya veremos. Del dicho al hecho hay mucho trecho.", "We'll see. Talk is cheap."]],
      [["Voy a aprender chino este año.", "I'm going to learn Chinese this year."], ["Del dicho al hecho hay mucho trecho…", "That's easier said than done…"]]],
      "A rhyming proverb ('dicho', 'hecho', 'trecho'): saying is short, doing is a long road.", "Easier said than done"),
    S(42, "Tirar la casa por la ventana", "To throw the house out of the window", "To spend lavishly",
      ["To move house", "To have a big argument", "To clean thoroughly"], [
      [["¡Langosta y champán para todos!", "Lobster and champagne for everyone!"], ["Has tirado la casa por la ventana.", "You've really pushed the boat out."]],
      [["¿Cómo fue la boda de tu prima?", "How was your cousin's wedding?"], ["Tiraron la casa por la ventana.", "They spared no expense."]],
      [["Para mi cumpleaños vamos a un restaurante caro.", "For my birthday we're going to an expensive restaurant."], ["¡Vaya, tiramos la casa por la ventana!", "Wow, we're splashing out!"]]],
      "Said to come from lottery winners in the 1700s who threw their old furniture out of the window.", "To push the boat out"),
    S(43, "Cría cuervos y te sacarán los ojos", "Raise crows and they'll peck your eyes out", "Those you help may turn against you",
      ["Birds are dangerous", "Look after your eyesight", "Farm work is hard"], [
      [["Le enseñé todo y ahora me quita los clientes.", "I taught him everything and now he steals my customers."], ["Cría cuervos y te sacarán los ojos.", "That's gratitude for you."]],
      [["Ayudé a mi compañero y luego me criticó al jefe.", "I helped my colleague and then he criticised me to the boss."], ["Cría cuervos…", "Bite the hand that feeds…"]],
      [["Los niños mimados no respetan a nadie.", "Spoilt children respect no one."], ["Sí: cría cuervos y te sacarán los ojos.", "Yes: you reap what you sow."]]],
      "A medieval proverb, often linked to a story of a man who raised a crow that pecked out his eyes.", "To bite the hand that feeds you"),
    S(44, "Ser más bueno que el pan", "To be better than bread", "To be very kind",
      ["To be very tasty", "To be good at baking", "To be well behaved at meals"], [
      [["Tu abuelo siempre ayuda a todos.", "Your grandpa always helps everyone."], ["Es más bueno que el pan.", "He's as good as gold."]],
      [["¿Cómo es tu nuevo compañero de piso?", "What's your new flatmate like?"], ["Encantador, más bueno que el pan.", "Lovely, a real sweetheart."]],
      [["Ese perro nunca muerde.", "That dog never bites."], ["Es más bueno que el pan.", "He's a big softie."]]],
      "Bread was the most basic, trusted good thing on every table.", "To be as good as gold"),
    S(45, "Estar en el quinto pino", "To be at the fifth pine tree", "To be very far away",
      ["To be lost in a forest", "To be in fifth place", "To be on holiday"], [
      [["¿Dónde está el nuevo estadio?", "Where's the new stadium?"], ["En el quinto pino. Hay que ir en coche.", "Miles away. You have to drive."]],
      [["Mi oficina está en el quinto pino.", "My office is in the middle of nowhere."], ["¿Cuánto tardas en llegar?", "How long does it take you to get there?"]],
      [["¿Vamos andando al restaurante?", "Shall we walk to the restaurant?"], ["No, está en el quinto pino.", "No, it's way out in the sticks."]]],
      "Madrid's Paseo del Prado once had five pine trees in a row; the fifth was the furthest from town.", "In the middle of nowhere"),
    S(46, "Agarrar el toro por los cuernos", "To grab the bull by the horns", "To face a problem head-on",
      ["To be very strong", "To go to a bullfight", "To lose your temper"], [
      [["Tengo que hablar con mi jefe del sueldo.", "I need to talk to my boss about my pay."], ["Agarra el toro por los cuernos y hazlo hoy.", "Take the bull by the horns and do it today."]],
      [["Llevamos meses sin hablar de esto.", "We've gone months without discussing this."], ["Hay que agarrar el toro por los cuernos.", "We have to face it head-on."]],
      [["El examen de conducir me da miedo.", "The driving test scares me."], ["Agarra el toro por los cuernos y apúntate.", "Grab the bull by the horns and sign up."]]],
      "Facing a charging bull from the front, rather than running away.", "To take the bull by the horns"),
    S(47, "A otro perro con ese hueso", "To another dog with that bone", "I don't believe you",
      ["Feed the dogs fairly", "Share what you have", "Give it to someone who needs it"], [
      [["El perro se comió mis deberes.", "The dog ate my homework."], ["¡A otro perro con ese hueso!", "Pull the other one!"]],
      [["Llegué tarde porque salvé a un gatito.", "I was late because I rescued a kitten."], ["A otro perro con ese hueso.", "Tell that to someone else."]],
      [["Este coche nunca se ha estropeado.", "This car has never broken down."], ["Sí, sí… a otro perro con ese hueso.", "Yeah, right… pull the other one."]]],
      "Like throwing a bone to a dog that won't take it: go and try that trick on someone else.", "Pull the other one"),
    S(48, "Tener más cara que espalda", "To have more face than back", "To be extremely cheeky",
      ["To be two-faced", "To have a big head", "To be very shy"], [
      [["Me pidió dinero otra vez sin devolverme nada.", "He asked me for money again without paying anything back."], ["¡Tiene más cara que espalda!", "What a nerve!"]],
      [["Se coló en la fila delante de todos.", "She pushed into the queue in front of everyone."], ["Hay que tener más cara que espalda.", "Talk about cheek."]],
      [["Se comió mi bocadillo y dijo que era suyo.", "He ate my sandwich and said it was his."], ["Ese tiene más cara que espalda.", "He's got some brass neck."]]],
      "In Spanish 'cara' (face) also means cheek or nerve; this person has more of it than body.", "To have a brass neck"),
    S(49, "Ver las orejas al lobo", "To see the wolf's ears", "To realise danger is close",
      ["To go hunting", "To hear strange noises", "To be scared of animals"], [
      [["Casi me despiden el mes pasado.", "I was nearly sacked last month."], ["Le viste las orejas al lobo. Ahora trabaja más.", "That was a close call. Work harder now."]],
      [["Tras el susto, dejó de fumar.", "After the scare, he stopped smoking."], ["Le vio las orejas al lobo.", "He saw the writing on the wall."]],
      [["El río subió hasta la puerta.", "The river rose up to the door."], ["Ahí vimos las orejas al lobo.", "That's when we saw the danger coming."]]],
      "A shepherd who glimpses a wolf's ears knows the rest of the wolf is near.", "To see the writing on the wall"),
    S(50, "No hay dos sin tres", "There's no two without three", "Things that happen twice will happen a third time",
      ["Three is a crowd", "Never trust a pair", "Count to three before acting"], [
      [["Se me ha roto otro vaso.", "I've broken another glass."], ["No hay dos sin tres. ¡Cuidado!", "Bad luck comes in threes. Careful!"]],
      [["Hemos ganado dos partidos seguidos.", "We've won two matches in a row."], ["Pues no hay dos sin tres.", "Then let's make it three."]],
      [["Es la segunda vez que llegas tarde.", "That's the second time you've been late."], ["Y no hay dos sin tres…", "And these things come in threes…"]]],
      "An old belief, shared in Italian and French, that events come in threes.", "Things come in threes")
  ];
})();

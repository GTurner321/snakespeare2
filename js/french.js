/* ==========================================================================
   BAGUETTELLE — french.js
   The French sayings for Baguettelle (phrase practice) and Madame's reactions.
   Each saying has:
     phrase   the French, as traced (accents are shown in the phrase box; the island uses plain letters)
     literal  word for word, for the explanation
     meaning  what it really means, in English (the right answer)
     alts     plausible wrong meanings (one is offered at random; the quiz offers two)
     scenes   little scenes showing it in use, each a list of [French, English] lines (one is shown at random)
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});
  const S = (n, phrase, literal, meaning, alts, scenes) => ({ Id: 'fr' + n, phrase, literal, meaning, alts, scenes });

  SS.FRENCH = [
    S(1, "Il pleut des cordes", "It's raining ropes", "It's pouring with rain",
      ["It's blowing a gale", "It's a tense situation", "Everyone is in a rush"], [
      [["Tu sors sans parapluie ? Il pleut des cordes !", "Going out without an umbrella? It's pouring!"], ["Aucun souci. Je suis déjà trempé.", "No problem. I'm already soaked."]],
      [["On fait un pique-nique ?", "Shall we have a picnic?"], ["Il pleut des cordes. Un pique-nique dans la cuisine, alors.", "It's pouring. A picnic in the kitchen, then."]],
      [["Le chien ne veut pas sortir.", "The dog won't go out."], ["Il pleut des cordes. Le chien est plus malin que nous.", "It's pouring. The dog is cleverer than us."]]]),
    S(2, "Poser un lapin", "To put down a rabbit", "To stand someone up",
      ["To bring a small gift", "To play a practical joke", "To leave in a hurry"], [
      [["Elle m'a posé un lapin au restaurant.", "She stood me up at the restaurant."], ["Au moins, tu as mangé son dessert.", "At least you ate her pudding."]],
      [["Où étais-tu hier ? Tu m'as posé un lapin !", "Where were you yesterday? You stood me up!"], ["J'ai oublié. J'étais au cinéma… avec ton frère.", "I forgot. I was at the cinema… with your brother."]],
      [["Le plombier devait venir à neuf heures.", "The plumber was meant to come at nine."], ["Il nous a posé un lapin. La cuisine est une piscine.", "He stood us up. The kitchen is a swimming pool."]]]),
    S(3, "Avoir le cafard", "To have the cockroach", "To feel down",
      ["To have a guilty secret", "To be very jumpy", "To have a bad cold"], [
      [["Pourquoi cette tête ?", "Why the long face?"], ["J'ai le cafard. C'est lundi, il pleut, et il n'y a plus de croissants.", "I'm feeling down. It's Monday, it's raining, and the croissants have run out."]],
      [["Les vacances sont finies.", "The holidays are over."], ["Oui, j'ai un peu le cafard. Je rêve encore de la plage.", "Yes, I'm a bit down. I'm still dreaming of the beach."]],
      [["Tu as le cafard ?", "Are you feeling down?"], ["Un peu. Mais un chocolat chaud va tout arranger.", "A little. But a hot chocolate will fix everything."]]]),
    S(4, "Coûter les yeux de la tête", "To cost the eyes from your head", "To cost a fortune",
      ["To be very hard to see", "To be worth the effort", "To cause a headache"], [
      [["Ce petit café à Paris m'a coûté les yeux de la tête.", "That little coffee in Paris cost me a fortune."], ["Mais la vue sur la Seine était gratuite !", "But the view of the Seine was free!"]],
      [["Tu aimes ma nouvelle voiture ?", "Do you like my new car?"], ["Elle est belle. Elle a dû te coûter les yeux de la tête.", "It's lovely. It must have cost you a fortune."]],
      [["Ce fromage coûte les yeux de la tête !", "This cheese costs a fortune!"], ["C'est normal. Il a fait plus d'études que moi.", "Of course. It's had more schooling than me."]]]),
    S(5, "Quand on parle du loup", "When you speak of the wolf", "Speak of the devil",
      ["Trouble is on its way", "Keep your voice down", "Every story has a villain"], [
      [["Paul est toujours en retard…", "Paul is always late…"], ["Tiens, quand on parle du loup ! Bonjour, Paul.", "Well, speak of the devil! Hello, Paul."]],
      [["La directrice est très sévère, tu sais.", "The head teacher is very strict, you know."], ["Chut ! Quand on parle du loup… Bonjour, Madame !", "Shh! Speak of the devil… Good morning, Madame!"]],
      [["J'espère que Mamie ne va pas appeler pendant le film.", "I hope Granny doesn't ring during the film."], ["Le téléphone sonne. Quand on parle du loup !", "The phone's ringing. Speak of the devil!"]]]),
    S(6, "Les carottes sont cuites", "The carrots are cooked", "It's all over; nothing more can be done",
      ["Dinner is ready", "The plan is working well", "Everything is going to plan"], [
      [["Il reste une minute et on perd trois à zéro.", "One minute left and we're losing three-nil."], ["Oui… les carottes sont cuites.", "Yes… it's all over."]],
      [["Le train est parti il y a cinq minutes ?", "The train left five minutes ago?"], ["Oui. Les carottes sont cuites, on prend un taxi.", "Yes. That's that, we're taking a taxi."]],
      [["L'examen est demain et je n'ai rien révisé.", "The exam is tomorrow and I haven't revised a thing."], ["Alors les carottes sont cuites. Bonne nuit !", "Then it's all over. Good night!"]]]),
    S(7, "Revenons à nos moutons", "Let's return to our sheep", "Let's get back to the point",
      ["Let's go back home", "Let's count our blessings", "Let's stick together"], [
      [["…et c'est ainsi que mon oncle a acheté un chameau.", "…and that's how my uncle bought a camel."], ["Fascinant. Mais revenons à nos moutons : la réunion.", "Fascinating. But let's get back to the point: the meeting."]],
      [["Et puis le chat est monté sur le toit…", "And then the cat climbed on the roof…"], ["Revenons à nos moutons. Tes devoirs, où sont-ils ?", "Back to the point. Your homework, where is it?"]],
      [["J'adore les mathématiques, la musique, le fromage…", "I love maths, music, cheese…"], ["Revenons à nos moutons : pourquoi voulez-vous ce poste ?", "Back to the point: why do you want this job?"]]]),
    S(8, "Tomber dans les pommes", "To fall into the apples", "To faint",
      ["To fall in love", "To get lucky", "To eat too much"], [
      [["Quand il a vu l'addition, il est tombé dans les pommes.", "When he saw the bill, he fainted."], ["Et le serveur a apporté de l'eau… payante.", "And the waiter brought water… at a price."]],
      [["Il fait si chaud dans ce métro !", "It's so hot on this metro!"], ["Attention, je vais tomber dans les pommes.", "Careful, I'm going to faint."]],
      [["Tu as vu l'araignée dans la baignoire ?", "Did you see the spider in the bath?"], ["Oui. Papa est tombé dans les pommes.", "Yes. Dad fainted."]]]),
    S(9, "Avoir un poil dans la main", "To have a hair in your hand", "To be bone idle",
      ["To be a lucky person", "To be good with your hands", "To be very hairy"], [
      [["Ton frère ne fait jamais la vaisselle.", "Your brother never does the washing-up."], ["Il a un poil dans la main, et il en est très fier.", "He's bone idle, and very proud of it."]],
      [["Le chat dort depuis ce matin.", "The cat's been asleep since this morning."], ["Il a un poil dans la main. Enfin, dans la patte.", "He's bone idle. Well, in the paw."]],
      [["Tu peux m'aider à porter les cartons ?", "Can you help me carry the boxes?"], ["Désolé, j'ai un poil dans la main aujourd'hui.", "Sorry, I'm feeling bone idle today."]]]),
    S(10, "Petit à petit, l'oiseau fait son nid", "Little by little, the bird builds its nest", "Little by little, you get there",
      ["Children grow up and leave home", "Save your pennies for a rainy day", "Small homes are the happiest"], [
      [["Je ne sais dire que « bonjour » et « croissant ».", "I can only say 'bonjour' and 'croissant'."], ["Petit à petit, l'oiseau fait son nid.", "Little by little, you'll get there."]],
      [["J'ai couru deux kilomètres aujourd'hui.", "I ran two kilometres today."], ["Petit à petit, l'oiseau fait son nid. Demain, le marathon !", "Little by little. Tomorrow, the marathon!"]],
      [["Ce puzzle a cinq mille pièces !", "This jigsaw has five thousand pieces!"], ["Petit à petit, l'oiseau fait son nid. On commence par les bords.", "Little by little. We start with the edges."]]]),
    S(11, "L'habit ne fait pas le moine", "The habit doesn't make the monk", "Don't judge by appearances",
      ["Dress for the job you want", "Good manners cost nothing", "Practise what you preach"], [
      [["Ce chef porte un costume très chic.", "That chef wears a very smart suit."], ["L'habit ne fait pas le moine : sa soupe est froide.", "Don't judge by appearances: his soup is cold."]],
      [["Ce vieux monsieur en pantoufles est le patron ?", "That old man in slippers is the boss?"], ["Oui. L'habit ne fait pas le moine.", "Yes. Don't judge by appearances."]],
      [["Ce restaurant a l'air minable.", "This restaurant looks shabby."], ["L'habit ne fait pas le moine. Goûte le canard !", "Don't judge by appearances. Taste the duck!"]]]),
    S(12, "Avoir la tête dans les nuages", "To have your head in the clouds", "To be daydreaming",
      ["To be very proud of yourself", "To be very tall", "To feel dizzy"], [
      [["Tu as mis le sel dans ton café.", "You've put salt in your coffee."], ["Pardon, j'avais la tête dans les nuages.", "Sorry, I was daydreaming."]],
      [["Pourquoi tu portes deux chaussettes différentes ?", "Why are you wearing odd socks?"], ["J'ai toujours la tête dans les nuages le matin.", "I'm always daydreaming in the morning."]],
      [["Il regarde par la fenêtre depuis une heure.", "He's been gazing out of the window for an hour."], ["Il a la tête dans les nuages. Il est amoureux.", "He's daydreaming. He's in love."]]]),
    S(13, "Faire la grasse matinée", "To do the fat morning", "To have a lie-in",
      ["To eat a large breakfast", "To waste the whole day", "To start work very early"], [
      [["Il est midi ! Tu es encore au lit ?", "It's noon! Still in bed?"], ["C'est dimanche. Je fais la grasse matinée.", "It's Sunday. I'm having a lie-in."]],
      [["Tes projets pour samedi ?", "Your plans for Saturday?"], ["D'abord, la grasse matinée. Ensuite, la sieste.", "First, a lie-in. Then, a nap."]],
      [["Les enfants font la grasse matinée ?", "Are the children having a lie-in?"], ["Non. Ils sont debout depuis cinq heures. Avec des tambours.", "No. They've been up since five. With drums."]]]),
    S(14, "Mettre son grain de sel", "To put in your grain of salt", "To butt in with your opinion",
      ["To add the finishing touch", "To be a little sceptical", "To keep things interesting"], [
      [["Personne ne t'a demandé ton avis.", "Nobody asked for your opinion."], ["Je sais. J'aime bien mettre mon grain de sel.", "I know. I do like to butt in."]],
      [["Ta belle-mère a encore mis son grain de sel ?", "Has your mother-in-law butted in again?"], ["Oui. Elle trouve que mon gâteau est trop plat.", "Yes. She thinks my cake is too flat."]],
      [["On choisit le bleu pour la cuisine.", "We're choosing blue for the kitchen."], ["Si je peux mettre mon grain de sel : le jaune, c'est mieux.", "If I may butt in: yellow is better."]]]),
    S(15, "Raconter des salades", "To tell salads", "To tell tall stories",
      ["To talk about healthy eating", "To gossip about the neighbours", "To ramble on and on"], [
      [["Mon chien a mangé mes devoirs.", "My dog ate my homework."], ["Tu n'as pas de chien. Arrête de raconter des salades.", "You haven't got a dog. Stop telling tall stories."]],
      [["J'ai dîné avec le président hier.", "I had dinner with the president yesterday."], ["Tu racontes des salades. Tu as mangé une pizza devant la télé.", "You're telling tales. You ate a pizza in front of the TV."]],
      [["J'ai attrapé un poisson de deux mètres !", "I caught a two-metre fish!"], ["Et moi, je suis la reine d'Angleterre. Arrête tes salades.", "And I'm the Queen of England. Stop your tall stories."]]]),
    S(16, "Avoir le coup de foudre", "To have the bolt of lightning", "To fall in love at first sight",
      ["To get a nasty shock", "To have a sudden idea", "To lose your temper"], [
      [["Comment as-tu rencontré ta femme ?", "How did you meet your wife?"], ["À la boulangerie. Coup de foudre devant les baguettes.", "At the baker's. Love at first sight by the baguettes."]],
      [["Tu as acheté cette maison après une seule visite ?", "You bought this house after one visit?"], ["Oui, j'ai eu le coup de foudre pour le jardin.", "Yes, I fell in love with the garden at first sight."]],
      [["Pourquoi as-tu adopté trois chats ?", "Why did you adopt three cats?"], ["Coup de foudre. Trois fois.", "Love at first sight. Three times."]]]),
    S(17, "Donner sa langue au chat", "To give your tongue to the cat", "To give up guessing",
      ["To keep a secret", "To stop talking", "To tell a lie"], [
      [["Devine mon âge.", "Guess my age."], ["Trente ans ? Quarante ? Je donne ma langue au chat.", "Thirty? Forty? I give up."]],
      [["Qu'est-ce qui a des dents mais ne mord pas ?", "What has teeth but doesn't bite?"], ["Je donne ma langue au chat. — Un peigne !", "I give up. — A comb!"]],
      [["Devine ce qu'il y a dans la boîte.", "Guess what's in the box."], ["Un chapeau ? Un gâteau ? Je donne ma langue au chat.", "A hat? A cake? I give up."]]]),
    S(18, "Être dans la lune", "To be in the moon", "To be absent-minded",
      ["To be overjoyed", "To be far from home", "To be awake all night"], [
      [["Tu as pris le bus dans le mauvais sens ?", "You took the bus the wrong way?"], ["Oui, j'étais dans la lune.", "Yes, I was miles away."]],
      [["Tu as mis le lait dans le placard et les céréales au frigo.", "You've put the milk in the cupboard and the cereal in the fridge."], ["Pardon, je suis dans la lune ce matin.", "Sorry, I'm miles away this morning."]],
      [["Monsieur, quelle est la réponse ?", "Sir, what's the answer?"], ["La réponse… pardon, j'étais dans la lune.", "The answer… sorry, I was miles away."]]]),
    S(19, "Qui vivra verra", "Who lives will see", "Time will tell",
      ["Live and let live", "Seeing is believing", "Life is too short"], [
      [["Tu penses que je vais gagner au loto ?", "Do you think I'll win the lottery?"], ["Qui vivra verra. Mais achète d'abord un billet.", "Time will tell. But buy a ticket first."]],
      [["Le nouveau chef sera meilleur que l'ancien ?", "Will the new chef be better than the old one?"], ["Qui vivra verra. On goûtera la soupe.", "Time will tell. We'll taste the soup."]],
      [["Tu crois qu'il va neiger à Noël ?", "Do you think it'll snow at Christmas?"], ["Qui vivra verra.", "Time will tell."]]]),
    S(20, "Il ne faut pas pousser mémé dans les orties", "You mustn't push granny into the nettles", "Don't push your luck",
      ["Be kind to your elders", "Don't stir up trouble", "Never leave a job half done"], [
      [["Je peux avoir un troisième dessert ?", "Can I have a third pudding?"], ["Il ne faut pas pousser mémé dans les orties.", "Don't push your luck."]],
      [["Tu me prêtes ta voiture ? Et ta maison de vacances ?", "Will you lend me your car? And your holiday home?"], ["Il ne faut pas pousser mémé dans les orties !", "Don't push your luck!"]],
      [["Je suis en retard, mais je peux partir plus tôt ?", "I'm late, but can I leave early?"], ["Il ne faut pas pousser mémé dans les orties.", "Don't push your luck."]]]),
    S(21, "L'homme de la situation", "The man of the situation", "The right person for the job",
      ["The person who caused the trouble", "The man of the house", "A man of few words"], [
      [["Qui peut réparer cette vieille horloge ?", "Who can fix this old clock?"], ["Mon grand-père. C'est l'homme de la situation.", "My grandfather. He's the man for the job."]],
      [["Il nous faut quelqu'un pour goûter tous les gâteaux.", "We need someone to taste all the cakes."], ["Me voici ! Je suis l'homme de la situation.", "Here I am! I'm the man for the job."]],
      [["Le chat est coincé dans l'arbre.", "The cat is stuck up the tree."], ["Appelle le voisin. Avec son échelle, c'est l'homme de la situation.", "Call the neighbour. With his ladder, he's the man for the job."]]]),
    S(22, "Avoir la pêche", "To have the peach", "To be full of energy",
      ["To be lucky in love", "To feel a little unwell", "To be very fussy"], [
      [["Tu as couru dix kilomètres avant le petit-déjeuner ?", "You ran ten kilometres before breakfast?"], ["Oui, aujourd'hui j'ai la pêche !", "Yes, today I'm full of beans!"]],
      [["Grand-mère danse depuis deux heures.", "Granny has been dancing for two hours."], ["Elle a la pêche, à quatre-vingt-dix ans !", "She's full of energy, at ninety!"]],
      [["Comment ça va ce matin ?", "How are you this morning?"], ["J'ai la pêche ! J'ai dormi dix heures.", "Full of beans! I slept ten hours."]]]),
    S(23, "Casser les pieds", "To break the feet", "To get on someone's nerves",
      ["To dance badly", "To make someone hurry", "To trip someone up"], [
      [["Encore une question, Maman ?", "One more question, Mum?"], ["Tu me casses les pieds ! C'est la centième.", "You're getting on my nerves! That's the hundredth."]],
      [["Le voisin joue de la trompette à minuit.", "The neighbour plays the trumpet at midnight."], ["Il nous casse les pieds, avec sa trompette.", "He's driving us mad with his trumpet."]],
      [["Arrête de chanter la même chanson !", "Stop singing the same song!"], ["Je te casse les pieds ? Tant mieux.", "Am I getting on your nerves? Good."]]]),
    S(24, "C'est la fin des haricots", "It's the end of the beans", "It's the last straw; all is lost",
      ["Dinner is nearly over", "It's time to go home", "It's the end of the season"], [
      [["Le wifi est coupé et il n'y a plus de café.", "The wifi is down and there's no coffee left."], ["C'est la fin des haricots.", "That's the last straw."]],
      [["La voiture est en panne, et maintenant il neige.", "The car has broken down, and now it's snowing."], ["Vraiment, c'est la fin des haricots.", "Really, it's the end of everything."]],
      [["Le magasin de fromages ferme pour toujours.", "The cheese shop is closing for good."], ["Non ! C'est la fin des haricots !", "No! All is lost!"]]]),
    S(25, "Avoir du pain sur la planche", "To have bread on the board", "To have a lot of work to do",
      ["To have plenty to eat", "To be well paid", "To be ready for anything"], [
      [["Tu viens au café ?", "Coming to the café?"], ["Impossible, j'ai du pain sur la planche : trois cents copies à corriger.", "Can't, I've got lots on: three hundred papers to mark."]],
      [["On vient d'acheter une vieille maison.", "We've just bought an old house."], ["Vous avez du pain sur la planche !", "You've got your work cut out!"]],
      [["Le mariage est dans une semaine ?", "The wedding is in a week?"], ["Oui, et on a encore du pain sur la planche.", "Yes, and we've still got plenty to do."]]]),
    S(26, "Ce n'est pas la mer à boire", "It isn't the sea to drink", "It's not that difficult",
      ["It's not worth the trouble", "It's not my problem", "It's not over yet"], [
      [["Je dois ranger ma chambre ?", "I have to tidy my room?"], ["Ce n'est pas la mer à boire. Dix minutes !", "It's not that hard. Ten minutes!"]],
      [["Apprendre vingt mots de français par semaine ?", "Learn twenty French words a week?"], ["Ce n'est pas la mer à boire.", "It's not that difficult."]],
      [["Il faut monter cent marches.", "We have to climb a hundred steps."], ["Ce n'est pas la mer à boire. Il y a une glace en haut.", "It's not so bad. There's an ice cream at the top."]]]),
    S(27, "Faire la tête", "To do the head", "To sulk",
      ["To take charge", "To think very hard", "To pull a funny face"], [
      [["Pourquoi ton frère fait la tête ?", "Why is your brother sulking?"], ["J'ai mangé la dernière part de pizza.", "I ate the last slice of pizza."]],
      [["Le chat fait la tête depuis ce matin.", "The cat's been sulking since this morning."], ["Normal, tu l'as emmené chez le vétérinaire.", "Of course, you took him to the vet."]],
      [["Tu fais la tête ?", "Are you sulking?"], ["Non. Je réfléchis… très fort… en silence.", "No. I'm thinking… very hard… in silence."]]]),
    S(28, "Avoir un chat dans la gorge", "To have a cat in your throat", "To have a frog in your throat",
      ["To be lost for words", "To be about to sneeze", "To be very hungry"], [
      [["Pourquoi tu tousses avant ton discours ?", "Why are you coughing before your speech?"], ["J'ai un chat dans la gorge.", "I've got a frog in my throat."]],
      [["Chante-nous quelque chose !", "Sing us something!"], ["Pas maintenant, j'ai un chat dans la gorge.", "Not now, I've got a frog in my throat."]],
      [["Allô ? Tu as une voix bizarre.", "Hello? You sound strange."], ["J'ai un chat dans la gorge. Pas un vrai, rassure-toi.", "I've a frog in my throat. Not a real one, don't worry."]]]),
    S(29, "Appeler un chat un chat", "To call a cat a cat", "To call a spade a spade",
      ["To state the obvious", "To ask for help", "To make a fuss about nothing"], [
      [["Ce gâteau est… intéressant.", "This cake is… interesting."], ["Appelons un chat un chat : il est brûlé.", "Let's call a spade a spade: it's burnt."]],
      [["Il est un peu… économe, ton oncle.", "He's a bit… thrifty, your uncle."], ["Appelons un chat un chat : il est radin.", "Let's call a spade a spade: he's stingy."]],
      [["Ma voiture est vintage.", "My car is vintage."], ["Appelons un chat un chat : elle est vieille.", "Let's call a spade a spade: it's old."]]]),
    S(30, "Mettre les pieds dans le plat", "To put your feet in the dish", "To put your foot in it",
      ["To make yourself at home", "To get straight to work", "To ruin the dinner"], [
      [["Tu as parlé de la fête surprise devant Julie ?", "You mentioned the surprise party in front of Julie?"], ["Oui… j'ai mis les pieds dans le plat.", "Yes… I put my foot in it."]],
      [["J'ai dit au patron que sa cravate était affreuse.", "I told the boss his tie was hideous."], ["Tu as mis les pieds dans le plat. C'est un cadeau de sa femme.", "You put your foot in it. His wife gave it to him."]],
      [["J'ai demandé à Mamie si elle avait cent ans.", "I asked Granny if she was a hundred."], ["Elle en a soixante. Tu as mis les pieds dans le plat.", "She's sixty. You put your foot in it."]]]),
    S(31, "Tomber à pic", "To fall at the peak", "To come at just the right moment",
      ["To fail suddenly", "To arrive far too late", "To fall from a great height"], [
      [["J'ai apporté des croissants.", "I've brought croissants."], ["Tu tombes à pic, on n'a rien mangé.", "Perfect timing, we haven't eaten."]],
      [["Il me manque dix euros pour le billet.", "I'm ten euros short for the ticket."], ["Tiens, je viens de trouver dix euros. Ça tombe à pic !", "Look, I've just found ten euros. Perfect timing!"]],
      [["Tu peux m'aider à porter le piano ?", "Can you help me carry the piano?"], ["Ah, mon frère arrive. Il tombe à pic !", "Ah, here comes my brother. Just in time!"]]]),
    S(32, "Rouler quelqu'un dans la farine", "To roll someone in flour", "To con someone",
      ["To make someone blush", "To spoil someone rotten", "To make someone work hard"], [
      [["J'ai acheté une montre en or pour cinq euros.", "I bought a gold watch for five euros."], ["On t'a roulé dans la farine. Elle est en plastique.", "You've been conned. It's plastic."]],
      [["Le vendeur a dit que la voiture était comme neuve.", "The salesman said the car was as good as new."], ["Il t'a roulé dans la farine. Il n'y a pas de moteur.", "He conned you. There's no engine."]],
      [["Mon petit frère m'a échangé ses bonbons contre mon vélo.", "My little brother swapped his sweets for my bike."], ["Il t'a bien roulé dans la farine.", "He really took you for a ride."]]]),
    S(33, "Avoir le melon", "To have the melon", "To be big-headed",
      ["To be in a sunny mood", "To have a headache", "To be very lucky"], [
      [["Depuis qu'il est passé à la télé, il a le melon.", "Since he was on TV, he's got big-headed."], ["Il signe même des autographes à sa mère.", "He even signs autographs for his mum."]],
      [["Je suis le meilleur joueur de l'équipe.", "I'm the best player in the team."], ["Tu as un peu le melon, non ? On a perdu dix à zéro.", "Bit big-headed, aren't you? We lost ten-nil."]],
      [["Elle a gagné un prix et maintenant elle a le melon.", "She won a prize and now she's big-headed."], ["Le prix du plus beau radis.", "The prize for the finest radish."]]]),
    S(34, "Être soupe au lait", "To be milk soup", "To be quick-tempered",
      ["To be soft-hearted", "To be easily fooled", "To be rather boring"], [
      [["Attention, le chef est soupe au lait.", "Careful, the chef is quick-tempered."], ["Ne touche surtout pas à sa sauce.", "Whatever you do, don't touch his sauce."]],
      [["Pourquoi il crie pour une miette ?", "Why is he shouting over a crumb?"], ["Il est soupe au lait. Ça passe vite.", "He's got a short fuse. It passes quickly."]],
      [["Ma tante est un peu soupe au lait.", "My aunt has a bit of a temper."], ["Un peu ? Elle a jeté la télécommande par la fenêtre.", "A bit? She threw the remote out of the window."]]]),
    S(35, "Prendre la mouche", "To take the fly", "To take offence easily",
      ["To leave without a word", "To catch on quickly", "To have a short nap"], [
      [["J'ai dit que ton pull était original.", "I said your jumper was original."], ["Et il a pris la mouche. C'était un cadeau de sa grand-mère.", "And he took offence. It was a gift from his granny."]],
      [["Ne prends pas la mouche, mais ton gâteau est un peu sec.", "Don't take offence, but your cake is a little dry."], ["Sec ? C'est un gâteau du désert !", "Dry? It's a desert cake!"]],
      [["Pourquoi elle est partie ?", "Why did she leave?"], ["Elle a pris la mouche quand j'ai parlé de son chapeau.", "She took offence when I mentioned her hat."]]]),
    S(36, "Sauter du coq à l'âne", "To jump from the cockerel to the donkey", "To jump from one subject to another",
      ["To change your mind", "To leap before you look", "To climb the career ladder"], [
      [["On parlait de politique, et tu parles de ton chien ?", "We were talking politics, and you're talking about your dog?"], ["Pardon, je saute du coq à l'âne.", "Sorry, I'm jumping from one thing to another."]],
      [["Le film était bien. Au fait, tu as vu mes clés ?", "The film was good. By the way, have you seen my keys?"], ["Tu sautes du coq à l'âne !", "You're hopping from topic to topic!"]],
      [["Ce professeur saute du coq à l'âne.", "That teacher jumps all over the place."], ["Oui, de la Révolution française à la recette des crêpes.", "Yes, from the French Revolution to pancake recipes."]]]),
    S(37, "Ça ne mange pas de pain", "That doesn't eat bread", "It does no harm to try",
      ["It's not very filling", "It's not worth the money", "It won't last long"], [
      [["Tu crois que je peux demander une augmentation ?", "Do you think I can ask for a pay rise?"], ["Essaie. Ça ne mange pas de pain.", "Try. It does no harm."]],
      [["Je lui envoie un petit mot ?", "Shall I send her a little note?"], ["Vas-y, ça ne mange pas de pain.", "Go on, it costs nothing."]],
      [["Dire merci au chauffeur de bus ?", "Say thank you to the bus driver?"], ["Bien sûr. Ça ne mange pas de pain.", "Of course. It costs nothing."]]]),
    S(38, "Les doigts dans le nez", "The fingers in the nose", "Easily, without even trying",
      ["Very rudely", "Very nervously", "Only just, by a whisker"], [
      [["Tu as réussi l'examen ?", "Did you pass the exam?"], ["Les doigts dans le nez !", "Easily!"]],
      [["Il a gagné la course ?", "Did he win the race?"], ["Les doigts dans le nez. Les autres sont encore en route.", "Hands down. The others are still on the way."]],
      [["Tu peux monter ce meuble tout seul ?", "Can you build this furniture on your own?"], ["Les doigts dans le nez. Enfin, sauf ces douze vis.", "Easily. Well, apart from these twelve screws."]]]),
    S(39, "Mettre la main à la pâte", "To put your hand in the dough", "To roll up your sleeves and help",
      ["To get caught stealing", "To take all the credit", "To bake something special"], [
      [["Tout le monde met la main à la pâte pour la fête !", "Everyone's mucking in for the party!"], ["Même le chat ? — Lui, il goûte.", "Even the cat? — He's the taster."]],
      [["Le patron a lavé les verres ce soir ?", "The boss washed the glasses tonight?"], ["Oui, il a mis la main à la pâte.", "Yes, he rolled his sleeves up."]],
      [["Si tu veux manger, mets la main à la pâte.", "If you want to eat, muck in."], ["D'accord. J'épluche… une pomme de terre.", "Fine. I'll peel… one potato."]]]),
    S(40, "Il y a anguille sous roche", "There's an eel under the rock", "Something fishy is going on",
      ["The best is yet to come", "Danger is nearby", "Patience brings rewards"], [
      [["Les enfants sont très calmes depuis une heure.", "The children have been very quiet for an hour."], ["Il y a anguille sous roche.", "Something fishy is going on."]],
      [["Mon frère m'a offert des fleurs, comme ça.", "My brother gave me flowers, just like that."], ["Il y a anguille sous roche. Il veut ta voiture.", "Something's up. He wants your car."]],
      [["Le chien a l'air très coupable.", "The dog looks very guilty."], ["Il y a anguille sous roche… où est le poulet ?", "Something's fishy… where's the chicken?"]]]),
    S(41, "Avoir une faim de loup", "To have a wolf's hunger", "To be starving",
      ["To be very greedy", "To be very ambitious", "To be in a bad mood"], [
      [["Tu veux une salade ?", "Do you want a salad?"], ["Une salade ? J'ai une faim de loup ! Donne-moi le poulet entier.", "A salad? I'm starving! Give me the whole chicken."]],
      [["Après la randonnée, on avait tous une faim de loup.", "After the hike, we were all starving."], ["On a mangé trois baguettes avant le dîner.", "We ate three baguettes before dinner."]],
      [["Le dîner est dans une heure.", "Dinner's in an hour."], ["Une heure ? Mais j'ai une faim de loup !", "An hour? But I'm starving!"]]]),
    S(42, "Être tiré à quatre épingles", "To be pulled by four pins", "To be dressed to the nines",
      ["To be very nervous", "To be pulled in all directions", "To be very busy"], [
      [["Tu vas où, tiré à quatre épingles ?", "Where are you going, all dressed up?"], ["À un mariage. Le mien, peut-être.", "To a wedding. Mine, perhaps."]],
      [["Pourquoi le chat porte un nœud papillon ?", "Why is the cat wearing a bow tie?"], ["Il est tiré à quatre épingles pour la photo.", "He's dressed to the nines for the photo."]],
      [["Il est toujours tiré à quatre épingles, ton voisin.", "Your neighbour is always so smartly dressed."], ["Même pour sortir la poubelle.", "Even to put the bin out."]]]),
    S(43, "Faire d'une pierre deux coups", "To make two hits with one stone", "To kill two birds with one stone",
      ["To try twice as hard", "To make the same mistake twice", "To pick a fight"], [
      [["Je vais à la boulangerie et je promène le chien.", "I'm going to the baker's and walking the dog."], ["Tu fais d'une pierre deux coups.", "You're killing two birds with one stone."]],
      [["Je révise en faisant du vélo d'appartement.", "I revise on the exercise bike."], ["D'une pierre deux coups !", "Two birds with one stone!"]],
      [["Je rends visite à Mamie et je mange sa tarte.", "I visit Granny and eat her tart."], ["Tu fais d'une pierre deux coups.", "Two birds with one stone."]]]),
    S(44, "Ne pas être dans son assiette", "Not to be in your plate", "To feel out of sorts",
      ["To be a fussy eater", "To be in the wrong place", "To be out of work"], [
      [["Tu n'as rien mangé. Ça va ?", "You haven't eaten a thing. Are you all right?"], ["Je ne suis pas dans mon assiette aujourd'hui.", "I'm not feeling myself today."]],
      [["Le patron n'a crié sur personne ce matin.", "The boss hasn't shouted at anyone this morning."], ["Il n'est pas dans son assiette.", "He's out of sorts."]],
      [["Tu n'es pas dans ton assiette ?", "Feeling out of sorts?"], ["Non. J'ai mangé trop de crêpes hier soir.", "No. I ate too many pancakes last night."]]]),
    S(45, "Chercher midi à quatorze heures", "To look for midday at two o'clock", "To overcomplicate things",
      ["To always be late", "To be very hungry at lunchtime", "To look in the wrong place"], [
      [["Pour ouvrir la porte, j'ai lu tout le manuel.", "To open the door, I read the whole manual."], ["Tu cherches midi à quatorze heures. Elle n'est pas fermée.", "You're overcomplicating it. It isn't locked."]],
      [["Pourquoi la télé ne marche pas ? Le satellite ? La météo ?", "Why isn't the TV working? The satellite? The weather?"], ["Ne cherche pas midi à quatorze heures. Branche-la.", "Don't overcomplicate it. Plug it in."]],
      [["J'ai fait un tableau de dix pages pour choisir une pizza.", "I made a ten-page spreadsheet to choose a pizza."], ["Tu cherches midi à quatorze heures.", "You're overcomplicating things."]]]),
    S(46, "Vouloir le beurre et l'argent du beurre", "To want the butter and the money for the butter", "To want to have your cake and eat it",
      ["To be very fond of food", "To want a fair price", "To save money for later"], [
      [["Je veux des vacances, mais sans quitter ma maison.", "I want a holiday, but without leaving my house."], ["Tu veux le beurre et l'argent du beurre.", "You want to have your cake and eat it."]],
      [["Il veut un chien, mais sans le promener.", "He wants a dog, but without walking it."], ["Le beurre et l'argent du beurre.", "Cake and eat it."]],
      [["Je veux maigrir mais garder les croissants.", "I want to lose weight but keep the croissants."], ["Tu veux le beurre et l'argent du beurre !", "You want to have your cake and eat it!"]]]),
    S(47, "Avoir d'autres chats à fouetter", "To have other cats to whip", "To have other fish to fry",
      ["To have too many pets", "To have a bad temper", "To have plenty of free time"], [
      [["Tu viens regarder ma collection de timbres ?", "Coming to see my stamp collection?"], ["Désolé, j'ai d'autres chats à fouetter.", "Sorry, I've got other fish to fry."]],
      [["Le patron va lire ton rapport de cent pages ?", "Will the boss read your hundred-page report?"], ["Non, il a d'autres chats à fouetter.", "No, he's got bigger fish to fry."]],
      [["Pourquoi tu ne réponds pas à ses messages ?", "Why don't you answer his messages?"], ["J'ai d'autres chats à fouetter.", "I've got other fish to fry."]]]),
    S(48, "Être au bout du rouleau", "To be at the end of the roll", "To be at the end of your tether",
      ["To be nearly finished", "To be running out of money", "To be on top of the world"], [
      [["Trois bébés, deux chiens et un perroquet ?", "Three babies, two dogs and a parrot?"], ["Oui. Je suis au bout du rouleau.", "Yes. I'm at the end of my tether."]],
      [["Tu as travaillé tout le week-end ?", "You worked all weekend?"], ["Oui, je suis au bout du rouleau.", "Yes, I'm completely worn out."]],
      [["Encore une réunion ?", "Another meeting?"], ["Je suis au bout du rouleau. Je pars élever des chèvres.", "I'm at the end of my tether. I'm off to raise goats."]]]),
    S(49, "C'est du gâteau", "It's cake", "It's a piece of cake; it's easy",
      ["It's a special treat", "It's too good to be true", "It's a sweet surprise"], [
      [["Tu sais faire une omelette ?", "Can you make an omelette?"], ["C'est du gâteau. — Alors pourquoi la cuisine est en feu ?", "Piece of cake. — Then why is the kitchen on fire?"]],
      [["Ce problème de maths est difficile ?", "Is this maths problem hard?"], ["Non, c'est du gâteau.", "No, it's a piece of cake."]],
      [["Garer la voiture ici ?", "Park the car here?"], ["C'est du gâteau. Enfin… presque.", "Piece of cake. Well… nearly."]]]),
    S(50, "Se mettre le doigt dans l'œil", "To put your finger in your eye", "To be completely mistaken",
      ["To ignore the obvious", "To hurt yourself by accident", "To keep a close watch"], [
      [["Je crois que l'équipe va gagner ce soir.", "I think the team will win tonight."], ["Tu te mets le doigt dans l'œil. Ils ont perdu tous leurs matchs.", "You're way off. They've lost every match."]],
      [["Le film commence à huit heures.", "The film starts at eight."], ["Tu te mets le doigt dans l'œil, il a commencé à sept heures.", "You're quite wrong, it started at seven."]],
      [["Si tu penses que je vais faire la vaisselle…", "If you think I'm doing the washing-up…"], ["Tu te mets le doigt dans l'œil.", "You're very much mistaken."]]])
  ];

  // Madame's reactions on finishing a line: shown, and spoken in a French voice
  SS.FRENCH_QUIPS = [
    'Pas mal… for a tourist.',
    'Oh là là… nearly French.',
    'Bof. I have seen worse.',
    'Formidable. Now, a croissant?',
    'Voilà. Even my grandmother would nod.',
    'Très bien. The snails are impressed.',
    'Ça va, ça va… do not get excited.',
    'Magnifique… for a Monday.',
    'Bravo. I shall tell no one.',
    'Not bad. My cat is still quicker.',
    'Mon Dieu, you are learning.',
    'Chapeau ! A small chapeau.',
    'Ah, oui… the fox would approve.',
    'C’est pas terrible… but it is something.',
    'Superbe. Your accent, less superbe.',
    'Voilà ! Paris trembles.',
    'Oh, you surprise me. A little.',
    'Bien. Now say it with a shrug.',
    'Hmm. The baguette did most of the work.',
    'Parfait… almost. Nothing is parfait.',
    'Ooh, très chic.',
    'Not bad. Not good. But not bad.',
    'Encore ! I am beginning to enjoy this.',
    'Bon. You may have a small cheese.',
    'Délicieux. Like a warm pain au chocolat.',
    'Oh là là, look at you go.',
    'Bravo. Shall I tell the Académie?',
    'Bof… I was busy with my coffee.',
    'Ah ! Now you are speaking my language.',
    'Incroyable. I nearly spilt my wine.',
    'Très bien. Do not let it go to your head.',
    'Mmm… you have the patience of a monk.',
    'Bien joué. The pigeons applaud.',
    'Excellent. You may now wear a beret.',
    'Ah, a little French blooms in you.',
    'Comme ci, comme ça. Mostly ci.',
    'Très bon. Next, the subjunctive. I joke.',
    'Voilà. Another crumb of French.'
  ];
  // after a choice: right, and wrong (spoken too)
  SS.FRENCH_RIGHT = ['Exactement !', 'Parfait !', 'Voilà !', 'C’est ça !', 'Bien joué !', 'Impeccable !', 'Tout à fait !', 'Bravo !'];
  SS.FRENCH_WRONG = ['Hélas, non.', 'Raté !', 'Pas du tout…', 'Oh là là, non.', 'Presque… mais non.', 'Mais non, voyons !', 'Ah, non non non.'];
})();

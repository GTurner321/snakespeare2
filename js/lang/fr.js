/* ==========================================================================
   BAGUETTELLE — french.js
   The 80 French sayings for Baguettelle (ten levels of eight, see ORDER) and Madame's reactions.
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
    S(2, "Poser un lapin", "To put down a rabbit", "To fail to turn up to meet someone",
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
    S(5, "Quand on parle du loup", "When you speak of the wolf", "Here comes the person we were just talking about",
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
    S(9, "Avoir un poil dans la main", "To have a hair in your hand", "To be very lazy",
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
    S(15, "Raconter des salades", "To tell salads", "To make up stories",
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
    S(24, "C'est la fin des haricots", "It's the end of the beans", "All hope is gone",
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
    S(28, "Avoir un chat dans la gorge", "To have a cat in your throat", "To have a croaky voice",
      ["To be lost for words", "To be about to sneeze", "To be very hungry"], [
      [["Pourquoi tu tousses avant ton discours ?", "Why are you coughing before your speech?"], ["J'ai un chat dans la gorge.", "I've got a frog in my throat."]],
      [["Chante-nous quelque chose !", "Sing us something!"], ["Pas maintenant, j'ai un chat dans la gorge.", "Not now, I've got a frog in my throat."]],
      [["Allô ? Tu as une voix bizarre.", "Hello? You sound strange."], ["J'ai un chat dans la gorge. Pas un vrai, rassure-toi.", "I've a frog in my throat. Not a real one, don't worry."]]]),
    S(29, "Appeler un chat un chat", "To call a cat a cat", "To say it like it is",
      ["To state the obvious", "To ask for help", "To make a fuss about nothing"], [
      [["Ce gâteau est… intéressant.", "This cake is… interesting."], ["Appelons un chat un chat : il est brûlé.", "Let's say it like it is: it's burnt."]],
      [["Il est un peu… économe, ton oncle.", "He's a bit… thrifty, your uncle."], ["Appelons un chat un chat : il est radin.", "Let's say it like it is: he's stingy."]],
      [["Ma voiture est vintage.", "My car is vintage."], ["Appelons un chat un chat : elle est vieille.", "Let's say it like it is: it's old."]]]),
    S(30, "Mettre les pieds dans le plat", "To put your feet in the dish", "To say something embarrassing by mistake",
      ["To make yourself at home", "To get straight to work", "To ruin the dinner"], [
      [["Tu as parlé de la fête surprise devant Julie ?", "You mentioned the surprise party in front of Julie?"], ["Oui… j'ai mis les pieds dans le plat.", "Yes… I put my foot in it."]],
      [["J'ai dit au patron que sa cravate était affreuse.", "I told the boss his tie was hideous."], ["Tu as mis les pieds dans le plat. C'est un cadeau de sa femme.", "You put your foot in it. His wife gave it to him."]],
      [["J'ai demandé à Mamie si elle avait cent ans.", "I asked Granny if she was a hundred."], ["Elle en a soixante. Tu as mis les pieds dans le plat.", "She's sixty. You put your foot in it."]]]),
    S(31, "Tomber à pic", "To fall at the peak", "To come at just the right moment",
      ["To fail suddenly", "To arrive far too late", "To fall from a great height"], [
      [["J'ai apporté des croissants.", "I've brought croissants."], ["Tu tombes à pic, on n'a rien mangé.", "Perfect timing, we haven't eaten."]],
      [["Il me manque dix euros pour le billet.", "I'm ten euros short for the ticket."], ["Tiens, je viens de trouver dix euros. Ça tombe à pic !", "Look, I've just found ten euros. Perfect timing!"]],
      [["Tu peux m'aider à porter le piano ?", "Can you help me carry the piano?"], ["Ah, mon frère arrive. Il tombe à pic !", "Ah, here comes my brother. Just in time!"]]]),
    S(32, "Rouler quelqu'un dans la farine", "To roll someone in flour", "To trick someone",
      ["To make someone blush", "To spoil someone rotten", "To make someone work hard"], [
      [["J'ai acheté une montre en or pour cinq euros.", "I bought a gold watch for five euros."], ["On t'a roulé dans la farine. Elle est en plastique.", "You've been tricked. It's plastic."]],
      [["Le vendeur a dit que la voiture était comme neuve.", "The salesman said the car was as good as new."], ["Il t'a roulé dans la farine. Il n'y a pas de moteur.", "He tricked you. There's no engine."]],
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
    S(35, "Prendre la mouche", "To take the fly", "To get annoyed over nothing",
      ["To leave without a word", "To catch on quickly", "To have a short nap"], [
      [["J'ai dit que ton pull était original.", "I said your jumper was original."], ["Et il a pris la mouche. C'était un cadeau de sa grand-mère.", "And he took offence. It was a gift from his granny."]],
      [["Ne prends pas la mouche, mais ton gâteau est un peu sec.", "Don't take offence, but your cake is a little dry."], ["Sec ? C'est un gâteau du désert !", "Dry? It's a desert cake!"]],
      [["Pourquoi elle est partie ?", "Why did she leave?"], ["Elle a pris la mouche quand j'ai parlé de son chapeau.", "She took offence when I mentioned her hat."]]]),
    S(36, "Sauter du coq à l'âne", "To jump from the cockerel to the donkey", "To keep changing the subject abruptly",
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
    S(40, "Il y a anguille sous roche", "There's an eel under the rock", "Something suspicious is going on",
      ["The best is yet to come", "Danger is nearby", "Patience brings rewards"], [
      [["Les enfants sont très calmes depuis une heure.", "The children have been very quiet for an hour."], ["Il y a anguille sous roche.", "Something suspicious is going on."]],
      [["Mon frère m'a offert des fleurs, comme ça.", "My brother gave me flowers, just like that."], ["Il y a anguille sous roche. Il veut ta voiture.", "Something's up. He wants your car."]],
      [["Le chien a l'air très coupable.", "The dog looks very guilty."], ["Il y a anguille sous roche… où est le poulet ?", "Something's going on… where's the chicken?"]]]),
    S(41, "Avoir une faim de loup", "To have a wolf's hunger", "To be starving",
      ["To be very greedy", "To be very ambitious", "To be in a bad mood"], [
      [["Tu veux une salade ?", "Do you want a salad?"], ["Une salade ? J'ai une faim de loup ! Donne-moi le poulet entier.", "A salad? I'm starving! Give me the whole chicken."]],
      [["Après la randonnée, on avait tous une faim de loup.", "After the hike, we were all starving."], ["On a mangé trois baguettes avant le dîner.", "We ate three baguettes before dinner."]],
      [["Le dîner est dans une heure.", "Dinner's in an hour."], ["Une heure ? Mais j'ai une faim de loup !", "An hour? But I'm starving!"]]]),
    S(42, "Être tiré à quatre épingles", "To be pulled by four pins", "To be very smartly dressed",
      ["To be very nervous", "To be pulled in all directions", "To be very busy"], [
      [["Tu vas où, tiré à quatre épingles ?", "Where are you going, all dressed up?"], ["À un mariage. Le mien, peut-être.", "To a wedding. Mine, perhaps."]],
      [["Pourquoi le chat porte un nœud papillon ?", "Why is the cat wearing a bow tie?"], ["Il est tiré à quatre épingles pour la photo.", "He's all dressed up for the photo."]],
      [["Il est toujours tiré à quatre épingles, ton voisin.", "Your neighbour is always so smartly dressed."], ["Même pour sortir la poubelle.", "Even to put the bin out."]]]),
    S(43, "Faire d'une pierre deux coups", "To make two hits with one stone", "To get two things done at once",
      ["To try twice as hard", "To make the same mistake twice", "To pick a fight"], [
      [["Je vais à la boulangerie et je promène le chien.", "I'm going to the baker's and walking the dog."], ["Tu fais d'une pierre deux coups.", "You're doing two things at once."]],
      [["Je révise en faisant du vélo d'appartement.", "I revise on the exercise bike."], ["D'une pierre deux coups !", "Two jobs in one!"]],
      [["Je rends visite à Mamie et je mange sa tarte.", "I visit Granny and eat her tart."], ["Tu fais d'une pierre deux coups.", "Two treats in one go."]]]),
    S(44, "Ne pas être dans son assiette", "Not to be in your plate", "To feel unwell or not yourself",
      ["To be a fussy eater", "To be in the wrong place", "To be out of work"], [
      [["Tu n'as rien mangé. Ça va ?", "You haven't eaten a thing. Are you all right?"], ["Je ne suis pas dans mon assiette aujourd'hui.", "I'm not feeling myself today."]],
      [["Le patron n'a crié sur personne ce matin.", "The boss hasn't shouted at anyone this morning."], ["Il n'est pas dans son assiette.", "He's out of sorts."]],
      [["Tu n'es pas dans ton assiette ?", "Feeling out of sorts?"], ["Non. J'ai mangé trop de crêpes hier soir.", "No. I ate too many pancakes last night."]]]),
    S(45, "Chercher midi à quatorze heures", "To look for midday at two o'clock", "To overcomplicate things",
      ["To always be late", "To be very hungry at lunchtime", "To look in the wrong place"], [
      [["Pour ouvrir la porte, j'ai lu tout le manuel.", "To open the door, I read the whole manual."], ["Tu cherches midi à quatorze heures. Elle n'est pas fermée.", "You're overcomplicating it. It isn't locked."]],
      [["Pourquoi la télé ne marche pas ? Le satellite ? La météo ?", "Why isn't the TV working? The satellite? The weather?"], ["Ne cherche pas midi à quatorze heures. Branche-la.", "Don't overcomplicate it. Plug it in."]],
      [["J'ai fait un tableau de dix pages pour choisir une pizza.", "I made a ten-page spreadsheet to choose a pizza."], ["Tu cherches midi à quatorze heures.", "You're overcomplicating things."]]]),
    S(46, "Vouloir le beurre et l'argent du beurre", "To want the butter and the money for the butter", "To want two things that can't both happen",
      ["To be very fond of food", "To want a fair price", "To save money for later"], [
      [["Je veux des vacances, mais sans quitter ma maison.", "I want a holiday, but without leaving my house."], ["Tu veux le beurre et l'argent du beurre.", "You want it both ways."]],
      [["Il veut un chien, mais sans le promener.", "He wants a dog, but without walking it."], ["Le beurre et l'argent du beurre.", "He wants it both ways."]],
      [["Je veux maigrir mais garder les croissants.", "I want to lose weight but keep the croissants."], ["Tu veux le beurre et l'argent du beurre !", "You want it both ways!"]]]),
    S(47, "Avoir d'autres chats à fouetter", "To have other cats to whip", "To have more important things to do",
      ["To have too many pets", "To have a bad temper", "To have plenty of free time"], [
      [["Tu viens regarder ma collection de timbres ?", "Coming to see my stamp collection?"], ["Désolé, j'ai d'autres chats à fouetter.", "Sorry, I've got better things to do."]],
      [["Le patron va lire ton rapport de cent pages ?", "Will the boss read your hundred-page report?"], ["Non, il a d'autres chats à fouetter.", "No, he's got more important things to do."]],
      [["Pourquoi tu ne réponds pas à ses messages ?", "Why don't you answer his messages?"], ["J'ai d'autres chats à fouetter.", "I've got better things to do."]]]),
    S(48, "Être au bout du rouleau", "To be at the end of the roll", "To be completely worn out",
      ["To be nearly finished", "To be running out of money", "To be on top of the world"], [
      [["Trois bébés, deux chiens et un perroquet ?", "Three babies, two dogs and a parrot?"], ["Oui. Je suis au bout du rouleau.", "Yes. I'm completely worn out."]],
      [["Tu as travaillé tout le week-end ?", "You worked all weekend?"], ["Oui, je suis au bout du rouleau.", "Yes, I'm completely worn out."]],
      [["Encore une réunion ?", "Another meeting?"], ["Je suis au bout du rouleau. Je pars élever des chèvres.", "I'm completely worn out. I'm off to raise goats."]]]),
    S(49, "C'est du gâteau", "It's cake", "It's really easy",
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

  // v42: thirty more (fr51 – fr80)
  SS.FRENCH.push(
    S(51, "Ça roule", "It rolls", "It's going fine; all good",
      ["Let's get moving", "It's going downhill", "Time is flying"], [
      [["Ça va, le nouveau travail ?", "How's the new job?"], ["Ça roule ! Le café est gratuit.", "All good! The coffee is free."]],
      [["On se voit à huit heures ?", "See you at eight?"], ["Ça roule.", "Sounds good."]],
      [["Et ton vélo neuf ?", "And your new bike?"], ["Ça roule… enfin, quand je pédale.", "It's going fine… well, when I pedal."]]]),
    S(52, "Avoir la flemme", "To have the phlegm", "To not be bothered; to feel lazy",
      ["To have a sore throat", "To be in a temper", "To feel very cold"], [
      [["Tu viens courir avec moi ?", "Coming running with me?"], ["Non, j'ai la flemme. Il y a un film à la télé.", "No, can't be bothered. There's a film on TV."]],
      [["Pourquoi tu n'as pas fait la vaisselle ?", "Why haven't you done the washing-up?"], ["J'avais la flemme. Demain, promis.", "I couldn't be bothered. Tomorrow, promise."]],
      [["On va à la plage à pied ?", "Shall we walk to the beach?"], ["J'ai la flemme. Prenons le bus.", "Can't be bothered. Let's take the bus."]]]),
    S(53, "Donner un coup de main", "To give a blow of the hand", "To help out",
      ["To slap someone", "To shake hands on a deal", "To wave goodbye"], [
      [["Tu peux me donner un coup de main avec ce carton ?", "Can you give me a hand with this box?"], ["Bien sûr. Qu'est-ce qu'il y a dedans ? Des briques ?", "Of course. What's in it? Bricks?"]],
      [["Les voisins nous ont donné un coup de main pour déménager.", "The neighbours gave us a hand moving house."], ["On leur doit un gâteau. Un grand.", "We owe them a cake. A big one."]],
      [["Papa, tu me donnes un coup de main pour mes devoirs ?", "Dad, can you give me a hand with my homework?"], ["Bien sûr. Ah… c'est des maths. Demande à Maman.", "Of course. Ah… it's maths. Ask Mum."]]]),
    S(54, "Se creuser la tête", "To dig your head", "To think very hard",
      ["To have a headache", "To worry about nothing", "To bury a secret"], [
      [["Comment s'appelle cet acteur ?", "What's that actor called?"], ["Je me creuse la tête… ça commence par un B.", "I'm racking my brains… it starts with a B."]],
      [["Où ai-je mis mes lunettes ?", "Where did I put my glasses?"], ["Inutile de te creuser la tête, elles sont sur ton nez.", "No need to rack your brains, they're on your nose."]],
      [["Je me creuse la tête pour le cadeau de Maman.", "I'm racking my brains for Mum's present."], ["Des fleurs. Comme chaque année.", "Flowers. Like every year."]]]),
    S(55, "Avoir le trac", "To have the track", "To have stage fright",
      ["To be on the right path", "To be in a hurry", "To be well prepared"], [
      [["Tu chantes devant toute l'école ce soir ?", "You're singing in front of the whole school tonight?"], ["Oui, et j'ai le trac !", "Yes, and I've got stage fright!"]],
      [["Même les grands acteurs ont le trac.", "Even great actors get stage fright."], ["Ça me rassure. Un peu.", "That reassures me. A little."]],
      [["Pourquoi tu trembles ?", "Why are you shaking?"], ["J'ai le trac. C'est mon premier discours.", "Stage fright. It's my first speech."]]]),
    S(56, "Être têtu comme une mule", "To be stubborn as a mule", "To refuse to change your mind",
      ["To work very hard", "To be very strong", "To eat a lot"], [
      [["Il ne veut pas mettre de manteau, même sous la neige.", "He won't wear a coat, even in the snow."], ["Il est têtu comme une mule.", "He's as stubborn as a mule."]],
      [["Ma fille refuse de manger des carottes.", "My daughter refuses to eat carrots."], ["Têtue comme une mule… comme sa mère.", "Stubborn as a mule… like her mother."]],
      [["Grand-père ne veut pas demander son chemin.", "Grandpa won't ask for directions."], ["Il est têtu comme une mule. On est perdus depuis une heure.", "He's as stubborn as a mule. We've been lost for an hour."]]]),
    S(57, "Avoir la chair de poule", "To have hen's flesh", "To have goosebumps",
      ["To be a coward", "To be very hungry", "To feel very hot"], [
      [["Cette histoire de fantômes me donne la chair de poule.", "This ghost story gives me goosebumps."], ["Et moi, je dors avec la lumière.", "And I'm sleeping with the light on."]],
      [["Quand elle chante, j'ai la chair de poule.", "When she sings, I get goosebumps."], ["Moi aussi. Mais pas pour la même raison.", "Me too. But not for the same reason."]],
      [["Il fait froid ici, j'ai la chair de poule.", "It's cold in here, I've got goosebumps."], ["Ferme la fenêtre, alors !", "Then close the window!"]]]),
    S(58, "Avoir les yeux plus gros que le ventre", "To have eyes bigger than your stomach", "To take on more than you can manage",
      ["To be very nosy", "To be very greedy for money", "To see the funny side"], [
      [["J'ai commandé trois desserts.", "I've ordered three puddings."], ["Tu as les yeux plus gros que le ventre.", "You've ordered more than you can eat."]],
      [["J'ai promis de repeindre toute la maison ce week-end.", "I promised to repaint the whole house this weekend."], ["Tu as eu les yeux plus gros que le ventre.", "You've taken on too much."]],
      [["Tu ne finis pas ton assiette ?", "Aren't you finishing your plate?"], ["J'ai eu les yeux plus gros que le ventre.", "I took more than I could eat."]]]),
    S(59, "Tirer les vers du nez", "To pull the worms from someone's nose", "To get a secret out of someone",
      ["To tell someone off", "To make someone sneeze", "To tease someone"], [
      [["Comment as-tu appris le secret ?", "How did you find out the secret?"], ["J'ai tiré les vers du nez à ma sœur. Avec du chocolat.", "I got it out of my sister. With chocolate."]],
      [["Il ne veut pas dire où il était hier soir.", "He won't say where he was last night."], ["Laisse-moi faire, je vais lui tirer les vers du nez.", "Leave it to me, I'll get it out of him."]],
      [["L'inspecteur tire les vers du nez au suspect.", "The inspector is getting the truth out of the suspect."], ["Le suspect, c'est le chat. Il ne dira rien.", "The suspect is the cat. He won't say a word."]]]),
    S(60, "Avoir le cœur sur la main", "To have your heart on your hand", "To be very generous",
      ["To wear your heart on your sleeve", "To be in love", "To be very honest"], [
      [["Elle a donné son manteau à un inconnu.", "She gave her coat to a stranger."], ["Elle a le cœur sur la main.", "She's so generous."]],
      [["Mon voisin m'a prêté sa voiture pour un mois.", "My neighbour lent me his car for a month."], ["Il a le cœur sur la main !", "He's very generous!"]],
      [["Grand-mère donne des bonbons à tous les enfants du quartier.", "Granny gives sweets to every child on the street."], ["Elle a le cœur sur la main. Et le dentiste est content.", "She's very generous. And the dentist is happy."]]]),
    S(61, "Couper la poire en deux", "To cut the pear in two", "To meet halfway, each giving a little",
      ["To share your lunch", "To end a friendship", "To do half the work"], [
      [["Tu veux cent euros, moi cinquante.", "You want a hundred euros, I want fifty."], ["Coupons la poire en deux : soixante-quinze.", "Let's split the difference: seventy-five."]],
      [["Toi, tu veux la mer, moi la montagne.", "You want the sea, I want the mountains."], ["Coupons la poire en deux : un lac !", "Let's split the difference: a lake!"]],
      [["Je veux partir à six heures, toi à huit.", "I want to leave at six, you at eight."], ["On coupe la poire en deux : sept heures.", "We'll split the difference: seven."]]]),
    S(62, "Faire la sourde oreille", "To do the deaf ear", "To pretend not to hear",
      ["To listen very carefully", "To whisper a secret", "To have an earache"], [
      [["Les enfants, au lit !", "Children, bed!"], ["Ils font la sourde oreille. Comme d'habitude.", "They're turning a deaf ear. As usual."]],
      [["J'ai demandé une augmentation au patron.", "I asked the boss for a pay rise."], ["Et il a fait la sourde oreille ?", "And he turned a deaf ear?"]],
      [["Le chat fait la sourde oreille quand je l'appelle.", "The cat ignores me when I call him."], ["Sauf quand tu ouvres une boîte de thon.", "Except when you open a tin of tuna."]]]),
    S(63, "Avoir le bras long", "To have a long arm", "To know powerful people",
      ["To be very tall", "To be a good thief", "To be good at sport"], [
      [["Comment a-t-il eu des billets pour la finale ?", "How did he get tickets for the final?"], ["Il a le bras long. Son oncle connaît tout le monde.", "He knows the right people. His uncle knows everyone."]],
      [["Elle a trouvé un travail en une semaine.", "She found a job in a week."], ["Son père a le bras long.", "Her father knows powerful people."]],
      [["Tu peux m'avoir une table au restaurant ce soir ?", "Can you get me a table at the restaurant tonight?"], ["Je n'ai pas le bras si long que ça !", "I don't know that many people!"]]]),
    S(64, "Mettre la charrue avant les bœufs", "To put the plough before the oxen", "To do things in the wrong order",
      ["To work far too hard", "To start a new job", "To be cruel to animals"], [
      [["On a choisi le nom du bébé, mais on n'est pas encore mariés.", "We've chosen the baby's name, but we're not married yet."], ["Vous mettez la charrue avant les bœufs.", "You're doing things in the wrong order."]],
      [["J'ai acheté le cadre avant de peindre le tableau.", "I bought the frame before painting the picture."], ["La charrue avant les bœufs !", "Wrong way round!"]],
      [["Il a fêté sa victoire avant la course.", "He celebrated his win before the race."], ["Il a mis la charrue avant les bœufs… et il a perdu.", "He did it in the wrong order… and lost."]]]),
    S(65, "Ne pas avoir la langue dans sa poche", "Not to have your tongue in your pocket", "To be outspoken; never lost for words",
      ["To keep a secret", "To be very shy", "To speak several languages"], [
      [["Ta grand-mère a dit au maire qu'il était ennuyeux.", "Your granny told the mayor he was boring."], ["Elle n'a pas la langue dans sa poche.", "She's never lost for words."]],
      [["Le petit a demandé au prêtre pourquoi il portait une robe.", "The little one asked the priest why he wore a dress."], ["Il n'a pas la langue dans sa poche, celui-là.", "He's certainly not shy, that one."]],
      [["Pourquoi tout le monde a peur d'elle ?", "Why is everyone afraid of her?"], ["Elle n'a pas la langue dans sa poche.", "She says exactly what she thinks."]]]),
    S(66, "Tourner autour du pot", "To turn around the pot", "To avoid saying something directly",
      ["To stir the soup", "To go round in circles", "To waste money"], [
      [["Euh… alors… la voiture… tu sais… le mur…", "Er… so… the car… you know… the wall…"], ["Arrête de tourner autour du pot. Tu as eu un accident ?", "Stop going round in circles. Did you have an accident?"]],
      [["Il tourne autour du pot depuis une heure.", "He's been avoiding the point for an hour."], ["Il veut te demander en mariage.", "He wants to ask you to marry him."]],
      [["Sans tourner autour du pot : ta soupe est mauvaise.", "To put it simply: your soup is bad."], ["Merci pour ta franchise.", "Thank you for your honesty."]]]),
    S(67, "Avoir une araignée au plafond", "To have a spider on the ceiling", "To be a bit crazy",
      ["To have a messy house", "To have a nagging worry", "To be scared of nothing"], [
      [["Mon voisin parle à ses tomates.", "My neighbour talks to his tomatoes."], ["Il a une araignée au plafond. Mais ses tomates sont belles.", "He's a bit crazy. But his tomatoes are lovely."]],
      [["Il veut traverser la Manche à la nage. En janvier.", "He wants to swim the Channel. In January."], ["Il a une araignée au plafond.", "He's a bit crazy."]],
      [["Tu as mis ton pyjama pour aller au bureau ?", "You wore your pyjamas to the office?"], ["Tu crois que j'ai une araignée au plafond ? C'est vendredi décontracté.", "You think I'm crazy? It's dress-down Friday."]]]),
    S(68, "Les murs ont des oreilles", "The walls have ears", "Be careful, someone may be listening",
      ["The house is very old", "Walls should be thicker", "Gossip spreads quickly"], [
      [["Chut ! Les murs ont des oreilles.", "Shh! The walls have ears."], ["Surtout dans ce bureau.", "Especially in this office."]],
      [["Je peux te dire un secret sur le patron ?", "Can I tell you a secret about the boss?"], ["Pas ici. Les murs ont des oreilles.", "Not here. Someone might be listening."]],
      [["Comment Maman sait pour la fête ?", "How does Mum know about the party?"], ["Les murs ont des oreilles. Et ta sœur aussi.", "The walls have ears. And so does your sister."]]]),
    S(69, "Prendre ses jambes à son cou", "To take your legs to your neck", "To run away fast",
      ["To do some exercise", "To fall over badly", "To stretch after sleep"], [
      [["Quand il a vu le chien, il a pris ses jambes à son cou.", "When he saw the dog, he ran for it."], ["C'était un caniche.", "It was a poodle."]],
      [["Le voleur a pris ses jambes à son cou.", "The thief took to his heels."], ["Mais il a oublié son portefeuille.", "But he forgot his wallet."]],
      [["Il pleut ! Prends tes jambes à ton cou !", "It's raining! Run for it!"], ["Trop tard. Je suis trempé.", "Too late. I'm soaked."]]]),
    S(70, "Se noyer dans un verre d'eau", "To drown in a glass of water", "To be overwhelmed by the smallest problem",
      ["To be very thirsty", "To make a big splash", "To be terrible at swimming"], [
      [["Je dois envoyer un e-mail, c'est l'horreur !", "I have to send an email, it's a nightmare!"], ["Tu te noies dans un verre d'eau.", "You're making a mountain out of a molehill."]],
      [["Il a paniqué parce que le bus avait deux minutes de retard.", "He panicked because the bus was two minutes late."], ["Il se noie dans un verre d'eau.", "He's floored by the slightest thing."]],
      [["Il manque une cuillère ! Le dîner est fichu !", "There's a spoon missing! Dinner is ruined!"], ["Ne te noie pas dans un verre d'eau.", "Don't make a drama out of nothing."]]]),
    S(71, "Qui sème le vent récolte la tempête", "Who sows the wind reaps the storm", "Cause trouble and you'll get worse back",
      ["Bad weather follows a calm", "Hard work brings rewards", "Every cloud has a silver lining"], [
      [["J'ai caché les chaussures de mon frère.", "I hid my brother's shoes."], ["Qui sème le vent récolte la tempête. Où sont tes clés ?", "Sow the wind, reap the storm. Where are your keys?"]],
      [["Il s'est moqué de tout le monde et maintenant personne ne lui parle.", "He mocked everyone and now no one speaks to him."], ["Qui sème le vent récolte la tempête.", "You reap what you sow."]],
      [["Le chat a griffé le chien.", "The cat scratched the dog."], ["Qui sème le vent récolte la tempête. Regarde le chat courir !", "Sow the wind, reap the storm. Look at the cat run!"]]]),
    S(72, "Il ne faut pas vendre la peau de l'ours avant de l'avoir tué", "Don't sell the bear's skin before you've killed it", "Don't celebrate before you've succeeded",
      ["Don't take foolish risks", "Always finish what you start", "Never trust a stranger"], [
      [["Quand j'aurai gagné au loto, j'achèterai un château.", "When I've won the lottery, I'll buy a castle."], ["Il ne faut pas vendre la peau de l'ours avant de l'avoir tué.", "Don't celebrate too soon."]],
      [["On a gagné le match ! — Il reste dix minutes.", "We've won the match! — There are ten minutes left."], ["Ne vends pas la peau de l'ours avant de l'avoir tué.", "Don't celebrate yet."]],
      [["J'ai déjà dépensé mon augmentation.", "I've already spent my pay rise."], ["Tu l'as eue ? — Pas encore. — Ah, la peau de l'ours…", "Did you get it? — Not yet. — Ah, the bear's skin…"]]]),
    S(73, "Pierre qui roule n'amasse pas mousse", "A rolling stone gathers no moss", "Keep moving and you put down no roots",
      ["Hard work keeps you healthy", "Old habits are hard to break", "Nothing stays clean for long"], [
      [["Il change de travail tous les six mois.", "He changes jobs every six months."], ["Pierre qui roule n'amasse pas mousse.", "A rolling stone gathers no moss."]],
      [["Elle a habité dans dix pays !", "She's lived in ten countries!"], ["Pierre qui roule n'amasse pas mousse. Mais elle a des histoires !", "A rolling stone gathers no moss. But she has stories!"]],
      [["Tu ne veux jamais rester au même endroit ?", "You never want to stay in one place?"], ["Pierre qui roule n'amasse pas mousse… et je n'aime pas la mousse.", "A rolling stone gathers no moss… and I don't like moss."]]]),
    S(74, "La nuit porte conseil", "The night brings advice", "Wait until tomorrow before deciding",
      ["Bad news travels at night", "Dreams come true", "Never go out after dark"], [
      [["Je dois accepter ce travail ?", "Should I accept this job?"], ["La nuit porte conseil. Réponds demain.", "Wait until tomorrow. Answer then."]],
      [["Rouge ou bleu pour la cuisine ?", "Red or blue for the kitchen?"], ["La nuit porte conseil.", "Wait until tomorrow to decide."]],
      [["Il veut acheter un bateau. Ce soir.", "He wants to buy a boat. Tonight."], ["Dis-lui que la nuit porte conseil.", "Tell him to wait until tomorrow."]]]),
    S(75, "Mieux vaut tard que jamais", "Better late than never", "Doing it late beats not doing it at all",
      ["Slow and steady wins the race", "There's no rush", "Never put off till tomorrow"], [
      [["Tu arrives enfin ! Le dîner est froid.", "Here you are at last! Dinner's cold."], ["Mieux vaut tard que jamais !", "Better late than never!"]],
      [["Mon grand-père apprend à nager à quatre-vingts ans.", "My grandpa is learning to swim at eighty."], ["Mieux vaut tard que jamais.", "Better late than never."]],
      [["Je te rends le livre que tu m'as prêté en 2015.", "I'm returning the book you lent me in 2015."], ["Mieux vaut tard que jamais.", "Better late than never."]]]),
    S(76, "Après la pluie, le beau temps", "After the rain, fine weather", "Good times follow bad times",
      ["Always carry an umbrella", "Good weather never lasts", "Rain is good for the garden"], [
      [["J'ai raté mon examen.", "I failed my exam."], ["Courage. Après la pluie, le beau temps.", "Cheer up. Things will get better."]],
      [["Quelle semaine horrible !", "What a horrible week!"], ["Après la pluie, le beau temps. C'est le week-end !", "Things get better. It's the weekend!"]],
      [["On s'est disputés, mais on est réconciliés.", "We argued, but we've made up."], ["Après la pluie, le beau temps.", "After the rain comes sunshine."]]]),
    S(77, "L'appétit vient en mangeant", "Appetite comes with eating", "The more you have, the more you want",
      ["Never skip breakfast", "Hunger is the best sauce", "Eat slowly to enjoy your food"], [
      [["Tu voulais juste une part de pizza…", "You only wanted one slice of pizza…"], ["L'appétit vient en mangeant.", "Appetite comes with eating."]],
      [["Au début, je lisais un livre par an. Maintenant, un par semaine !", "At first I read one book a year. Now, one a week!"], ["L'appétit vient en mangeant.", "The more you have, the more you want."]],
      [["Il voulait une petite maison. Maintenant, il veut un château.", "He wanted a little house. Now he wants a castle."], ["L'appétit vient en mangeant.", "The more you have, the more you want."]]]),
    S(78, "Rira bien qui rira le dernier", "He laughs well who laughs last", "Whoever wins in the end is the real winner",
      ["Laughter is the best medicine", "A good joke is worth repeating", "Never laugh at others"], [
      [["Ils se moquent de mon vieux vélo.", "They're making fun of my old bike."], ["Rira bien qui rira le dernier. Leur voiture est en panne.", "Who's laughing now? Their car has broken down."]],
      [["Tu as perdu la première partie !", "You lost the first game!"], ["Rira bien qui rira le dernier.", "We'll see who laughs at the end."]],
      [["Mon frère a ri quand je suis tombé dans la piscine.", "My brother laughed when I fell in the pool."], ["Et puis il est tombé aussi. Rira bien qui rira le dernier.", "And then he fell in too. Who's laughing now?"]]]),
    S(79, "C'est en forgeant qu'on devient forgeron", "It's by forging that you become a blacksmith", "Practice makes perfect",
      ["You get what you pay for", "Hard work never hurt anyone", "Strike while the iron is hot"], [
      [["Mon pain est encore raté.", "My bread has gone wrong again."], ["C'est en forgeant qu'on devient forgeron.", "Practice makes perfect."]],
      [["Je fais toujours des fautes en français.", "I still make mistakes in French."], ["C'est en forgeant qu'on devient forgeron. Encore une phrase !", "Practice makes perfect. Another phrase!"]],
      [["Ma première crêpe est au plafond.", "My first pancake is on the ceiling."], ["C'est en forgeant qu'on devient forgeron.", "Practice makes perfect."]]]),
    S(80, "Tout vient à point à qui sait attendre", "Everything comes in time to who knows how to wait", "Good things come to those who wait",
      ["Always arrive on time", "Waiting is a waste of time", "First come, first served"], [
      [["Ça fait une heure qu'on attend la pizza.", "We've been waiting an hour for the pizza."], ["Tout vient à point à qui sait attendre.", "Good things come to those who wait."]],
      [["Il a attendu dix ans pour ouvrir son restaurant.", "He waited ten years to open his restaurant."], ["Tout vient à point à qui sait attendre.", "Good things come to those who wait."]],
      [["Le pêcheur n'a rien attrapé depuis le matin.", "The fisherman hasn't caught a thing since morning."], ["Tout vient à point à qui sait attendre… ou pas.", "Good things come to those who wait… or not."]]])
  );

  // ten levels of eight, easiest first: short, common and guessable at level 1; long proverbs at level 10
  SS.FRENCH_RANKS = ['Touriste', 'Flâneur', 'Apprenti', 'Habitué', 'Bon vivant', 'Gourmet', 'Connaisseur', 'Bel esprit', 'Érudit', 'Académicien'];
  const ORDER = [49, 22, 27, 3, 2, 1, 18, 19, 31, 33, 5, 8, 13, 41, 38, 15, 23, 16, 51, 52,
    4, 6, 28, 29, 35, 43, 25, 53, 54, 55, 7, 9, 14, 17, 11, 12, 21, 26, 56, 57,
    24, 30, 32, 34, 36, 37, 39, 58, 59, 60, 10, 40, 42, 44, 47, 48, 50, 61, 62, 63,
    45, 46, 20, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80];
  const LEVELS = {};
  ORDER.forEach((n, i) => { (LEVELS[Math.floor(i / 8) + 1] = LEVELS[Math.floor(i / 8) + 1] || []).push(n); });
  Object.entries(LEVELS).forEach(([lv, ids]) => ids.forEach(n => { const p = SS.FRENCH.find(x => x.Id === 'fr' + n); if (p) p.level = +lv; }));

  // Madame's praise on finishing a saying: shown and spoken (then the saying, then its word-for-word English)
  SS.FRENCH_QUIPS = ['Pas mal !', 'Oh là là, c’est bon !', 'Formidable !', 'Super !', 'Voilà !', 'Très bien !', 'Ça va !',
    'Magnifique !', 'Bravo !', 'Chapeau !', 'Superbe !', 'Bien joué !', 'Parfait !', 'Bon !', 'Excellent !', 'Très bon !'];
  // when the sea wins: Madame is kind, mostly
  SS.FRENCH_LOST = ['Hélas… the sea was quicker. Voilà the saying.', 'Oh là là, the tide! Never mind. Regardez.', 'Dommage ! Here it is, all the same.',
    'The sea has eaten your baguette. Here is the saying.', 'Tant pis. Next time, a little faster.'];
  // after a choice: right, and wrong (spoken too)
  SS.FRENCH_RIGHT = ['Exactement !', 'Parfait !', 'Voilà !', 'C’est ça !', 'Bien joué !', 'Impeccable !', 'Tout à fait !', 'Bravo !'];
  SS.FRENCH_WRONG = ['Hélas, non.', 'Raté !', 'Pas du tout…', 'Oh là là, non.', 'Presque… mais non.', 'Mais non, voyons !', 'Ah, non non non.'];
})();

/* where each saying comes from (as far as is known), and the nearest English saying where there is one */
(function () {
  const O = {
    1: ["Heavy rain falls in long streaks that look like ropes hanging from the sky.", "It's raining cats and dogs"],
    2: ["In 19th-century slang a 'lapin' was an unpaid debt: a man who left a lady without paying 'posed a rabbit'. Later it came to mean not turning up at all.", "To stand someone up (not show up)"],
    3: ["A 'cafard' is a cockroach: dark and creeping. The poet Baudelaire made it the word for gloom in Les Fleurs du mal (1857).", "To have the blues"],
    4: ["One story links it to old punishments; the simplest reading is that your eyes are the most precious thing you could pay with.", "To cost an arm and a leg"],
    5: ["The full saying is 'Quand on parle du loup, on en voit la queue': mention the wolf and you see its tail. Wolves were a real fear in the French countryside, and naming one was thought to bring it.", "Talk of the devil (and here they are)"],
    6: ["Probably from cooking: once the carrots are soft, there's nothing more to be done with them.", "It's all over"],
    7: ["From the medieval comedy La Farce de Maître Pathelin (about 1460): a judge keeps steering a rambling cloth merchant back to the case of his stolen sheep.", "Back to the matter in hand"],
    8: ["Probably from the older 'être dans les pommes cuites', to be worn out like stewed apples; George Sand used it in her letters.", null],
    9: ["A hand so idle that hair could grow on its palm.", "To be bone idle"],
    10: ["An old country proverb: a nest is built twig by twig.", "Rome wasn't built in a day"],
    11: ["A medieval saying, used by Rabelais: wearing a monk's habit doesn't make you a monk.", "Don't judge a book by its cover"],
    12: ["The same picture as in English: someone dreaming among the clouds.", "To have your head in the clouds"],
    13: ["'Gras' (fat) once meant rich and comfortable, as in Mardi gras: a morning of indulgence.", "To have a lie-in"],
    14: ["Salt is added to taste: adding your own pinch to a dish someone else has cooked.", "To stick your nose in"],
    15: ["A salad mixes all sorts of things together, like a muddled or made-up story.", "To make things up"],
    16: ["A bolt of lightning is sudden and overwhelming; in the 1600s it meant any sudden blow of fate, and later love.", "Love at first sight"],
    17: ["It began as 'jeter sa langue aux chiens', throwing your tongue to the dogs; the cat took over in the 1800s, helped by George Sand.", "I give up"],
    18: ["The moon has long been linked with dreaming and with madness (as in 'lunatic').", "To be miles away"],
    19: ["An old proverb: whoever lives long enough will see how things turn out.", "Time will tell"],
    20: ["A jokey 20th-century saying: pushing granny into the nettles is simply going too far.", "Don't push your luck"],
    21: ["A plain modern phrase: the person a situation calls for.", "The right man for the job"],
    22: ["20th-century slang: a ripe peach is full of life and colour.", "Full of beans"],
    23: ["As if someone kept treading on your feet.", "To be a pain in the neck"],
    24: ["Dried beans were the last food left in a poor household: when even they ran out, all was lost.", "The last straw"],
    25: ["Bread on the board once meant food in store for days ahead; later, work in store instead.", "To have a lot on your plate"],
    26: ["La Fontaine's fable Les Deux Chiens et l'Âne mort has two dogs trying to drink the sea dry to reach a carcass. Most tasks are easier than that.", "It's not rocket science"],
    27: ["'La tête' is the face you pull: a sulky one.", "To be in a mood"],
    28: ["One story says 'matou' (tomcat) was confused with 'maton', a lump of curdled milk.", "A frog in your throat"],
    29: ["From the poet Boileau's satire (1666): 'J'appelle un chat un chat, et Rolet un fripon' (I call a cat a cat, and Rolet a rogue).", "To say it like it is"],
    30: ["'Plat' once also meant shallow water: stepping in clumsily splashes everyone.", "To put your foot in it"],
    31: ["'À pic' means sheer, straight down: falling exactly on the spot.", "In the nick of time"],
    32: ["Perhaps from the theatre, where actors whitened their faces with flour to disguise themselves.", "To fool someone"],
    33: ["A swollen head, as round as a melon.", "To be big-headed"],
    34: ["Milk soup boils over suddenly if you look away for a moment.", "To have a short fuse"],
    35: ["Like an animal stung by a fly that suddenly bolts.", "To take it the wrong way"],
    36: ["From medieval French: leaping from the cockerel onto the donkey made no sense. The poet Clément Marot wrote rambling verse letters called 'coq-à-l'âne'.", null],
    37: ["Something that doesn't eat your bread costs you nothing.", "It can't hurt"],
    38: ["Horse-racing slang: a jockey winning so easily he could pick his nose on the way.", "Hands down"],
    39: ["A baker kneading the dough with everyone else.", "To pitch in"],
    40: ["Fishermen knew an eel might be hiding under any rock.", "Something's fishy"],
    41: ["Wolves were famously ravenous.", "I could eat a horse"],
    42: ["Clothes pinned at four points to keep them perfectly smooth.", "All dressed up"],
    43: ["One stone, two hits: the same picture as in English.", "To kill two birds with one stone"],
    44: ["'Assiette' once meant how you sit, your position (from 'asseoir'), not a plate.", "Under the weather"],
    45: ["Looking for noon at two o'clock, when it has already passed; in use since the 1600s.", null],
    46: ["Keeping the butter and the money from selling it. People often add 'et le sourire de la crémière': and the dairy-woman's smile too.", "To have your cake and eat it"],
    47: ["It was once 'd'autres chiens à fouetter', other dogs to whip.", "To have better things to do"],
    48: ["Perhaps the end of a scroll being read aloud, or of a roll of coins running out.", "At breaking point"],
    49: ["Cake is easy to enjoy.", "A piece of cake"],
    50: ["Misjudging so badly you poke yourself in the eye.", "Way off the mark"],
    51: ["Like wheels running smoothly.", "All good"],
    52: ["From 'phlegm': in old medicine, too much phlegm, one of the four humours, made you sluggish.", "Can't be bothered"],
    53: ["A 'coup de main' is a helping hand (it also once meant a quick military raid).", "To give someone a hand"],
    54: ["Digging inside your head for an answer.", "To rack your brains"],
    55: ["19th-century theatre slang, perhaps from 'traquer', to hunt down: feeling hunted.", "Butterflies in your stomach"],
    56: ["Mules are famous for refusing to budge.", "Stubborn as a mule"],
    57: ["Skin like a plucked hen's.", "Goosebumps"],
    58: ["The same picture as in English: your eyes want more than your stomach can hold.", "Eyes bigger than your stomach"],
    59: ["One story says it came from the belief that worms in the nose caused illness and had to be drawn out.", "To worm it out of someone"],
    60: ["A heart held out in the hand, ready to give.", "A heart of gold"],
    61: ["Sharing the pear: each takes half.", "To meet halfway"],
    62: ["Pretending your ear can't hear.", "To turn a deaf ear"],
    63: ["Kings were said to have long arms: their power reached far.", "To know the right people"],
    64: ["The oxen should pull the plough, not follow it.", "To put the cart before the horse"],
    65: ["Someone whose tongue is never tucked away.", "Never lost for words"],
    66: ["Perhaps a cat circling a hot pot it wants but dares not touch.", "To beat about the bush"],
    67: ["19th-century slang: the 'ceiling' is the head, and a spider spins in a neglected room.", "To have a screw loose"],
    68: ["One legend says Catherine de' Medici had listening tubes hidden in the walls of the Louvre.", "The walls have ears"],
    69: ["Running so fast your legs seem to reach your neck.", "To take to your heels"],
    70: ["Drowning in a glass of water: overwhelmed by almost nothing.", "To make a mountain out of a molehill"],
    71: ["From the Bible, Hosea 8:7: 'They have sown the wind, and they shall reap the whirlwind.'", "Sow the wind, reap the whirlwind"],
    72: ["From La Fontaine's fable L'Ours et les deux Compagnons: two friends sell a bear's skin before they have even caught the bear.", "Don't count your chickens before they hatch"],
    73: ["An ancient proverb, found in Latin in the sayings of Publilius Syrus.", "A rolling stone gathers no moss"],
    74: ["An old proverb: things look clearer in the morning.", "Sleep on it"],
    75: ["Ancient: the Roman historian Livy wrote 'potius sero quam numquam'.", "Better late than never"],
    76: ["An old weather proverb: sunshine follows the rain.", "Every cloud has a silver lining"],
    77: ["From Rabelais's Gargantua (1534).", "The more you have, the more you want"],
    78: ["An old proverb, popular in comedies.", "He who laughs last laughs longest"],
    79: ["A blacksmith learns by forging, over and over.", "Practice makes perfect"],
    80: ["An old proverb that Rabelais used in his Quart Livre.", "Good things come to those who wait"]
  };
  (window.SS.FRENCH || []).forEach(p => { const o = O[+p.Id.slice(2)]; if (o) { p.origin = o[0]; p.english = o[1]; } });
})();

/* v49: sixteen more (fr81 – fr96), for levels 11 and 12 */
(function () {
  const SS = window.SS, S = (n, phrase, literal, meaning, alts, scenes, origin, english) =>
    ({ Id: 'fr' + n, phrase, literal, meaning, alts, scenes, origin, english });
  SS.FRENCH.push(
    S(81, "Prendre son courage à deux mains", "To take your courage in both hands", "To pluck up your courage",
      ["To work with both hands", "To hold on tight", "To act without thinking"], [
      [["Tu vas lui demander de danser ?", "Are you going to ask her to dance?"], ["Oui. Je prends mon courage à deux mains… dans cinq minutes.", "Yes. I'm plucking up my courage… in five minutes."]],
      [["L'eau de la piscine est glacée !", "The pool water is freezing!"], ["Prends ton courage à deux mains et saute.", "Pluck up your courage and jump."]],
      [["J'ai pris mon courage à deux mains et j'ai goûté les escargots.", "I plucked up my courage and tried the snails."], ["Et alors ? — Délicieux. Ne le dis à personne.", "And? — Delicious. Don't tell anyone."]]],
      "Courage pictured as something heavy you must lift with both hands.", "To pluck up courage"),
    S(82, "Faire la pluie et le beau temps", "To make the rain and the fine weather", "To be the one in charge",
      ["To talk about the weather", "To have good and bad days", "To work outdoors in all weather"], [
      [["Qui décide ici ?", "Who decides here?"], ["Mamie. C'est elle qui fait la pluie et le beau temps.", "Granny. She's the one in charge."]],
      [["Le chat dort sur ton lit ?", "The cat sleeps on your bed?"], ["Oui. Dans cette maison, c'est le chat qui fait la pluie et le beau temps.", "Yes. In this house, the cat is in charge."]],
      [["Ce journaliste fait la pluie et le beau temps à la télé.", "That journalist decides everything on TV."], ["Même la météo ?", "Even the weather forecast?"]]],
      "Only a god could make the weather; someone who seems to is all-powerful.", "To call the shots"),
    S(83, "Casser sa pipe", "To break your pipe", "To die (said jokily)",
      ["To give up smoking", "To lose your temper", "To have an accident"], [
      [["Le vieux poste de radio a cassé sa pipe.", "The old radio has kicked the bucket."], ["Après soixante ans de bons services.", "After sixty years of good service."]],
      [["Pas question de casser ma pipe avant d'avoir vu Paris !", "I'm not dying before I've seen Paris!"], ["Alors partons demain.", "Then let's go tomorrow."]],
      [["Mon ordinateur fait un bruit bizarre.", "My computer is making a strange noise."], ["Il va bientôt casser sa pipe.", "It'll soon kick the bucket."]]],
      "One story says wounded soldiers bit on a clay pipe during surgery; if it fell and broke, the soldier had died.", "To kick the bucket"),
    S(84, "Être comme un poisson dans l'eau", "To be like a fish in water", "To feel completely at home",
      ["To be a good swimmer", "To be very slippery", "To be out of your depth"], [
      [["Ta fille aime sa nouvelle école ?", "Does your daughter like her new school?"], ["Elle est comme un poisson dans l'eau.", "She's completely at home."]],
      [["Grand-père à la fête du village…", "Grandpa at the village fête…"], ["Comme un poisson dans l'eau ! Il connaît tout le monde.", "In his element! He knows everyone."]],
      [["Tu es nerveux sur scène ?", "Are you nervous on stage?"], ["Non, sur scène je suis comme un poisson dans l'eau.", "No, on stage I'm in my element."]]],
      "A fish is never more at ease than in water.", "To be in your element"),
    S(85, "Mettre de l'eau dans son vin", "To put water in your wine", "To tone it down and compromise",
      ["To be careful with money", "To drink less", "To spoil something good"], [
      [["Il voulait dix chats. Elle n'en voulait aucun.", "He wanted ten cats. She wanted none."], ["Ils ont mis de l'eau dans leur vin : un chat.", "They both compromised: one cat."]],
      [["Le patron était furieux ce matin.", "The boss was furious this morning."], ["Il a mis de l'eau dans son vin après le déjeuner.", "He calmed down after lunch."]],
      [["Tu devrais mettre de l'eau dans ton vin avec ton frère.", "You should tone it down with your brother."], ["D'accord. Mais c'est lui qui a commencé.", "Fine. But he started it."]]],
      "Wine was often watered down to make it milder; a person can soften their views the same way.", "To meet someone halfway"),
    S(86, "Il n'y a pas le feu au lac", "The lake isn't on fire", "There's no rush",
      ["There's nothing to worry about", "It's very cold today", "Nothing ever happens here"], [
      [["Vite, vite, on va rater le bus !", "Quick, quick, we'll miss the bus!"], ["Il n'y a pas le feu au lac. Il passe toutes les cinq minutes.", "There's no rush. There's one every five minutes."]],
      [["Tu as fini le rapport ?", "Have you finished the report?"], ["Pas encore. Il n'y a pas le feu au lac, c'est pour l'an prochain.", "Not yet. No hurry, it's for next year."]],
      [["Mange plus lentement !", "Eat more slowly!"], ["Il n'y a pas le feu au lac, le gâteau ne va pas s'envoler.", "There's no rush, the cake won't fly away."]]],
      "Especially Swiss: a lake can't catch fire, so there's no emergency. (Also heard as 'Il n'y a pas le feu'.)", "What's the rush?"),
    S(87, "Ne pas y aller par quatre chemins", "Not to go there by four roads", "To get straight to the point",
      ["To take the scenic route", "To get lost on the way", "To refuse to go"], [
      [["Je n'irai pas par quatre chemins : tu es licencié.", "I'll get straight to the point: you're fired."], ["Mais je n'ai pas encore commencé !", "But I haven't even started!"]],
      [["Elle n'y est pas allée par quatre chemins : « Ta soupe est froide. »", "She got straight to the point: 'Your soup is cold.'"], ["Au moins, elle est honnête.", "At least she's honest."]],
      [["Il veut lui demander de l'épouser ?", "He wants to ask her to marry him?"], ["Oui, et sans aller par quatre chemins.", "Yes, and without beating about."]]],
      "Why take four roads when one goes straight there?", "Not to mince your words"),
    S(88, "Faire chou blanc", "To make a white cabbage", "To come away with nothing",
      ["To cook a simple meal", "To turn pale with fear", "To make a fresh start"], [
      [["Tu as trouvé des champignons ?", "Did you find any mushrooms?"], ["Non, j'ai fait chou blanc. Trois heures dans la forêt pour rien.", "No, nothing at all. Three hours in the forest for nothing."]],
      [["La police a cherché le voleur toute la nuit.", "The police searched for the thief all night."], ["Et ils ont fait chou blanc.", "And came away empty-handed."]],
      [["J'ai demandé une augmentation à trois patrons.", "I asked three bosses for a pay rise."], ["Chou blanc ?", "Nothing?"]]],
      "Probably from skittles: 'coup blanc' (a blank shot) knocking nothing down, said with a country accent as 'chou blanc'.", "To draw a blank"),
    S(89, "Avaler des couleuvres", "To swallow grass snakes", "To put up with insults or lies without a word",
      ["To eat something disgusting", "To tell lies", "To be very brave"], [
      [["Le nouveau chef te parle mal ?", "Is the new boss rude to you?"], ["Tous les jours. J'avale des couleuvres.", "Every day. I just put up with it."]],
      [["Pourquoi tu n'as rien dit ?", "Why didn't you say anything?"], ["J'ai dû avaler des couleuvres pour garder mon travail.", "I had to swallow it to keep my job."]],
      [["Il m'a dit que c'était de ma faute !", "He said it was my fault!"], ["Et tu as avalé la couleuvre ?", "And you just swallowed it?"]]],
      "Swallowing something as unpleasant as a snake, and keeping quiet about it.", "To grin and bear it"),
    S(90, "Peigner la girafe", "To comb the giraffe", "To do pointless work",
      ["To do something very difficult", "To look after animals", "To dress very smartly"], [
      [["Qu'est-ce que tu fais au bureau toute la journée ?", "What do you do at the office all day?"], ["Je peigne la girafe.", "Nothing useful."]],
      [["Tu ranges encore tes crayons par couleur ?", "You're sorting your pencils by colour again?"], ["Oui, je peigne la girafe.", "Yes, I'm wasting time."]],
      [["Arrête de peigner la girafe et aide-moi !", "Stop messing about and help me!"], ["J'arrive.", "Coming."]]],
      "Combing a giraffe would take for ever and achieve nothing. One story connects it to the first giraffe in Paris, given to King Charles X in 1827.", "To twiddle your thumbs"),
    S(91, "Mettre les points sur les i", "To put the dots on the i's", "To make something perfectly clear",
      ["To be a fussy writer", "To finish a job", "To mark homework"], [
      [["Je vais mettre les points sur les i : pas de téléphone à table.", "Let me make it perfectly clear: no phones at the table."], ["Même pour regarder la météo ?", "Even to check the weather?"]],
      [["Il faut mettre les points sur les i avec le plombier.", "We need to make things clear with the plumber."], ["Oui : il vient lundi, pas dans trois semaines.", "Yes: he comes on Monday, not in three weeks."]],
      [["Je mets les points sur les i : c'est moi le capitaine.", "Let me be clear: I'm the captain."], ["Oui, capitaine.", "Yes, captain."]]],
      "Medieval scribes added dots over the i so it couldn't be mistaken for other strokes.", "To dot the i's and cross the t's"),
    S(92, "Tirer le diable par la queue", "To pull the devil by the tail", "To struggle to make ends meet",
      ["To take a big risk", "To be very naughty", "To win against the odds"], [
      [["Les artistes tirent souvent le diable par la queue.", "Artists often struggle to make ends meet."], ["Moi, je tire le diable et le pinceau.", "I pull the devil and the paintbrush."]],
      [["Avec trois enfants et un petit salaire…", "With three children and a small wage…"], ["On tire le diable par la queue, mais on est heureux.", "We struggle to get by, but we're happy."]],
      [["Il tirait le diable par la queue avant son succès.", "He was scraping by before his success."], ["Et maintenant il a trois voitures.", "And now he has three cars."]]],
      "Someone so desperate they'd grab even the devil's tail for help.", "To scrape by"),
    S(93, "Il y a loin de la coupe aux lèvres", "It's a long way from the cup to the lips", "A lot can go wrong before something's done",
      ["Don't drink too fast", "Good things take time to enjoy", "It's rude to drink alone"], [
      [["On a presque gagné !", "We've almost won!"], ["Il y a loin de la coupe aux lèvres. Il reste un match.", "A lot can still go wrong. There's one match left."]],
      [["Le contrat est presque signé.", "The contract is almost signed."], ["Il y a loin de la coupe aux lèvres.", "It's not done until it's done."]],
      [["Il m'a promis une maison au bord de la mer.", "He promised me a house by the sea."], ["Il y a loin de la coupe aux lèvres…", "Promises are one thing…"]]],
      "An ancient proverb, known in Greek and Latin: the cup can still spill before it reaches your mouth.", "There's many a slip 'twixt cup and lip"),
    S(94, "Les chiens aboient, la caravane passe", "The dogs bark, the caravan passes", "Let them talk; carry on regardless",
      ["Noise always travels far", "Dogs and travellers don't mix", "Trouble follows the crowd"], [
      [["Tout le monde critique ton chapeau.", "Everyone is criticising your hat."], ["Les chiens aboient, la caravane passe.", "Let them talk; I'll carry on."]],
      [["Les journaux disent que son film est mauvais.", "The papers say his film is bad."], ["Les chiens aboient, la caravane passe. Les gens vont le voir.", "Let them talk. People are going to see it."]],
      [["Tes voisins se moquent de ton jardin.", "Your neighbours laugh at your garden."], ["Les chiens aboient, la caravane passe. Mes tomates sont superbes.", "Let them laugh. My tomatoes are superb."]]],
      "Thought to be an Arab or Turkish proverb: dogs bark at a passing camel caravan, which simply goes on its way.", "Sticks and stones may break my bones…"),
    S(95, "On ne fait pas d'omelette sans casser des œufs", "You don't make an omelette without breaking eggs", "You can't achieve something without some losses",
      ["Cooking is always messy", "Breakfast is the most important meal", "Be careful with fragile things"], [
      [["On repeint la cuisine et tout est sale !", "We're repainting the kitchen and everything's dirty!"], ["On ne fait pas d'omelette sans casser des œufs.", "You can't make an omelette without breaking eggs."]],
      [["Pour gagner le match, il faut prendre des risques.", "To win the match, you have to take risks."], ["On ne fait pas d'omelette sans casser des œufs.", "No gain without some losses."]],
      [["Tu as cassé trois assiettes en apprenant à jongler.", "You broke three plates learning to juggle."], ["On ne fait pas d'omelette sans casser des œufs !", "You can't make an omelette without breaking eggs!"]]],
      "A kitchen truth that became a proverb in the 1700s.", "You can't make an omelette without breaking eggs"),
    S(96, "Quand le chat n'est pas là, les souris dansent", "When the cat isn't there, the mice dance", "When the boss is away, everyone misbehaves",
      ["Mice are afraid of cats", "Parties are better at night", "Pets need company"], [
      [["Le professeur est sorti cinq minutes…", "The teacher left for five minutes…"], ["Quand le chat n'est pas là, les souris dansent.", "When the cat's away, the mice will play."]],
      [["Tes parents sont en vacances ?", "Your parents are on holiday?"], ["Oui… quand le chat n'est pas là, les souris dansent !", "Yes… when the cat's away, the mice will play!"]],
      [["Le patron est malade et personne ne travaille.", "The boss is ill and nobody's working."], ["Quand le chat n'est pas là, les souris dansent.", "When the cat's away, the mice will play."]]],
      "An old proverb found across Europe since the Middle Ages.", "When the cat's away, the mice will play")
  );
  const L11 = [82, 83, 84, 85, 86, 87, 88, 91], L12 = [81, 89, 90, 92, 93, 94, 95, 96];
  [[11, L11], [12, L12]].forEach(([lv, ids]) => ids.forEach(n => { SS.FRENCH.find(p => p.Id === 'fr' + n).level = lv; }));
  SS.FRENCH_RANKS = ['Touriste', 'Flâneur', 'Apprenti', 'Habitué', 'Bon vivant', 'Gourmet', 'Connaisseur', 'Bel esprit', 'Érudit', 'Sage', 'Maître', 'Académicien'];
})();

/* v54: the bonus level (fr97 – fr104), after level 12 */
(function () {
  const SS = window.SS, S = (n, phrase, literal, meaning, alts, scenes, origin, english) =>
    ({ Id: 'fr' + n, phrase, literal, meaning, alts, scenes, origin, english, bonus: true });
  SS.FRENCH.push(
    S(97, "Être fleur bleue", "To be a blue flower", "To be sentimental and romantic",
      ["To be sad", "To be shy", "To love gardening"], [
      [["Elle pleure à chaque film d'amour.", "She cries at every romantic film."], ["Elle est très fleur bleue.", "She's a real romantic."]],
      [["Il lui écrit des poèmes tous les jours.", "He writes her poems every day."], ["Qu'il est fleur bleue !", "What a softie!"]],
      [["Un dîner aux chandelles ? Tu es fleur bleue.", "A candlelit dinner? You're such a romantic."], ["Et alors ?", "So what?"]]],
      "From the blue flower of the German Romantic poet Novalis, a symbol of longing and dreamy love.", "To be a hopeless romantic"),
    S(98, "Il fait un froid de canard", "It's a duck's cold", "It's freezing outside",
      ["It's raining", "Ducks are flying south", "It's foggy"], [
      [["Prends ton écharpe !", "Take your scarf!"], ["Oui, il fait un froid de canard.", "Yes, it's bitterly cold."]],
      [["On va à la plage ?", "Shall we go to the beach?"], ["Avec ce froid de canard ? Non merci.", "In this freezing cold? No thanks."]],
      [["Il fait un froid de canard ce matin.", "It's freezing this morning."], ["Le lac est gelé.", "The lake is frozen."]]],
      "The cold of late autumn when hunters waited in the marshes for wild ducks.", "It's bitterly cold"),
    S(99, "Avoir un cœur d'artichaut", "To have an artichoke heart", "To fall in love very easily",
      ["To be kind", "To be heartless", "To love vegetables"], [
      [["Il est encore amoureux ?", "He's in love again?"], ["Oui, il a un cœur d'artichaut.", "Yes, he falls for everyone."]],
      [["Elle tombe amoureuse chaque semaine.", "She falls in love every week."], ["Un vrai cœur d'artichaut.", "A real heart on her sleeve."]],
      [["J'ai un cœur d'artichaut, je sais.", "I fall in love too easily, I know."], ["Fais attention à toi.", "Look after yourself."]]],
      "An artichoke gives away a leaf to everyone at the table, as such a heart does.", "To fall in love at the drop of a hat"),
    S(100, "Tomber comme un cheveu sur la soupe", "To fall like a hair in the soup", "To turn up at the worst moment",
      ["To be clumsy", "To arrive just in time", "To be unwelcome at dinner"], [
      [["On se disputait quand le voisin est arrivé.", "We were arguing when the neighbour arrived."], ["Comme un cheveu sur la soupe !", "Talk about bad timing!"]],
      [["Sa remarque est tombée comme un cheveu sur la soupe.", "His remark couldn't have come at a worse moment."], ["Silence total.", "Total silence."]],
      [["Désolé de tomber comme un cheveu sur la soupe…", "Sorry to barge in at a bad time…"], ["Entre, entre.", "Come in, come in."]]],
      "A hair in your soup is the last thing anyone wants to find.", "To turn up like a bad penny"),
    S(101, "Occupe-toi de tes oignons", "Look after your own onions", "Mind your own business",
      ["Do your cooking", "Tend your garden", "Stop crying"], [
      [["Tu as combien d'argent ?", "How much money have you got?"], ["Occupe-toi de tes oignons !", "Mind your own business!"]],
      [["Avec qui tu sors ce soir ?", "Who are you going out with tonight?"], ["Occupe-toi de tes oignons.", "That's none of your business."]],
      [["Pourquoi le voisin a une nouvelle voiture ?", "Why has the neighbour got a new car?"], ["Occupe-toi de tes oignons, chéri.", "Mind your own business, darling."]]],
      "Perhaps from village women each looking after their own row of onions to sell.", "Mind your own business"),
    S(102, "Pédaler dans la choucroute", "To pedal in the sauerkraut", "To get nowhere despite great effort",
      ["To cycle in the rain", "To eat too much", "To be very fit"], [
      [["Ça avance, ton projet ?", "How's your project coming along?"], ["Non, je pédale dans la choucroute.", "No, I'm getting nowhere."]],
      [["L'équipe pédale dans la choucroute depuis le début.", "The team has been floundering from the start."], ["Changeons de tactique.", "Let's change tactics."]],
      [["Je pédale dans la choucroute avec ce problème de maths.", "I'm going round in circles with this maths problem."], ["Je t'aide.", "I'll help."]]],
      "A comic picture from cycling: pedalling through sauerkraut gets you nowhere.", "To spin your wheels"),
    S(103, "Avoir une mémoire de poisson rouge", "To have a goldfish's memory", "To forget everything quickly",
      ["To be very wet", "To remember everything", "To be quiet"], [
      [["J'ai encore oublié mes clés !", "I've forgotten my keys again!"], ["Tu as une mémoire de poisson rouge.", "You've got a memory like a sieve."]],
      [["Quel est mon prénom déjà ?", "What's my name again?"], ["Une vraie mémoire de poisson rouge !", "A real goldfish memory!"]],
      [["Il oublie tous les anniversaires.", "He forgets every birthday."], ["Mémoire de poisson rouge.", "Memory like a sieve."]]],
      "From the popular (and untrue) belief that goldfish forget everything in seconds.", "To have a memory like a sieve"),
    S(104, "Être myope comme une taupe", "To be as short-sighted as a mole", "To see very badly",
      ["To work underground", "To be shy", "To dig holes"], [
      [["Où sont mes lunettes ?", "Where are my glasses?"], ["Sur ta tête ! Tu es myope comme une taupe.", "On your head! You're as blind as a bat."]],
      [["Tu ne m'as pas vu ?", "Didn't you see me?"], ["Désolé, je suis myope comme une taupe.", "Sorry, I'm as blind as a bat."]],
      [["Il a dit bonjour au portemanteau.", "He said hello to the coat stand."], ["Myope comme une taupe.", "Blind as a bat."]]],
      "Moles live underground and see very little.", "As blind as a bat")
  );
  SS.FRENCH.forEach(p => { if (p.bonus) p.level = 13; });
})();

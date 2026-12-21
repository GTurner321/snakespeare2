/* ==========================================================================
   BAGUETTELLE — french.js
   The French sayings for Baguettelle (phrase practice), and La Fontaine's quips.
   Each saying has:
     phrase   the French, as traced (accents are shown in the phrase box; the island uses plain letters)
     meaning  what it really means, in English (the right answer)
     alt      a plausible wrong meaning (the other choice)
     literal  word for word, for the explanation
     context  a few lines showing it in use: [French, English] pairs
   ========================================================================== */
(function () {
  const SS = (window.SS = window.SS || {});

  SS.FRENCH = [
    { Id: 'fr1', phrase: 'Il pleut des cordes', meaning: "It's pouring with rain", alt: "It's blowing a gale",
      literal: "It's raining ropes",
      context: [["Tu sors sans parapluie ? Il pleut des cordes !", "Going out without an umbrella? It's pouring!"],
                ["Aucun souci. Je suis déjà trempé.", "No problem. I'm already soaked."]] },
    { Id: 'fr2', phrase: 'Poser un lapin', meaning: 'To stand someone up', alt: 'To bring a small gift',
      literal: 'To put down a rabbit',
      context: [["Elle m'a posé un lapin au restaurant.", "She stood me up at the restaurant."],
                ["Au moins, tu as mangé son dessert.", "At least you ate her pudding."]] },
    { Id: 'fr3', phrase: 'Avoir le cafard', meaning: 'To feel down', alt: 'To have a guilty secret',
      literal: 'To have the cockroach',
      context: [["Pourquoi cette tête ?", "Why the long face?"],
                ["J'ai le cafard. C'est lundi, il pleut, et il n'y a plus de croissants.", "I'm feeling down. It's Monday, it's raining, and the croissants have run out."]] },
    { Id: 'fr4', phrase: 'Coûter les yeux de la tête', meaning: 'To cost a fortune', alt: 'To be very hard to see',
      literal: 'To cost the eyes from your head',
      context: [["Ce petit café à Paris m'a coûté les yeux de la tête.", "That little coffee in Paris cost me a fortune."],
                ["Mais la vue sur la Seine était gratuite !", "But the view of the Seine was free!"]] },
    { Id: 'fr5', phrase: 'Quand on parle du loup', meaning: 'Speak of the devil', alt: 'Trouble is on its way',
      literal: 'When you speak of the wolf',
      context: [["Paul est toujours en retard…", "Paul is always late…"],
                ["Tiens, quand on parle du loup ! Bonjour, Paul.", "Well, speak of the devil! Hello, Paul."]] },
    { Id: 'fr6', phrase: 'Les carottes sont cuites', meaning: "It's all over; nothing more can be done", alt: 'Dinner is ready',
      literal: 'The carrots are cooked',
      context: [["Il reste une minute et on perd trois à zéro.", "One minute left and we're losing three-nil."],
                ["Oui… les carottes sont cuites.", "Yes… it's all over."]] },
    { Id: 'fr7', phrase: 'Revenons à nos moutons', meaning: "Let's get back to the point", alt: "Let's go back home",
      literal: "Let's return to our sheep",
      context: [["…et c'est ainsi que mon oncle a acheté un chameau.", "…and that's how my uncle bought a camel."],
                ["Fascinant. Mais revenons à nos moutons : la réunion.", "Fascinating. But let's get back to the point: the meeting."]] },
    { Id: 'fr8', phrase: 'Tomber dans les pommes', meaning: 'To faint', alt: 'To fall in love',
      literal: 'To fall into the apples',
      context: [["Quand il a vu l'addition, il est tombé dans les pommes.", "When he saw the bill, he fainted."],
                ["Et le serveur a apporté de l'eau… payante.", "And the waiter brought water… at a price."]] },
    { Id: 'fr9', phrase: 'Avoir un poil dans la main', meaning: 'To be bone idle', alt: 'To be a lucky person',
      literal: 'To have a hair in your hand',
      context: [["Ton frère ne fait jamais la vaisselle.", "Your brother never does the washing-up."],
                ["Il a un poil dans la main, et il en est très fier.", "He's bone idle, and very proud of it."]] },
    { Id: 'fr10', phrase: "Petit à petit, l'oiseau fait son nid", meaning: 'Little by little, you get there', alt: 'Children grow up and leave home',
      literal: 'Little by little, the bird builds its nest',
      context: [["Je ne sais dire que « bonjour » et « croissant ».", "I can only say 'bonjour' and 'croissant'."],
                ["Petit à petit, l'oiseau fait son nid.", "Little by little, you'll get there."]] },
    { Id: 'fr11', phrase: "L'habit ne fait pas le moine", meaning: "Don't judge by appearances", alt: 'Dress for the job you want',
      literal: "The habit doesn't make the monk",
      context: [["Ce chef porte un costume très chic.", "That chef wears a very smart suit."],
                ["L'habit ne fait pas le moine : sa soupe est froide.", "Don't judge by appearances: his soup is cold."]] },
    { Id: 'fr12', phrase: 'Avoir la tête dans les nuages', meaning: 'To be daydreaming', alt: 'To be very proud of yourself',
      literal: 'To have your head in the clouds',
      context: [["Tu as mis le sel dans ton café.", "You've put salt in your coffee."],
                ["Pardon, j'avais la tête dans les nuages.", "Sorry, I was daydreaming."]] },
    { Id: 'fr13', phrase: 'Faire la grasse matinée', meaning: 'To have a lie-in', alt: 'To eat a large breakfast',
      literal: 'To do the fat morning',
      context: [["Il est midi ! Tu es encore au lit ?", "It's noon! Still in bed?"],
                ["C'est dimanche. Je fais la grasse matinée.", "It's Sunday. I'm having a lie-in."]] },
    { Id: 'fr14', phrase: 'Mettre son grain de sel', meaning: 'To butt in with your opinion', alt: 'To add the finishing touch',
      literal: 'To put in your grain of salt',
      context: [["Personne ne t'a demandé ton avis.", "Nobody asked for your opinion."],
                ["Je sais. J'aime bien mettre mon grain de sel.", "I know. I do like to butt in."]] },
    { Id: 'fr15', phrase: 'Raconter des salades', meaning: 'To tell tall stories', alt: 'To talk about healthy eating',
      literal: 'To tell salads',
      context: [["Mon chien a mangé mes devoirs.", "My dog ate my homework."],
                ["Tu n'as pas de chien. Arrête de raconter des salades.", "You haven't got a dog. Stop telling tall stories."]] },
    { Id: 'fr16', phrase: 'Avoir le coup de foudre', meaning: 'To fall in love at first sight', alt: 'To get a nasty shock',
      literal: 'To have the bolt of lightning',
      context: [["Comment as-tu rencontré ta femme ?", "How did you meet your wife?"],
                ["À la boulangerie. Coup de foudre devant les baguettes.", "At the baker's. Love at first sight by the baguettes."]] },
    { Id: 'fr17', phrase: 'Donner sa langue au chat', meaning: 'To give up guessing', alt: 'To keep a secret',
      literal: 'To give your tongue to the cat',
      context: [["Devine mon âge.", "Guess my age."],
                ["Trente ans ? Quarante ? Je donne ma langue au chat.", "Thirty? Forty? I give up."]] },
    { Id: 'fr18', phrase: 'Être dans la lune', meaning: 'To be absent-minded', alt: 'To be overjoyed',
      literal: 'To be in the moon',
      context: [["Tu as pris le bus dans le mauvais sens ?", "You took the bus the wrong way?"],
                ["Oui, j'étais dans la lune.", "Yes, I was miles away."]] },
    { Id: 'fr19', phrase: 'Qui vivra verra', meaning: 'Time will tell', alt: 'Live and let live',
      literal: 'Who lives will see',
      context: [["Tu penses que je vais gagner au loto ?", "Do you think I'll win the lottery?"],
                ["Qui vivra verra. Mais achète d'abord un billet.", "Time will tell. But buy a ticket first."]] },
    { Id: 'fr20', phrase: 'Il ne faut pas pousser mémé dans les orties', meaning: "Don't push your luck", alt: 'Be kind to your elders',
      literal: "You mustn't push granny into the nettles",
      context: [["Je peux avoir un troisième dessert ?", "Can I have a third pudding?"],
                ["Il ne faut pas pousser mémé dans les orties.", "Don't push your luck."]] }
  ];

  // La Fontaine's quips on finishing a line: shown, and spoken in a French voice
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
    'C’est pas terrible… but it is something.'
  ];
})();

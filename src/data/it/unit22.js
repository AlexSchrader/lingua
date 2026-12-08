// IT Unit 22 — Emozioni e stati d'animo (slot: feelings) — A2
// A1 (u14) gave stanco, contento, felice, triste; this unit adds the negative and
// strong moods as adjectives, the emotions as nouns, and what feelings make us do.
// arrabbiato / preoccupato / annoiato are carded as ADJECTIVES (sono arrabbiato),
// so arrabbiarsi / preoccuparsi / annoiarsi are not carded in A2 and are not used
// here. Adjective drills use a masculine singular noun; examples show agreement.
export const IT_UNIT22 = {
  id: "it-u22",
  lang: "it",
  title: "Emozioni e stati d'animo",
  order: 22,
  stage: "a2",
  lessons: [
    {
      id: "it-u22l1",
      unit: 22,
      lesson: 1,
      title: "Come ti senti?",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say how you feel beyond happy and sad — angry, worried, nervous, calm, bored, disappointed — and why.",
      items: [
        { id: "it-u22l1-arrabbiato", type: "vocab", front: "arrabbiato", reading: "arrabbiato", meaning: "angry", example: { jp: "Sono arrabbiata perché Marco è arrivato tardi.", en: "I'm angry because Marco arrived late." }, drill: { jp: "Il capo è molto arrabbiato.", en: "The boss is very angry." }, accept: ["mad", "cross", "furious"], hint: "\"ar-rab-BYA-to\" — hold the bb. Arrabbiato con = angry with. It agrees: arrabbiata, arrabbiati." },
        { id: "it-u22l1-preoccupato", type: "vocab", front: "preoccupato", reading: "preoccupato", meaning: "worried", example: { jp: "Mia madre è preoccupata perché non ho chiamato.", en: "My mother is worried because I didn't call." }, drill: { jp: "Il medico non è preoccupato.", en: "The doctor isn't worried." }, accept: ["anxious", "concerned", "troubled"], hint: "\"preh-ok-koo-PA-to\" — false friend: worried, not busy. Preoccupato per = worried about." },
        { id: "it-u22l1-nervoso", type: "vocab", front: "nervoso", reading: "nervoso", meaning: "nervous", example: { jp: "Sono nervoso perché domani comincio un lavoro nuovo.", en: "I'm nervous because tomorrow I start a new job." }, drill: { jp: "Oggi Paolo è molto nervoso.", en: "Paolo is very on edge today." }, accept: ["edgy", "tense", "irritable", "on edge"], hint: "\"ner-VO-zo\" — single s = z. Careful: it often means irritable, snappy — not just anxious." },
        { id: "it-u22l1-tranquillo", type: "vocab", front: "tranquillo", reading: "tranquillo", meaning: "calm", example: { jp: "Stai tranquillo, va tutto bene.", en: "Don't worry, everything's fine." }, drill: { jp: "Il paese è piccolo e tranquillo.", en: "The village is small and quiet." }, accept: ["quiet", "peaceful", "at ease"], hint: "\"tran-KWEEL-lo\" — qu is kw, hold the ll. Stai tranquillo! = Don't worry! For a person or a place." },
        { id: "it-u22l1-annoiato", type: "vocab", front: "annoiato", reading: "annoiato", meaning: "bored", example: { jp: "I ragazzi sono annoiati: la lezione è troppo lunga.", en: "The kids are bored: the lesson is too long." }, drill: { jp: "Oggi il bambino è annoiato.", en: "Today the child is bored." }, accept: ["fed up", "uninterested", "bored stiff"], hint: "\"an-no-YA-to\" — bored. Not noioso, which is boring: the lesson is boring, so I am annoiato." },
        { id: "it-u22l1-deluso", type: "vocab", front: "deluso", reading: "deluso", meaning: "disappointed", example: { jp: "Siamo delusi perché il museo è chiuso.", en: "We're disappointed because the museum is closed." }, drill: { jp: "Il cliente è molto deluso.", en: "The customer is very disappointed." }, accept: ["let down", "disillusioned", "dissatisfied"], hint: "\"deh-LOO-zo\" — false friend: NOT deluded. From deludere, to let down. Deluso da = disappointed in." },
      ],
    },
    {
      id: "it-u22l2",
      unit: 22,
      lesson: 2,
      title: "Paura e coraggio",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name an emotion as a thing — fear, courage, joy, anger, sadness, happiness — and say you are afraid of something.",
      items: [
        { id: "it-u22l2-lapaura", type: "vocab", front: "la paura", reading: "lapaura", meaning: "fear", example: { jp: "Ho paura dei cani grandi.", en: "I'm afraid of big dogs." }, drill: { jp: "La paura è normale prima dell'esame.", en: "Fear is normal before the exam." }, accept: ["fright", "dread", "being afraid"], hint: "\"pa-OO-ra\" — three syllables. Italian HAS fear: ho paura di = I'm afraid of. Feminine." },
        { id: "it-u22l2-ilcoraggio", type: "vocab", front: "il coraggio", reading: "ilcoraggio", meaning: "courage", example: { jp: "Non ho il coraggio di parlare con il capo.", en: "I don't have the courage to talk to the boss." }, drill: { jp: "Il coraggio di Anna è enorme.", en: "Anna's courage is enormous." }, accept: ["bravery", "nerve", "guts"], hint: "\"ko-RAD-jo\" — gg before i is a held j. Coraggio! on its own = Come on, you can do it! Masculine." },
        { id: "it-u22l2-lagioia", type: "vocab", front: "la gioia", reading: "lagioia", meaning: "joy", example: { jp: "Quando è nato mio figlio, è stata una gioia enorme.", en: "When my son was born, it was an enormous joy." }, drill: { jp: "La gioia dei bambini è bella.", en: "The children's joy is lovely." }, accept: ["delight", "gladness", "elation"], hint: "\"JO-ya\" — gi is a soft j, almost English joy. Also a term of endearment: gioia mia = my darling. Feminine." },
        { id: "it-u22l2-larabbia", type: "vocab", front: "la rabbia", reading: "larabbia", meaning: "anger", example: { jp: "Marco ha chiuso la porta con rabbia.", en: "Marco shut the door angrily." }, drill: { jp: "La rabbia non aiuta mai.", en: "Anger never helps." }, accept: ["rage", "fury", "wrath"], hint: "\"RAB-bya\" — hold the bb. Also the disease rabies. Che rabbia! = How infuriating!" },
        { id: "it-u22l2-latristezza", type: "vocab", front: "la tristezza", reading: "latristezza", meaning: "sadness", example: { jp: "C'è tristezza negli occhi di Luca.", en: "There's sadness in Luca's eyes." }, drill: { jp: "La tristezza è una cosa normale.", en: "Sadness is a normal thing." }, accept: ["sorrow", "unhappiness", "gloom"], hint: "\"tree-STET-tsa\" — triste + -ezza, the ending that turns an adjective into a noun (bello → bellezza). zz = ts. Feminine." },
        { id: "it-u22l2-lafelicita", type: "vocab", front: "la felicità", reading: "lafelicita", meaning: "happiness", example: { jp: "La felicità è stare insieme alla famiglia.", en: "Happiness is being together with your family." }, drill: { jp: "Il denaro non compra la felicità.", en: "Money doesn't buy happiness." }, accept: ["joyfulness", "bliss", "contentment"], hint: "\"feh-lee-chee-TA\" — stress on the final à, and like città it never changes in the plural. From felice: -ità = -ity." },
      ],
    },
    {
      id: "it-u22l3",
      unit: 22,
      lesson: 3,
      title: "Ridere e piangere",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what feelings make people do — love, hate, cry, laugh, smile, complain.",
      items: [
        { id: "it-u22l3-amare", type: "vocab", front: "amare", reading: "amare", meaning: "to love", example: { jp: "Amo mia moglie e i miei figli.", en: "I love my wife and my children." }, drill: { jp: "Non è difficile amare questa città.", en: "It isn't hard to love this city." }, accept: ["to adore", "to be in love with", "to cherish"], hint: "\"a-MA-reh\" — strong: ti amo is romantic love. For friends and family Italians say ti voglio bene; for things, mi piace." },
        { id: "it-u22l3-odiare", type: "vocab", front: "odiare", reading: "odiare", meaning: "to hate", example: { jp: "Odio la pioggia e il freddo.", en: "I hate rain and the cold." }, drill: { jp: "Non devi odiare nessuno.", en: "You mustn't hate anyone." }, accept: ["to detest", "to loathe", "can't stand"], hint: "\"o-DYA-reh\" — odio, odi, odia. L'odio = hatred. Odio + infinitive: odio alzarmi presto = I hate getting up early." },
        { id: "it-u22l3-piangere", type: "vocab", front: "piangere", reading: "piangere", meaning: "to cry", example: { jp: "Il bambino piange perché ha fame.", en: "The baby is crying because he's hungry." }, drill: { jp: "Non devi piangere per questo.", en: "You mustn't cry about this." }, accept: ["to weep", "to sob", "to shed tears"], hint: "\"PYAN-jeh-reh\" — stress on the first syllable. Irregular past: ho pianto." },
        { id: "it-u22l3-ridere", type: "vocab", front: "ridere", reading: "ridere", meaning: "to laugh", example: { jp: "Ridiamo sempre quando siamo insieme.", en: "We always laugh when we're together." }, drill: { jp: "Mi piace ridere con gli amici.", en: "I like laughing with my friends." }, accept: ["to giggle", "to chuckle", "to have a laugh"], hint: "\"REE-deh-reh\" — stress on the first syllable. Irregular past: ho riso. Ridere di = to laugh at." },
        { id: "it-u22l3-sorridere", type: "vocab", front: "sorridere", reading: "sorridere", meaning: "to smile", example: { jp: "La cameriera sorride a tutti i clienti.", en: "The waitress smiles at all the customers." }, drill: { jp: "È importante sorridere ai clienti.", en: "It's important to smile at customers." }, accept: ["to grin", "to beam", "to give a smile"], hint: "\"sor-REE-deh-reh\" — ridere with sor- in front, conjugated the same: ho sorriso. Il sorriso = the smile. You smile A someone." },
        { id: "it-u22l3-lamentarsi", type: "vocab", front: "lamentarsi", reading: "lamentarsi", meaning: "to complain", example: { jp: "Mio padre si lamenta sempre del tempo.", en: "My father always complains about the weather." }, drill: { jp: "Il cliente vuole lamentarsi con il capo.", en: "The customer wants to complain to the boss." }, accept: ["to moan", "to grumble", "to whine"], hint: "\"la-men-TAR-see\" — lamentarsi di = to complain about; con = to (a person). Reflexive: mi lamento, si lamenta." },
      ],
    },
    {
      id: "it-u22l4",
      unit: 22,
      lesson: 4,
      title: "Mi sono innamorato",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about strong feelings — falling in love, calming down, being excited, proud, jealous or frightened.",
      items: [
        { id: "it-u22l4-calmarsi", type: "vocab", front: "calmarsi", reading: "calmarsi", meaning: "to calm down", example: { jp: "Dopo un'ora il bambino si è calmato.", en: "After an hour the child calmed down." }, drill: { jp: "Marco deve calmarsi prima della riunione.", en: "Marco has to calm down before the meeting." }, accept: ["to settle down", "to cool down", "to compose oneself"], hint: "\"kal-MAR-see\" — Calmati! = Calm down! Past with essere: si è calmato/a." },
        { id: "it-u22l4-innamorarsi", type: "vocab", front: "innamorarsi", reading: "innamorarsi", meaning: "to fall in love", example: { jp: "Mi sono innamorato di Giulia in vacanza a Napoli.", en: "I fell in love with Giulia on holiday in Naples." }, drill: { jp: "È facile innamorarsi a Venezia.", en: "It's easy to fall in love in Venice." }, accept: ["to fall for", "to become infatuated", "to get a crush"], hint: "\"een-na-mo-RAR-see\" — innamorarsi DI someone: mi sono innamorata di lui. The state is the adjective: sono innamorato." },
        { id: "it-u22l4-emozionato", type: "vocab", front: "emozionato", reading: "emozionato", meaning: "excited", example: { jp: "Domani parto per Londra e sono molto emozionata.", en: "Tomorrow I leave for London and I'm really excited." }, drill: { jp: "Il bambino è molto emozionato.", en: "The child is very excited." }, accept: ["thrilled", "moved", "worked up"], hint: "\"eh-mo-tsyo-NA-to\" — excited AND moved, emotionally stirred. Avoid eccitato: in Italian it is sexual." },
        { id: "it-u22l4-orgoglioso", type: "vocab", front: "orgoglioso", reading: "orgoglioso", meaning: "proud", example: { jp: "Sono orgogliosa di mio figlio.", en: "I'm proud of my son." }, drill: { jp: "Il nonno è orgoglioso di Luca.", en: "Grandpa is proud of Luca." }, accept: ["full of pride", "pleased with oneself", "haughty"], hint: "\"or-gol-LYO-zo\" — gli is lly, single s = z. Orgoglioso di = proud of. L'orgoglio = pride." },
        { id: "it-u22l4-geloso", type: "vocab", front: "geloso", reading: "geloso", meaning: "jealous", example: { jp: "Marco è geloso quando Sara parla con altri ragazzi.", en: "Marco is jealous when Sara talks to other boys." }, drill: { jp: "Il fratello piccolo è geloso.", en: "The little brother is jealous." }, accept: ["envious", "possessive", "green with envy"], hint: "\"jeh-LO-zo\" — soft g, single s = z. Geloso di = jealous of. La gelosia = jealousy." },
        { id: "it-u22l4-spaventato", type: "vocab", front: "spaventato", reading: "spaventato", meaning: "frightened", example: { jp: "La bambina è spaventata e non vuole dormire da sola.", en: "The little girl is frightened and doesn't want to sleep alone." }, drill: { jp: "Il cane è molto spaventato.", en: "The dog is very frightened." }, accept: ["scared", "afraid", "terrified"], hint: "\"spa-ven-TA-to\" — from spaventare, to frighten. Spaventato da = frightened by something specific; ho paura is the general fear." },
      ],
    },
  ],
};

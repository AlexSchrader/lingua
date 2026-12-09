// FR Unit 51 — Où exactement ("Where exactly") — A2
// Strand D, coverage unit 5 of 11 (block 3). Slot: coverage-a2-5 (generic
// "Vocabulary 5 (A2)"); given a real theme so the four lessons cohere — the slot
// NUMBER is kept, only the name deviates. See unit48.js for the block-3 rules.
// Position and place. A1 already has sur / dans / devant / à gauche / à droite /
// loin / près; this unit finishes the set (behind, under, between, outside, in the
// middle) so a learner can put anything anywhere.
export const FR_UNIT51 = {
  id: "fr-u51",
  lang: "fr",
  title: "Où exactement",
  order: 51,
  stage: "a2",
  lessons: [
    {
      id: "fr-u51l1",
      unit: 51,
      lesson: 1,
      title: "Behind, under, between",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Place one thing relative to another: behind it, among several, between two, against it, beside it or opposite it.",
      items: [
        { id: "fr-u51l1-derriere", type: "vocab", front: "derrière", reading: "derriere", meaning: "behind", example: { jp: "Le jardin est derrière la maison.", en: "The garden is behind the house." }, accept: ["at the back of", "in back of", "round the back of"], drill: { jp: "Le garage est derrière l'immeuble", en: "The garage is behind the building" }, hint: "The opposite of devant, which you already know." },
        { id: "fr-u51l1-parmi", type: "vocab", front: "parmi", reading: "parmi", meaning: "among", example: { jp: "Il y a un livre parmi les papiers.", en: "There's a book among the papers." }, accept: ["amongst", "in the middle of", "amid"], drill: { jp: "Il y a un stylo parmi les livres", en: "There is a pen among the books" }, hint: "parmi picks one out of a whole group; entre is most often between two." },
        { id: "fr-u51l1-entre", type: "vocab", front: "entre", reading: "entre", meaning: "between", example: { jp: "La gare est entre l'école et le parc.", en: "The station is between the school and the park." }, accept: ["in between", "in the middle", "amid"], drill: { jp: "Je mange entre midi et deux heures", en: "I eat between noon and two o'clock" }, hint: "\"ONTR\" — nasal -en with the final -re a breath. For two things it needs et: entre l'école et le parc." },
        { id: "fr-u51l1-contre", type: "vocab", front: "contre", reading: "contre", meaning: "against", example: { jp: "Le vélo est contre le mur.", en: "The bike is against the wall." }, accept: ["up against", "leaning on", "touching"], drill: { jp: "La table est contre la fenêtre", en: "The table is against the window" }, hint: "contre means TOUCHING it. Merely nearby is à côté de, later in this lesson." },
        { id: "fr-u51l1-acotede", type: "vocab", front: "à côté de", reading: "acotede", meaning: "next to", example: { jp: "L'hôtel est à côté de la gare.", en: "The hotel is next to the station." }, accept: ["beside", "alongside", "by"], drill: { jp: "L'école est à côté de la boulangerie", en: "The school is next to the bakery" }, hint: "\"a ko-TAY duh\" — the ô is a plain \"oh\" and -té the closed \"ay\". Un côté is a side, so this is literally at the side of." },
        { id: "fr-u51l1-enfacede", type: "vocab", front: "en face de", reading: "enfacede", meaning: "opposite", example: { jp: "Ma chambre est en face de la mer.", en: "My bedroom is opposite the sea." }, accept: ["across from", "facing", "on the other side of"], drill: { jp: "Le parc est en face de l'école", en: "The park is opposite the school" }, hint: "Not \"in front of\" — that's devant. en face de means it's on the OTHER side, looking back at you." },
      ],
    },
    {
      id: "fr-u51l2",
      unit: 51,
      lesson: 2,
      title: "Outside, inside, up, down",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say which side or which level something is on: outside, inside, upstairs, downstairs, above or below.",
      items: [
        { id: "fr-u51l2-dehors", type: "vocab", front: "dehors", reading: "dehors", meaning: "outside", example: { jp: "Les enfants sont dehors.", en: "The children are outside." }, accept: ["out", "outdoors", "out of doors"], drill: { jp: "Les enfants jouent dehors le samedi", en: "The children play outside on Saturday" }, hint: "\"duh-OR\" — the h is silent and so is the final s. It is the adverb outside; the preposition for it is hors de." },
        { id: "fr-u51l2-dedans", type: "vocab", front: "dedans", reading: "dedans", meaning: "inside", example: { jp: "Il y a un stylo dedans.", en: "There's a pen inside." }, accept: ["in it", "indoors", "in there"], drill: { jp: "La clé est dedans", en: "The key is inside" }, hint: "dedans stands alone (\"inside\"); dans needs a noun after it (dans la boîte)." },
        { id: "fr-u51l2-enhaut", type: "vocab", front: "en haut", reading: "enhaut", meaning: "upstairs", example: { jp: "Ma chambre est en haut.", en: "My bedroom is upstairs." }, accept: ["up", "at the top", "on the upper floor"], drill: { jp: "La chambre des enfants est en haut", en: "The children's bedroom is upstairs" }, hint: "en haut / en bas are about the LEVEL of a building. au-dessus / en dessous compare two things directly." },
        { id: "fr-u51l2-enbas", type: "vocab", front: "en bas", reading: "enbas", meaning: "downstairs", example: { jp: "La cuisine est en bas.", en: "The kitchen is downstairs." }, accept: ["down", "at the bottom", "on the lower floor"], drill: { jp: "Le salon est en bas", en: "The living room is downstairs" }, hint: "\"on BAH\" — en is nasal and the s of bas is silent. Bas means low, the opposite of haut." },
        { id: "fr-u51l2-audessus", type: "vocab", front: "au-dessus", reading: "audessus", meaning: "above", example: { jp: "L'appartement au-dessus est vide.", en: "The flat above is empty." }, accept: ["over", "on top", "overhead"], drill: { jp: "L'étage au-dessus est très tranquille", en: "The floor above is very quiet" }, hint: "\"o duh-SEW\" — the final s is silent, and the ending is the tight French u. Keep the hyphen. Before a noun it takes de: au-dessus de la table." },
        { id: "fr-u51l2-endessous", type: "vocab", front: "en dessous", reading: "endessous", meaning: "below", example: { jp: "L'étage en dessous est fermé.", en: "The floor below is closed." }, accept: ["beneath", "one level down", "underneath"], drill: { jp: "L'appartement en dessous est vide", en: "The flat below is empty" }, hint: "\"on duh-SOO\" — the final s is silent here too, so what separates it from au-dessus in the ear is the VOWEL: dessous has the plain \"oo\", dessus the tight French u." },
      ],
    },
    {
      id: "fr-u51l3",
      unit: 51,
      lesson: 3,
      title: "Everywhere and nowhere",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about place without naming it: anywhere at all, elsewhere, somewhere, nowhere, around — or just over there.",
      items: [
        { id: "fr-u51l3-nimporteou", type: "vocab", front: "n'importe où", reading: "nimporteou", meaning: "anywhere at all", example: { jp: "Je vais n'importe où.", en: "I'll go anywhere at all." }, accept: ["anywhere", "wherever", "any place"], drill: { jp: "Je peux dormir n'importe où", en: "I can sleep anywhere at all" }, hint: "The place member of the n'importe family — n'importe qui, n'importe quoi, n'importe où." },
        { id: "fr-u51l3-ailleurs", type: "vocab", front: "ailleurs", reading: "ailleurs", meaning: "elsewhere", example: { jp: "Je vais ailleurs.", en: "I'm going elsewhere." }, accept: ["somewhere else", "another place", "some other place"], drill: { jp: "Il faut chercher ailleurs", en: "You have to look elsewhere" }, hint: "\"a-YUR\" — ill is the \"ee-y\" glide, eu before r is open, and the s is silent. D'ailleurs, as a filler, means besides." },
        { id: "fr-u51l3-quelquepart", type: "vocab", front: "quelque part", reading: "quelquepart", meaning: "somewhere", example: { jp: "Mes clés sont quelque part ici.", en: "My keys are somewhere here." }, accept: ["someplace", "some place", "in some spot"], drill: { jp: "Le chat dort quelque part dans la maison", en: "The cat is sleeping somewhere in the house" }, hint: "\"kel-kuh PAR\" — qu is a hard k and the t of part is silent. Literally some part." },
        { id: "fr-u51l3-nullepart", type: "vocab", front: "nulle part", reading: "nullepart", meaning: "nowhere", example: { jp: "Je ne vais nulle part.", en: "I'm not going anywhere." }, accept: ["not anywhere", "no place", "nowhere at all"], drill: { jp: "Je ne trouve mes clés nulle part", en: "I cannot find my keys anywhere" }, hint: "A negative like rien and personne: it keeps the ne and drops the pas — je ne vais nulle part." },
        { id: "fr-u51l3-autour", type: "vocab", front: "autour", reading: "autour", meaning: "around", example: { jp: "Il y a des arbres tout autour.", en: "There are trees all around." }, accept: ["round about", "all around", "on every side"], drill: { jp: "Les enfants courent autour du lac", en: "The children run around the lake" }, hint: "Natives reach for « tout autour » when it's on every side, and « autour de » before a noun: autour de la table." },
        { id: "fr-u51l3-labas", type: "vocab", front: "là-bas", reading: "labas", meaning: "over there", example: { jp: "Ma maison est là-bas.", en: "My house is over there." }, accept: ["over yonder", "down there", "there"], drill: { jp: "Le musée est là-bas", en: "The museum is over there" }, hint: "là is just \"there\"; là-bas is there but further off — pointing across the room or across the country." },
      ],
    },
    {
      id: "fr-u51l4",
      unit: 51,
      lesson: 4,
      title: "The corner and the middle",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name the part of a space you mean: the corner, the middle, the edge, the spot, the far end, the centre.",
      items: [
        { id: "fr-u51l4-lecoin", type: "vocab", front: "le coin", reading: "lecoin", meaning: "corner", example: { jp: "La lampe est dans le coin.", en: "The lamp is in the corner." }, accept: ["the corner", "nook", "a corner", "where two walls meet"], drill: { jp: "Le coin de la rue est sale", en: "The corner of the street is dirty" }, hint: "\"kwan\" — oi nasalised by the n, all in one syllable. Masculine: le coin. Du coin means local, from round here." },
        { id: "fr-u51l4-lemilieu", type: "vocab", front: "le milieu", reading: "lemilieu", meaning: "middle", example: { jp: "La lampe est au milieu de la table.", en: "The lamp is in the middle of the table." }, drill: { jp: "Le milieu du jardin est joli", en: "The middle of the garden is pretty" }, accept: ["the middle", "midpoint", "the centre point", "the center point"], hint: "au milieu de = in the middle of. That au is just à + le squeezed together. le milieu is a POSITION; le centre is the place itself (le centre de la ville)." },
        { id: "fr-u51l4-lebord", type: "vocab", front: "le bord", reading: "lebord", meaning: "edge", example: { jp: "Je marche au bord de la mer.", en: "I walk along the edge of the sea." }, drill: { jp: "La mer arrive sur le bord", en: "The sea comes up to the edge" }, accept: ["the edge", "side", "rim", "shore"], hint: "au bord de la mer is the everyday way to say \"at the seaside\"." },
        { id: "fr-u51l4-lendroit", type: "vocab", front: "l'endroit", reading: "lendroit", meaning: "place", example: { jp: "C'est un joli endroit.", en: "It's a pretty place." }, accept: ["the place", "spot", "location"], drill: { jp: "L'endroit est très tranquille", en: "The place is very quiet" }, hint: "\"on-DRWAH\" — nasal en, oi as \"wah\", silent t. Masculine, hidden by l': un endroit. À l'endroit also means the right way round." },
        { id: "fr-u51l4-lefond", type: "vocab", front: "le fond", reading: "lefond", meaning: "the far end", example: { jp: "La table est au fond.", en: "The table is at the far end." }, drill: { jp: "Le fond est très loin", en: "The far end is very far away" }, accept: ["the bottom", "the back", "rear"], hint: "au fond = at the far end of a room, or at the bottom of a bag. Nothing to do with le dos, the back you carry. The d is silent." },
        { id: "fr-u51l4-lecentre", type: "vocab", front: "le centre", reading: "lecentre", meaning: "centre", example: { jp: "Le centre de la ville est loin.", en: "The centre of the town is far." }, accept: ["center", "the centre", "the center", "the middle point"], drill: { jp: "Le centre est loin de la gare", en: "The centre is far from the station" }, hint: "\"SONTR\" — nasal -en, the c soft before e, and the -re a breath. Le centre is the place itself; le milieu is the position in the middle." },
      ],
    },
  ],
};

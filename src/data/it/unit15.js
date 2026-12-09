// IT Unit 15 — La casa (slot: vocabulary-1) — A1
// The home: rooms, furniture, the flat and its building, and the jobs done in it.
// Before this unit only la casa (u7), il bagno and il letto (u1) existed. Relies on
// u13's prepositions for where things are (sul tavolo, nel frigorifero, in cucina)
// and on u14's passato prossimo for a few examples (ho aperto, ho fatto la doccia).
// Every noun drill keeps the article whole (§5): no articulated preposition
// swallows the front. La parete (inside wall) and il piano (storey) are deferred.
export const IT_UNIT15 = {
  id: "it-u15",
  lang: "it",
  title: "La casa",
  order: 15,
  stage: "a1",
  lessons: [
    // Lesson 1: the rooms, and the door and window.
    {
      id: "it-u15l1",
      unit: 15,
      lesson: 1,
      title: "Le stanze",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the rooms of a home and say how many there are — la casa ha cinque stanze, mangiamo in cucina.",
      items: [
        { id: "it-u15l1-lastanza", type: "vocab", front: "la stanza", reading: "lastanza", meaning: "room", example: { jp: "La casa ha cinque stanze e due bagni.", en: "The house has five rooms and two bathrooms." }, drill: { jp: "La stanza è piccola.", en: "The room is small." }, accept: ["rooms", "chamber", "room in a house"], hint: "\"STAHN-tsa\" — z is ts. Any room of a home; a bedroom is la camera." },
        { id: "it-u15l1-lacamera", type: "vocab", front: "la camera", reading: "lacamera", meaning: "bedroom", example: { jp: "La camera è grande e ha due finestre.", en: "The bedroom is big and has two windows." }, drill: { jp: "La camera è pulita.", en: "The bedroom is clean." }, accept: ["bedrooms", "hotel room", "bedchamber"], hint: "\"KAH-meh-ra\" — stress on the FIRST syllable. False friend: a camera is la macchina fotografica. Camera da letto = bedroom; in a hotel it is simply your room." },
        { id: "it-u15l1-lacucina", type: "vocab", front: "la cucina", reading: "lacucina", meaning: "kitchen", example: { jp: "Mangiamo in cucina, non in soggiorno.", en: "We eat in the kitchen, not in the living room." }, drill: { jp: "Mi piace la cucina italiana.", en: "I like Italian cooking." }, accept: ["kitchens", "cooking", "cuisine"], hint: "\"koo-CHEE-na\" — ci is soft. The room AND the food: la cucina italiana. Rooms take in with no article: in cucina, in camera." },
        { id: "it-u15l1-ilsoggiorno", type: "vocab", front: "il soggiorno", reading: "ilsoggiorno", meaning: "living room", example: { jp: "Il soggiorno è grande e c'è un divano rosso.", en: "The living room is big and there's a red sofa." }, drill: { jp: "Il soggiorno è vicino alla cucina.", en: "The living room is next to the kitchen." }, accept: ["lounge", "sitting room", "family room"], hint: "\"soj-JOR-noh\" — gg is a held soft j. It also means a stay: un soggiorno a Roma." },
        { id: "it-u15l1-laporta", type: "vocab", front: "la porta", reading: "laporta", meaning: "door", example: { jp: "Puoi chiudere la porta, per favore?", en: "Can you close the door, please?" }, drill: { jp: "La porta è aperta.", en: "The door is open." }, accept: ["doors", "gate", "doorway"], hint: "\"POR-ta\" — feminine. Old city gates are porte too: Porta Romana." },
        { id: "it-u15l1-lafinestra", type: "vocab", front: "la finestra", reading: "lafinestra", meaning: "window", example: { jp: "Apri la finestra? Fa caldo.", en: "Will you open the window? It's hot." }, drill: { jp: "Ho aperto la finestra.", en: "I opened the window." }, accept: ["windows", "windowpane", "casement"], hint: "\"fee-NES-tra\" — stress on -nes-. Not a shop window: that is la vetrina." },
      ],
    },
    // Lesson 2: the furniture.
    {
      id: "it-u15l2",
      unit: 15,
      lesson: 2,
      title: "I mobili",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the furniture and say where it is — il pane è sul tavolo, il latte è nel frigorifero.",
      items: [
        { id: "it-u15l2-iltavolo", type: "vocab", front: "il tavolo", reading: "iltavolo", meaning: "table", example: { jp: "Il pane è sul tavolo.", en: "The bread is on the table." }, drill: { jp: "Metto il tavolo in cucina.", en: "I'm putting the table in the kitchen." }, accept: ["tables", "dining table", "kitchen table"], hint: "\"TAH-voh-loh\" — stress on the first syllable. La tavola is the table laid for a meal: a tavola! = dinner's ready!" },
        { id: "it-u15l2-lasedia", type: "vocab", front: "la sedia", reading: "lasedia", meaning: "chair", example: { jp: "In cucina ci sono un tavolo e quattro sedie.", en: "In the kitchen there's a table and four chairs." }, drill: { jp: "Prendi la sedia rossa.", en: "Take the red chair." }, accept: ["chairs", "seat", "dining chair"], hint: "\"SEH-dya\" — stress on the first syllable. Plural le sedie." },
        { id: "it-u15l2-ildivano", type: "vocab", front: "il divano", reading: "ildivano", meaning: "sofa", example: { jp: "La domenica il nonno dorme sul divano.", en: "On Sundays Grandpa sleeps on the sofa." }, drill: { jp: "Il divano è nuovo.", en: "The sofa is new." }, accept: ["couch", "settee", "divan"], hint: "\"dee-VAH-noh\" — stress in the middle. Masculine: il divano, i divani." },
        { id: "it-u15l2-larmadio", type: "vocab", front: "l'armadio", reading: "larmadio", meaning: "wardrobe", example: { jp: "La camera è piccola, ma l'armadio è enorme.", en: "The bedroom is small, but the wardrobe is huge." }, drill: { jp: "L'armadio è nella camera.", en: "The wardrobe is in the bedroom." }, accept: ["closet", "cupboard", "cabinet"], hint: "\"lar-MAH-dyo\" — Masculine: un armadio. Any tall cupboard with doors, for clothes or anything else." },
        { id: "it-u15l2-lalampada", type: "vocab", front: "la lampada", reading: "lalampada", meaning: "lamp", example: { jp: "C'è una lampada vicino al divano.", en: "There's a lamp next to the sofa." }, drill: { jp: "La lampada è sul tavolo.", en: "The lamp is on the table." }, accept: ["lamps", "table lamp", "reading lamp"], hint: "\"LAHM-pah-da\" — three syllables, stress on the first. Feminine." },
        { id: "it-u15l2-ilfrigorifero", type: "vocab", front: "il frigorifero", reading: "ilfrigorifero", meaning: "fridge", example: { jp: "Il latte è nel frigorifero, vicino al formaggio.", en: "The milk is in the fridge, next to the cheese." }, drill: { jp: "Il frigorifero è vuoto.", en: "The fridge is empty." }, accept: ["refrigerator", "icebox", "fridges"], hint: "\"free-goh-REE-feh-roh\" — stress on -ri-. Everyone says il frigo for short." },
      ],
    },
    // Lesson 3: the flat and its building.
    {
      id: "it-u15l3",
      unit: 15,
      lesson: 3,
      title: "L'appartamento",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Describe a flat and its building — the garden, the walls, the stairs and the lift — and ask for the key.",
      items: [
        { id: "it-u15l3-lappartamento", type: "vocab", front: "l'appartamento", reading: "lappartamento", meaning: "apartment", example: { jp: "Abitiamo in un appartamento piccolo ma molto bello.", en: "We live in a small but very beautiful flat." }, drill: { jp: "L'appartamento è molto caro.", en: "The flat is very expensive." }, accept: ["flat", "apartments", "condo"], hint: "\"lap-par-ta-MEN-toh\" — double pp, stress on -men-. Masculine: un appartamento. Italians call it casa too: torno a casa." },
        { id: "it-u15l3-ilgiardino", type: "vocab", front: "il giardino", reading: "ilgiardino", meaning: "garden", example: { jp: "D'estate mangiamo in giardino.", en: "In summer we eat in the garden." }, drill: { jp: "Il giardino è molto grande.", en: "The garden is very big." }, accept: ["yard", "backyard", "gardens"], hint: "\"jar-DEE-noh\" — gi is a soft j. Masculine. Public gardens are a park: i giardini pubblici." },
        { id: "it-u15l3-lachiave", type: "vocab", front: "la chiave", reading: "lachiave", meaning: "key", example: { jp: "Non trovo la chiave di casa!", en: "I can't find the house key!" }, drill: { jp: "Marco ha la chiave.", en: "Marco has the key." }, accept: ["keys", "door key", "house key"], hint: "\"KYAH-veh\" — ch is k. Feminine despite the -e; plural le chiavi. Chiudere a chiave = to lock." },
        { id: "it-u15l3-ilmuro", type: "vocab", front: "il muro", reading: "ilmuro", meaning: "wall", example: { jp: "C'è un orologio sul muro.", en: "There's a clock on the wall." }, drill: { jp: "Il muro è molto alto.", en: "The wall is very high." }, accept: ["walls", "outer wall", "stone wall"], hint: "\"MOO-roh\" — a city's walls change gender: le mura di Roma. The inside wall of a room is usually la parete." },
        { id: "it-u15l3-lascala", type: "vocab", front: "la scala", reading: "lascala", meaning: "staircase", example: { jp: "Non c'è l'ascensore, dobbiamo prendere le scale.", en: "There's no lift, we have to take the stairs." }, drill: { jp: "La scala è molto lunga.", en: "The staircase is very long." }, accept: ["stairs", "ladder", "steps"], hint: "\"SKAH-la\" — sc before a is sk. Le scale (plural) = the stairs; una scala can also be a ladder." },
        { id: "it-u15l3-lascensore", type: "vocab", front: "l'ascensore", reading: "lascensore", meaning: "lift", example: { jp: "Prendiamo l'ascensore o le scale?", en: "Shall we take the lift or the stairs?" }, drill: { jp: "Qui non c'è l'ascensore.", en: "There's no lift here." }, accept: ["elevator", "lifts", "elevators"], hint: "\"lah-shen-SOH-reh\" — sce is sh. Masculine despite the -e: un ascensore." },
      ],
    },
    // Lesson 4: jobs in the home, and the light, shower and floor they involve.
    {
      id: "it-u15l4",
      unit: 15,
      lesson: 4,
      title: "Le faccende",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about everyday jobs at home — cooking, washing, putting things away — and say what you did: ho fatto la doccia.",
      items: [
        { id: "it-u15l4-cucinare", type: "vocab", front: "cucinare", reading: "cucinare", meaning: "to cook", example: { jp: "Oggi cucina Marco: ha fatto la pizza.", en: "Marco is cooking today: he's made pizza." }, drill: { jp: "Mi piace cucinare per gli amici.", en: "I like cooking for friends." }, accept: ["cooking", "to prepare food", "to do the cooking"], hint: "\"koo-chee-NAH-reh\" — ci is soft. A regular -are verb: cucino, cucini, cucina — and la cucina is the kitchen too." },
        { id: "it-u15l4-lavare", type: "vocab", front: "lavare", reading: "lavare", meaning: "to wash", example: { jp: "Lavo la frutta e la verdura.", en: "I wash the fruit and vegetables." }, drill: { jp: "Devo lavare il pavimento.", en: "I have to wash the floor." }, accept: ["washing", "to clean", "to rinse"], hint: "\"lah-VAH-reh\" — a regular -are verb. Washing yourself is lavarsi: mi lavo le mani (I wash my hands — no \"my\")." },
        { id: "it-u15l4-mettere", type: "vocab", front: "mettere", reading: "mettere", meaning: "to put", example: { jp: "Ho messo la chiave sul tavolo.", en: "I put the key on the table." }, drill: { jp: "Puoi mettere la chiave qui.", en: "You can put the key here." }, accept: ["to place", "to set", "putting"], hint: "\"MET-teh-reh\" — stress on the first syllable, held tt. Irregular past: ho messo. Mettersi = to put on (clothes)." },
        { id: "it-u15l4-laluce", type: "vocab", front: "la luce", reading: "laluce", meaning: "light", example: { jp: "In questa stanza c'è molta luce.", en: "There's a lot of light in this room." }, drill: { jp: "La luce è molto forte.", en: "The light is very strong." }, accept: ["lights", "electricity", "daylight"], hint: "\"LOO-cheh\" — ce is soft. Feminine despite the -e: la luce, le luci. Also the power supply: la bolletta della luce = the electricity bill." },
        { id: "it-u15l4-ladoccia", type: "vocab", front: "la doccia", reading: "ladoccia", meaning: "shower", example: { jp: "Ho fatto la doccia e sono uscito.", en: "I had a shower and went out." }, drill: { jp: "La doccia è fredda.", en: "The shower is cold." }, accept: ["showers", "shower stall", "shower room"], hint: "\"DOHT-cha\" — cc before i is a held ch. You don't take a shower, you make one: fare la doccia." },
        { id: "it-u15l4-ilpavimento", type: "vocab", front: "il pavimento", reading: "ilpavimento", meaning: "floor", example: { jp: "Il pavimento della cucina è bianco e nero.", en: "The kitchen floor is black and white." }, drill: { jp: "Il pavimento è sporco.", en: "The floor is dirty." }, accept: ["floors", "flooring", "ground"], hint: "\"pah-vee-MEN-toh\" — false friend: not the pavement (il marciapiede). The floor you walk on; a floor of a building is un piano." },
      ],
    },
  ],
};

// IT Unit 7 — In città (slot: places) — A1
// Places in town (street, shops, station, school, hospital, park), asking where
// something is (dove / dov'è, c'è), near and far, and simple directions.
// Relies on u1–u6: è, e, la città, la piazza, scusi, mi piace, volere, abitare,
// lavorare, studiare, mangiare, prendere, the family and food nouns.
// Deferred: the simple prepositions (a, in, di, da, per, con) and their fused forms
// are u13 — so no "vado al museo" yet; a destra / a sinistra are carded as formulas.
// ci sono (there are) is u12; this unit uses c'è only.
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT7 = {
  id: "it-u7",
  lang: "it",
  title: "In città",
  order: 7,
  stage: "a1",
  lessons: [
    {
      id: "it-u7l1",
      unit: 7,
      lesson: 1,
      title: "La strada e i negozi",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the buildings on a street — house, shop, station, museum, bank — and say what each one is like.",
      items: [
        { id: "it-u7l1-lastrada", type: "vocab", front: "la strada", reading: "lastrada", meaning: "street", example: { jp: "La strada è moderna e la piazza è antica.", en: "The street is modern and the square is old." }, drill: { jp: "Mi piace la strada", en: "I like the street" }, accept: ["road", "way", "lane"], hint: "\"STRAH-da\" — roll the r after st. Feminine. It also means the way to somewhere: la strada per Roma." },
        { id: "it-u7l1-lacasa", type: "vocab", front: "la casa", reading: "lacasa", meaning: "house", example: { jp: "La casa è antica e il bagno è moderno.", en: "The house is old and the bathroom is modern." }, drill: { jp: "La casa è perfetta", en: "The house is perfect" }, accept: ["home", "household", "dwelling"], hint: "\"KAH-za\" — one s between vowels sounds like z in the north. Without the article it means home: a casa = at home." },
        { id: "it-u7l1-ilnegozio", type: "vocab", front: "il negozio", reading: "ilnegozio", meaning: "shop", example: { jp: "Il negozio è famoso: il gelato è delizioso!", en: "The shop is famous: the ice cream is delicious!" }, drill: { jp: "Il negozio è moderno", en: "The shop is modern" }, accept: ["store", "boutique", "retail shop"], hint: "\"neh-GOHT-tsyo\" — z is a ts sound. Masculine; plural i negozi." },
        { id: "it-u7l1-lastazione", type: "vocab", front: "la stazione", reading: "lastazione", meaning: "station", example: { jp: "Scusi, dov'è la stazione?", en: "Excuse me, where is the station?" }, drill: { jp: "La stazione è centrale", en: "The station is central" }, accept: ["train station", "railway station", "railroad station"], hint: "\"stat-TSYOH-neh\" — words in -zione are feminine, like English -tion words: la stazione, la lezione." },
        { id: "it-u7l1-ilmuseo", type: "vocab", front: "il museo", reading: "ilmuseo", meaning: "museum", example: { jp: "Il museo è famoso e interessante.", en: "The museum is famous and interesting." }, drill: { jp: "Il museo è enorme", en: "The museum is enormous" }, accept: ["gallery", "art gallery", "museums"], hint: "\"moo-ZEH-oh\" — stress on ZE, not on MU. Masculine; plural i musei." },
        { id: "it-u7l1-labanca", type: "vocab", front: "la banca", reading: "labanca", meaning: "bank", example: { jp: "La banca è moderna e il museo è antico.", en: "The bank is modern and the museum is old." }, drill: { jp: "Dov'è la banca", en: "Where is the bank?" }, accept: ["bank branch", "savings bank", "banks"], hint: "\"BAHN-ka\" — hard c. Plural le banche: the h keeps the k sound. Only the money kind: a river bank is la riva." },
      ],
    },
    {
      id: "it-u7l2",
      unit: 7,
      lesson: 2,
      title: "Dov'è?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask where a place is, ask whether there is one nearby, and say whether it is near or far.",
      items: [
        { id: "it-u7l2-andare", type: "vocab", front: "andare", reading: "andare", meaning: "to go", example: { jp: "Andiamo! Il ristorante è vicino.", en: "Let's go! The restaurant is near." }, drill: { jp: "Dove vuoi andare", en: "Where do you want to go?" }, accept: ["going", "head", "get going"], hint: "\"ahn-DAH-reh\" — wildly irregular: vado, vai, va, andiamo, andate, vanno. Va bene is literally \"it goes well\"." },
        { id: "it-u7l2-ce", type: "vocab", front: "c'è", reading: "ce", meaning: "there is", example: { jp: "Scusi, c'è un bar vicino?", en: "Excuse me, is there a bar nearby?" }, drill: { jp: "C'è un museo famoso", en: "There is a famous museum" }, accept: ["there's", "is there", "there exists"], hint: "\"CHEH\" — ci + è squeezed into one word. As a question, c'è? asks \"is there…?\". For more than one thing: ci sono." },
        { id: "it-u7l2-dove", type: "vocab", front: "dove", reading: "dove", meaning: "where", example: { jp: "Scusi, dov'è il museo?", en: "Excuse me, where is the museum?" }, drill: { jp: "Dove lavora la signora", en: "Where does the lady work?" }, accept: ["whereabouts", "in what place", "in which place"], hint: "\"DOH-veh\" — before è it drops its e: dov'è? (where is…?). Not to be confused with dove the bird." },
        { id: "it-u7l2-vicino", type: "vocab", front: "vicino", reading: "vicino", meaning: "near", example: { jp: "Il bar è vicino: andiamo!", en: "The bar is near: let's go!" }, drill: { jp: "Il museo è vicino", en: "The museum is near" }, accept: ["nearby", "close", "close by"], hint: "\"vee-CHEE-no\" — ci is chee. It agrees: la banca è vicina. As a noun, il vicino is the neighbour." },
        { id: "it-u7l2-lontano", type: "vocab", front: "lontano", reading: "lontano", meaning: "far", example: { jp: "L'hotel è lontano e la stazione è vicina.", en: "The hotel is far and the station is near." }, drill: { jp: "Il ristorante è lontano", en: "The restaurant is far" }, accept: ["far away", "distant", "a long way"], hint: "\"lon-TAH-no\" — agrees: la città è lontana. The opposite of vicino." },
        { id: "it-u7l2-ilristorante", type: "vocab", front: "il ristorante", reading: "ilristorante", meaning: "restaurant", example: { jp: "Il ristorante è famoso e il pesce è delizioso.", en: "The restaurant is famous and the fish is delicious." }, drill: { jp: "Mi piace il ristorante", en: "I like the restaurant" }, accept: ["eatery", "place to eat", "diner"], hint: "\"ree-sto-RAHN-teh\" — ri-, not re-. Masculine despite the -e. A trattoria is the cheaper, family-run kind." },
      ],
    },
    {
      id: "it-u7l3",
      unit: 7,
      lesson: 3,
      title: "Scuola, ufficio, ospedale",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the places where people study, work, shop and relax: school, office, hospital, market, supermarket, park.",
      items: [
        { id: "it-u7l3-lascuola", type: "vocab", front: "la scuola", reading: "lascuola", meaning: "school", example: { jp: "Luca studia e la scuola è vicina.", en: "Luca studies and the school is near." }, drill: { jp: "La scuola è lontana", en: "The school is far" }, accept: ["schools", "schoolhouse", "academy"], hint: "\"SKWOH-la\" — sc before u is sk, never sh. Feminine." },
        { id: "it-u7l3-lospedale", type: "vocab", front: "l'ospedale", reading: "lospedale", meaning: "hospital", example: { jp: "L'ospedale è moderno e la stazione è vicina.", en: "The hospital is modern and the station is near." }, drill: { jp: "L'ospedale è lontano", en: "The hospital is far" }, accept: ["hospitals", "clinic", "infirmary"], hint: "\"oss-peh-DAH-leh\" — one s, stress on DA. Masculine: un ospedale." },
        { id: "it-u7l3-ilmercato", type: "vocab", front: "il mercato", reading: "ilmercato", meaning: "market", example: { jp: "Il mercato è tipico: frutta, verdura e formaggio.", en: "The market is typical: fruit, vegetables and cheese." }, drill: { jp: "Il mercato è enorme", en: "The market is enormous" }, accept: ["marketplace", "street market", "open-air market"], hint: "\"mer-KAH-toh\" — hard c. Plural i mercati. Most towns hold one every week in the piazza." },
        { id: "it-u7l3-ilsupermercato", type: "vocab", front: "il supermercato", reading: "ilsupermercato", meaning: "supermarket", example: { jp: "Il supermercato è vicino: prendo il pane e il latte.", en: "The supermarket is near: I'll get the bread and the milk." }, drill: { jp: "Mi piace il supermercato", en: "I like the supermarket" }, accept: ["grocery store", "grocery", "supermarkets"], hint: "\"soo-per-mer-KAH-toh\" — super + mercato, stress on KA. Often shortened to il super." },
        { id: "it-u7l3-lufficio", type: "vocab", front: "l'ufficio", reading: "lufficio", meaning: "office", example: { jp: "Paolo lavora e l'ufficio è vicino.", en: "Paolo works and the office is near." }, drill: { jp: "L'ufficio è centrale", en: "The office is central" }, accept: ["workplace", "bureau", "offices"], hint: "\"oof-FEE-cho\" — cio is cho, the i is silent. Masculine: un ufficio." },
        { id: "it-u7l3-ilparco", type: "vocab", front: "il parco", reading: "ilparco", meaning: "park", example: { jp: "Il cane vuole andare: il parco è vicino!", en: "The dog wants to go: the park is near!" }, drill: { jp: "Il parco è enorme", en: "The park is enormous" }, accept: ["public garden", "gardens", "green space"], hint: "\"PAR-ko\" — roll the r. Plural i parchi: the h keeps the k sound." },
      ],
    },
    {
      id: "it-u7l4",
      unit: 7,
      lesson: 4,
      title: "A destra, a sinistra",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Give and follow simple directions: turn right or left, go straight on, cross the bridge and find the place.",
      items: [
        { id: "it-u7l4-adestra", type: "vocab", front: "a destra", reading: "adestra", meaning: "on the right", example: { jp: "Giri a destra e c'è una banca.", en: "Turn right and there's a bank." }, drill: { jp: "La stazione è a destra", en: "The station is on the right" }, accept: ["right", "to the right", "on the right side"], hint: "\"ah DESS-tra\" — la destra is the right-hand side; a turns it into a direction. Giri a destra = turn right." },
        { id: "it-u7l4-asinistra", type: "vocab", front: "a sinistra", reading: "asinistra", meaning: "on the left", example: { jp: "Il museo è a sinistra e la chiesa è a destra.", en: "The museum is on the left and the church is on the right." }, drill: { jp: "L'ospedale è a sinistra", en: "The hospital is on the left" }, accept: ["left", "to the left", "on the left side"], hint: "\"ah see-NEE-stra\" — stress on NI. In politics, la sinistra is the Left." },
        { id: "it-u7l4-dritto", type: "vocab", front: "dritto", reading: "dritto", meaning: "straight on", example: { jp: "Vada dritto e la stazione è a sinistra.", en: "Go straight on and the station is on the left." }, drill: { jp: "Vai dritto e trovi la banca", en: "Go straight on and you'll find the bank" }, accept: ["straight ahead", "straight", "dead ahead"], hint: "\"DREET-toh\" — hold the tt. Also spelled diritto. Sempre dritto = keep going straight." },
        { id: "it-u7l4-girare", type: "vocab", front: "girare", reading: "girare", meaning: "to turn", example: { jp: "Giri a destra e il museo è vicino.", en: "Turn right and the museum is near." }, drill: { jp: "Mi piace girare la città", en: "I like wandering around the city" }, accept: ["turn", "make a turn", "go around"], hint: "\"jee-RAH-reh\" — gi is jee. It also means to wander round: girare la città. Il giro = the tour, as in the Giro d'Italia." },
        { id: "it-u7l4-trovare", type: "vocab", front: "trovare", reading: "trovare", meaning: "to find", example: { jp: "Scusi, dove trovo un taxi?", en: "Excuse me, where do I find a taxi?" }, drill: { jp: "Voglio trovare un ristorante", en: "I want to find a restaurant" }, accept: ["find", "locate", "come across"], hint: "\"tro-VAH-reh\" — regular -are: trovo, trovi, trova. With andare a it means to visit: andare a trovare la nonna = to go and see grandma." },
        { id: "it-u7l4-ilponte", type: "vocab", front: "il ponte", reading: "ilponte", meaning: "bridge", example: { jp: "Vai dritto: il ponte è a destra.", en: "Go straight on: the bridge is on the right." }, drill: { jp: "Il ponte è romantico", en: "The bridge is romantic" }, accept: ["bridges", "footbridge", "overpass"], hint: "\"PON-teh\" — masculine despite the -e. Venice has over 400 of them." },
      ],
    },
  ],
};

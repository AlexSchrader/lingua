// IT Unit 40 — In cucina (slot: coverage) — A2
// Coverage: the kitchen — what you eat with, what you do at the stove, the
// store-cupboard basics, and fruit and vegetables at the market. Builds on u6 food
// (il pane, l'acqua, il formaggio, la verdura) and u15 (la cucina, cucinare, il
// frigorifero). Examples mix present, passato prossimo and imperfetto (u38);
// recipe steps use the tu imperative (aggiungi, mescola) as set phrases.
// FREE: la pasta
export const IT_UNIT40 = {
  id: "it-u40",
  lang: "it",
  title: "In cucina",
  order: 40,
  stage: "a2",
  lessons: [
    // Lesson 1: cutlery, crockery and the pan on the stove.
    {
      id: "it-u40l1",
      unit: 40,
      lesson: 1,
      title: "Le posate",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Lay the table and ask for what you need — knife, fork, spoon, plate, glass — and name the pan on the stove.",
      items: [
        { id: "it-u40l1-ilcoltello", type: "vocab", front: "il coltello", reading: "ilcoltello", meaning: "knife", example: { jp: "Mi passi il coltello? Devo tagliare il pane.", en: "Can you pass me the knife? I need to cut the bread." }, drill: { jp: "Il coltello è sul tavolo.", en: "The knife is on the table." }, accept: ["blade", "kitchen knife", "knives"], hint: "\"kol-TEL-loh\" — hold the ll. Masculine; plural i coltelli." },
        { id: "it-u40l1-laforchetta", type: "vocab", front: "la forchetta", reading: "laforchetta", meaning: "fork", example: { jp: "In Italia la pasta si mangia con la forchetta, senza il cucchiaio.", en: "In Italy pasta is eaten with a fork, without a spoon." }, drill: { jp: "Qui manca la forchetta.", en: "There's no fork here." }, accept: ["forks", "table fork", "dinner fork"], hint: "\"for-KET-ta\" — ch is a hard k. Feminine. A little forca, a pitchfork." },
        { id: "it-u40l1-ilcucchiaio", type: "vocab", front: "il cucchiaio", reading: "ilcucchiaio", meaning: "spoon", example: { jp: "Aggiungi un cucchiaio di zucchero e mescola bene.", en: "Add a spoonful of sugar and stir well." }, drill: { jp: "Il cucchiaio è sporco.", en: "The spoon is dirty." }, accept: ["spoonful", "tablespoon", "soup spoon"], hint: "\"kook-KYAH-yo\" — cch is a held k. Plural i cucchiai. A teaspoon is il cucchiaino." },
        { id: "it-u40l1-ilpiatto", type: "vocab", front: "il piatto", reading: "ilpiatto", meaning: "plate", example: { jp: "Ho lavato i piatti mentre tu cucinavi.", en: "I washed the dishes while you were cooking." }, drill: { jp: "Il piatto è vuoto.", en: "The plate is empty." }, accept: ["dish", "course", "plates"], hint: "\"PYAHT-toh\" — hold the tt. Also a dish on the menu: il primo piatto = the first course." },
        { id: "it-u40l1-ilbicchiere", type: "vocab", front: "il bicchiere", reading: "ilbicchiere", meaning: "drinking glass", example: { jp: "Vorrei un bicchiere d'acqua, per favore.", en: "I'd like a glass of water, please." }, drill: { jp: "Il bicchiere è pieno.", en: "The glass is full." }, accept: ["glass", "tumbler", "glassful"], hint: "\"beek-KYEH-reh\" — ch is k. The glass you drink from; glass the material is il vetro. Masculine, plural i bicchieri." },
        { id: "it-u40l1-lapentola", type: "vocab", front: "la pentola", reading: "lapentola", meaning: "saucepan", example: { jp: "Metti la pentola sul fuoco: l'acqua deve bollire.", en: "Put the pan on the heat: the water has to boil." }, drill: { jp: "La pentola è molto grande.", en: "The pan is very big." }, accept: ["pot", "pan", "cooking pot"], hint: "\"PEN-toh-la\" — stress on the FIRST syllable. Feminine. A frying pan is la padella." },
      ],
    },
    // Lesson 2: what you do at the stove.
    {
      id: "it-u40l2",
      unit: 40,
      lesson: 2,
      title: "Si cucina",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Follow and give simple cooking steps — cut, boil, fry, stir, add, taste.",
      items: [
        { id: "it-u40l2-tagliare", type: "vocab", front: "tagliare", reading: "tagliare", meaning: "to cut", example: { jp: "Prima taglio le cipolle, poi le metto nella pentola.", en: "First I cut the onions, then I put them in the pan." }, drill: { jp: "Devi tagliare il pane.", en: "You have to cut the bread." }, accept: ["to chop", "to slice", "to trim"], hint: "\"ta-LYAH-reh\" — gli = lly. Tagliarsi i capelli = to get a haircut. La taglia (size) comes from it." },
        { id: "it-u40l2-bollire", type: "vocab", front: "bollire", reading: "bollire", meaning: "to boil", example: { jp: "Quando l'acqua bolle, aggiungi il sale e la pasta.", en: "When the water boils, add the salt and the pasta." }, drill: { jp: "L'acqua deve bollire.", en: "The water has to boil." }, accept: ["to bring to the boil", "to simmer", "boiling"], hint: "\"bol-LEE-reh\" — hold the ll; no -isc-: bolle, bollono. Bollito = boiled." },
        { id: "it-u40l2-friggere", type: "vocab", front: "friggere", reading: "friggere", meaning: "to fry", example: { jp: "Mia nonna friggeva le patate nell'olio.", en: "My grandmother used to fry potatoes in oil." }, drill: { jp: "Non devi friggere il pesce.", en: "You mustn't fry the fish." }, accept: ["to deep-fry", "to pan-fry", "frying"], hint: "\"FREED-jeh-reh\" — stress on FREE, hold the gg. Past participle fritto: le patate fritte = chips, fries." },
        { id: "it-u40l2-mescolare", type: "vocab", front: "mescolare", reading: "mescolare", meaning: "to stir", example: { jp: "Mescola la farina con lo zucchero e poi aggiungi il latte.", en: "Mix the flour with the sugar and then add the milk." }, drill: { jp: "Devi mescolare ogni minuto.", en: "You have to stir every minute." }, accept: ["to mix", "to blend", "to stir in"], hint: "\"mes-ko-LAH-reh\" — but the present stresses the first syllable: MES-ko-lo. To stir or to mix." },
        { id: "it-u40l2-aggiungere", type: "vocab", front: "aggiungere", reading: "aggiungere", meaning: "to add", example: { jp: "Ho aggiunto troppo sale e adesso non si può mangiare.", en: "I added too much salt and now it's inedible." }, drill: { jp: "Devi aggiungere un po' d'acqua.", en: "You need to add a little water." }, accept: ["to put in", "to throw in", "to add in"], hint: "\"ad-JOON-jeh-reh\" — hold the gg. Past participle aggiunto. In talk too: aggiungo una cosa = let me add one thing." },
        { id: "it-u40l2-assaggiare", type: "vocab", front: "assaggiare", reading: "assaggiare", meaning: "to taste", example: { jp: "Assaggia questo formaggio: è buonissimo!", en: "Taste this cheese: it's delicious!" }, drill: { jp: "Voglio assaggiare il vino rosso.", en: "I want to taste the red wine." }, accept: ["to try", "to sample", "to have a taste"], hint: "\"as-sad-JAH-reh\" — you taste food on purpose. Food that tastes OF something uses sapere di: sa di limone. Un assaggio = a taste." },
      ],
    },
    // Lesson 3: the store-cupboard basics.
    {
      id: "it-u40l3",
      unit: 40,
      lesson: 3,
      title: "Gli ingredienti",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name the basics a recipe asks for — salt, sugar, oil, butter, flour, rice — and say what has run out.",
      items: [
        { id: "it-u40l3-ilsale", type: "vocab", front: "il sale", reading: "ilsale", meaning: "salt", example: { jp: "Il sale è finito: devo comprarlo al supermercato.", en: "We're out of salt: I have to buy some at the supermarket." }, drill: { jp: "Mi passi il sale.", en: "Can you pass me the salt." }, accept: ["table salt", "sea salt", "salts"], hint: "\"SAH-leh\" — masculine. Not the English \"sale\" (that is i saldi). Salato = salty." },
        { id: "it-u40l3-lozucchero", type: "vocab", front: "lo zucchero", reading: "lozucchero", meaning: "sugar", example: { jp: "Prendo il caffè senza zucchero, grazie.", en: "I take my coffee without sugar, thanks." }, drill: { jp: "Lo zucchero è finito.", en: "The sugar has run out." }, accept: ["white sugar", "cane sugar", "sugars"], hint: "\"TSOOK-keh-ro\" — stress on the FIRST syllable; z takes lo. Hold the cch." },
        { id: "it-u40l3-lolio", type: "vocab", front: "l'olio", reading: "lolio", meaning: "oil", example: { jp: "In cucina mia nonna usava sempre l'olio, mai il burro.", en: "In the kitchen my grandmother always used oil, never butter." }, drill: { jp: "L'olio è molto buono.", en: "The oil is very good." }, accept: ["olive oil", "cooking oil", "oils"], hint: "\"OH-lyo\" — li before a vowel is a soft ly. Masculine: un olio. L'olio d'oliva = olive oil." },
        { id: "it-u40l3-ilburro", type: "vocab", front: "il burro", reading: "ilburro", meaning: "butter", example: { jp: "A colazione mangio il pane con il burro.", en: "For breakfast I have bread and butter." }, drill: { jp: "Il burro è nel frigorifero.", en: "The butter is in the fridge." }, accept: ["unsalted butter", "salted butter", "dairy butter"], hint: "\"BOOR-roh\" — roll the double rr. Masculine. False friend for Spanish speakers: it is not a donkey." },
        { id: "it-u40l3-lafarina", type: "vocab", front: "la farina", reading: "lafarina", meaning: "flour", example: { jp: "Per fare il pane ho bisogno di farina, acqua e sale.", en: "To make bread I need flour, water and salt." }, drill: { jp: "La farina è finita.", en: "The flour has run out." }, accept: ["plain flour", "wheat flour", "meal"], hint: "\"fa-REE-na\" — feminine. Any flour, usually wheat — not the breakfast cereal." },
        { id: "it-u40l3-ilriso", type: "vocab", front: "il riso", reading: "ilriso", meaning: "rice", example: { jp: "Stasera cucino il riso con le verdure.", en: "Tonight I'm cooking rice with vegetables." }, drill: { jp: "Il riso deve bollire.", en: "The rice has to boil." }, accept: ["white rice", "risotto rice", "grains of rice"], hint: "\"REE-zo\" — single s = z. Masculine. Il riso is also laughter (from ridere) — context decides." },
      ],
    },
    // Lesson 4: fruit and vegetables at the market.
    {
      id: "it-u40l4",
      unit: 40,
      lesson: 4,
      title: "Al mercato",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Buy fruit and vegetables at the market — potatoes, onions, carrots, pears, lemons, salad — by the kilo.",
      items: [
        { id: "it-u40l4-lapatata", type: "vocab", front: "la patata", reading: "lapatata", meaning: "potato", example: { jp: "Vorrei un chilo di patate, per favore.", en: "I'd like a kilo of potatoes, please." }, drill: { jp: "Taglio la patata in quattro.", en: "I cut the potato into four." }, accept: ["potatoes", "spud", "tater"], hint: "\"pa-TAH-ta\" — feminine; plural le patate. Le patatine fritte = chips, fries." },
        { id: "it-u40l4-lacipolla", type: "vocab", front: "la cipolla", reading: "lacipolla", meaning: "onion", example: { jp: "Quando taglio la cipolla, piango sempre.", en: "When I cut onions, I always cry." }, drill: { jp: "Friggo la cipolla nell'olio.", en: "I fry the onion in oil." }, accept: ["onions", "red onion", "white onion"], hint: "\"chee-POL-la\" — ci = chee, hold the ll. Feminine." },
        { id: "it-u40l4-lacarota", type: "vocab", front: "la carota", reading: "lacarota", meaning: "carrot", example: { jp: "I bambini non mangiano la verdura, ma le carote sì.", en: "The kids don't eat vegetables — but carrots, yes." }, drill: { jp: "La carota è arancione.", en: "The carrot is orange." }, accept: ["carrots", "baby carrot", "carrot stick"], hint: "\"ka-ROH-ta\" — one r, one t (not carrota). Feminine." },
        { id: "it-u40l4-lapera", type: "vocab", front: "la pera", reading: "lapera", meaning: "pear", example: { jp: "Al mercato le pere costano meno che al supermercato.", en: "At the market pears cost less than at the supermarket." }, drill: { jp: "La pera è molto buona.", en: "The pear is very good." }, accept: ["pears", "ripe pear", "pear fruit"], hint: "\"PEH-ra\" — feminine, plural le pere. Formaggio e pere is a classic pairing." },
        { id: "it-u40l4-illimone", type: "vocab", front: "il limone", reading: "illimone", meaning: "lemon", example: { jp: "Metto sempre un po' di limone sul pesce.", en: "I always put a little lemon on fish." }, drill: { jp: "Il limone è giallo.", en: "The lemon is yellow." }, accept: ["lemons", "citrus", "lemon fruit"], hint: "\"lee-MOH-neh\" — masculine. Limoncello is made from its peel." },
        { id: "it-u40l4-linsalata", type: "vocab", front: "l'insalata", reading: "linsalata", meaning: "salad", example: { jp: "Per pranzo mangio un'insalata con pomodori e formaggio.", en: "For lunch I have a salad with tomatoes and cheese." }, drill: { jp: "Preparo l'insalata per cena.", en: "I'm making the salad for dinner." }, accept: ["lettuce", "green salad", "salads"], hint: "\"een-sa-LAH-ta\" — feminine: un'insalata. Both the dish and the lettuce itself." },
      ],
    },
  ],
};

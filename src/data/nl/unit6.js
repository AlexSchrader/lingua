// NL Unit 6 — Eten en drinken ("Food and drink") — A1
// Slot: food. Breakfast, coffee and tea, lunch and dinner, hungry and thirsty.
// Conventions: nl/unit1.js header — binding.
//
// HUNGER AND THIRST ARE HAD, NOT BEEN: "Ik heb honger", "Ik heb dorst" — no
// article, no "ben". Because the card front carries the article (header rule 1),
// their drills use the article-ful phrase "goed tegen de honger/dorst".
// `graag` is taught here as the "like to / yes please" adverb: "Ik drink graag
// thee", "Ja, graag!". `of` is "or"; its "whether" sense is in the hint only.
// Three fronts beyond the allocation fill the slot: `de boterham` (the Dutch
// lunch), `het vlees`, `de wijn`.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT6 = {
  id: "nl-u6",
  lang: "nl",
  title: "Eten en drinken",
  order: 6,
  stage: "a1",
  lessons: [
    {
      id: "nl-u6l1",
      unit: 6,
      lesson: 1,
      title: "Eating, drinking and breakfast",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what you eat and drink, and what's on a Dutch breakfast table.",
      items: [
        { id: "nl-u6l1-eten", type: "vocab", front: "eten", reading: "eten", meaning: "to eat", accept: ["eat", "have a meal", "dine"], example: { jp: "Wat eten wij? — Brood met kaas.", en: "What are we eating? — Bread and cheese." }, drill: { jp: "Wij eten vroeg", en: "We eat early" }, hint: "AY-tuh. Irregular past: at/aten, perfect heeft gegeten. Also a noun: het eten = the food, the meal." },
        { id: "nl-u6l1-drinken", type: "vocab", front: "drinken", reading: "drinken", meaning: "to drink", accept: ["drink", "have a drink", "sip"], example: { jp: "Wat drink jij? — Koffie, graag.", en: "What are you drinking? — Coffee, please." }, drill: { jp: "Wij drinken thee met melk", en: "We drink tea with milk" }, hint: "DRING-kuh. Irregular past: dronk/dronken, perfect heeft gedronken. Drink jij…? — no -t with the verb first." },
        { id: "nl-u6l1-ontbijt", type: "vocab", front: "het ontbijt", reading: "hetontbijt", meaning: "breakfast", accept: ["morning meal", "brekkie", "first meal of the day"], example: { jp: "Mijn ontbijt is brood met een ei.", en: "My breakfast is bread with an egg." }, drill: { jp: "Het ontbijt is lekker", en: "The breakfast is tasty" }, hint: "ont-BAYT, stress on the end. A het-word. The Dutch breakfast is bread — with cheese, or hagelslag (chocolate sprinkles). To have breakfast is ontbijten." },
        { id: "nl-u6l1-brood", type: "vocab", front: "het brood", reading: "hetbrood", meaning: "bread", accept: ["loaf", "loaf of bread", "bread loaf"], example: { jp: "Wij eten brood met kaas.", en: "We eat bread and cheese." }, drill: { jp: "Het brood is oud", en: "The bread is stale" }, hint: "BROHT (final d = t). A het-word and mostly uncountable; broden = loaves. One slice is een boterham." },
        { id: "nl-u6l1-kaas", type: "vocab", front: "de kaas", reading: "dekaas", meaning: "cheese", accept: ["piece of cheese", "slice of cheese", "cheeses"], example: { jp: "De kaas is oud en lekker.", en: "The cheese is mature and tasty." }, drill: { jp: "De kaas komt uit Gouda", en: "The cheese comes from Gouda" }, hint: "KAAS, long aa. Plural: kazen (s → z). Oude kaas = mature cheese, jonge kaas = mild. Gouda and Edam are towns before they are cheeses." },
        { id: "nl-u6l1-ei", type: "vocab", front: "het ei", reading: "hetei", meaning: "egg", accept: ["eggs", "hen's egg", "boiled egg"], example: { jp: "Mijn ontbijt: brood en een ei.", en: "My breakfast: bread and an egg." }, drill: { jp: "Het ei is voor jou", en: "The egg is for you" }, hint: "AY — exactly the ei glyph sound, one syllable. Irregular plural: eieren." },
        { id: "nl-u86l3-yoghurt", type: "vocab", front: "de yoghurt", reading: "deyoghurt", meaning: "yoghurt", example: { jp: "Mijn zoon eet yoghurt, en ik eet brood met kaas.", en: "My son eats yoghurt, and I eat bread with cheese." }, accept: ["yogurt", "natural yoghurt", "Greek yoghurt"], drill: { jp: "De yoghurt is lekker", en: "The yoghurt is nice" }, hint: "YOKH-urt — the g is the Dutch throat g. A de-word, no plural. Dutch people drink it too: drinkyoghurt." },
      ],
    },
    {
      id: "nl-u6l2",
      unit: 6,
      lesson: 2,
      title: "Coffee, tea, juice — yes please",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Order a drink — coffee, tea, juice — choose between two with of, say it's delicious, and say what you like to drink with graag.",
      items: [
        { id: "nl-u6l2-koffie", type: "vocab", front: "de koffie", reading: "dekoffie", meaning: "coffee", accept: ["cup of coffee", "black coffee", "coffees"], example: { jp: "Een koffie, alstublieft.", en: "A coffee, please." }, drill: { jp: "De koffie is lekker", en: "The coffee is good" }, hint: "KOF-fee. Een koffie = a (cup of) coffee. Koffie verkeerd (\"wrong coffee\") = a milky one. It comes with one biscuit, and that is the custom." },
        { id: "nl-u6l2-thee", type: "vocab", front: "de thee", reading: "dethee", meaning: "tea", accept: ["cup of tea", "pot of tea", "teas"], example: { jp: "Sanne drinkt thee, en ik drink koffie.", en: "Sanne drinks tea, and I drink coffee." }, drill: { jp: "De thee is voor Sanne", en: "The tea is for Sanne" }, hint: "TAY — th is just t. Usually drunk without milk. Plural: theeën, with the trema — ee + e would otherwise run together." },
        { id: "nl-u6l2-water", type: "vocab", front: "het water", reading: "hetwater", meaning: "water", accept: ["tap water", "drinking water", "glass of water"], example: { jp: "Ik drink water, en Daan drinkt bier.", en: "I drink water, and Daan drinks beer." }, drill: { jp: "Het water is goed", en: "The water is good" }, hint: "WAA-ter. A het-word. Dutch tap water (kraanwater) is excellent — asking for it is normal." },
        { id: "nl-u6l2-melk", type: "vocab", front: "de melk", reading: "demelk", meaning: "milk", accept: ["dairy milk", "cow's milk", "glass of milk"], example: { jp: "Het kind drinkt melk.", en: "The child drinks milk." }, drill: { jp: "De melk is voor het kind", en: "The milk is for the child" }, hint: "MELK, the l and k both said. Plenty of Dutch adults drink a glass with lunch. Karnemelk = buttermilk." },
        { id: "nl-u6l2-graag", type: "vocab", front: "graag", reading: "graag", meaning: "gladly (with pleasure)", accept: ["with pleasure", "yes please", "willingly", "like to"], example: { jp: "Koffie? — Ja, graag!", en: "Coffee? — Yes, please!" }, drill: { jp: "Ik drink graag thee", en: "I like drinking tea" }, hint: "KHRAAKH, two throat sounds. Ja, graag = yes, please. After a verb it means \"like to\": ik drink graag thee = I like drinking tea." },
        { id: "nl-u6l2-of", type: "vocab", front: "of", reading: "of", meaning: "or", accept: ["either", "or else", "alternatively"], example: { jp: "Thee of koffie? — Koffie, graag.", en: "Tea or coffee? — Coffee, please." }, drill: { jp: "Drink jij thee of water", en: "Do you drink tea or water" }, hint: "OF, short o. Thee of koffie? It also means \"whether, if\" in an indirect question — ik weet niet of hij komt — and then the verb goes to the end." },
        { id: "nl-u6l2-sap", type: "vocab", front: "het sap", reading: "hetsap", meaning: "juice", example: { jp: "Koffie of sap? — Sap, graag.", en: "Coffee or juice? — Juice, please." }, accept: ["fruit juice", "apple juice", "juices"], drill: { jp: "Het sap is lekker", en: "The juice is nice" }, hint: "SAP, short a. A het-word; plural sappen. Glue the fruit on in front: appelsap, sinaasappelsap. Cafés call orange juice jus d'orange." },
        { id: "nl-u6l2-heerlijk", type: "vocab", front: "heerlijk", reading: "heerlijk", meaning: "delicious (lovely)", example: { jp: "Koffie met melk? Heerlijk!", en: "Coffee with milk? Lovely!" }, accept: ["delicious", "lovely", "heavenly"], drill: { jp: "Het brood is heerlijk", en: "The bread is delicious" }, hint: "HAYR-luk — -lijk says -luk. Stronger than lekker: for food delicious, for anything else lovely: heerlijk weer, een heerlijke dag. -e form: heerlijke." },
      ],
    },
    {
      id: "nl-u6l3",
      unit: 6,
      lesson: 3,
      title: "Lunch and dinner",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what you have for lunch and dinner — soup, meat, rice, sausage — and order a roll or a sandwich.",
      items: [
        { id: "nl-u6l3-lunch", type: "vocab", front: "de lunch", reading: "delunch", meaning: "lunch", accept: ["midday meal", "luncheon", "noon meal"], example: { jp: "Mijn lunch is een broodje kaas.", en: "My lunch is a cheese roll." }, drill: { jp: "De lunch is lekker", en: "The lunch is tasty" }, hint: "Said as in English, LUNSH. The Dutch lunch is small and cold: bread with cheese and a glass of milk. To have lunch is lunchen." },
        { id: "nl-u6l3-broodje", type: "vocab", front: "het broodje", reading: "hetbroodje", meaning: "bread roll (sandwich)", accept: ["roll", "sandwich", "bun"], example: { jp: "Een broodje kaas, alstublieft.", en: "A cheese roll, please." }, drill: { jp: "Het broodje is voor Daan", en: "The roll is for Daan" }, hint: "BROHT-yuh. A frozen diminutive of brood, so het. A roll, or a sandwich made with one: een broodje kaas. Plural: broodjes." },
        { id: "nl-u6l3-boterham", type: "vocab", front: "de boterham", reading: "deboterham", meaning: "slice of bread (sandwich)", accept: ["sandwich", "open sandwich", "piece of bread"], example: { jp: "Ik eet twee boterhammen met kaas.", en: "I eat two slices of bread with cheese." }, drill: { jp: "Ik eet de boterham", en: "I am eating the sandwich" }, hint: "BOH-ter-ham: boter (butter) + ham, but there's no ham in it — it's a buttered slice of bread, the Dutch lunch. Plural: boterhammen." },
        { id: "nl-u6l3-soep", type: "vocab", front: "de soep", reading: "desoep", meaning: "soup", accept: ["broth", "bowl of soup", "soups"], example: { jp: "Mijn lunch is soep met brood.", en: "My lunch is soup with bread." }, drill: { jp: "Wij eten de soep met brood", en: "We eat the soup with bread" }, hint: "SOOP (oe = oo). Erwtensoep — thick pea soup — is the winter classic. You EAT soup in Dutch: soep eten." },
        { id: "nl-u6l3-avondeten", type: "vocab", front: "het avondeten", reading: "hetavondeten", meaning: "dinner (evening meal)", accept: ["supper", "evening meal", "tea (the meal)"], example: { jp: "Het avondeten is vroeg: half zes.", en: "Dinner is early: half past five." }, drill: { jp: "Het avondeten is soep met brood", en: "Dinner is soup with bread" }, hint: "AA-vont-ay-tuh: de avond (evening) + het eten (food) — het, because eten is. The Dutch eat dinner early, around six." },
        { id: "nl-u6l3-vlees", type: "vocab", front: "het vlees", reading: "hetvlees", meaning: "meat", accept: ["flesh", "red meat", "meat dish"], example: { jp: "Het vlees is goed en de soep is lekker.", en: "The meat is good and the soup is tasty." }, drill: { jp: "Het vlees komt uit Nederland", en: "The meat comes from the Netherlands" }, hint: "VLAYS — v close to f, long ee. A het-word, uncountable. Vegetarisch = without meat." },
        { id: "nl-u86l3-rijst", type: "vocab", front: "de rijst", reading: "derijst", meaning: "rice", example: { jp: "Het avondeten is soep, rijst en vlees.", en: "Dinner is soup, rice and meat." }, accept: ["white rice", "brown rice", "grains of rice"], drill: { jp: "De rijst is lekker", en: "The rice is nice" }, hint: "RAYST, ij = 'ay'. A de-word, no plural. Indonesian food is everywhere in the Netherlands — a rijsttafel ('rice table') is a meal of many small dishes." },
        { id: "nl-u86l3-worst", type: "vocab", front: "de worst", reading: "deworst", meaning: "sausage", example: { jp: "Ik eet een broodje met worst en kaas.", en: "I'm eating a roll with sausage and cheese." }, accept: ["sausages", "smoked sausage", "banger"], drill: { jp: "Joost eet de worst", en: "Joost is eating the sausage" }, hint: "WORST, short o. A de-word; plural worsten. Rookworst (smoked sausage) with stamppot is the classic Dutch winter meal." },
      ],
    },
    {
      id: "nl-u6l4",
      unit: 6,
      lesson: 4,
      title: "Hungry, thirsty, tasty — fruit and treats",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say you're hungry or thirsty, say something tastes good, order a beer or a glass of wine, and ask for an apple, a banana or some chocolate.",
      items: [
        { id: "nl-u6l4-honger", type: "vocab", front: "de honger", reading: "dehonger", meaning: "hunger", accept: ["hungry", "appetite", "need to eat"], example: { jp: "Ik heb honger! Wat eten wij?", en: "I'm hungry! What are we eating?" }, drill: { jp: "Brood is goed tegen de honger", en: "Bread is good against hunger" }, hint: "HONG-er. Dutch HAS hunger: ik heb honger = I'm hungry — no article, no ben. Tegen = against: goed tegen de honger = good for (against) hunger." },
        { id: "nl-u6l4-dorst", type: "vocab", front: "de dorst", reading: "dedorst", meaning: "thirst", accept: ["thirsty", "dry throat", "need to drink"], example: { jp: "Heb jij dorst? — Ja, water, graag!", en: "Are you thirsty? — Yes, water, please!" }, drill: { jp: "Water is lekker tegen de dorst", en: "Water is nice against thirst" }, hint: "DORST. Like honger: ik heb dorst = I'm thirsty. Heb jij dorst? — no -t with the verb first. Tegen = against: lekker tegen de dorst = nice for (against) thirst." },
        { id: "nl-u6l4-lekker", type: "vocab", front: "lekker", reading: "lekker", meaning: "tasty (nice)", accept: ["delicious", "yummy", "nice", "lovely"], example: { jp: "Het eten is lekker!", en: "The food is delicious!" }, drill: { jp: "Wij eten lekker brood met kaas", en: "We're eating tasty bread with cheese" }, hint: "LEK-ker. The Dutch all-purpose \"nice\": lekker eten (tasty), lekker weer (lovely weather), lekker slapen (sleep well). -e form: een lekkere appel." },
        { id: "nl-u6l4-appel", type: "vocab", front: "de appel", reading: "deappel", meaning: "apple", accept: ["apples", "eating apple", "piece of fruit"], example: { jp: "Ik eet een appel.", en: "I'm eating an apple." }, drill: { jp: "De appel is voor jou", en: "The apple is for you" }, hint: "AP-pul. Plural: appels. Appeltaart — apple pie — is close to a national dish." },
        { id: "nl-u6l4-bier", type: "vocab", front: "het bier", reading: "hetbier", meaning: "beer", accept: ["lager", "pint", "beers"], example: { jp: "Een bier, alstublieft. — Alstublieft!", en: "A beer, please. — Here you are!" }, drill: { jp: "Het bier komt uit België", en: "The beer is from Belgium" }, hint: "BEER (ie = ee). A het-word. You usually order een biertje — a small glass. Proost! = cheers." },
        { id: "nl-u6l4-wijn", type: "vocab", front: "de wijn", reading: "dewijn", meaning: "wine", accept: ["red wine", "white wine", "glass of wine"], example: { jp: "Drinken jullie wijn of bier?", en: "Are you drinking wine or beer?" }, drill: { jp: "De wijn is lekker", en: "The wine is nice" }, hint: "WAYN (ij). Rode wijn = red, witte wijn = white. Plural: wijnen." },
        { id: "nl-u86l1-banaan", type: "vocab", front: "de banaan", reading: "debanaan", meaning: "banana", example: { jp: "Ik eet een appel en een banaan.", en: "I'm eating an apple and a banana." }, accept: ["bananas", "ripe banana", "yellow banana"], drill: { jp: "Mijn zoon eet de banaan", en: "My son is eating the banana" }, hint: "baa-NAAN, stress at the end. A de-word; plural bananen." },
        { id: "nl-u6l4-chocola", type: "vocab", front: "de chocola", reading: "dechocola", meaning: "chocolate", example: { jp: "Ik eet graag chocola.", en: "I like eating chocolate." }, accept: ["chocolates", "milk chocolate", "dark chocolate"], drill: { jp: "De chocola is voor jou", en: "The chocolate is for you" }, hint: "sho-koh-LAA, stress at the end; ch is said sh here, as in French. A de-word, no plural. Chocolade is the same word, a little more formal; warme chocolademelk = hot chocolate." },
      ],
    },
  ],
};

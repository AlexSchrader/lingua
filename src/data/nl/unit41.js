// NL Unit 41 — Koken ("Cooking") — A2
// Slot: coverage-a2-2, themed on cooking at home. Kitchen gear and recipes, the
// cooking verbs, vegetables and fruit, seasoning and taste. koken (u17) and het vlees
// (u6) are A1 and used freely. `zout` is carded as the noun het zout (convention 1);
// the adjective sense sits in its hint. The table (bord, mes, lepel…) and the
// restaurant belong to u42; packaging and quantities (fles, pak, kilo) to u47.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT41 = {
  id: "nl-u41",
  lang: "nl",
  title: "Koken",
  order: 41,
  stage: "a2",
  lessons: [
    {
      id: "nl-u41l1",
      unit: 41,
      lesson: 1,
      title: "Kitchen gear and recipes",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Follow a simple recipe: name the pan, the oven, the microwave and the bowl, and say what dish you are making.",
      items: [
        { id: "nl-u41l1-recept", type: "vocab", front: "het recept", reading: "hetrecept", meaning: "recipe", example: { jp: "Dit recept heb ik van mijn oma gekregen.", en: "I got this recipe from my grandma." }, accept: ["recipe", "prescription", "cooking instructions"], drill: { jp: "Het recept is heel makkelijk", en: "The recipe is very easy" }, hint: "ruh-SEPT. A het-word; plural recepten. Also a doctor's prescription: de huisarts schrijft een recept. Same root as English receipt — but a till receipt is het bonnetje (unit 18)." },
        { id: "nl-u41l1-pan", type: "vocab", front: "de pan", reading: "depan", meaning: "pan", example: { jp: "Ik heb de soep in een grote pan gemaakt.", en: "I made the soup in a big pan." }, accept: ["saucepan", "frying pan", "pot"], drill: { jp: "De pan is nog heel warm", en: "The pan is still very hot" }, hint: "PAHN, short a. A de-word; plural pannen. Covers a saucepan and a frying pan (de koekenpan) alike. Idiom: iemand in de pan hakken = to thrash someone." },
        { id: "nl-u41l1-oven", type: "vocab", front: "de oven", reading: "deoven", meaning: "oven", example: { jp: "Het brood stond een uur in de oven.", en: "The bread was in the oven for an hour." }, accept: ["oven", "stove (oven)", "baking oven"], drill: { jp: "Is de oven al warm", en: "Is the oven hot yet" }, hint: "OH-vuh, v close to f. A de-word; plural ovens. Recipes give oven heat in degrees: 200 graden. voorverwarmen = to preheat." },
        { id: "nl-u41l1-magnetron", type: "vocab", front: "de magnetron", reading: "demagnetron", meaning: "microwave", example: { jp: "Ik deed de soep twee minuten in de magnetron.", en: "I put the soup in the microwave for two minutes." }, accept: ["microwave", "microwave oven", "the micro"], drill: { jp: "De magnetron staat in de keuken", en: "The microwave is in the kitchen" }, hint: "makh-nuh-TRON, stress at the end. A de-word; plural magnetrons — named after the part inside that makes the waves. opwarmen in de magnetron = to heat up in the microwave." },
        { id: "nl-u41l1-kom", type: "vocab", front: "de kom", reading: "dekom", meaning: "bowl", example: { jp: "Ik at een kom soep bij de lunch.", en: "I had a bowl of soup at lunch." }, accept: ["bowl", "basin", "dish (bowl)"], drill: { jp: "De kom staat op de tafel", en: "The bowl is on the table" }, hint: "KOM, short o. A de-word; plural kommen. Don't mix it up with kom, the form of komen: Kom je ook?" },
        { id: "nl-u41l1-gerecht", type: "vocab", front: "het gerecht", reading: "hetgerecht", meaning: "dish (food)", example: { jp: "Mijn vader kookte gisteren een nieuw gerecht.", en: "My father cooked a new dish yesterday." }, accept: ["dish", "meal (dish)", "course"], drill: { jp: "Het gerecht is heel lekker", en: "The dish is very tasty" }, hint: "khuh-REKHT, two throaty sounds. A het-word; plural gerechten. A prepared dish, not the plate it is on (that is het bord). Unit 42 builds on it: het hoofdgerecht, the main course." },
      ],
    },
    {
      id: "nl-u41l2",
      unit: 41,
      lesson: 2,
      title: "Cooking verbs",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what you are doing in the kitchen — baking, frying, cutting, stirring, mixing, peeling — and taste the result.",
      items: [
        { id: "nl-u41l2-bakken", type: "vocab", front: "bakken", reading: "bakken", meaning: "to bake (also: to fry)", example: { jp: "Ik heb een ei voor je gebakken.", en: "I fried an egg for you." }, accept: ["bake", "fry", "roast"], drill: { jp: "Wij gaan samen een taart bakken", en: "We are going to bake a cake together" }, hint: "BAHK-kuh. A weak past (bakte, bakten) with a strong participle: heeft gebakken. One Dutch verb for the oven AND the frying pan: brood bakken, een ei bakken. de bakker (unit 27) bakes for a living." },
        { id: "nl-u41l2-snijden", type: "vocab", front: "snijden", reading: "snijden", meaning: "to cut", example: { jp: "Mijn moeder sneed het brood en de kaas.", en: "My mother cut the bread and the cheese." }, accept: ["slice", "chop", "carve"], drill: { jp: "Kun jij het vlees snijden", en: "Can you cut the meat" }, hint: "SNAY-duh. snijden – sneed/sneden – heeft gesneden: the ij → ee family of unit 39. Cutting with a knife; cutting hair or paper with scissors is knippen (coming in unit 43)." },
        { id: "nl-u41l2-roeren", type: "vocab", front: "roeren", reading: "roeren", meaning: "to stir", example: { jp: "Hij roerde tien minuten in de soep.", en: "He stirred the soup for ten minutes." }, accept: ["stir", "stir in", "mix (stir)"], drill: { jp: "Je moet de soep goed roeren", en: "You have to stir the soup well" }, hint: "ROO-ruh — oe = oo, rolled r. Weak: roerde, heeft geroerd. Also figurative: ontroerd = moved, touched." },
        { id: "nl-u41l2-mengen", type: "vocab", front: "mengen", reading: "mengen", meaning: "to mix", example: { jp: "Ik mengde de melk met de eieren.", en: "I mixed the milk with the eggs." }, accept: ["mix", "blend", "combine"], drill: { jp: "Mag ik het nu mengen", en: "May I mix it now" }, hint: "MENG-uh, ng as in sing. Weak: mengde, heeft gemengd. Ingredients, and people too: een gemengde klas = a mixed class." },
        { id: "nl-u41l2-schillen", type: "vocab", front: "schillen", reading: "schillen", meaning: "to peel", example: { jp: "Opa schilde de appels voor de kinderen.", en: "Grandpa peeled the apples for the children." }, accept: ["peel", "pare", "skin (fruit)"], drill: { jp: "Wil jij de appel schillen", en: "Will you peel the apple" }, hint: "s + throaty ch + IL-luh. Weak: schilde, heeft geschild. de schil = the peel. The classic Dutch kitchen chore: aardappels schillen." },
        { id: "nl-u41l2-proeven", type: "vocab", front: "proeven", reading: "proeven", meaning: "to taste (try food)", example: { jp: "Ik heb de soep geproefd en hij is lekker.", en: "I tasted the soup and it is delicious." }, accept: ["try (food)", "sample", "taste"], drill: { jp: "Mag ik jouw taart proeven", en: "May I taste your cake" }, hint: "PROO-vuh — oe = oo, v close to f. Weak: proefde, heeft geproefd. YOU proeven food to try it; the FOOD smaakt (coming in unit 42): Het smaakt goed." },
      ],
    },
    {
      id: "nl-u41l3",
      unit: 41,
      lesson: 3,
      title: "Vegetables and fruit",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Shop for and cook with everyday vegetables and fruit — potatoes, onions, tomatoes, carrots, oranges and strawberries.",
      items: [
        { id: "nl-u41l3-groente", type: "vocab", front: "de groente", reading: "degroente", meaning: "vegetables", example: { jp: "Kinderen eten vaak niet graag groente.", en: "Children often don't like eating vegetables." }, accept: ["veg", "vegetable", "greens"], drill: { jp: "De groente komt uit de tuin", en: "The vegetables come from the garden" }, hint: "KHROON-tuh, throaty g, oe = oo. A de-word, used in the singular for the whole category: veel groente = lots of veg. One kind is een groente; plural groenten. From groen (green, unit 8)." },
        { id: "nl-u41l3-fruit", type: "vocab", front: "het fruit", reading: "hetfruit", meaning: "fruit", example: { jp: "Bij het ontbijt eet ik altijd fruit.", en: "I always eat fruit at breakfast." }, accept: ["fruit", "fresh fruit", "a piece of fruit"], drill: { jp: "Het fruit is heel gezond", en: "The fruit is very healthy" }, hint: "FRUYT with the rounded Dutch ui — not English froot. A het-word, a mass noun as in English: veel fruit. One piece is een stuk fruit." },
        { id: "nl-u41l3-aardappel", type: "vocab", front: "de aardappel", reading: "deaardappel", meaning: "potato", example: { jp: "Gisteren aten we aardappels met vlees en groente.", en: "Yesterday we had potatoes with meat and vegetables." }, accept: ["potato", "spud", "potatoes"], drill: { jp: "Ik snijd de aardappel in vier stukken", en: "I cut the potato into four pieces" }, hint: "AHRT-ahp-pul — aarde (earth) + appel (apple, unit 6): an earth apple, like French pomme de terre. A de-word; plural aardappels or aardappelen. Potatoes, meat and veg is the classic Dutch dinner." },
        { id: "nl-u41l3-ui", type: "vocab", front: "de ui", reading: "deui", meaning: "onion", example: { jp: "Ik moest huilen toen ik de uien sneed.", en: "Cutting the onions made me cry." }, accept: ["onion", "red onion", "cooking onion"], drill: { jp: "Ik snijd de ui heel klein", en: "I cut the onion very small" }, hint: "The Dutch ui sound itself, from unit 1 — rounded lips, no English match. A de-word; plural uien. Cutting uien makes everyone huilen." },
        { id: "nl-u41l3-tomaat", type: "vocab", front: "de tomaat", reading: "detomaat", meaning: "tomato", example: { jp: "In de zomer kochten we tomaten op de markt.", en: "In summer we bought tomatoes at the market." }, accept: ["tomato", "cherry tomato", "tomatoes"], drill: { jp: "De tomaat is nog groen", en: "The tomato is still green" }, hint: "toh-MAHT, stress at the end. A de-word; plural tomaten — one a drops before -en. Dutch greenhouses grow a huge share of Europe's tomatoes." },
        { id: "nl-u41l3-wortel", type: "vocab", front: "de wortel", reading: "dewortel", meaning: "carrot", example: { jp: "Het konijn at een wortel uit de tuin.", en: "The rabbit ate a carrot from the garden." }, accept: ["carrot", "root", "carrots"], drill: { jp: "De wortel is oranje", en: "The carrot is orange" }, hint: "WOR-tul, w close to v. A de-word; plural wortels or wortelen. Also a root — of a plant or a word. Orange carrots, the story goes, were bred by Dutch growers in honour of the House of Orange." },
        { id: "nl-u41l3-sinaasappel", type: "vocab", front: "de sinaasappel", reading: "desinaasappel", meaning: "orange (fruit)", example: { jp: "In de winter eet ik elke dag een sinaasappel.", en: "In winter I eat an orange every day." }, accept: ["orange fruit", "sweet orange", "navel orange"], drill: { jp: "De sinaasappel is zuur", en: "The orange is sour" }, hint: "SEE-naas-ap-pul. A de-word; plural sinaasappels. Literally 'China's apple'. The colour is oranje (unit 8); orange juice is sinaasappelsap or jus d'orange." },
        { id: "nl-u41l3-aardbei", type: "vocab", front: "de aardbei", reading: "deaardbei", meaning: "strawberry", example: { jp: "In juni eten we aardbeien met suiker.", en: "In June we eat strawberries with sugar." }, accept: ["strawberries", "wild strawberry", "garden strawberry"], drill: { jp: "De aardbei is heel zoet", en: "The strawberry is very sweet" }, hint: "AART-bay. A de-word; plural aardbeien. de aarde (earth, unit 34) + de bei (berry) — an earth berry." },
      ],
    },
    {
      id: "nl-u41l4",
      unit: 41,
      lesson: 4,
      title: "Seasoning and taste",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Season a dish and say how it tastes: salty, sweet or sour, with oil, butter, sugar or pepper.",
      items: [
        { id: "nl-u41l4-zout", type: "vocab", front: "het zout", reading: "hetzout", meaning: "salt", example: { jp: "Er zat te veel zout in de soep.", en: "There was too much salt in the soup." }, accept: ["salt", "table salt", "sea salt"], drill: { jp: "Mag ik het zout", en: "May I have the salt" }, hint: "ZOWT. A het-word, no plural in the kitchen. Also an adjective, zout = salty: zoute drop is salty liquorice, a Dutch favourite. Salt and pepper: zout en peper." },
        { id: "nl-u41l4-peper", type: "vocab", front: "de peper", reading: "depeper", meaning: "pepper", example: { jp: "Ik deed peper en zout op het vlees.", en: "I put pepper and salt on the meat." }, accept: ["pepper", "black pepper", "ground pepper"], drill: { jp: "De peper staat naast het zout", en: "The pepper is next to the salt" }, hint: "PAY-pur. A de-word. The spice; the vegetable (bell pepper) is de paprika. peperduur = very expensive, literally pepper-dear." },
        { id: "nl-u41l4-suiker", type: "vocab", front: "de suiker", reading: "desuiker", meaning: "sugar", example: { jp: "Ik drink mijn koffie zonder suiker.", en: "I drink my coffee without sugar." }, accept: ["sugar", "white sugar", "granulated sugar"], drill: { jp: "De suiker staat in de kast", en: "The sugar is in the cupboard" }, hint: "SUY-kur with the rounded ui. A de-word. Suiker en melk? — asked with every Dutch coffee. Hagelslag, the chocolate sprinkles on bread, is mostly suiker." },
        { id: "nl-u41l4-boter", type: "vocab", front: "de boter", reading: "deboter", meaning: "butter", example: { jp: "Hij bakte het ei in de boter.", en: "He fried the egg in butter." }, accept: ["butter", "salted butter", "unsalted butter"], drill: { jp: "De boter ligt in de koelkast", en: "The butter is in the fridge" }, hint: "BOH-tur. A de-word; a cognate of butter. boter, kaas en eieren (butter, cheese and eggs) is the Dutch name for noughts and crosses." },
        { id: "nl-u41l4-zoet", type: "vocab", front: "zoet", reading: "zoet", meaning: "sweet", example: { jp: "De taart was veel te zoet.", en: "The cake was much too sweet." }, accept: ["sugary", "sweet-tasting", "sweet (taste)"], drill: { jp: "Deze appels zijn heel zoet", en: "These apples are very sweet" }, hint: "ZOOT — oe = oo. -e form: zoete appels. Said to a child it means good: Wees zoet! — and Sinterklaas brings presents to zoete kinderen." },
        { id: "nl-u41l4-zuur", type: "vocab", front: "zuur", reading: "zuur", meaning: "sour", example: { jp: "De melk was zuur, dus ik dronk thee.", en: "The milk was sour, so I drank tea." }, accept: ["acidic", "tart (sour)", "sharp (taste)"], drill: { jp: "Die appel is te zuur", en: "That apple is too sour" }, hint: "ZUUR — uu is ee with rounded lips. -e form: zure melk. Of a person it means sour-faced: Doe niet zo zuur! de zuurkool = sauerkraut." },
        { id: "nl-u41l4-olie", type: "vocab", front: "de olie", reading: "deolie", meaning: "oil", example: { jp: "Doe eerst een beetje olie in de pan.", en: "First put a little oil in the pan." }, accept: ["cooking oil", "frying oil", "vegetable oil"], drill: { jp: "De olie staat naast het zout", en: "The oil is next to the salt" }, hint: "OH-lee. A de-word; plural oliën (rare). Olijfolie = olive oil. Also motor oil." },
      ],
    },
  ],
};

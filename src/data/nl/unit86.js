// NL Unit 86 — Op de markt en in de supermarkt ("At the market and the supermarket") — B1
// Slot u86, coverage strand: food shopping — fruit and veg, Dutch classics,
// dairy, cheese and what goes on bread, and shopping well.
// Already carded and used freely: de aardappel, de ui, de tomaat, de wortel,
// de groente, het fruit (u41), de markt (u7), het pond, de kilo (u47);
// het statiegeld is u65's. de rijst, de olie, de banaan, de sinaasappel, de aardbei,
// de worst and de yoghurt were first carded here and now live in A1/A2 (used freely).
// Cards: de sla, de paprika, rijp, de prei, de knoflook, de hagelslag, de vla,
// de zuivel, de kwark, belegen, het broodbeleg, het gehakt, de verpakking…
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT86 = {
  id: "nl-u86",
  lang: "nl",
  title: "Op de markt en in de supermarkt",
  order: 86,
  stage: "b1",
  lessons: [
    {
      id: "nl-u86l1",
      unit: 86,
      lesson: 1,
      title: "Fruit and vegetables",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Buy fruit and vegetables at the market and say which ones are in season, sweet or cheap.",
      items: [
        { id: "nl-u86l1-komkommer", type: "vocab", front: "de komkommer", reading: "dekomkommer", meaning: "cucumber", example: { jp: "Nederland verkoopt veel komkommers aan andere landen, omdat de Nederlandse boeren er heel goed in zijn.", en: "The Netherlands sells a lot of cucumbers to other countries, because Dutch farmers are very good at it." }, accept: ["salad cucumber", "cuke", "green cucumber"], drill: { jp: "De komkommer is niet meer vers", en: "The cucumber isn't fresh any more" }, hint: "kom-KOM-mer. Plural: komkommers. Komkommertijd = the silly season, when there's no real news in summer." },
        { id: "nl-u86l1-sla", type: "vocab", front: "de sla", reading: "desla", meaning: "lettuce", example: { jp: "Bij het avondeten eten we vaak sla met tomaat, want de kinderen houden niet van andere groente.", en: "With dinner we often have lettuce with tomato, because the children don't like other vegetables." }, accept: ["salad leaves", "green salad", "head of lettuce"], drill: { jp: "De sla is helemaal bruin", en: "The lettuce has gone completely brown" }, hint: "SLAA. No plural; een krop sla = a head of lettuce. Also salad in general: een slaatje. Don't confuse with slaan (to hit, u39)." },
        { id: "nl-u86l1-paprika", type: "vocab", front: "de paprika", reading: "depaprika", meaning: "bell pepper", example: { jp: "Een rode paprika is zoeter dan een groene, maar hij is ook duurder.", en: "A red pepper is sweeter than a green one, but it's also more expensive." }, accept: ["sweet pepper", "capsicum", "red pepper (vegetable)"], drill: { jp: "De paprika ligt in de koelkast", en: "The pepper is in the fridge" }, hint: "PAA-pree-kaa, stress on the first syllable. Plural: paprika's. In Dutch it's the vegetable itself; the spice is paprikapoeder, and black pepper is de peper (u41)." },
        { id: "nl-u86l1-rijp", type: "vocab", front: "rijp", reading: "rijp", meaning: "ripe", example: { jp: "De tomaten op de markt zijn nu rijp en rood, maar in de winter smaken ze naar niets.", en: "The tomatoes at the market are ripe and red now, but in winter they taste of nothing." }, accept: ["ripened", "ready to eat", "mature (fruit)"], drill: { jp: "Die tomaat is nog niet rijp", en: "That tomato isn't ripe yet" }, hint: "RAYP, ij = 'ay'. -e form: rijpe tomaten. Not ripe yet: onrijp, or simply nog groen. Also figurative: rijp voor iets = ready for something." },
        { id: "nl-u86l1-prei", type: "vocab", front: "de prei", reading: "deprei", meaning: "leek", example: { jp: "In de winter maak ik vaak soep van prei en aardappels, want die zijn dan goedkoop.", en: "In winter I often make soup from leeks and potatoes, because they're cheap then." }, accept: ["leeks", "stalk of leek", "winter leek"], drill: { jp: "Snijd de prei in kleine stukjes", en: "Cut the leek into small pieces" }, hint: "PRAY, ei = 'ay'. Plural: preien. A winter vegetable here, like boerenkool (kale) and spruitjes (sprouts): what the Dutch eat when it's cold." },
        { id: "nl-u86l1-knoflook", type: "vocab", front: "de knoflook", reading: "deknoflook", meaning: "garlic", example: { jp: "Deze soep is lekker, maar er zit wel erg veel knoflook in.", en: "This soup is tasty, but there's a lot of garlic in it." }, accept: ["garlic bulb", "clove of garlic", "garlic clove"], drill: { jp: "Ik ruik de knoflook in de keuken", en: "I can smell the garlic in the kitchen" }, hint: "KNOF-lohk, stress on KNOF. No plural. One clove is een teentje knoflook — literally 'a little toe'. A de-word, though you'll mostly hear it without an article: wat knoflook." },
      ],
    },
    {
      id: "nl-u86l2",
      unit: 86,
      lesson: 2,
      title: "Dutch classics: herring, liquorice, hagelslag",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Recognise and talk about typically Dutch foods at the market and in the supermarket — and explain them to a visitor.",
      items: [
        { id: "nl-u86l2-haring", type: "vocab", front: "de haring", reading: "deharing", meaning: "herring", example: { jp: "Op de markt eet Joost een haring met ui, maar zijn vrouw vindt dat vies.", en: "At the market Joost eats a herring with onion, but his wife thinks that's disgusting." }, accept: ["raw herring", "pickled herring", "Dutch herring"], drill: { jp: "De haring is vandaag vers", en: "The herring is fresh today" }, hint: "HAA-ring. Plural: haringen. Hollandse Nieuwe = the first herring of the new season, in June — eaten raw, held by the tail." },
        { id: "nl-u86l2-stroopwafel", type: "vocab", front: "de stroopwafel", reading: "destroopwafel", meaning: "syrup waffle", example: { jp: "Op de markt in Gouda kun je verse stroopwafels kopen, die nog warm zijn.", en: "At the market in Gouda you can buy fresh syrup waffles that are still warm." }, accept: ["caramel waffle", "syrup wafer", "Dutch waffle cookie"], drill: { jp: "Leg de stroopwafel op je kopje thee", en: "Put the syrup waffle on your cup of tea" }, hint: "STROHP-waa-fel. Plural: stroopwafels. de stroop (syrup) + de wafel. Gouda is the stroopwafel town. Put it on your cup so the syrup warms up." },
        { id: "nl-u86l2-drop", type: "vocab", front: "de drop", reading: "dedrop", meaning: "liquorice", example: { jp: "De Nederlanders eten meer drop dan bijna elk ander land, maar veel buitenlanders vinden zoute drop vies.", en: "The Dutch eat more liquorice than almost any other country, but many foreigners find salty liquorice disgusting." }, accept: ["licorice", "salty liquorice", "black liquorice"], drill: { jp: "De drop is zout en zoet", en: "The liquorice is salty and sweet" }, hint: "DROP. No plural; one piece is een dropje. Zoet or zout (salty) — and dubbelzout for the brave." },
        { id: "nl-u86l2-pindakaas", type: "vocab", front: "de pindakaas", reading: "depindakaas", meaning: "peanut butter", example: { jp: "Hij eet elke dag een boterham met pindakaas, hoewel hij weet dat het niet heel gezond is.", en: "He eats a sandwich with peanut butter every day, although he knows it isn't very healthy." }, accept: ["peanut paste", "groundnut butter", "peanut spread"], drill: { jp: "De pindakaas is bijna op", en: "The peanut butter is nearly finished" }, hint: "PIN-daa-kaas. No plural. Literally 'peanut cheese' — 'butter' was reserved for real butter. de pinda = peanut." },
        { id: "nl-u86l2-hagelslag", type: "vocab", front: "de hagelslag", reading: "dehagelslag", meaning: "chocolate sprinkles", example: { jp: "Nederlandse kinderen eten hagelslag op brood, en buitenlanders kunnen dat bijna niet geloven.", en: "Dutch children eat chocolate sprinkles on bread, and foreigners can hardly believe it." }, accept: ["sprinkles", "hundreds and thousands", "chocolate vermicelli"], drill: { jp: "De hagelslag ligt overal op tafel", en: "There are sprinkles all over the table" }, hint: "HAA-khel-slakh. No plural. de hagel = hail — it looks like hail on your sandwich. After a birth you get beschuit met muisjes (aniseed sprinkles) instead." },
        { id: "nl-u86l2-vla", type: "vocab", front: "de vla", reading: "devla", meaning: "custard (Dutch vla)", example: { jp: "Als nagerecht eten we vaak vla, want de kinderen vinden dat het lekkerste wat er is.", en: "For dessert we often have vla, because the children think it's the best thing there is." }, accept: ["Dutch custard", "pouring custard", "vanilla custard"], drill: { jp: "De vla staat in de koelkast", en: "The vla is in the fridge" }, hint: "VLAA, v ≈ f. No plural. Sold in cartons like milk — een pak vla (u47). Vanilla, chocolate, or both swirled in one bowl." },
      ],
    },
    {
      id: "nl-u86l3",
      unit: 86,
      lesson: 3,
      title: "Dairy, cheese and what goes on bread",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Shop for the Dutch basics — dairy, quark, young or mature cheese, sandwich toppings, a pound of mince — and read what's in it.",
      items: [
        { id: "nl-u86l3-kwark", type: "vocab", front: "de kwark", reading: "dekwark", meaning: "quark (fresh cheese)", example: { jp: "'s Ochtends eet ik kwark met fruit, omdat ik geen brood wil.", en: "In the morning I have quark with fruit, because I don't want bread." }, accept: ["quark", "curd cheese", "fresh cheese"], drill: { jp: "De kwark is over de datum", en: "The quark is past its date" }, hint: "KWARK. A de-word, no plural. Thick, sour and fresh, eaten from the tub, often with fruit; magere kwark = low-fat quark." },
        { id: "nl-u86l3-zuivel", type: "vocab", front: "de zuivel", reading: "dezuivel", meaning: "dairy (products)", example: { jp: "In de supermarkt staat de zuivel vaak helemaal achteraan, zodat je eerst langs alle andere producten loopt.", en: "In the supermarket the dairy is often right at the back, so that you walk past all the other products first." }, accept: ["dairy", "dairy products", "milk products"], drill: { jp: "De zuivel staat bij de kaas", en: "The dairy is next to the cheese" }, hint: "ZUY-vel, with the ui of huis. No plural. Melk, kaas, yoghurt, vla — all zuivel. The Netherlands is one of the world's big dairy exporters." },
        { id: "nl-u86l3-gehakt", type: "vocab", front: "het gehakt", reading: "hetgehakt", meaning: "minced meat", example: { jp: "Ik koop een pond gehakt bij de slager, want dat is veel lekkerder dan uit de supermarkt.", en: "I buy half a kilo of mince at the butcher's, because it's much tastier than from the supermarket." }, accept: ["mince", "ground meat", "ground beef"], drill: { jp: "Het gehakt moet in de koelkast", en: "The mince has to go in the fridge" }, hint: "khe-HAKT. A het-word, no plural. From hakken = to chop. Een gehaktbal = a meatball — the classic Dutch Wednesday dinner." },
        { id: "nl-u86l3-belegen", type: "vocab", front: "belegen", reading: "belegen", meaning: "aged (of cheese)", example: { jp: "Wilt u jonge of belegen kaas? Belegen kaas is wat duurder, maar veel lekkerder.", en: "Would you like young or mature cheese? Mature cheese is a bit more expensive, but much tastier." }, accept: ["mature", "matured", "medium-aged"], drill: { jp: "Ik neem liever belegen kaas", en: "I'd rather have mature cheese" }, hint: "be-LAY-khen. Dutch cheese is sold by age: jong (young), jong belegen, belegen, extra belegen, oud. Never takes -e: belegen kaas, een belegen stuk." },
        { id: "nl-u86l3-broodbeleg", type: "vocab", front: "het broodbeleg", reading: "hetbroodbeleg", meaning: "sandwich topping", example: { jp: "Kaas, pindakaas, hagelslag: in Nederland is er heel veel broodbeleg in de supermarkt.", en: "Cheese, peanut butter, chocolate sprinkles: in the Netherlands there are lots of sandwich toppings in the supermarket." }, accept: ["sandwich filling", "bread topping", "spread for bread"], drill: { jp: "Het broodbeleg staat in de koelkast", en: "The sandwich toppings are in the fridge" }, hint: "BROHT-be-lekh. A het-word, no plural. Everything that goes on a slice of bread: kaas, ham, jam, pindakaas, hagelslag. A boterham met beleg is the standard Dutch lunch." },
        { id: "nl-u86l3-ingredient", type: "vocab", front: "het ingrediënt", reading: "hetingredient", meaning: "ingredient", example: { jp: "Lees altijd de ingrediënten op het pak, want er zit vaak meer suiker in dan je denkt.", en: "Always read the ingredients on the packet, because there's often more sugar in it than you think." }, accept: ["ingredients", "component", "what's in it"], drill: { jp: "Dit is het ingrediënt dat ontbreekt", en: "This is the ingredient that's missing" }, hint: "in-khree-dee-YENT, stress at the end; the trema shows that i and e are said apart. A het-word; plural ingrediënten. The list on a pack is de ingrediëntenlijst." },
      ],
    },
    {
      id: "nl-u86l4",
      unit: 86,
      lesson: 4,
      title: "Shopping well: stalls, packaging, dates",
      cefr: "B1",
      dominantMode: "produce",
      canDo: "Shop well: find the right stall, grab a trolley, avoid packaging, check the best-before date and choose fresh or organic food.",
      items: [
        { id: "nl-u86l4-kraam", type: "vocab", front: "de kraam", reading: "dekraam", meaning: "market stall", example: { jp: "Op zaterdag staat er een kraam met kaas op de markt, en je mag altijd eerst proeven.", en: "On Saturdays there's a cheese stall at the market, and you can always have a taste first." }, accept: ["stall", "booth (market)", "stand"], drill: { jp: "De kraam van Ahmed verkoopt vis", en: "Ahmed's stall sells fish" }, hint: "KRAAM. Plural: kramen. Een kraampje = a little stall. Also: de kraamzorg = the Dutch home care for a mother and baby after the birth." },
        { id: "nl-u86l4-winkelwagentje", type: "vocab", front: "het winkelwagentje", reading: "hetwinkelwagentje", meaning: "shopping trolley", example: { jp: "Voor een winkelwagentje heb je bij veel supermarkten een munt nodig, maar je krijgt hem terug.", en: "At many supermarkets you need a coin for a shopping trolley, but you get it back." }, accept: ["shopping cart", "trolley", "cart (shopping)"], drill: { jp: "Het winkelwagentje staat buiten", en: "The shopping trolley is outside" }, hint: "WIN-kel-waa-khen-tye. A het-word, a lexicalised diminutive; plural winkelwagentjes. de winkel + de wagen. Also called het karretje." },
        { id: "nl-u86l4-verpakking", type: "vocab", front: "de verpakking", reading: "deverpakking", meaning: "packaging", example: { jp: "Op de markt neem ik mijn eigen tas mee, omdat de groente daar zonder verpakking wordt verkocht.", en: "I take my own bag to the market, because the vegetables there are sold without packaging." }, accept: ["wrapping", "package (wrapper)", "packing"], drill: { jp: "De verpakking is van plastic", en: "The packaging is plastic" }, hint: "ver-PAK-king, v ≈ f. Plural: verpakkingen. From verpakken = to pack, to wrap (inpakken, u23, is for suitcases and presents)." },
        { id: "nl-u86l4-houdbaarheidsdatum", type: "vocab", front: "de houdbaarheidsdatum", reading: "dehoudbaarheidsdatum", meaning: "best-before date", example: { jp: "Kijk altijd naar de houdbaarheidsdatum, want melk is soms al na een paar dagen zuur.", en: "Always check the best-before date, because milk sometimes goes sour after just a few days." }, accept: ["expiry date", "use-by date", "sell-by date"], drill: { jp: "Waar staat de houdbaarheidsdatum", en: "Where's the best-before date" }, hint: "HOWT-baar-hayts-daa-tum. houdbaar (keeps) + -heid + de datum (u48). On the pack: 'tenminste houdbaar tot' = best before; 'te gebruiken tot' = use by, which is stricter." },
        { id: "nl-u86l4-biologisch", type: "vocab", front: "biologisch", reading: "biologisch", meaning: "organic", example: { jp: "Biologisch vlees is duurder, maar de dieren hebben meer ruimte en lopen ook buiten.", en: "Organic meat is more expensive, but the animals have more space and go outside too." }, accept: ["organically grown", "biological", "bio"], drill: { jp: "Dit brood is biologisch", en: "This bread is organic" }, hint: "bee-yo-LOH-khees, final -isch said -ees. -e form: biologische eieren. Shortened to bio in shops; the EKO label is the Dutch organic mark." },
        { id: "nl-u86l4-vers", type: "vocab", front: "vers", reading: "vers", meaning: "fresh", example: { jp: "De vis op de markt is altijd vers, omdat hij 's ochtends vroeg uit IJmuiden komt.", en: "The fish at the market is always fresh, because it comes from IJmuiden early in the morning." }, accept: ["freshly made", "just picked", "newly baked"], drill: { jp: "Het brood is niet vers meer", en: "The bread isn't fresh any more" }, hint: "VERS, v ≈ f. -e form: verse vis, but vers brood (a het-word). Vers van de pers = hot off the press. Not the same as fris (cool, refreshing)." },
      ],
    },
  ],
};

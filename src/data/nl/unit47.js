// NL Unit 47 — Hoeveelheden, verpakkingen en het verkleinwoord ("Quantities, packaging and the diminutive") — A2
// Slot u47, coverage strand. A1 owns het stuk and genoeg (u18): used freely here.
//
// THE DIMINUTIVE SYSTEM is taught in lesson 3, through LEXICALISED -je words that
// are their own entries in a Dutch dictionary (het hapje, het zakje, het kopje,
// het plakje, het snoepje, het koekje). The productive rule rides in their hints:
//   • every diminutive is a HET-word, even of a de-noun (de fles → het flesje)
//   • -je after most consonants (zak → zakje, kop → kopje)
//   • -tje after a vowel, or after l/n/r/w following a long vowel (ei → eitje, stoel → stoeltje)
//   • -pje after m (boom → boompje)
//   • -etje after a short vowel + l/m/n/r/ng (bal → balletje, ding → dingetje)
//   • plural: add -s (flesjes)
// Per the unit1 convention, a PRODUCTIVE diminutive of a taught noun (het huisje)
// is never carded — it lives in hints only.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT47 = {
  id: "nl-u47",
  lang: "nl",
  title: "Hoeveelheden, verpakkingen en het verkleinwoord",
  order: 47,
  stage: "a2",
  lessons: [
    {
      id: "nl-u47l1",
      unit: 47,
      lesson: 1,
      title: "Bottles, boxes, cartons and bags",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Ask for food and drink by its packaging: een fles wijn, een pak melk, een zak appels, een blik soep.",
      items: [
        { id: "nl-u47l1-fles", type: "vocab", front: "de fles", reading: "defles", meaning: "bottle", example: { jp: "Wij drinken een fles wijn bij het eten.", en: "We're having a bottle of wine with the meal." }, accept: ["flask", "wine bottle", "carafe"], drill: { jp: "De fles is leeg", en: "The bottle is empty" }, hint: "FLES. Plural: flessen. Een fles water, een fles wijn — no 'of' after a container word. Many bottles carry statiegeld, a deposit you get back at the supermarket." },
        { id: "nl-u47l1-doos", type: "vocab", front: "de doos", reading: "dedoos", meaning: "box (cardboard)", example: { jp: "De boeken zitten nog in een doos.", en: "The books are still in a box." }, accept: ["carton", "cardboard box", "box"], drill: { jp: "De doos is vol", en: "The box is full" }, hint: "DOHS. Plural: dozen — s becomes z. Een doos koekjes = a box of biscuits. The small one is het doosje." },
        { id: "nl-u47l1-pak", type: "vocab", front: "het pak", reading: "hetpak", meaning: "carton (pack)", example: { jp: "Ik koop een pak melk en een brood.", en: "I'm buying a carton of milk and a loaf of bread." }, accept: ["pack", "packet", "suit (clothes)"], drill: { jp: "Het pak melk is leeg", en: "The carton of milk is empty" }, hint: "PAK, short a. A het-word; plural pakken. Milk, juice and yoghurt come in een pak. The same word is a man's suit: een pak dragen." },
        { id: "nl-u47l1-zak", type: "vocab", front: "de zak", reading: "dezak", meaning: "sack (bag)", example: { jp: "Ik koop een zak appels op de markt.", en: "I'm buying a bag of apples at the market." }, accept: ["bag", "pocket", "plastic bag"], drill: { jp: "De zak is te klein", en: "The bag is too small" }, hint: "ZAK, buzzing z. Plural: zakken. A bag you fill and throw away or a sack — and also a POCKET: in mijn zak. A bag you carry around is de tas (u18)." },
        { id: "nl-u47l1-blik", type: "vocab", front: "het blik", reading: "hetblik", meaning: "tin (can)", example: { jp: "Er zit nog soep in het blik.", en: "There's still some soup in the tin." }, accept: ["can", "tin can", "canned food"], drill: { jp: "Ik zoek het blik met soep", en: "I'm looking for the tin of soup" }, hint: "BLIK. A het-word; plural blikken. Soep uit blik = tinned soup. Careful: de blik (a de-word) is a different word, 'a glance'." },
        { id: "nl-u47l1-pot", type: "vocab", front: "de pot", reading: "depot", meaning: "jar (pot)", example: { jp: "Ik doe de soep in een pot.", en: "I'm putting the soup in a jar." }, accept: ["pot", "container", "jam jar"], drill: { jp: "De pot staat in de kast", en: "The jar is in the cupboard" }, hint: "POT, short o. Plural: potten. A glass jar (een pot jam) or a pot for plants. A cooking pot is de pan." },
      ],
    },
    {
      id: "nl-u47l2",
      unit: 47,
      lesson: 2,
      title: "Kilos, pounds and litres",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Buy by weight and volume at the market: een kilo appels, een pond kaas, een liter melk, een paar broodjes.",
      items: [
        { id: "nl-u47l2-kilo", type: "vocab", front: "de kilo", reading: "dekilo", meaning: "kilo", example: { jp: "Een kilo appels kost twee euro.", en: "A kilo of apples costs two euros." }, accept: ["kilogram", "kg", "kilogramme"], drill: { jp: "Hoeveel kost de kilo", en: "How much is it per kilo" }, hint: "KEE-loh. After a number it stays singular: twee kilo. On its own the plural is kilo's (apostrophe after a final long vowel)." },
        { id: "nl-u47l2-pond", type: "vocab", front: "het pond", reading: "hetpond", meaning: "pound (half a kilo)", example: { jp: "Mag ik een pond kaas, alstublieft?", en: "May I have a pound of cheese, please?" }, accept: ["half a kilo", "five hundred grams", "lb"], drill: { jp: "Het pond kaas kost vijf euro", en: "The pound of cheese costs five euros" }, hint: "PONT, final d = t. In a Dutch shop een pond is exactly half a kilo, not the English 454 grams. Also the British currency: het Britse pond." },
        { id: "nl-u47l2-liter", type: "vocab", front: "de liter", reading: "deliter", meaning: "litre", example: { jp: "Ik drink elke dag een liter water.", en: "I drink a litre of water every day." }, accept: ["litres", "one litre", "litre bottle", "liter", "liters", "one liter", "liter bottle"], drill: { jp: "De liter melk kost een euro", en: "The litre of milk costs one euro" }, hint: "LEE-ter. Plural: liters, but after a number it stays singular: twee liter melk." },
        { id: "nl-u47l2-meter", type: "vocab", front: "de meter", reading: "demeter", meaning: "metre", example: { jp: "Het touw is tien meter lang.", en: "The rope is ten metres long." }, accept: ["metres", "one metre", "metre length", "meter", "meters", "one meter", "meter length"], drill: { jp: "Hoeveel kost de meter", en: "How much is it per metre" }, hint: "MAY-ter. Plural: meters, but after a number it stays singular: tien meter. Its family: de centimeter, de kilometer. Measuring is meten (u34)." },
        { id: "nl-u47l2-eenpaar", type: "vocab", front: "een paar", reading: "eenpaar", meaning: "a few (a couple)", example: { jp: "Ik ga een paar dagen naar Rotterdam.", en: "I'm going to Rotterdam for a few days." }, accept: ["a couple of", "some", "a couple"], drill: { jp: "Wacht een paar minuten", en: "Wait a few minutes" }, hint: "un PAAR. Een paar + plural = a few: een paar minuten. Careful: with things that come in twos it means 'a pair' — een paar schoenen = a pair of shoes. Het paar is also a couple (two people)." },
        { id: "nl-u47l2-helft", type: "vocab", front: "de helft", reading: "dehelft", meaning: "half (noun)", example: { jp: "De helft van de klas is ziek.", en: "Half of the class is ill." }, accept: ["one half", "half of it", "fifty percent"], drill: { jp: "Ik eet de helft van het brood", en: "I'm eating half of the bread" }, hint: "HELFT. The noun 'a half'; the adjective is half (u5): een half brood = de helft van het brood. Plural: helften." },
        { id: "nl-u47l2-anderhalf", type: "vocab", front: "anderhalf", reading: "anderhalf", meaning: "one and a half", example: { jp: "De film duurt anderhalf uur, dus we zijn om tien uur weer thuis.", en: "The film lasts an hour and a half, so we'll be back home at ten." }, accept: ["1.5", "one and a half times", "one-and-a-half"], drill: { jp: "Ons kind is anderhalf jaar oud", en: "Our child is one and a half years old" }, hint: "AN-der-half. Literally 'the other half': one whole, then half of the second. No een in front: anderhalf uur. Before a de-word it takes -e: anderhalve kilo. 2½ is tweeënhalf." },
      ],
    },
    {
      id: "nl-u47l3",
      unit: 47,
      lesson: 3,
      title: "Small words: the diminutive -je",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Recognise the Dutch diminutive -je, know it is always a het-word, and use the everyday -je words: een kopje koffie, een hapje, een plakje kaas.",
      items: [
        { id: "nl-u47l3-hapje", type: "vocab", front: "het hapje", reading: "hethapje", meaning: "snack (bite to eat)", example: { jp: "Op het feest waren er veel lekkere hapjes.", en: "There were lots of tasty nibbles at the party." }, accept: ["bite to eat", "nibble", "small snack"], drill: { jp: "Het hapje is voor jou", en: "The snack is for you" }, hint: "HAP-yuh. From de hap (a bite) + -je, but its own word now. RULE 1: every diminutive is a het-word, even when the noun is a de-word — de fles, but het flesje. RULE 2: plural with -s: hapjes. Een hapje eten = to grab a bite; at a party de hapjes are the nibbles." },
        { id: "nl-u47l3-zakje", type: "vocab", front: "het zakje", reading: "hetzakje", meaning: "small bag (packet)", example: { jp: "Mag ik een zakje voor de broodjes?", en: "Can I have a little bag for the rolls?" }, accept: ["sachet", "little bag", "packet"], drill: { jp: "Het zakje ligt op de tafel", en: "The little bag is on the table" }, hint: "ZAK-yuh. de zak + -je: after most consonants the ending is plain -je. Een zakje chips, een theezakje (teabag). Plural: zakjes." },
        { id: "nl-u47l3-kopje", type: "vocab", front: "het kopje", reading: "hetkopje", meaning: "cup", example: { jp: "Wil je een kopje koffie?", en: "Would you like a cup of coffee?" }, accept: ["teacup", "coffee cup", "cupful"], drill: { jp: "Het kopje thee is nog warm", en: "The cup of tea is still warm" }, hint: "KOP-yuh. From de kop (mug; also head), but kopje is THE everyday word for a cup. A kopje koffie is the Dutch social ritual. Plural: kopjes." },
        { id: "nl-u47l3-plakje", type: "vocab", front: "het plakje", reading: "hetplakje", meaning: "slice (thin)", example: { jp: "Op mijn brood eet ik twee plakjes kaas.", en: "I have two slices of cheese on my bread." }, accept: ["sliver", "thin piece", "rasher"], drill: { jp: "Het plakje kaas is voor Emma", en: "The slice of cheese is for Emma" }, hint: "PLAK-yuh. A thick slab is de plak; the thin slice you put on bread is een plakje — kaas, worst, komkommer. Plural: plakjes. A slice of bread is een boterham (u6)." },
        { id: "nl-u47l3-snoepje", type: "vocab", front: "het snoepje", reading: "hetsnoepje", meaning: "sweet (piece of candy)", example: { jp: "De kinderen krijgen een snoepje bij de kassa.", en: "The children get a sweet at the checkout." }, accept: ["candy", "sweetie", "piece of candy"], drill: { jp: "Het snoepje ligt in mijn tas", en: "The sweet is in my bag" }, hint: "SNOOP-yuh, oe = 'oo'. Het snoep is sweets in general (uncountable); one piece is een snoepje. Snoepen = to eat sweets. Plural: snoepjes." },
        { id: "nl-u47l3-koekje", type: "vocab", front: "het koekje", reading: "hetkoekje", meaning: "biscuit (cookie)", example: { jp: "In Nederland krijg je bij de koffie vaak een koekje.", en: "In the Netherlands you often get a biscuit with your coffee." }, accept: ["cookie", "small cake", "sweet biscuit"], drill: { jp: "Het koekje is lekker", en: "The biscuit is tasty" }, hint: "KOOK-yuh. From de koek (cake, gingerbread). English 'cookie' comes from this word. Other endings you will meet: -tje after a vowel (het eitje), -pje after m (het boompje), -etje after a short vowel (het balletje)." },
      ],
    },
    {
      id: "nl-u47l4",
      unit: 47,
      lesson: 4,
      title: "How much and how many",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say roughly or exactly how much or how many — sommige, enkele, ongeveer, precies, allemaal — and who gets the rest.",
      items: [
        { id: "nl-u47l4-sommige", type: "vocab", front: "sommige", reading: "sommige", meaning: "some (certain ones)", example: { jp: "Sommige winkels zijn op zondag dicht.", en: "Some shops are closed on Sundays." }, accept: ["certain", "some of", "a few of"], drill: { jp: "Sommige mensen drinken geen koffie", en: "Some people don't drink coffee" }, hint: "SOM-mi-khe. Goes before a plural: sommige mensen, sommige dagen. As a pronoun it takes -n: sommigen = some people. It means SOME of a group, never an amount — 'some bread' is wat brood." },
        { id: "nl-u47l4-ongeveer", type: "vocab", front: "ongeveer", reading: "ongeveer", meaning: "about (approximately)", example: { jp: "Het brood kost ongeveer drie euro.", en: "The bread costs about three euros." }, accept: ["approximately", "roughly", "around"], drill: { jp: "Het is ongeveer tien minuten lopen", en: "It's about a ten-minute walk" }, hint: "on-khe-VEER, stress on the last syllable. Goes in front of a number or amount: ongeveer twintig mensen." },
        { id: "nl-u47l4-precies", type: "vocab", front: "precies", reading: "precies", meaning: "exactly (precisely)", example: { jp: "De trein vertrekt precies om acht uur.", en: "The train leaves at exactly eight o'clock." }, accept: ["precisely", "exact", "just so"], drill: { jp: "Dat is precies goed", en: "That's exactly right" }, hint: "pre-SEES, stress at the end. On its own, Precies! = Exactly! — the everyday way to agree." },
        { id: "nl-u47l4-hoeveelheid", type: "vocab", front: "de hoeveelheid", reading: "dehoeveelheid", meaning: "amount (quantity)", example: { jp: "Kijk goed naar de hoeveelheid suiker in het recept.", en: "Look carefully at the amount of sugar in the recipe." }, accept: ["quantity", "volume", "sum"], drill: { jp: "De hoeveelheid is genoeg voor vier", en: "The amount is enough for four" }, hint: "HOO-vayl-hayt: hoeveel (u12) + -heid. Every -heid noun is a de-word. Plural: hoeveelheden." },
        { id: "nl-u47l4-aantal", type: "vocab", front: "het aantal", reading: "hetaantal", meaning: "number (count)", example: { jp: "Het aantal toeristen in Amsterdam is heel groot.", en: "The number of tourists in Amsterdam is very large." }, accept: ["count", "quantity of", "number of"], drill: { jp: "Het aantal kinderen in de klas is groot", en: "The number of children in the class is large" }, hint: "AAN-tal. How many there are; a phone or house number is het nummer. Een aantal = a number of, several: een aantal mensen." },
        { id: "nl-u47l4-allemaal", type: "vocab", front: "allemaal", reading: "allemaal", meaning: "all (of them)", example: { jp: "We gaan allemaal naar het feest.", en: "We're all going to the party." }, accept: ["all of us", "everybody", "all of it"], drill: { jp: "De koekjes zijn allemaal op", en: "The biscuits are all gone" }, hint: "AL-le-maal. Comes after the verb: we gaan allemaal, ze zijn allemaal op (all used up). In front of a noun use alle: alle kinderen." },
        { id: "nl-u47l4-rest", type: "vocab", front: "de rest", reading: "derest", meaning: "rest (remainder)", example: { jp: "Ik eet een broodje en jij eet de rest.", en: "I'm eating one roll and you eat the rest." }, accept: ["rest", "remainder", "what is left", "leftovers"], drill: { jp: "Wie drinkt de rest", en: "Who is drinking the rest" }, hint: "Said as in English, with a Dutch r. A de-word, no plural in this sense: what is left over. De rest van… = the rest of…" },
        { id: "nl-u47l4-enkele", type: "vocab", front: "enkele", reading: "enkele", meaning: "a few (written, formal)", example: { jp: "Er waren maar enkele mensen op het feest.", en: "There were only a few people at the party." }, accept: ["several", "a number of", "a handful of"], drill: { jp: "Ik heb enkele vragen", en: "I have several questions" }, hint: "EN-kuh-luh. Written and a bit formal; in speech people say een paar. Only before a plural noun: enkele dagen. Enkel on its own means 'single' or 'only': een enkele reis = a one-way ticket." },
      ],
    },
  ],
};

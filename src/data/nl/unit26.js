// NL Unit 26 — Natuur en dieren ("Nature and animals") — A2
// Slot u26. Theme fixed by the A2 allocation: pets, farm and wild animals,
// trees and plants. Conventions: nl/unit1.js.
//
// All twelve allocated fronts are carded. Fill: het huisdier, aaien, uitlaten,
// het varken, het schaap, de kip, voeren, de eend, de muis, de vlinder,
// het blad, het park. de tuin is u30's, de natuur u34's, de boer and the
// landscape (zee, dijk, polder) u49's — none of them carded or used here.
// Animal nouns carry their plural in the hint (rule 1); several are irregular
// (koe → koeien, schaap → schapen, blad → bladeren/bladen).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT26 = {
  id: "nl-u26",
  lang: "nl",
  title: "Natuur en dieren",
  order: 26,
  stage: "a2",
  lessons: [
    {
      id: "nl-u26l1",
      unit: 26,
      lesson: 1,
      title: "Pets",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about your pets and looking after them: Wij hebben een hond en een kat. Elke ochtend laat ik de hond uit.",
      items: [
        { id: "nl-u26l1-hond", type: "vocab", front: "de hond", reading: "dehond", meaning: "dog", example: { jp: "Onze hond is oud, maar hij wil nog elke dag wandelen.", en: "Our dog is old, but he still wants a walk every day." }, accept: ["dogs", "hound", "puppy (dog)"], drill: { jp: "De hond slaapt in de keuken", en: "The dog sleeps in the kitchen" }, hint: "HONT, final d says t. Plural: honden. Pas op voor de hond = beware of the dog. A puppy is een puppy or een jonge hond." },
        { id: "nl-u26l1-kat", type: "vocab", front: "de kat", reading: "dekat", meaning: "cat", example: { jp: "De kat ligt de hele dag op de bank.", en: "The cat lies on the sofa all day." }, accept: ["cats", "kitty", "pussycat"], drill: { jp: "De kat wil eten", en: "The cat wants to eat" }, hint: "KAT, short a. Plural: katten. People also say de poes, especially for a pet cat. Een jonge kat = a kitten." },
        { id: "nl-u26l1-konijn", type: "vocab", front: "het konijn", reading: "hetkonijn", meaning: "rabbit", example: { jp: "Mijn dochter heeft een wit konijn als huisdier.", en: "My daughter has a white rabbit as a pet." }, accept: ["bunny", "rabbits", "pet rabbit"], drill: { jp: "Het konijn eet een appel", en: "The rabbit is eating an apple" }, hint: "ko-NAYN, ij ≈ ay. A het-word; plural konijnen. Wild rabbits live all over the Dutch dunes." },
        { id: "nl-u26l1-huisdier", type: "vocab", front: "het huisdier", reading: "hethuisdier", meaning: "pet", example: { jp: "Heb jij een huisdier? Ja, twee katten.", en: "Do you have a pet? Yes, two cats." }, accept: ["pets", "domestic animal", "companion animal"], drill: { jp: "Het huisdier van Sanne is een hond", en: "Sanne's pet is a dog" }, hint: "HUYS-dier: het huis + het dier (animal). Plural: huisdieren. A het-word because het dier is." },
        { id: "nl-u26l1-aaien", type: "vocab", front: "aaien", reading: "aaien", meaning: "to stroke (an animal)", example: { jp: "Het kind aait de kat, en de kat vindt het lekker.", en: "The child strokes the cat, and the cat likes it." }, accept: ["stroke", "pat", "pet (stroke)", "caress"], drill: { jp: "Mag ik de hond aaien", en: "May I stroke the dog" }, hint: "AA-yen: long aa, then a y-glide. Weak: aaide, heeft geaaid. Gently stroking a pet, or a child's head." },
        { id: "nl-u26l1-uitlaten", type: "vocab", front: "uitlaten", reading: "uitlaten", meaning: "to walk (the dog)", example: { jp: "Elke ochtend laat ik de hond uit in het park.", en: "Every morning I walk the dog in the park." }, accept: ["take the dog out", "walk the dog", "let out (the dog)"], drill: { jp: "Ik moet de hond nog uitlaten", en: "I still have to walk the dog" }, hint: "UYT-laa-ten. Separable: ik laat de hond uit — past liet uit, perfect heeft uitgelaten. Literally 'let out'. Dog owners do it three times a day." },
      ],
    },
    {
      id: "nl-u26l2",
      unit: 26,
      lesson: 2,
      title: "On the farm",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Name the farm animals and what they do: De koe geeft melk. Het paard eet gras. De kinderen voeren de eenden.",
      items: [
        { id: "nl-u26l2-paard", type: "vocab", front: "het paard", reading: "hetpaard", meaning: "horse", example: { jp: "Mijn zus rijdt elke zaterdag op een paard.", en: "My sister rides a horse every Saturday." }, accept: ["horses", "steed", "pony (horse)"], drill: { jp: "Het paard eet gras", en: "The horse is eating grass" }, hint: "PAART, final d says t. A het-word; plural paarden. Paardrijden = horse riding." },
        { id: "nl-u26l2-koe", type: "vocab", front: "de koe", reading: "dekoe", meaning: "cow", example: { jp: "In Nederland zie je veel koeien in het gras.", en: "In the Netherlands you see a lot of cows in the grass." }, accept: ["cows", "cattle", "dairy cow"], drill: { jp: "De koe geeft melk", en: "The cow gives milk" }, hint: "KOO, oe says oo. Irregular plural: koeien. The black-and-white Dutch cow is famous; its milk becomes Gouda and Edam." },
        { id: "nl-u26l2-varken", type: "vocab", front: "het varken", reading: "hetvarken", meaning: "pig", example: { jp: "In de zomer ligt het varken graag in de zon.", en: "In summer the pig likes lying in the sun." }, accept: ["pigs", "hog", "swine"], drill: { jp: "Het varken is heel groot", en: "The pig is very big" }, hint: "VAR-ken. A het-word; plural varkens. Het varkensvlees = pork. Also an insult: Je bent een varken!" },
        { id: "nl-u26l2-schaap", type: "vocab", front: "het schaap", reading: "hetschaap", meaning: "sheep", example: { jp: "Het schaap eet de hele dag gras.", en: "The sheep eats grass all day." }, accept: ["ewe", "sheep (plural)", "domestic sheep"], drill: { jp: "Het schaap is wit", en: "The sheep is white" }, hint: "SKHAAP: sch = s + throat ch. A het-word; plural schapen (unlike English, it changes). Het lam = lamb. Sheep keep the grass on the Dutch dikes short." },
        { id: "nl-u26l2-kip", type: "vocab", front: "de kip", reading: "dekip", meaning: "chicken (hen)", example: { jp: "Wij hebben drie kippen, dus we hebben elke dag eieren.", en: "We have three hens, so we have eggs every day." }, accept: ["hen", "hens", "chickens", "poultry"], drill: { jp: "De kip is van oma", en: "The hen belongs to grandma" }, hint: "KIP, short i. Plural: kippen. Both the live bird and the meat: kip met rijst. De haan = rooster; het ei (u6) = egg." },
        { id: "nl-u26l2-voeren", type: "vocab", front: "voeren", reading: "voeren", meaning: "to feed (animals)", example: { jp: "De kinderen voeren de eenden brood bij de gracht.", en: "The children feed the ducks bread by the canal." }, accept: ["feed", "give food to", "give feed to"], drill: { jp: "Mag ik het paard voeren", en: "May I feed the horse" }, hint: "VOO-ren, oe says oo. Weak: voerde, heeft gevoerd. Het voer = animal feed. For people Dutch says eten geven: de baby eten geven." },
      ],
    },
    {
      id: "nl-u26l3",
      unit: 26,
      lesson: 3,
      title: "Animals big and small",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Recognise the animals you meet in town and country: vogels, vissen, eenden, een muis in de keuken.",
      items: [
        { id: "nl-u26l3-dier", type: "vocab", front: "het dier", reading: "hetdier", meaning: "animal", example: { jp: "Welk dier vind jij het mooist?", en: "Which animal do you think is the most beautiful?" }, accept: ["animals", "creature", "beast"], drill: { jp: "Het dier is heel klein", en: "The animal is very small" }, hint: "DIER, long ie. A het-word; plural dieren. De dierentuin = zoo; de dierenarts = vet." },
        { id: "nl-u26l3-vogel", type: "vocab", front: "de vogel", reading: "devogel", meaning: "bird", example: { jp: "In de lente zie je veel vogels in de stad.", en: "In spring you see a lot of birds in the city." }, accept: ["birds", "songbird", "fowl (bird)"], drill: { jp: "De vogel vliegt naar Afrika", en: "The bird flies to Africa" }, hint: "VOO-khel, throat g. Plural: vogels. Het vogeltje = little bird." },
        { id: "nl-u26l3-vis", type: "vocab", front: "de vis", reading: "devis", meaning: "fish", example: { jp: "Op vrijdag eten we vaak vis.", en: "On Fridays we often eat fish." }, accept: ["fishes", "fish dish", "fish (food)"], drill: { jp: "De vis zwemt in het water", en: "The fish swims in the water" }, hint: "VIS, short i, the s stays sharp. Plural: vissen. Both the animal and the food (no article for food: ik eet vis). Vissen is also the verb 'to fish'. Raw herring with onions is the Dutch street snack." },
        { id: "nl-u26l3-eend", type: "vocab", front: "de eend", reading: "deeend", meaning: "duck", example: { jp: "Op de gracht zwemmen veel eenden.", en: "Lots of ducks swim on the canal." }, accept: ["ducks", "duck (bird)", "mallard"], drill: { jp: "De eend eet het brood", en: "The duck eats the bread" }, hint: "AYNT, long ee, final d says t. Plural: eenden. Feeding the eenden is a Dutch childhood ritual." },
        { id: "nl-u26l3-muis", type: "vocab", front: "de muis", reading: "demuis", meaning: "mouse", example: { jp: "Er zit een muis in de keuken!", en: "There's a mouse in the kitchen!" }, accept: ["mice", "little mouse", "computer mouse"], drill: { jp: "De kat zoekt de muis", en: "The cat is looking for the mouse" }, hint: "MUYS, the ui of huis. Plural: muizen. Also the computer mouse. Muisstil = as quiet as a mouse." },
        { id: "nl-u26l3-vlinder", type: "vocab", front: "de vlinder", reading: "devlinder", meaning: "butterfly", example: { jp: "In de zomer zie je veel vlinders bij de bloemen.", en: "In summer you see a lot of butterflies by the flowers." }, accept: ["butterflies", "flying insect", "colourful insect", "colorful insect"], drill: { jp: "De vlinder is heel mooi", en: "The butterfly is very beautiful" }, hint: "VLIN-der. Plural: vlinders. Vlinders in je buik = butterflies in your stomach — the feeling of being verliefd (u22)." },
      ],
    },
    {
      id: "nl-u26l4",
      unit: 26,
      lesson: 4,
      title: "Trees, flowers, grass — and the seasons",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe green places through the seasons: Op zondag wandelen we in het bos. In de herfst vallen de bladeren van de bomen.",
      items: [
        { id: "nl-u26l4-boom", type: "vocab", front: "de boom", reading: "deboom", meaning: "tree", example: { jp: "Achter ons huis staat een grote boom.", en: "There's a big tree behind our house." }, accept: ["trees", "small tree", "shade tree"], drill: { jp: "De boom is heel oud", en: "The tree is very old" }, hint: "BOOM, long oo — not English 'boom'. Plural: bomen. A tree staat (stands): er staat een boom. De kerstboom = Christmas tree." },
        { id: "nl-u26l4-bloem", type: "vocab", front: "de bloem", reading: "debloem", meaning: "flower", example: { jp: "Ik koop op de markt bloemen voor mijn moeder.", en: "I buy flowers for my mother at the market." }, accept: ["flowers", "blossom", "bloom"], drill: { jp: "De bloem is rood", en: "The flower is red" }, hint: "BLOOM, oe says oo. Plural: bloemen. Het bloemetje = a little bunch you bring when you visit. Tulips (tulpen) are the famous Dutch ones." },
        { id: "nl-u26l4-bos", type: "vocab", front: "het bos", reading: "hetbos", meaning: "forest", example: { jp: "Op zondag wandelen we in het bos.", en: "On Sundays we go for a walk in the forest." }, accept: ["wood", "woods", "woodland"], drill: { jp: "Het bos is groot en rustig", en: "The forest is big and quiet" }, hint: "BOS, short o, the s stays sharp. A het-word; plural bossen. Also a bunch: een bos bloemen." },
        { id: "nl-u26l4-gras", type: "vocab", front: "het gras", reading: "hetgras", meaning: "grass", example: { jp: "Het gras is nat van de regen.", en: "The grass is wet from the rain." }, accept: ["lawn", "turf", "grassland"], drill: { jp: "De kinderen zitten in het gras", en: "The children are sitting in the grass" }, hint: "KHRAS, throat g. A het-word, rarely plural. Niet op het gras lopen! = Keep off the grass." },
        { id: "nl-u26l4-blad", type: "vocab", front: "het blad", reading: "hetblad", meaning: "leaf", example: { jp: "In de herfst vallen de bladeren van de bomen.", en: "In autumn the leaves fall from the trees." }, accept: ["leaves", "foliage", "sheet (of paper)"], drill: { jp: "Het blad is geel", en: "The leaf is yellow" }, hint: "BLAT, final d says t. A het-word with two plurals: bladeren (leaves) and bladen (sheets of paper, magazines). Also a tray." },
        { id: "nl-u26l4-park", type: "vocab", front: "het park", reading: "hetpark", meaning: "park", example: { jp: "Na het werk wandel ik in het park.", en: "After work I go for a walk in the park." }, accept: ["parks", "public garden", "green space"], drill: { jp: "Wij gaan naar het park", en: "We're going to the park" }, hint: "PARK, with a rolled or throaty r. A het-word; plural parken. Het Vondelpark in Amsterdam is the famous one. Parkeren (to park a car) is a different word." },
        { id: "nl-u26l4-seizoen", type: "vocab", front: "het seizoen", reading: "hetseizoen", meaning: "season", example: { jp: "Nederland heeft vier seizoenen.", en: "The Netherlands has four seasons." }, accept: ["the season", "time of year", "seasons"], drill: { jp: "Het is het seizoen voor soep", en: "It is the season for soup" }, hint: "sei = 'say', oe = 'oo': say-ZOON. From French saison. A het-word. Plural seizoenen." },
      ],
    },
  ],
};

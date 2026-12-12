// NL Unit 43 — Het uiterlijk ("Appearance") — A2
// Slot: coverage-a2-4, themed on how people look. Hair and face, build and size,
// likeness, and the hairdresser. het haar, het gezicht (u11) and de bril (u15) are A1
// and used freely. Adjectives are headworded in the base form (convention 3), so every
// drill is predicative or uses an indefinite het-noun. blond keeps a parenthetical gloss
// like warm (u8): an advisory meaning-free-pass warning, accepted for a cognate.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT43 = {
  id: "nl-u43",
  lang: "nl",
  title: "Het uiterlijk",
  order: 43,
  stage: "a2",
  lessons: [
    {
      id: "nl-u43l1",
      unit: 43,
      lesson: 1,
      title: "Hair, beard and skin",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Describe someone's hair, beard and skin — blond, curly, bald, a moustache.",
      items: [
        { id: "nl-u43l1-baard", type: "vocab", front: "de baard", reading: "debaard", meaning: "beard", example: { jp: "Mijn opa had een lange grijze baard.", en: "My grandpa had a long grey beard." }, accept: ["beard", "full beard", "whiskers"], drill: { jp: "De baard van Joost is rood", en: "Joost's beard is red" }, hint: "BAHRT — final d said t. A de-word; plural baarden. een baard laten staan = to grow a beard, literally to let it stand." },
        { id: "nl-u43l1-snor", type: "vocab", front: "de snor", reading: "desnor", meaning: "moustache", example: { jp: "Vroeger had mijn vader een snor.", en: "My father used to have a moustache." }, accept: ["moustache", "mustache", "tache"], drill: { jp: "De snor is nieuw", en: "The moustache is new" }, hint: "SNOR, short o. A de-word; plural snorren. Slang: dat zit wel snor = that'll be fine." },
        { id: "nl-u43l1-blond", type: "vocab", front: "blond", reading: "blond", meaning: "blond (hair)", example: { jp: "Toen ik klein was, had ik blond haar.", en: "When I was little, I had blond hair." }, accept: ["blonde", "fair-haired", "light-haired"], drill: { jp: "Haar zus is ook blond", en: "Her sister is blond too" }, hint: "BLONT — final d said t. -e form: blonde krullen, het blonde meisje. Other hair colours use the colour words: bruin, zwart, grijs, and rood for ginger." },
        { id: "nl-u43l1-krullend", type: "vocab", front: "krullend", reading: "krullend", meaning: "curly", example: { jp: "Het meisje had lang krullend haar.", en: "The girl had long curly hair." }, accept: ["curled", "wavy (curly)", "frizzy"], drill: { jp: "Hij heeft kort krullend haar", en: "He has short curly hair" }, hint: "KRUL-lunt — final d said t. From krullen (to curl); used before a noun: krullend haar. de krullen = the curls, and Ze heeft krullen = she has curly hair." },
        { id: "nl-u43l1-kaal", type: "vocab", front: "kaal", reading: "kaal", meaning: "bald", example: { jp: "Mijn opa is helemaal kaal.", en: "My grandpa is completely bald." }, accept: ["hairless", "bare", "shaven-headed"], drill: { jp: "Hij was al jong kaal", en: "He was bald when he was still young" }, hint: "KAHL, long aa. -e form: een kale man. Also bare or empty: een kale boom (no leaves), een kale kamer (no furniture)." },
        { id: "nl-u43l1-huid", type: "vocab", front: "de huid", reading: "dehuid", meaning: "skin", example: { jp: "Mijn huid was rood van de zon.", en: "My skin was red from the sun." }, accept: ["skin", "complexion", "hide (skin)"], drill: { jp: "De huid van mijn handen is droog", en: "The skin on my hands is dry" }, hint: "HUYT with the rounded ui, final d said t. A de-word; plural huiden. Human or animal skin; the peel of fruit is de schil." },
      ],
    },
    {
      id: "nl-u43l2",
      unit: 43,
      lesson: 2,
      title: "Build and size",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe someone's build — fat, thin, slim, strong — and talk about height and weight, of people and of things.",
      items: [
        { id: "nl-u43l2-dik", type: "vocab", front: "dik", reading: "dik", meaning: "fat (thick)", example: { jp: "De kat van de buren was heel dik.", en: "The neighbours' cat was very fat." }, accept: ["fat", "thick", "chubby"], drill: { jp: "Dit boek is te dik", en: "This book is too thick" }, hint: "DIK, short i. -e form: een dikke man, but een dik boek. Thick as well as fat — and blunt: calling a person dik is rude. dikke kus = big kiss, at the end of a message." },
        { id: "nl-u43l2-dun", type: "vocab", front: "dun", reading: "dun", meaning: "thin", example: { jp: "Ze sneed het brood in dunne stukken.", en: "She cut the bread into thin slices." }, accept: ["thin", "skinny", "lean"], drill: { jp: "Haar arm is heel dun", en: "Her arm is very thin" }, hint: "DUN — the short u of English \"hurt\", not \"done\". -e form: dunne. Thin of things and of people; for a person, slank (slim) is the kind word." },
        { id: "nl-u43l2-slank", type: "vocab", front: "slank", reading: "slank", meaning: "slim", example: { jp: "Mijn moeder was vroeger heel slank.", en: "My mother used to be very slim." }, accept: ["slender", "lean", "trim (slim)"], drill: { jp: "Zij wil slank blijven", en: "She wants to stay slim" }, hint: "SLAHNK. -e form: een slanke vrouw. The polite, positive word for a thin person." },
        { id: "nl-u43l2-sterk", type: "vocab", front: "sterk", reading: "sterk", meaning: "strong", example: { jp: "Mijn broer was sterk genoeg om de kast te dragen.", en: "My brother was strong enough to carry the cupboard." }, accept: ["powerful", "tough", "sturdy"], drill: { jp: "Koffie moet sterk zijn", en: "Coffee should be strong" }, hint: "STERK. -e form: sterke koffie; sterker, sterkst. Strong of people, drinks and smells. The opposite is zwak (weak)." },
        { id: "nl-u43l2-lengte", type: "vocab", front: "de lengte", reading: "delengte", meaning: "height (length)", example: { jp: "Met zijn lengte paste hij niet in het bed.", en: "With his height he didn't fit in the bed." }, accept: ["height", "length", "tallness"], drill: { jp: "De lengte van de broek is goed", en: "The length of the trousers is fine" }, hint: "LENG-tuh. A de-word; plural lengtes. From lang (unit 10): a person's height is their lengte, and Hoe lang ben jij? = how tall are you? The Dutch are the tallest people on earth." },
        { id: "nl-u43l2-gewicht", type: "vocab", front: "het gewicht", reading: "hetgewicht", meaning: "weight", example: { jp: "Mijn gewicht is dit jaar hetzelfde gebleven.", en: "My weight has stayed the same this year." }, accept: ["weight", "heaviness", "weights (gym)"], drill: { jp: "Het gewicht van de koffer is te hoog", en: "The weight of the suitcase is too high" }, hint: "khuh-WIKHT, throaty g and ch. A het-word; plural gewichten. From wegen (unit 39): woog – gewogen. Hoeveel weeg jij? = how much do you weigh?" },
        { id: "nl-u43l2-hoogte", type: "vocab", front: "de hoogte", reading: "dehoogte", meaning: "height (of things)", example: { jp: "Wat is de hoogte van de brug?", en: "What is the height of the bridge?" }, accept: ["altitude", "elevation", "how high"], drill: { jp: "Ik weet de hoogte niet", en: "I don't know the height" }, hint: "HOHKH-tuh — the g is the throat sound. A de-word; plural hoogtes. From hoog. A person's height is usually de lengte (this lesson). Op de hoogte zijn = to be informed." },
      ],
    },
    {
      id: "nl-u43l3",
      unit: 43,
      lesson: 3,
      title: "Looks and likeness",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say who looks good or tired, who takes after whom, and whether someone is dark or fair.",
      items: [
        { id: "nl-u43l3-knap", type: "vocab", front: "knap", reading: "knap", meaning: "good-looking", example: { jp: "Haar nieuwe vriend is heel knap.", en: "Her new boyfriend is very good-looking." }, accept: ["handsome", "pretty", "attractive"], drill: { jp: "Ik vind hem heel knap", en: "I think he's very good-looking" }, hint: "k-NAHP — the k is said too. -e form: een knappe man. One word for good-looking men and women alike. Also clever: Knap gedaan! = well done." },
        { id: "nl-u43l3-eruitzien", type: "vocab", front: "eruitzien", reading: "eruitzien", meaning: "to look (appearance)", example: { jp: "Gisteren zag je er moe uit.", en: "Yesterday you looked tired." }, accept: ["appear", "seem (look)", "look (seem)"], drill: { jp: "Hoe ga ik eruitzien met kort haar", en: "How am I going to look with short hair" }, hint: "er-UYT-zeen. Separable in two places: Je ziet er goed uit = you look good; past zag er … uit, perfect heeft er … uitgezien. Built on zien (unit 1). Watching is kijken; looking a certain way is eruitzien." },
        { id: "nl-u43l3-lijkenop", type: "vocab", front: "lijken op", reading: "lijkenop", meaning: "to look like (resemble)", example: { jp: "Toen ik klein was, leek ik op mijn vader.", en: "When I was little, I looked like my father." }, accept: ["resemble", "take after", "look similar to"], drill: { jp: "Kinderen lijken op hun ouders", en: "Children look like their parents" }, hint: "LAY-kuh op. lijken – leek/leken – heeft geleken: the ij → ee family of unit 39. lijken op = to resemble; lijken alone = to seem: Dat lijkt me leuk = that sounds fun to me." },
        { id: "nl-u43l3-donker", type: "vocab", front: "donker", reading: "donker", meaning: "dark", example: { jp: "Hij had donker haar en bruine ogen.", en: "He had dark hair and brown eyes." }, accept: ["dark-haired", "gloomy", "dim"], drill: { jp: "Het is al donker", en: "It is already dark" }, hint: "DONK-ur. -e form: donkere ogen. Dark of hair, skin, colours and evenings: donkerblauw = dark blue. In December it is om half vijf al donker." },
        { id: "nl-u43l3-licht", type: "vocab", front: "licht", reading: "licht", meaning: "light (pale)", example: { jp: "Mijn zus heeft een heel lichte huid.", en: "My sister has very fair skin." }, accept: ["pale", "light-coloured", "fair (skin)", "light-colored"], drill: { jp: "Deze kleur is te licht", en: "This colour is too light" }, hint: "LIKHT, ch in the throat. -e form: lichte. Pale or light in colour (lichtblauw), and also not heavy: een lichte tas. As a noun, het licht = the light." },
        { id: "nl-u43l3-uiterlijk", type: "vocab", front: "het uiterlijk", reading: "hetuiterlijk", meaning: "appearance", example: { jp: "Bram vond zijn uiterlijk heel belangrijk.", en: "Bram thought his looks were very important." }, accept: ["looks", "outward appearance", "how you look"], drill: { jp: "Het uiterlijk is niet belangrijk", en: "Appearance is not important" }, hint: "UY-tur-luk, rounded ui. A het-word, no plural. From uit (out): what shows on the outside. Het uiterlijk is niet alles = looks aren't everything." },
      ],
    },
    {
      id: "nl-u43l4",
      unit: 43,
      lesson: 4,
      title: "At the hairdresser",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Go to the hairdresser, say how you want your hair cut, and talk about shaving, braids and the mirror.",
      items: [
        { id: "nl-u43l4-kapper", type: "vocab", front: "de kapper", reading: "dekapper", meaning: "hairdresser", example: { jp: "Gisteren ben ik naar de kapper geweest.", en: "Yesterday I went to the hairdresser's." }, accept: ["barber", "hair stylist", "hairdresser's"], drill: { jp: "De kapper heeft morgen tijd", en: "The hairdresser has time tomorrow" }, hint: "KAHP-pur. A de-word; plural kappers; a female hairdresser is de kapster. naar de kapper gaan = to get your hair cut. Many Dutch kappers are closed on Mondays." },
        { id: "nl-u43l4-knippen", type: "vocab", front: "knippen", reading: "knippen", meaning: "to cut (with scissors)", example: { jp: "De kapper heeft mijn haar te kort geknipt.", en: "The hairdresser cut my hair too short." }, accept: ["snip", "clip", "trim (hair)"], drill: { jp: "Ik wil mijn haar laten knippen", en: "I want to have my hair cut" }, hint: "k-NIP-puh, the k is said. Weak: knipte, heeft geknipt. Cutting with scissors — hair, paper, nails; with a knife it is snijden (unit 41). de schaar = the scissors." },
        { id: "nl-u43l4-scheren", type: "vocab", front: "scheren", reading: "scheren", meaning: "to shave", example: { jp: "Mijn vader schoor zich elke ochtend.", en: "My father shaved every morning." }, accept: ["shave", "shave off", "shear"], drill: { jp: "Hij moet zich vaker scheren", en: "He should shave more often" }, hint: "s + throaty ch + AY-ruh. scheren – schoor/schoren – heeft geschoren: a strong verb, ee → oo. Reflexive for your own face: ik scheer me, hij scheert zich. Also to shear sheep." },
        { id: "nl-u43l4-kapsel", type: "vocab", front: "het kapsel", reading: "hetkapsel", meaning: "hairstyle", example: { jp: "Lotte had een nieuw kapsel.", en: "Lotte had a new hairstyle." }, accept: ["haircut", "hairdo", "hairstyle"], drill: { jp: "Het kapsel staat je goed", en: "The hairstyle suits you" }, hint: "KAHP-sul. A het-word; plural kapsels. Dat staat je goed = that suits you — said of a kapsel, a coat or a pair of glasses." },
        { id: "nl-u43l4-vlecht", type: "vocab", front: "de vlecht", reading: "devlecht", meaning: "braid (plait)", example: { jp: "Toen ze klein was, droeg Noor altijd twee vlechten.", en: "When she was little, Noor always wore two plaits." }, accept: ["braid", "plait", "pigtail"], drill: { jp: "De vlecht van Emma is lang", en: "Emma's braid is long" }, hint: "VLEKHT, v close to f, ch in the throat. A de-word; plural vlechten. From vlechten, to braid. A ponytail is een staart." },
        { id: "nl-u43l4-spiegel", type: "vocab", front: "de spiegel", reading: "despiegel", meaning: "mirror", example: { jp: "Hij keek in de spiegel en lachte.", en: "He looked in the mirror and laughed." }, accept: ["mirror", "looking glass", "wall mirror"], drill: { jp: "De spiegel is in de badkamer", en: "The mirror is in the bathroom" }, hint: "SPEE-khul, throaty g. A de-word; plural spiegels. in de spiegel kijken = to look in the mirror. Cognate with German Spiegel." },
      ],
    },
  ],
};

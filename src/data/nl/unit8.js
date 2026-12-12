// NL Unit 8 — Kleuren en het weer ("Colours and the weather") — A1
// Slot: colors-weather (block 2). Eleven colours, the sky and the Dutch national
// small-talk topic. Conventions: nl/unit1.js header (binding).
// Adjectives are carded in the BASE form (rood, warm); the -e before a noun
// (een rode fiets, een zwarte wolk) is modelled in hints and examples and taught
// as a rule in u14. Two weather idioms carry 'het': Ik heb het koud, Het regent.
// `warm` is glossed "warm (temperature)" so the produce card is not a free pass.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT8 = {
  id: "nl-u8",
  lang: "nl",
  title: "Kleuren en het weer",
  order: 8,
  stage: "a1",
  lessons: [
    {
      id: "nl-u8l1",
      unit: 8,
      lesson: 1,
      title: "Red, blue, green, yellow, black, white",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the six basic colours and say what colour something is: Mijn fiets is rood.",
      items: [
        { id: "nl-u8l1-rood", type: "vocab", front: "rood", reading: "rood", meaning: "red", example: { jp: "Mijn fiets is rood.", en: "My bike is red." }, accept: ["red-coloured", "red-colored", "the colour red", "the color red"], drill: { jp: "De brug is rood", en: "The bridge is red" }, hint: "Long oo, like 'road': roht (final d sounds as t). Before a noun it takes -e: een rode fiets — but een rood huis. Unit 14 explains why." },
        { id: "nl-u8l1-blauw", type: "vocab", front: "blauw", reading: "blauw", meaning: "blue", example: { jp: "Jouw fiets is blauw en mijn fiets is rood.", en: "Your bike is blue and my bike is red." }, accept: ["blue-coloured", "blue-colored", "the colour blue", "the color blue"], drill: { jp: "Het water is blauw", en: "The water is blue" }, hint: "BLOW, rhymes with 'now' — auw is that 'ow', closed with a soft w. Before a de-noun: een blauwe fiets." },
        { id: "nl-u8l1-groen", type: "vocab", front: "groen", reading: "groen", meaning: "green", example: { jp: "Is jouw appel groen of rood?", en: "Is your apple green or red?" }, accept: ["green-coloured", "green-colored", "the colour green", "the color green"], drill: { jp: "Het land is groen", en: "The country is green" }, hint: "Throaty g + oe (= oo): khroon. een groene appel, een groen land." },
        { id: "nl-u8l1-geel", type: "vocab", front: "geel", reading: "geel", meaning: "yellow", example: { jp: "De kaas is geel.", en: "The cheese is yellow." }, accept: ["yellow-coloured", "yellow-colored", "the colour yellow", "the color yellow"], drill: { jp: "Het huis is geel en wit", en: "The house is yellow and white" }, hint: "Throaty g + long ee: khayl. Same root as yellow (Dutch g, English y — like gisteren/yesterday). With -e one e drops: een gele fiets." },
        { id: "nl-u8l1-zwart", type: "vocab", front: "zwart", reading: "zwart", meaning: "black", example: { jp: "Ik drink mijn koffie zwart.", en: "I drink my coffee black." }, accept: ["black-coloured", "black-colored", "the colour black", "the color black"], drill: { jp: "De fiets is zwart", en: "The bike is black" }, hint: "z + w blended: zvart. Cousin of English 'swarthy'. een zwarte fiets, zwarte koffie." },
        { id: "nl-u8l1-wit", type: "vocab", front: "wit", reading: "wit", meaning: "white", example: { jp: "Is het huis wit of geel?", en: "Is the house white or yellow?" }, accept: ["white-coloured", "white-colored", "the colour white", "the color white"], drill: { jp: "De kerk is wit", en: "The church is white" }, hint: "Short i, said like English 'wit' — but it means white. The t doubles before -e: een witte kerk. Bread is witbrood, one word." },
      ],
    },
    {
      id: "nl-u8l2",
      unit: 8,
      lesson: 2,
      title: "Orange, brown, grey, pink, purple",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name five more colours, ask what colour something is — Wat voor kleur heeft jouw fiets? — and answer.",
      items: [
        { id: "nl-u8l2-oranje", type: "vocab", front: "oranje", reading: "oranje", meaning: "orange", example: { jp: "Is jouw fiets rood of oranje?", en: "Is your bike red or orange?" }, accept: ["orange-coloured", "orange-colored", "the colour orange", "the color orange"], drill: { jp: "De soep is oranje", en: "The soup is orange" }, hint: "oh-RAN-yuh — j is always a y sound. The national colour, after the royal House of Orange: on King's Day the whole country wears it. Never takes an extra -e: een oranje fiets." },
        { id: "nl-u8l2-bruin", type: "vocab", front: "bruin", reading: "bruin", meaning: "brown", example: { jp: "Ik eet graag bruin brood.", en: "I like eating brown bread." }, accept: ["brown-coloured", "brown-colored", "the colour brown", "the color brown"], drill: { jp: "De koffie is bruin", en: "The coffee is brown" }, hint: "ui has no English twin: say 'ow' with rounded, tight lips — brown-ish. bruin brood (wholemeal) is the Dutch default. een bruine fiets." },
        { id: "nl-u8l2-grijs", type: "vocab", front: "grijs", reading: "grijs", meaning: "grey", example: { jp: "Is de fiets zwart of grijs?", en: "Is the bike black or grey?" }, accept: ["gray", "grey-coloured", "the colour grey", "gray-colored", "the color gray"], drill: { jp: "De straat is grijs", en: "The street is grey" }, hint: "Throaty g + ij (= 'ay'): khrays. The s turns to z before -e: een grijze lucht." },
        { id: "nl-u8l2-roze", type: "vocab", front: "roze", reading: "roze", meaning: "pink", example: { jp: "Mijn dochter heeft een roze fiets.", en: "My daughter has a pink bike." }, accept: ["rose-coloured", "pink-colored", "the colour pink", "rose-colored", "the color pink"], drill: { jp: "Het huis is roze", en: "The house is pink" }, hint: "From French rose: ROH-zuh. Already ends in -e, so it never changes: een roze fiets, een roze huis." },
        { id: "nl-u8l2-paars", type: "vocab", front: "paars", reading: "paars", meaning: "purple", example: { jp: "Mijn zus heeft een paarse fiets.", en: "My sister has a purple bike." }, accept: ["violet", "purple-coloured", "the colour purple", "purple-colored", "the color purple"], drill: { jp: "Haar fiets is paars", en: "Her bike is purple" }, hint: "Long aa: paars. Not a cognate — hook it on 'parsnip-purple' if that helps. Lilac is lila. een paarse fiets." },
        { id: "nl-u8l2-kleur", type: "vocab", front: "de kleur", reading: "dekleur", meaning: "colour", example: { jp: "Wat voor kleur heeft jouw fiets?", en: "What colour is your bike?" }, accept: ["color", "hue", "shade"], drill: { jp: "De kleur is goed", en: "The colour is good" }, hint: "eu = 'ay' said with rounded lips (French peu): klur. Plural kleuren. Wat voor kleur…? asks 'what colour…?'." },
      ],
    },
    {
      id: "nl-u8l3",
      unit: 8,
      lesson: 3,
      title: "Sun, rain, wind and storms",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask how the weather is — Hoe is het weer? — and say that it is raining, windy, stormy or sunny.",
      items: [
        { id: "nl-u8l3-weer", type: "vocab", front: "het weer", reading: "hetweer", meaning: "weather", example: { jp: "Hoe is het weer in Amsterdam?", en: "How is the weather in Amsterdam?" }, accept: ["weather conditions", "the weather outside", "conditions"], drill: { jp: "Het weer is prima", en: "The weather is fine" }, hint: "Long ee + r: vayr. No plural in daily use. The Dutch national small talk — Wat een weer! Without het, weer means 'again' (coming in unit 12)." },
        { id: "nl-u8l3-zon", type: "vocab", front: "de zon", reading: "dezon", meaning: "sun", example: { jp: "Waar is de zon?", en: "Where is the sun?" }, accept: ["sunshine", "the sun", "sunlight"], drill: { jp: "Ik zie de zon", en: "I see the sun" }, hint: "Short o: zon. De zon schijnt = the sun is shining; zonnig = sunny. Hides inside zondag (coming in unit 9)." },
        { id: "nl-u8l3-regen", type: "vocab", front: "de regen", reading: "deregen", meaning: "rain", example: { jp: "Ik loop in de regen naar het station.", en: "I walk to the station in the rain." }, accept: ["rainfall", "showers", "drizzle"], drill: { jp: "De regen is koud", en: "The rain is cold" }, hint: "Throaty g: RAY-khuh (final n often dropped). In de regen = in the rain. The verb is regenen: het regent = it's raining." },
        { id: "nl-u8l3-regenen", type: "vocab", front: "regenen", reading: "regenen", meaning: "to rain", example: { jp: "Het regent in Amsterdam.", en: "It is raining in Amsterdam." }, accept: ["rain (verb)", "be raining", "pour"], drill: { jp: "Het gaat nu regenen", en: "It is going to rain now" }, hint: "Almost always with het: het regent (it's raining), het regende (it rained), het heeft geregend. Gaan + infinitive = going to: Het gaat regenen." },
        { id: "nl-u8l3-wind", type: "vocab", front: "de wind", reading: "dewind", meaning: "wind", example: { jp: "De wind is koud.", en: "The wind is cold." }, accept: ["breeze", "gale", "the wind"], drill: { jp: "Ik loop in de wind", en: "I walk in the wind" }, hint: "Short i, final d sounds as t: wint. Plural winden. Every Dutch cyclist's enemy: wind tegen = headwind." },
        { id: "nl-u8l3-wolk", type: "vocab", front: "de wolk", reading: "dewolk", meaning: "cloud", example: { jp: "Ik zie een zwarte wolk.", en: "I see a black cloud." }, accept: ["the cloud", "clouds", "cloudlet"], drill: { jp: "De wolk is grijs", en: "The cloud is grey" }, hint: "Short o, every letter said: wolk. Plural wolken. Old English had it too — wolcen, the root of 'welkin' (sky)." },
        { id: "nl-u8l3-storm", type: "vocab", front: "de storm", reading: "destorm", meaning: "storm", example: { jp: "Hoe is het weer? — Regen en storm!", en: "How's the weather? — Rain and a storm!" }, accept: ["gale", "windstorm", "tempest"], drill: { jp: "De storm is in Rotterdam", en: "The storm is in Rotterdam" }, hint: "STORM, short o, r in the throat. A de-word; plural stormen. Het stormt = it's blowing a gale." },
        { id: "nl-u8l3-onweer", type: "vocab", front: "het onweer", reading: "hetonweer", meaning: "thunderstorm", example: { jp: "Zie jij de wolken? Daar komt het onweer.", en: "Do you see the clouds? Here comes the thunderstorm." }, accept: ["thunder storm", "electrical storm", "thunder and lightning"], drill: { jp: "Het onweer is dichtbij", en: "The thunderstorm is close" }, hint: "ON-wayr — stress on ON. On- is the negative prefix, so it is literally 'un-weather'. A het-word, rarely plural. Het onweert = there's a thunderstorm." },
      ],
    },
    {
      id: "nl-u8l4",
      unit: 8,
      lesson: 4,
      title: "Cold, warm, hot, wet, dry",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say you are cold or warm the Dutch way — Ik heb het koud — and describe a hot, wet, dry, snowy or hailing day.",
      items: [
        { id: "nl-u8l4-koud", type: "vocab", front: "koud", reading: "koud", meaning: "cold", example: { jp: "Ik heb het koud.", en: "I am cold." }, accept: ["chilly", "freezing", "icy"], drill: { jp: "Het water is koud", en: "The water is cold" }, hint: "ou = the 'ow' of 'loud': kowt. Say Ik heb het koud (I have it cold) — Ik ben koud means you are a cold person. een koude dag." },
        { id: "nl-u8l4-warm", type: "vocab", front: "warm", reading: "warm", meaning: "warm (temperature)", example: { jp: "In de zon is het warm.", en: "It is warm in the sun." }, accept: ["warmly", "toasty", "nice and warm"], drill: { jp: "De soep is warm", en: "The soup is warm" }, hint: "Spelled like English, said with a v-ish w and a short a: warm. Covers 'hot' too for weather: het is warm. Ik heb het warm = I'm hot. een warme dag." },
        { id: "nl-u8l4-sneeuw", type: "vocab", front: "de sneeuw", reading: "desneeuw", meaning: "snow", example: { jp: "De sneeuw is wit en koud.", en: "The snow is white and cold." }, accept: ["snowfall", "snowflakes", "snow cover"], drill: { jp: "Kinderen lachen in de sneeuw", en: "Children laugh in the snow" }, hint: "ee + uw glide: snayw. No plural. The verb: het sneeuwt = it is snowing." },
        { id: "nl-u8l4-lucht", type: "vocab", front: "de lucht", reading: "delucht", meaning: "sky", example: { jp: "De lucht is grijs en het regent.", en: "The sky is grey and it is raining." }, accept: ["air", "the heavens", "atmosphere"], drill: { jp: "De lucht is blauw", en: "The sky is blue" }, hint: "ch = throaty, like Scottish loch: lucht. Two senses: the sky (de lucht is blauw) and the air (frisse lucht = fresh air). Cousin of English 'aloft'." },
        { id: "nl-u8l4-nat", type: "vocab", front: "nat", reading: "nat", meaning: "wet", example: { jp: "Het regent en ik ben nat.", en: "It is raining and I am wet." }, accept: ["damp", "soaked", "soaking"], drill: { jp: "De straat is nat", en: "The street is wet" }, hint: "Short a: nat. The t doubles before -e: een natte straat. Opposite: droog." },
        { id: "nl-u8l4-droog", type: "vocab", front: "droog", reading: "droog", meaning: "dry", example: { jp: "Is het droog of regent het?", en: "Is it dry or is it raining?" }, accept: ["arid", "not wet", "dried"], drill: { jp: "Het brood is droog", en: "The bread is dry" }, hint: "Long oo, final g = throaty ch: drohkh. een droge dag. Opposite of nat." },
        { id: "nl-u8l4-heet", type: "vocab", front: "heet", reading: "heet", meaning: "hot", example: { jp: "Warm? Nee, het is heet!", en: "Warm? No, it's hot!" }, accept: ["very hot", "boiling hot", "scorching"], drill: { jp: "De koffie is heet", en: "The coffee is hot" }, hint: "HAYT, long ee. Stronger than warm: hot weather, hot coffee. -e form: hete thee. Careful: ik heet (from heten) = my name is — the same spelling, a different word." },
        { id: "nl-u8l4-hagel", type: "vocab", front: "de hagel", reading: "dehagel", meaning: "hail", example: { jp: "Het is koud: regen, sneeuw en hagel.", en: "It's cold: rain, snow and hail." }, accept: ["hailstones", "hailstorm", "hail shower"], drill: { jp: "De hagel is wit", en: "The hail is white" }, hint: "HAA-khul, throat g. A de-word, no plural. Het hagelt = it's hailing. The chocolate sprinkles on Dutch bread, hagelslag, are named after it." },
      ],
    },
  ],
};

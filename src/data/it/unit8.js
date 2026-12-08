// IT Unit 8 — I colori e il tempo (slot: colors-weather) — A1
// The basic colours (agreeing adjectives, plus the invariable blu and rosa), the
// weather with fare (fa caldo, fa freddo, che tempo fa) and the four seasons.
// Relies on u1–u7: è, e, mi piace, volere, c'è, the food, family and town nouns.
// Colour adjectives follow the noun and agree (la mela rossa); the drill noun of an
// adjective card is always masculine singular so the front appears whole.
// Deferred: piove / nevica (weather verbs) and the prepositions (in estate) to later units.
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT8 = {
  id: "it-u8",
  lang: "it",
  title: "I colori e il tempo",
  order: 8,
  stage: "a1",
  lessons: [
    {
      id: "it-u8l1",
      unit: 8,
      lesson: 1,
      title: "Rosso, verde, blu",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the basic colours and say what colour a thing is: the wine is red, the milk is white.",
      items: [
        { id: "it-u8l1-rosso", type: "vocab", front: "rosso", reading: "rosso", meaning: "red", example: { jp: "Il vino è rosso e la mela è rossa.", en: "The wine is red and the apple is red." }, drill: { jp: "Il pomodoro è rosso", en: "The tomato is red" }, accept: ["scarlet", "crimson", "ruby"], hint: "\"ROSS-so\" — hold the ss. It agrees: il vino rosso, la mela rossa." },
        { id: "it-u8l1-giallo", type: "vocab", front: "giallo", reading: "giallo", meaning: "yellow", example: { jp: "Il formaggio è giallo e il latte è bianco.", en: "The cheese is yellow and the milk is white." }, drill: { jp: "Il gelato è giallo", en: "The ice cream is yellow" }, accept: ["golden", "yellowish", "lemon yellow"], hint: "\"JAHL-lo\" — gi is j, hold the ll. Un giallo is also a crime novel: the old Italian thrillers had yellow covers." },
        { id: "it-u8l1-verde", type: "vocab", front: "verde", reading: "verde", meaning: "green", example: { jp: "La mela è verde e il pomodoro è rosso.", en: "The apple is green and the tomato is red." }, drill: { jp: "Il parco è verde", en: "The park is green" }, accept: ["greenish", "emerald", "grass green"], hint: "\"VEHR-deh\" — an -e adjective: one form for both genders (il parco verde, la mela verde)." },
        { id: "it-u8l1-bianco", type: "vocab", front: "bianco", reading: "bianco", meaning: "white", example: { jp: "Il vino bianco è delizioso e il pesce è perfetto.", en: "The white wine is delicious and the fish is perfect." }, drill: { jp: "Voglio il vino bianco", en: "I want the white wine" }, accept: ["snow-white", "off-white", "whitish"], hint: "\"BYAHN-ko\" — plural bianchi: the h keeps the k sound. Vino bianco = white wine." },
        { id: "it-u8l1-nero", type: "vocab", front: "nero", reading: "nero", meaning: "black", example: { jp: "Il caffè è nero e il latte è bianco.", en: "The coffee is black and the milk is white." }, drill: { jp: "Il cane è nero", en: "The dog is black" }, accept: ["jet black", "pitch black", "coal-black"], hint: "\"NEH-ro\" — one r. In Italy un caffè is already black: an espresso." },
        { id: "it-u8l1-blu", type: "vocab", front: "blu", reading: "blu", meaning: "dark blue", example: { jp: "Il telefono è blu e il computer è nero.", en: "The phone is dark blue and the computer is black." }, drill: { jp: "Il letto è blu", en: "The bed is dark blue" }, accept: ["blue", "navy", "navy blue"], hint: "\"BLOO\" — it never changes: la casa blu, i letti blu. Blu is the deep blue; sky blue is azzurro." },
      ],
    },
    {
      id: "it-u8l2",
      unit: 8,
      lesson: 2,
      title: "Di che colore è?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about colour and use the rest of the palette: grey, brown, pink, orange and light blue.",
      items: [
        { id: "it-u8l2-ilcolore", type: "vocab", front: "il colore", reading: "ilcolore", meaning: "colour", example: { jp: "Mi piace il colore: è rosso e nero.", en: "I like the colour: it's red and black." }, drill: { jp: "Il colore è fantastico", en: "The colour is fantastic" }, accept: ["color", "shade", "hue"], hint: "\"ko-LOH-reh\" — masculine despite the -e. Di che colore è? = what colour is it?" },
        { id: "it-u8l2-grigio", type: "vocab", front: "grigio", reading: "grigio", meaning: "grey", example: { jp: "L'ospedale è grigio e moderno.", en: "The hospital is grey and modern." }, drill: { jp: "Il computer è grigio", en: "The computer is grey" }, accept: ["gray", "greyish", "silver-grey", "silver-gray"], hint: "\"GREE-jo\" — gi is j and the i after it is silent. Feminine grigia, plural grigi." },
        { id: "it-u8l2-marrone", type: "vocab", front: "marrone", reading: "marrone", meaning: "brown", example: { jp: "Il cane è marrone e bianco.", en: "The dog is brown and white." }, drill: { jp: "Il letto è marrone", en: "The bed is brown" }, accept: ["chestnut", "brownish", "dark brown"], hint: "\"mar-ROH-neh\" — roll the double r. Un marrone is also a chestnut. For hair and eyes Italians say castano." },
        { id: "it-u8l2-rosa", type: "vocab", front: "rosa", reading: "rosa", meaning: "pink", example: { jp: "Il letto è rosa e il bagno è bianco.", en: "The bed is pink and the bathroom is white." }, drill: { jp: "Il telefono è rosa", en: "The phone is pink" }, accept: ["pinkish", "rosy", "rose-coloured", "rose-colored"], hint: "\"ROH-za\" — as a colour it never changes: la casa rosa, i letti rosa. La rosa, the noun, is the flower." },
        { id: "it-u8l2-arancione", type: "vocab", front: "arancione", reading: "arancione", meaning: "orange", example: { jp: "Il sole è arancione e la notte è vicina.", en: "The sun is orange and night is near." }, drill: { jp: "Il gelato è arancione", en: "The ice cream is orange" }, accept: ["orangey", "tangerine", "orange-coloured", "orange-colored"], hint: "\"ah-rahn-CHO-neh\" — cio is cho. The fruit is l'arancia; arancione is only the colour." },
        { id: "it-u8l2-azzurro", type: "vocab", front: "azzurro", reading: "azzurro", meaning: "light blue", example: { jp: "La bottiglia è azzurra e l'acqua è perfetta.", en: "The bottle is light blue and the water is perfect." }, drill: { jp: "Il bagno è azzurro", en: "The bathroom is light blue" }, accept: ["sky blue", "azure", "pale blue"], hint: "\"ad-DZOOR-ro\" — zz is a held dz. The national colour: the football team are gli Azzurri." },
      ],
    },
    {
      id: "it-u8l3",
      unit: 8,
      lesson: 3,
      title: "Che tempo fa?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask what the weather is like and answer it: sun, rain, snow, and the season you like.",
      items: [
        { id: "it-u8l3-iltempo", type: "vocab", front: "il tempo", reading: "iltempo", meaning: "weather", example: { jp: "Il tempo è perfetto e il sole è caldo.", en: "The weather is perfect and the sun is hot." }, drill: { jp: "Il tempo è fantastico", en: "The weather is fantastic" }, accept: ["time", "weather conditions", "the weather"], hint: "\"TEM-po\" — also means time. Which one is meant is clear from the sentence: che tempo fa? is always the weather." },
        { id: "it-u8l3-ilsole", type: "vocab", front: "il sole", reading: "ilsole", meaning: "sun", example: { jp: "C'è il sole e fa caldo.", en: "It's sunny and it's hot." }, drill: { jp: "Mi piace il sole", en: "I like the sun" }, accept: ["sunshine", "sunlight", "sunny weather"], hint: "\"SOH-leh\" — masculine despite the -e. C'è il sole = it's sunny (literally \"there's the sun\")." },
        { id: "it-u8l3-lapioggia", type: "vocab", front: "la pioggia", reading: "lapioggia", meaning: "rain", example: { jp: "La pioggia è fredda e il tempo è grigio.", en: "The rain is cold and the weather is grey." }, drill: { jp: "Mi piace la pioggia", en: "I like the rain" }, accept: ["rainfall", "shower", "downpour"], hint: "\"PYOD-ja\" — gi before a is a held j; the i is silent. The verb is piove = it's raining." },
        { id: "it-u8l3-laneve", type: "vocab", front: "la neve", reading: "laneve", meaning: "snow", example: { jp: "La neve è bianca e magica.", en: "The snow is white and magical." }, drill: { jp: "La neve è fantastica", en: "The snow is fantastic" }, accept: ["snowfall", "snowflakes", "snowy weather"], hint: "\"NEH-veh\" — feminine despite the -e. The verb is nevica = it's snowing." },
        { id: "it-u8l3-chetempofa", type: "vocab", front: "che tempo fa", reading: "chetempofa", meaning: "what's the weather like", example: { jp: "Che tempo fa? — C'è il sole!", en: "What's the weather like? — It's sunny!" }, drill: { jp: "Che tempo fa e che ore sono", en: "What's the weather like and what time is it" }, accept: ["how is the weather", "what is the weather like", "how's the weather"], hint: "\"keh TEM-po FAH\" — literally \"what weather does it make?\". Weather takes fare: fa caldo, fa freddo, fa bel tempo." },
        { id: "it-u8l3-lastagione", type: "vocab", front: "la stagione", reading: "lastagione", meaning: "season", example: { jp: "L'estate? È la stagione perfetta!", en: "Summer? It's the perfect season!" }, drill: { jp: "La stagione è magica", en: "The season is magical" }, accept: ["seasons", "time of year", "season of the year"], hint: "\"sta-JOH-neh\" — gio is jo. Words in -ione are feminine. Also the tourist season: alta stagione = high season." },
      ],
    },
    {
      id: "it-u8l4",
      unit: 8,
      lesson: 4,
      title: "Le stagioni",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the four seasons and say whether it is hot or cold: fa caldo, fa freddo.",
      items: [
        { id: "it-u8l4-caldo", type: "vocab", front: "caldo", reading: "caldo", meaning: "hot", example: { jp: "Fa caldo e il gelato è perfetto.", en: "It's hot and the ice cream is perfect." }, drill: { jp: "Il caffè è caldo", en: "The coffee is hot" }, accept: ["warm", "boiling", "heated"], hint: "\"KAHL-doh\" — false friend: on an Italian tap C is caldo, HOT. Fa caldo = it's hot (the weather)." },
        { id: "it-u8l4-freddo", type: "vocab", front: "freddo", reading: "freddo", meaning: "cold", example: { jp: "Fa freddo: voglio un tè caldo.", en: "It's cold: I want a hot tea." }, drill: { jp: "Il latte è freddo", en: "The milk is cold" }, accept: ["chilly", "freezing", "cool"], hint: "\"FRED-doh\" — hold the dd. Fa freddo for the weather; ho freddo (I'm cold) works like ho fame." },
        { id: "it-u8l4-lestate", type: "vocab", front: "l'estate", reading: "lestate", meaning: "summer", example: { jp: "L'estate è calda e il gelato è perfetto.", en: "Summer is hot and the ice cream is perfect." }, drill: { jp: "Mi piace l'estate", en: "I like summer" }, accept: ["summertime", "summer season", "summer months"], hint: "\"eh-STAH-teh\" — feminine: un'estate. Seasons take the article in Italian: l'estate è calda." },
        { id: "it-u8l4-linverno", type: "vocab", front: "l'inverno", reading: "linverno", meaning: "winter", example: { jp: "L'inverno è freddo e c'è la neve.", en: "Winter is cold and there's snow." }, drill: { jp: "L'inverno è magico", en: "Winter is magical" }, accept: ["wintertime", "winter season", "winter months"], hint: "\"een-VEHR-no\" — masculine: un inverno. Estate and inverno are different genders: learn each with its article." },
        { id: "it-u8l4-laprimavera", type: "vocab", front: "la primavera", reading: "laprimavera", meaning: "spring", example: { jp: "La primavera è verde e romantica.", en: "Spring is green and romantic." }, drill: { jp: "La primavera è perfetta", en: "Spring is perfect" }, accept: ["springtime", "spring season", "spring months"], hint: "\"pree-ma-VEH-ra\" — prima (first) + ver, Latin for spring: the first of the year's seasons. Only the season: a metal spring is la molla." },
        { id: "it-u8l4-lautunno", type: "vocab", front: "l'autunno", reading: "lautunno", meaning: "autumn", example: { jp: "L'autunno è grigio e c'è la pioggia.", en: "Autumn is grey and there's rain." }, drill: { jp: "Mi piace l'autunno", en: "I like autumn" }, accept: ["fall", "fall season", "autumn season"], hint: "\"ow-TOON-no\" — au is \"ow\", hold the nn. Masculine: un autunno." },
      ],
    },
  ],
};

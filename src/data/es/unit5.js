// ES Unit 5 — Numbers and time (slot: numbers-time) — A1
// ─────────────────────────────────────────────────────────────────────────────
// One to twelve, then the clock those twelve numbers unlock, then the parts of
// the day — and, in l5 and l6, the rest of the count: trece…treinta and the big
// round figures up to el millón. (This header used to stop at "twelve is the right
// stopping point… the rest of the count belongs to the coverage units", which
// stopped being true when l5/l6 were authored into THIS unit. Corrected 2026-09-24.)
// Twelve is still the right stopping point for the CLOCK: it is exactly what telling
// the time needs, and the teens break their own pattern (once, doce, then the regular
// dieci- series). Conventions: see es/unit1.js.
// NOTE: `por` + a time of day ("por la mañana") is deliberately deferred to the
// grammar block, so this unit uses "de noche" and plain adverbs instead.
// lang/unit/lesson are stamped in src/data/index.js.
export const ES_UNIT5 = {
  id: "es-u5",
  lang: "es",
  title: "Los números y la hora",
  order: 5,
  stage: "a1",
  lessons: [
    // Lesson 1: one to six
    {
      id: "es-u5l1",
      unit: 5,
      lesson: 1,
      title: "One to six",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Count from one to six and say how many of something you have: tengo dos hermanos.",
      items: [
        { id: "es-u5l1-uno", type: "vocab", front: "uno", reading: "uno", meaning: "one", example: { jp: "Tengo uno.", en: "I have one." }, drill: { jp: "Uno de mis hermanos", en: "One of my brothers" }, accept: ["1", "a single one", "the number one"], hint: "This is the counting form. Put it in front of a noun and it shortens: un hermano, una hermana." },
        { id: "es-u5l1-dos", type: "vocab", front: "dos", reading: "dos", meaning: "two", example: { jp: "Tengo dos hermanos.", en: "I have two brothers." }, drill: { jp: "Tengo dos hermanos", en: "I have two brothers" }, accept: ["2", "the number two", "a pair"], hint: "Through twelve, uno is the only number that changes for gender — the rest stay put. Agreement comes back much later, in the hundreds: doscientas casas." },
        { id: "es-u5l1-tres", type: "vocab", front: "tres", reading: "tres", meaning: "three", example: { jp: "Tengo tres gatos.", en: "I have three cats." }, drill: { jp: "Tengo tres gatos", en: "I have three cats" }, accept: ["3", "the number three", "a set of three"], hint: "One syllable, rolled a little at the start: TRES." },
        { id: "es-u5l1-cuatro", type: "vocab", front: "cuatro", reading: "cuatro", meaning: "four", example: { jp: "Tengo cuatro amigos en España.", en: "I have four friends in Spain." }, drill: { jp: "Tengo cuatro amigos en España", en: "I have four friends in Spain" }, accept: ["4", "the number four", "a set of four"], hint: "cu is a hard kw: KWA-tro." },
        { id: "es-u5l1-cinco", type: "vocab", front: "cinco", reading: "cinco", meaning: "five", example: { jp: "Mi abuela tiene cinco hijos.", en: "My grandmother has five children." }, drill: { jp: "Mi abuela tiene cinco hijos", en: "My grandmother has five children" }, accept: ["5", "the number five", "a set of five"], hint: "Both c's in one word, doing different jobs: soft before i, hard before o — SIN-ko in Latin America, THIN-ko in most of Spain." },
        { id: "es-u5l1-seis", type: "vocab", front: "seis", reading: "seis", meaning: "six", example: { jp: "Tengo seis libros.", en: "I have six books." }, drill: { jp: "Tengo seis libros en la mesa", en: "I have six books on the table" }, accept: ["6", "the number six", "a set of six"], hint: "One syllable: English \"say\" with an s stuck on the end — SAYSS. Not the \"sez\" of English says." },
      ],
    },
    // Lesson 2: seven to twelve
    {
      id: "es-u5l2",
      unit: 5,
      lesson: 2,
      title: "Seven to twelve",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Count as far as twelve and say how many people or things are in a room — hay once sillas en la casa.",
      items: [
        { id: "es-u5l2-siete", type: "vocab", front: "siete", reading: "siete", meaning: "seven", example: { jp: "En mi casa hay siete sillas.", en: "There are seven chairs in my house." }, drill: { jp: "En mi casa hay siete sillas", en: "There are seven chairs in my house" }, accept: ["7", "the number seven", "a set of seven"], hint: "SYE-te. The ie is one glide, the same one you already met in cielo and will meet again in diez." },
        { id: "es-u5l2-ocho", type: "vocab", front: "ocho", reading: "ocho", meaning: "eight", example: { jp: "Mi tío tiene ocho hermanos.", en: "My uncle has eight brothers and sisters." }, drill: { jp: "Mi tío tiene ocho hermanos", en: "My uncle has eight brothers" }, accept: ["8", "the number eight", "a set of eight"], hint: "O-cho, with the ch of \"church\"." },
        { id: "es-u5l2-nueve", type: "vocab", front: "nueve", reading: "nueve", meaning: "nine", example: { jp: "Hay nueve libros en la mesa.", en: "There are nine books on the table." }, drill: { jp: "Hay nueve libros en la mesa", en: "There are nine books on the table" }, accept: ["9", "the number nine", "a set of nine"], hint: "NWE-ve — the ue glides, the same way it does in abuelo." },
        { id: "es-u5l2-diez", type: "vocab", front: "diez", reading: "diez", meaning: "ten", example: { jp: "Tengo diez amigos en México.", en: "I have ten friends in Mexico." }, drill: { jp: "Tengo diez amigos en México", en: "I have ten friends in Mexico" }, accept: ["10", "the number ten", "a set of ten"], hint: "That final z is the soft one: DYES in Latin America, DYETH in most of Spain." },
        { id: "es-u5l2-once", type: "vocab", front: "once", reading: "once", meaning: "eleven", example: { jp: "Hay once sillas en la casa.", en: "There are eleven chairs in the house." }, drill: { jp: "Hay once sillas en la casa", en: "There are eleven chairs in the house" }, accept: ["11", "the number eleven", "a set of eleven"], hint: "Not \"one-ce\" — ON-se; ON-theh in most of Spain, with the th of thin. Eleven through fifteen each have their own word; from sixteen on they turn regular." },
        { id: "es-u5l2-doce", type: "vocab", front: "doce", reading: "doce", meaning: "twelve", example: { jp: "Hay doce personas en mi familia.", en: "There are twelve people in my family." }, drill: { jp: "Hay doce personas en mi familia", en: "There are twelve people in my family" }, accept: ["12", "the number twelve", "a dozen"], hint: "DO-se; DO-theh in most of Spain, the same th as in thin. You can hear dos hiding inside it." },
      ],
    },
    // Lesson 3: telling the time
    {
      id: "es-u5l3",
      unit: 5,
      lesson: 3,
      title: "Telling the time",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask the time and answer it — son las tres, son las cuatro y media, son las ocho menos cuarto.",
      items: [
        { id: "es-u5l3-quehoraes", type: "vocab", front: "qué hora es", reading: "quehoraes", meaning: "what time is it", example: { jp: "—¿Qué hora es? —Son las tres.", en: "\"What time is it?\" \"It's three o'clock.\"" }, drill: { jp: "Ana qué hora es", en: "Ana what time is it" }, accept: ["what's the time", "what is the time", "the time?"], hint: "Literally \"what hour is it\" — hora, singular, even though the answer comes back plural." },
        { id: "es-u5l3-sonlas", type: "vocab", front: "son las", reading: "sonlas", meaning: "it is (o'clock)", example: { jp: "Son las diez.", en: "It's ten o'clock." }, drill: { jp: "Son las diez", en: "It's ten o'clock" }, accept: ["it's", "they are", "the time is"], hint: "Plural because the hours are plural — son las dos, son las diez. One o'clock is the exception: es la una." },
        { id: "es-u5l3-media", type: "vocab", front: "media", reading: "media", meaning: "half past", example: { jp: "Son las cuatro y media.", en: "It's half past four." }, drill: { jp: "Son las cuatro y media", en: "It's half past four" }, accept: ["half", "thirty", "half an hour past"], hint: "media on its own is \"half\"; y media is \"and a half\". It is feminine because it agrees with the hidden word hora." },
        { id: "es-u5l3-cuarto", type: "vocab", front: "cuarto", reading: "cuarto", meaning: "quarter past", example: { jp: "Son las seis y cuarto.", en: "It's quarter past six." }, drill: { jp: "Son las seis y cuarto", en: "It's quarter past six" }, accept: ["quarter", "fifteen", "a quarter"], hint: "A quarter — and also the word for a room, which is a quarter of a house if you squint." },
        { id: "es-u5l3-menos", type: "vocab", front: "menos", reading: "menos", meaning: "minus", example: { jp: "Son las ocho menos cuarto.", en: "It's quarter to eight." }, drill: { jp: "Son las ocho menos cuarto", en: "It's quarter to eight" }, accept: ["less", "to (the hour)", "fewer"], hint: "Spanish counts backwards from the next hour: las ocho menos cuarto is a quarter before eight." },
        { id: "es-u5l3-elminuto", type: "vocab", front: "el minuto", reading: "elminuto", meaning: "minute", example: { jp: "Un minuto, por favor.", en: "One minute, please." }, drill: { jp: "El minuto y la hora", en: "The minute and the hour" }, accept: ["the minute", "sixty seconds", "one minute of time"], hint: "mee-NOO-to. Un momento does the same job and sounds friendlier." },
      ],
    },
    // Lesson 4: the parts of the day
    {
      id: "es-u5l4",
      unit: 5,
      lesson: 4,
      title: "Times of day",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Place things in the day — el día, la tarde, la noche — and anchor them with hoy, ahora and siempre.",
      items: [
        { id: "es-u5l4-eldia", type: "vocab", front: "el día", reading: "eldia", meaning: "day", example: { jp: "Hoy es un día fantástico.", en: "Today is a fantastic day." }, drill: { jp: "El día es fantástico", en: "The day is fantastic" }, accept: ["the day", "daytime", "twenty-four hours"], hint: "Ends in -a but it is masculine: el día, un día. A small stubborn group of words does this." },
        { id: "es-u5l4-latarde", type: "vocab", front: "la tarde", reading: "latarde", meaning: "afternoon", example: { jp: "La tarde es mi hora favorita.", en: "The afternoon is my favourite time of day." }, drill: { jp: "La tarde es tranquila", en: "The afternoon is calm" }, accept: ["the afternoon", "evening", "the part of the day after noon"], hint: "Runs from after the midday meal until dark — which is why buenas tardes covers so much of the English evening." },
        { id: "es-u5l4-lanoche", type: "vocab", front: "la noche", reading: "lanoche", meaning: "night", example: { jp: "De noche, la casa es tranquila.", en: "At night, the house is calm." }, drill: { jp: "La noche es tranquila en casa", en: "The night is calm at home" }, accept: ["the night", "evening", "nighttime"], hint: "NO-che. De noche means \"at night\" as a general habit." },
        { id: "es-u5l4-hoy", type: "vocab", front: "hoy", reading: "hoy", meaning: "today", example: { jp: "Hoy trabajo en el museo.", en: "Today I'm working at the museum." }, drill: { jp: "Hoy trabajo en el museo", en: "Today I work at the museum" }, accept: ["this day", "nowadays", "on this very day"], hint: "Silent h again, and it rhymes with \"boy\". Tomorrow is mañana; yesterday is ayer." },
        { id: "es-u5l4-ahora", type: "vocab", front: "ahora", reading: "ahora", meaning: "now", example: { jp: "Ahora son las diez.", en: "It's ten o'clock now." }, drill: { jp: "Ahora son las diez", en: "Now it's ten o'clock" }, accept: ["right now", "at the moment", "currently"], hint: "The h is silent in the middle of a word too: a-O-ra. Ahora mismo means \"right this second\"." },
        { id: "es-u5l4-siempre", type: "vocab", front: "siempre", reading: "siempre", meaning: "always", example: { jp: "Ana siempre es elegante.", en: "Ana is always elegant." }, drill: { jp: "Siempre trabajo de noche", en: "I always work at night" }, accept: ["all the time", "every time", "at all times"], hint: "SYEM-pre. Its opposite is nunca, never." },
      ],
    },
    {
      id: "es-u5l5",
      unit: 5,
      lesson: 5,
      title: "Del trece al treinta",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Count past twelve and give a round number: say how old someone is and how many things there are, up to thirty.",
      items: [
        { id: "es-u5l5-trece", type: "vocab", front: "trece", reading: "trece", meaning: "thirteen", example: { jp: "Mi hermana tiene trece años.", en: "My sister is thirteen." }, drill: { jp: "Hay trece perros en la casa", en: "There are thirteen dogs in the house" }, accept: ["thirteen", "13", "the number thirteen"], hint: "After doce the pattern breaks: trece, catorce, quince are their own words before dieciséis starts the ten-plus-six shape." },
        { id: "es-u5l5-catorce", type: "vocab", front: "catorce", reading: "catorce", meaning: "fourteen", example: { jp: "Hay catorce sillas en la casa.", en: "There are fourteen chairs in the house." }, drill: { jp: "Mi tío tiene catorce perros", en: "My uncle has fourteen dogs" }, accept: ["fourteen", "14", "the number fourteen"], hint: "Not cuatroce — the cuatro inside it changes shape." },
        { id: "es-u5l5-quince", type: "vocab", front: "quince", reading: "quince", meaning: "fifteen", example: { jp: "Son las tres y quince minutos.", en: "It's three fifteen." }, drill: { jp: "Hay quince libros en la mesa", en: "There are fifteen books on the table" }, accept: ["fifteen", "15", "the number fifteen"], hint: "For a girl's fifteenth birthday, los quince is the party itself: cumplir quince años." },
        { id: "es-u5l5-dieciseis", type: "vocab", front: "dieciséis", reading: "dieciseis", meaning: "sixteen", example: { jp: "Mi hermano tiene dieciséis años.", en: "My brother is sixteen." }, drill: { jp: "Hay dieciséis libros en la mesa", en: "There are sixteen books on the table" }, accept: ["sixteen", "16", "the number sixteen"], hint: "Here the pattern turns regular again: diez y seis squeezed into one word. Written accent on the last syllable — die-ci-SÉIS." },
        { id: "es-u5l5-veinte", type: "vocab", front: "veinte", reading: "veinte", meaning: "twenty", example: { jp: "Mi tío tiene veinte perros.", en: "My uncle has twenty dogs." }, drill: { jp: "Son las tres y veinte", en: "It's three twenty" }, accept: ["twenty", "20", "the number twenty"], hint: "Twenty-one to twenty-nine are written as one word — veintiuno, veintidós — unlike the thirties onward." },
        { id: "es-u5l5-treinta", type: "vocab", front: "treinta", reading: "treinta", meaning: "thirty", example: { jp: "Hay treinta minutos en media hora.", en: "There are thirty minutes in half an hour." }, drill: { jp: "Media hora tiene treinta minutos", en: "Half an hour has thirty minutes" }, accept: ["thirty", "30", "the number thirty"], hint: "From here the tens take y: treinta y uno, treinta y dos." },
      ],
    },
    {
      id: "es-u5l6",
      unit: 5,
      lesson: 6,
      title: "Las cifras grandes",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Handle the big round numbers — forty, fifty, sixty, a hundred, a thousand, a million — and say how many years or how much of something.",
      items: [
        { id: "es-u5l6-cuarenta", type: "vocab", front: "cuarenta", reading: "cuarenta", meaning: "forty", example: { jp: "Mi padre tiene cuarenta años.", en: "My father is forty." }, drill: { jp: "En la mesa hay cuarenta libros", en: "There are forty books on the table" }, accept: ["forty", "40", "the number forty"], hint: "Cuatro loses its o and gains -enta, the ending every ten from thirty to ninety uses." },
        { id: "es-u5l6-cincuenta", type: "vocab", front: "cincuenta", reading: "cincuenta", meaning: "fifty", example: { jp: "Hay cincuenta libros en la mesa.", en: "There are fifty books on the table." }, drill: { jp: "Mi tío tiene cincuenta años", en: "My uncle is fifty" }, accept: ["fifty", "50", "the number fifty"], hint: "Cinco becomes cincu- here, so it is cincuenta and never cincoenta." },
        { id: "es-u5l6-sesenta", type: "vocab", front: "sesenta", reading: "sesenta", meaning: "sixty", example: { jp: "En una hora hay sesenta minutos.", en: "There are sixty minutes in an hour." }, drill: { jp: "Una hora tiene sesenta minutos", en: "An hour has sixty minutes" }, accept: ["sixty", "60", "the number sixty"], hint: "Seis loses its i on the way here: sesenta, never seisenta. Sixty minutes in una hora." },
        { id: "es-u5l6-cien", type: "vocab", front: "cien", reading: "cien", meaning: "one hundred", example: { jp: "Cien años es mucho tiempo.", en: "A hundred years is a long time." }, drill: { jp: "Mi padre tiene cien libros", en: "My father has a hundred books" }, accept: ["a hundred", "one hundred", "100"], hint: "Exactly a hundred is cien; anything above it is ciento — ciento uno, ciento dos." },
        { id: "es-u5l6-mil", type: "vocab", front: "mil", reading: "mil", meaning: "one thousand", example: { jp: "Mil personas en un día es mucho.", en: "A thousand people in one day is a lot." }, drill: { jp: "Mil minutos son muchas horas", en: "A thousand minutes is many hours" }, accept: ["a thousand", "one thousand", "1000"], hint: "Never un mil — a thousand is just mil. It does not change in the plural: dos mil." },
        { id: "es-u5l6-elmillon", type: "vocab", front: "el millón", reading: "elmillon", meaning: "the million", example: { jp: "Un millón de personas vive en esa ciudad.", en: "A million people live in that city." }, accept: ["the million", "a million", "1,000,000"], hint: "Unlike mil, this one is a noun and takes de: un millón DE personas." },
      ],
    },
  ],
};

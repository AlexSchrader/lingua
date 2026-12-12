// IT Unit 28 — Il tempo e la frequenza (slot: time) — A2
// How often (a volte, ogni tanto, raramente), the days and parts of days around
// today (stamattina, dopodomani), spans of time (il secolo, il passato), and
// deadlines and punctuality (entro, fino a, in anticipo).
// Relies on: A1 oggi/domani/ieri/sempre/spesso/mai/già/ancora/presto/tardi,
// u9 days and months, u14 passato prossimo, u23 il ritardo / il binario.
// c'era appears once (in passato … c'era): the imperfetto proper is u38's.
export const IT_UNIT28 = {
  id: "it-u28",
  lang: "it",
  title: "Il tempo e la frequenza",
  order: 28,
  stage: "a2",
  lessons: [
    {
      id: "it-u28l1",
      unit: 28,
      lesson: 1,
      title: "Ogni tanto",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say how often you do something — sometimes, now and then, rarely, again — and when: straight away, or sooner or later.",
      items: [
        { id: "it-u28l1-avolte", type: "vocab", front: "a volte", reading: "avolte", meaning: "sometimes", example: { jp: "A volte vado al lavoro a piedi, ma di solito prendo l'autobus.", en: "Sometimes I walk to work, but I usually take the bus." }, drill: { jp: "A volte mangio al ristorante", en: "Sometimes I eat at a restaurant" }, accept: ["at times", "occasionally", "on occasion"], hint: "\"ah VOL-teh\" — literally \"at times\": una volta is one time, an occasion. Una volta = once, due volte = twice." },
        { id: "it-u28l1-ognitanto", type: "vocab", front: "ogni tanto", reading: "ognitanto", meaning: "now and then", example: { jp: "Ogni tanto mia sorella viene a cena da noi.", en: "Every now and then my sister comes to dinner at our place." }, drill: { jp: "Ogni tanto guardo un film", en: "Now and then I watch a film" }, accept: ["every now and then", "from time to time", "once in a while", "occasionally"], hint: "\"OH-nyee TAHN-toh\" — literally \"every so much\". A little rarer than a volte." },
        { id: "it-u28l1-raramente", type: "vocab", front: "raramente", reading: "raramente", meaning: "rarely", example: { jp: "Bevo raramente il caffè, perché poi non dormo.", en: "I rarely drink coffee, because then I can't sleep." }, drill: { jp: "Mangio raramente la carne", en: "I rarely eat meat" }, accept: ["seldom", "hardly ever", "not often"], hint: "\"rah-rah-MEN-teh\" — raro + -mente, the Italian -ly: rare → rarely." },
        { id: "it-u28l1-dinuovo", type: "vocab", front: "di nuovo", reading: "dinuovo", meaning: "again", example: { jp: "Il treno è di nuovo in ritardo.", en: "The train is late again." }, drill: { jp: "Domani provo di nuovo", en: "Tomorrow I'll try again" }, accept: ["once more", "once again", "one more time"], hint: "\"dee NWOH-voh\" — literally \"of new\". Ancora can mean again too: ancora una volta." },
        { id: "it-u28l1-subito", type: "vocab", front: "subito", reading: "subito", meaning: "immediately", example: { jp: "Quando arrivo a casa faccio subito la doccia.", en: "When I get home I have a shower straight away." }, drill: { jp: "Devo partire subito", en: "I have to leave right away" }, accept: ["straight away", "right away", "at once"], hint: "\"SOO-bee-toh\" — stress on the FIRST syllable. A waiter's favourite word: Subito! = coming right up!" },
        { id: "it-u28l1-primaopoi", type: "vocab", front: "prima o poi", reading: "primaopoi", meaning: "sooner or later", example: { jp: "Prima o poi voglio vedere la Sicilia.", en: "Sooner or later I want to see Sicily." }, drill: { jp: "Prima o poi arriva anche lui", en: "Sooner or later he'll turn up too" }, accept: ["eventually", "one day", "in time"], hint: "\"PREE-ma oh POY\" — literally \"before or after\", the reverse of the English order." },
      ],
    },
    {
      id: "it-u28l2",
      unit: 28,
      lesson: 2,
      title: "Stamattina e stasera",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Place things on the days around today — the day before yesterday, this morning, tonight, tomorrow morning, the day after tomorrow — and say \"at last\".",
      items: [
        { id: "it-u28l2-dopodomani", type: "vocab", front: "dopodomani", reading: "dopodomani", meaning: "day after tomorrow", example: { jp: "Parto domani e torno dopodomani.", en: "I leave tomorrow and come back the day after tomorrow." }, drill: { jp: "La festa è dopodomani", en: "The party is the day after tomorrow" }, accept: ["in two days", "two days from now", "in two days' time"], hint: "\"doh-poh-doh-MAH-nee\" — one word: dopo (after) + domani. Stress on MA." },
        { id: "it-u28l2-laltroieri", type: "vocab", front: "l'altro ieri", reading: "laltroieri", meaning: "day before yesterday", example: { jp: "L'altro ieri ho visto Marco al mercato.", en: "The day before yesterday I saw Marco at the market." }, drill: { jp: "Sono arrivato l'altro ieri", en: "I arrived the day before yesterday" }, accept: ["two days ago", "the other day", "two days back"], hint: "\"LAHL-troh YEH-ree\" — literally \"the other yesterday\". You will also hear ieri l'altro." },
        { id: "it-u28l2-stamattina", type: "vocab", front: "stamattina", reading: "stamattina", meaning: "this morning", example: { jp: "Stamattina mi sono svegliato tardi e non ho fatto colazione.", en: "This morning I woke up late and didn't have breakfast." }, drill: { jp: "Stamattina fa molto freddo", en: "It's very cold this morning" }, accept: ["earlier this morning", "today in the morning", "this a.m."], hint: "\"stah-maht-TEE-na\" — questa mattina squeezed into one word. Same pattern: stasera, stanotte." },
        { id: "it-u28l2-stasera", type: "vocab", front: "stasera", reading: "stasera", meaning: "tonight", example: { jp: "Stasera usciamo con gli amici e torniamo tardi.", en: "Tonight we're going out with friends and coming back late." }, drill: { jp: "Stasera mangio a casa", en: "Tonight I'm eating at home" }, accept: ["this evening", "later this evening", "tonite"], hint: "\"stah-SEH-ra\" — questa sera in one word. The night itself, after bedtime, is stanotte." },
        { id: "it-u28l2-domattina", type: "vocab", front: "domattina", reading: "domattina", meaning: "tomorrow morning", example: { jp: "Domattina devo andare dal medico alle otto.", en: "Tomorrow morning I have to go to the doctor at eight." }, drill: { jp: "Ci vediamo domattina alle nove", en: "See you tomorrow morning at nine" }, accept: ["first thing tomorrow", "tomorrow a.m.", "in the morning"], hint: "\"doh-maht-TEE-na\" — domani + mattina in one word. Domani mattina means the same." },
        { id: "it-u28l2-finalmente", type: "vocab", front: "finalmente", reading: "finalmente", meaning: "finally", example: { jp: "Dopo due ore di ritardo il treno è finalmente arrivato.", en: "After a two-hour delay the train finally arrived." }, drill: { jp: "Finalmente è venerdì", en: "It's Friday at last" }, accept: ["at last", "at long last", "after all this time"], hint: "\"fee-nahl-MEN-teh\" — relief, not order: Finalmente! = at last! \"Lastly\" in a list is infine." },
      ],
    },
    {
      id: "it-u28l3",
      unit: 28,
      lesson: 3,
      title: "Passato e futuro",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about spans of time — a century, a period, a moment, a date — and about the past and the future.",
      items: [
        { id: "it-u28l3-ilsecolo", type: "vocab", front: "il secolo", reading: "ilsecolo", meaning: "century", example: { jp: "La nostra casa ha più di un secolo.", en: "Our house is more than a century old." }, drill: { jp: "Il secolo scorso è stato difficile", en: "The last century was hard" }, accept: ["centuries", "hundred years", "one hundred years"], hint: "\"SEH-koh-loh\" — stress on the FIRST syllable. Italians name centuries by hundreds: il Novecento = the 1900s." },
        { id: "it-u28l3-ilperiodo", type: "vocab", front: "il periodo", reading: "ilperiodo", meaning: "period of time", example: { jp: "È un periodo difficile per la mia famiglia.", en: "It's a difficult time for my family." }, drill: { jp: "Agosto è il periodo delle vacanze", en: "August is the holiday period" }, accept: ["period", "spell", "stretch of time"], hint: "\"peh-REE-oh-doh\" — stress on RI. In grammar it is also a sentence." },
        { id: "it-u28l3-ilmomento", type: "vocab", front: "il momento", reading: "ilmomento", meaning: "moment", example: { jp: "In questo momento sono in riunione e non posso parlare.", en: "At the moment I'm in a meeting and can't talk." }, drill: { jp: "Il momento più bello è adesso", en: "The best moment is now" }, accept: ["instant", "short while", "split second"], hint: "\"moh-MEN-toh\" — Un momento! = just a moment! Al momento = at the moment." },
        { id: "it-u28l3-ladata", type: "vocab", front: "la data", reading: "ladata", meaning: "date", example: { jp: "Abbiamo scelto la data del viaggio: partiamo il due maggio.", en: "We've chosen the date of the trip: we leave on the second of May." }, drill: { jp: "La data è sul biglietto", en: "The date is on the ticket" }, accept: ["dates", "calendar date", "day of the month"], hint: "\"DAH-ta\" — feminine. Not a romantic date: that is un appuntamento. Dates take il + number: il tre maggio." },
        { id: "it-u28l3-ilfuturo", type: "vocab", front: "il futuro", reading: "ilfuturo", meaning: "future", example: { jp: "In futuro voglio abitare al mare.", en: "In the future I want to live by the sea." }, drill: { jp: "Il futuro è nelle tue mani", en: "The future is in your hands" }, accept: ["time to come", "days ahead", "what lies ahead"], hint: "\"foo-TOO-roh\" — stress on TU. In futuro = in the future, no article. Also the future tense." },
        { id: "it-u28l3-ilpassato", type: "vocab", front: "il passato", reading: "ilpassato", meaning: "past", example: { jp: "In passato qui c'era un mercato molto famoso.", en: "In the past there was a very famous market here." }, drill: { jp: "Il passato non torna", en: "The past doesn't come back" }, accept: ["old days", "bygone days", "times gone by"], hint: "\"pahs-SAH-toh\" — hold the ss. Also the name of a tense: il passato prossimo." },
      ],
    },
    {
      id: "it-u28l4",
      unit: 28,
      lesson: 4,
      title: "Entro venerdì",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about deadlines and timing — soon, during, until, by Friday — and say whether someone is punctual or early.",
      items: [
        { id: "it-u28l4-frapoco", type: "vocab", front: "fra poco", reading: "frapoco", meaning: "soon", example: { jp: "Fra poco arriva il treno, andiamo al binario.", en: "The train is arriving soon — let's go to the platform." }, drill: { jp: "Il film comincia fra poco", en: "The film starts soon" }, accept: ["shortly", "in a little while", "before long"], hint: "\"frah POH-koh\" — fra and tra are the same word: tra poco means exactly the same." },
        { id: "it-u28l4-durante", type: "vocab", front: "durante", reading: "durante", meaning: "during", example: { jp: "Durante l'estate lavoro in un bar al mare.", en: "During the summer I work in a bar by the sea." }, drill: { jp: "Dormo sempre durante il viaggio", en: "I always sleep during the journey" }, accept: ["in the course of", "throughout", "for the duration of"], hint: "\"doo-RAHN-teh\" — stress on RA. Only before a noun: durante la cena. Before a verb, Italian uses mentre." },
        { id: "it-u28l4-finoa", type: "vocab", front: "fino a", reading: "finoa", meaning: "until", example: { jp: "Il negozio è aperto fino alle otto di sera.", en: "The shop is open until eight in the evening." }, drill: { jp: "Resto qui fino a domani", en: "I'm staying here until tomorrow" }, accept: ["till", "up to", "as far as"], hint: "\"FEE-noh ah\" — the a fuses with an article: fino alle otto, fino al mare. Also distance: fino a Roma = as far as Rome." },
        { id: "it-u28l4-entro", type: "vocab", front: "entro", reading: "entro", meaning: "by (a deadline)", example: { jp: "Devo finire il progetto entro venerdì.", en: "I have to finish the project by Friday." }, drill: { jp: "Arrivo entro le dieci", en: "I'll arrive by ten" }, accept: ["no later than", "within", "at the latest by"], hint: "\"EN-troh\" — stress on EN. A deadline word: entro venerdì = by Friday at the latest; entro un'ora = within an hour." },
        { id: "it-u28l4-puntuale", type: "vocab", front: "puntuale", reading: "puntuale", meaning: "punctual", example: { jp: "Paolo è sempre puntuale, ma oggi è arrivato tardi.", en: "Paolo is always on time, but today he arrived late." }, drill: { jp: "Il treno è puntuale oggi", en: "The train is on time today" }, accept: ["on time", "prompt", "timely"], hint: "\"poon-TWAH-leh\" — one form for both genders: un treno puntuale, una persona puntuale." },
        { id: "it-u28l4-inanticipo", type: "vocab", front: "in anticipo", reading: "inanticipo", meaning: "ahead of time", example: { jp: "Siamo arrivati in anticipo e abbiamo aspettato mezz'ora.", en: "We arrived early and waited half an hour." }, drill: { jp: "Il treno è arrivato in anticipo", en: "The train arrived early" }, accept: ["early", "in advance", "beforehand"], hint: "\"een ahn-TEE-chee-poh\" — stress on TI. The opposite is in ritardo. Pagare in anticipo = to pay in advance." },
      ],
    },
  ],
};

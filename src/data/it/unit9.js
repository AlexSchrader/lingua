// IT Unit 9 — I giorni e i mesi (slot: days-months) — A1
// All seven days, all twelve months, and the calendar words giorno, settimana,
// mese, oggi, domani. Days and months are written LOWERCASE in Italian, and every
// drill carries the day or month exactly as written.
// Relies on u1–u8: è, e, c'è, mi piace, volere, studiare, lavorare, the weather and
// seasons (u8) — months are described through their weather.
// Deferred: "a gennaio" / "in agosto" need the prepositions (u13), and dates with
// ordinals (il primo maggio) are A2; here a day stands alone ("lunedì lavoro").
// lang/unit/lesson are stamped in src/data/index.js.
export const IT_UNIT9 = {
  id: "it-u9",
  lang: "it",
  title: "I giorni e i mesi",
  order: 9,
  stage: "a1",
  lessons: [
    {
      id: "it-u9l1",
      unit: 9,
      lesson: 1,
      title: "Da lunedì a sabato",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the weekdays from Monday to Saturday and say what you do on one: lunedì lavoro.",
      items: [
        { id: "it-u9l1-lunedi", type: "vocab", front: "lunedì", reading: "lunedi", meaning: "Monday", example: { jp: "Oggi è lunedì e Marco lavora.", en: "Today is Monday and Marco is working." }, drill: { jp: "Lunedì studio italiano", en: "On Monday I study Italian" }, accept: ["mon", "on monday", "mondays"], hint: "\"loo-neh-DEE\" — stress the accented ì. The Moon's day (la luna). Lowercase, and no word for \"on\": lunedì lavoro = on Monday I work." },
        { id: "it-u9l1-martedi", type: "vocab", front: "martedì", reading: "martedi", meaning: "Tuesday", example: { jp: "Martedì Giulia studia e Marco lavora.", en: "On Tuesday Giulia studies and Marco works." }, drill: { jp: "Il martedì lavoro", en: "On Tuesdays I work" }, accept: ["tue", "on tuesday", "tuesdays"], hint: "\"mar-teh-DEE\" — Mars's day (Marte). With the article it means every week: il martedì = on Tuesdays." },
        { id: "it-u9l1-mercoledi", type: "vocab", front: "mercoledì", reading: "mercoledi", meaning: "Wednesday", example: { jp: "Mercoledì Paolo studia inglese.", en: "On Wednesday Paolo studies English." }, drill: { jp: "Mercoledì voglio studiare", en: "On Wednesday I want to study" }, accept: ["wed", "on wednesday", "wednesdays"], hint: "\"mer-ko-leh-DEE\" — Mercury's day. Five syllables, stress on the very last." },
        { id: "it-u9l1-giovedi", type: "vocab", front: "giovedì", reading: "giovedi", meaning: "Thursday", example: { jp: "Giovedì il papà lavora e la mamma studia.", en: "On Thursday Dad works and Mum studies." }, drill: { jp: "Giovedì Giulia lavora", en: "On Thursday Giulia works" }, accept: ["thu", "on thursday", "thursdays"], hint: "\"jo-veh-DEE\" — Jove's day (Jupiter, Giove). Gio is jo." },
        { id: "it-u9l1-venerdi", type: "vocab", front: "venerdì", reading: "venerdi", meaning: "Friday", example: { jp: "Venerdì mangiamo il pesce.", en: "On Friday we eat fish." }, drill: { jp: "Venerdì Paolo lavora", en: "On Friday Paolo works" }, accept: ["fri", "on friday", "fridays"], hint: "\"veh-ner-DEE\" — Venus's day (Venere). Fish on Friday is an old Italian Catholic habit." },
        { id: "it-u9l1-sabato", type: "vocab", front: "sabato", reading: "sabato", meaning: "Saturday", example: { jp: "Sabato c'è il mercato e la piazza è enorme.", en: "On Saturday there's the market and the square is enormous." }, drill: { jp: "Sabato voglio studiare", en: "On Saturday I want to study" }, accept: ["sat", "on saturday", "saturdays"], hint: "\"SAH-ba-toh\" — NO accent and stress on the FIRST syllable, unlike the -dì days. From the Sabbath." },
      ],
    },
    {
      id: "it-u9l2",
      unit: 9,
      lesson: 2,
      title: "Oggi e domani",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what day it is today and tomorrow, and talk about the day, the week and the month.",
      items: [
        { id: "it-u9l2-domenica", type: "vocab", front: "domenica", reading: "domenica", meaning: "Sunday", example: { jp: "Domenica la nonna fa il pranzo e la famiglia mangia.", en: "On Sunday Grandma makes lunch and the family eats." }, drill: { jp: "Domenica mangio la pizza", en: "On Sunday I eat pizza" }, accept: ["on sunday", "sundays", "on sundays"], hint: "\"doh-MEH-nee-ka\" — stress on ME. The Lord's day (Latin dominus), and the only FEMININE day: la domenica." },
        { id: "it-u9l2-ilgiorno", type: "vocab", front: "il giorno", reading: "ilgiorno", meaning: "day", example: { jp: "Il giorno è perfetto: c'è il sole e fa caldo.", en: "The day is perfect: it's sunny and hot." }, drill: { jp: "Il giorno è fantastico", en: "The day is fantastic" }, accept: ["days", "daytime", "twenty-four hours"], hint: "\"JOR-no\" — gio is jo. The giorno in buongiorno. Plural i giorni." },
        { id: "it-u9l2-lasettimana", type: "vocab", front: "la settimana", reading: "lasettimana", meaning: "week", example: { jp: "Marco lavora sette giorni: la settimana è impossibile!", en: "Marco works seven days: the week is impossible!" }, drill: { jp: "La settimana è perfetta", en: "The week is perfect" }, accept: ["weeks", "seven days", "working week"], hint: "\"set-tee-MAH-na\" — from sette, seven: hold the tt. Il fine settimana = the weekend." },
        { id: "it-u9l2-ilmese", type: "vocab", front: "il mese", reading: "ilmese", meaning: "month", example: { jp: "Dodici mesi e quattro stagioni: l'anno è perfetto.", en: "Twelve months and four seasons: the year is perfect." }, drill: { jp: "Il mese è importante", en: "The month is important" }, accept: ["months", "calendar month", "four weeks"], hint: "\"MEH-zeh\" — masculine despite the -e; the s sounds like z. Plural i mesi." },
        { id: "it-u9l2-oggi", type: "vocab", front: "oggi", reading: "oggi", meaning: "today", example: { jp: "Oggi è sabato e fa caldo.", en: "Today is Saturday and it's hot." }, drill: { jp: "Oggi c'è il sole", en: "Today it's sunny" }, accept: ["this day", "nowadays", "today's"], hint: "\"OD-jee\" — gg before i is a held j. Oggi è lunedì = today is Monday (no \"the\")." },
        { id: "it-u9l2-domani", type: "vocab", front: "domani", reading: "domani", meaning: "tomorrow", example: { jp: "Oggi è giovedì e domani è venerdì.", en: "Today is Thursday and tomorrow is Friday." }, drill: { jp: "Domani c'è il mercato", en: "Tomorrow there's the market" }, accept: ["the next day", "the following day", "tomorrow's"], hint: "\"doh-MAH-nee\" — stress on MA. You already know it from a domani! (see you tomorrow)." },
      ],
    },
    {
      id: "it-u9l3",
      unit: 9,
      lesson: 3,
      title: "Da gennaio a giugno",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the months from January to June and say what each one is like.",
      items: [
        { id: "it-u9l3-gennaio", type: "vocab", front: "gennaio", reading: "gennaio", meaning: "January", example: { jp: "Gennaio è freddo e c'è la neve.", en: "January is cold and there's snow." }, drill: { jp: "Mi piace gennaio", en: "I like January" }, accept: ["jan", "month of january", "first month"], hint: "\"jen-NAH-yo\" — hold the nn. Lowercase, like every month. Janus's month (Giano)." },
        { id: "it-u9l3-febbraio", type: "vocab", front: "febbraio", reading: "febbraio", meaning: "February", example: { jp: "Febbraio è un mese freddo e grigio.", en: "February is a cold, grey month." }, drill: { jp: "Febbraio è un mese importante", en: "February is an important month" }, accept: ["feb", "month of february", "second month"], hint: "\"feb-BRAH-yo\" — hold the bb. The month of Carnevale in Venice." },
        { id: "it-u9l3-marzo", type: "vocab", front: "marzo", reading: "marzo", meaning: "March", example: { jp: "Marzo è verde: la primavera è vicina.", en: "March is green: spring is near." }, drill: { jp: "Marzo è perfetto", en: "March is perfect" }, accept: ["mar", "month of march", "third month"], hint: "\"MAR-tso\" — z is ts. Mars's month again (Marte)." },
        { id: "it-u9l3-aprile", type: "vocab", front: "aprile", reading: "aprile", meaning: "April", example: { jp: "Aprile è verde e la primavera è magica.", en: "April is green and spring is magical." }, drill: { jp: "Aprile è un mese romantico", en: "April is a romantic month" }, accept: ["apr", "month of april", "fourth month"], hint: "\"ah-PREE-leh\" — stress on PRI, and it ends in -e, not like English April." },
        { id: "it-u9l3-maggio", type: "vocab", front: "maggio", reading: "maggio", meaning: "May", example: { jp: "Maggio è caldo e il parco è verde.", en: "May is warm and the park is green." }, drill: { jp: "Mi piace maggio", en: "I like May" }, accept: ["month of may", "fifth month", "may month"], hint: "\"MAD-jo\" — gg before io is a held j. Il primo maggio, 1 May, is Labour Day." },
        { id: "it-u9l3-giugno", type: "vocab", front: "giugno", reading: "giugno", meaning: "June", example: { jp: "Giugno è caldo: l'estate è vicina.", en: "June is hot: summer is near." }, drill: { jp: "Giugno è un mese perfetto", en: "June is a perfect month" }, accept: ["jun", "month of june", "sixth month"], hint: "\"JOO-nyo\" — gi is j and gn is ny: two Italian sounds in one short word." },
      ],
    },
    {
      id: "it-u9l4",
      unit: 9,
      lesson: 4,
      title: "Da luglio a dicembre",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the months from July to December and say what each one is like.",
      items: [
        { id: "it-u9l4-luglio", type: "vocab", front: "luglio", reading: "luglio", meaning: "July", example: { jp: "Luglio è caldo: un gelato, per favore!", en: "July is hot: an ice cream, please!" }, drill: { jp: "Luglio è perfetto", en: "July is perfect" }, accept: ["jul", "month of july", "seventh month"], hint: "\"LOO-lyo\" — gli is a soft lly. Julius Caesar's month." },
        { id: "it-u9l4-agosto", type: "vocab", front: "agosto", reading: "agosto", meaning: "August", example: { jp: "Agosto è caldo e l'estate è perfetta.", en: "August is hot and summer is perfect." }, drill: { jp: "Mi piace agosto", en: "I like August" }, accept: ["aug", "month of august", "eighth month"], hint: "\"ah-GOS-toh\" — stress on GO. Ferragosto (15 August) is when Italian cities empty and the shops close." },
        { id: "it-u9l4-settembre", type: "vocab", front: "settembre", reading: "settembre", meaning: "September", example: { jp: "Settembre è caldo e il tempo è perfetto.", en: "September is warm and the weather is perfect." }, drill: { jp: "Settembre è un mese importante", en: "September is an important month" }, accept: ["sep", "month of september", "ninth month"], hint: "\"set-TEM-breh\" — sette (seven): it was the seventh month of the old Roman year. Hold the tt." },
        { id: "it-u9l4-ottobre", type: "vocab", front: "ottobre", reading: "ottobre", meaning: "October", example: { jp: "Ottobre è rosso e giallo: l'autunno è magico.", en: "October is red and yellow: autumn is magical." }, drill: { jp: "Mi piace ottobre", en: "I like October" }, accept: ["oct", "month of october", "tenth month"], hint: "\"ot-TOH-breh\" — otto (eight): the Romans' eighth month. Hold the tt." },
        { id: "it-u9l4-novembre", type: "vocab", front: "novembre", reading: "novembre", meaning: "November", example: { jp: "Novembre è grigio e fa freddo.", en: "November is grey and it's cold." }, drill: { jp: "Novembre è un mese grigio", en: "November is a grey month" }, accept: ["nov", "month of november", "eleventh month"], hint: "\"no-VEM-breh\" — nove (nine): the Romans' ninth month." },
        { id: "it-u9l4-dicembre", type: "vocab", front: "dicembre", reading: "dicembre", meaning: "December", example: { jp: "Dicembre è freddo e la città è magica.", en: "December is cold and the city is magical." }, drill: { jp: "Dicembre è un mese speciale", en: "December is a special month" }, accept: ["dec", "month of december", "twelfth month"], hint: "\"dee-CHEM-breh\" — ci is chee; dieci (ten): the Romans' tenth month. Natale is the 25th." },
      ],
    },
  ],
};

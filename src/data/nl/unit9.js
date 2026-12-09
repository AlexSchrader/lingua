// NL Unit 9 — Dagen, maanden en seizoenen ("Days, months and seasons") — A1
// Slot: days-months (block 2). The seven days, the calendar words and the four
// seasons. Conventions: nl/unit1.js header (binding).
// Days and months are LOWERCASE in Dutch. A day or time word put first is the
// V2 model of this unit: "Maandag werk ik", "Morgen ga ik" — the verb stays second
// and ik moves behind it, with no 'on' needed before the day.
// All twelve months are cards here: two in l1, three in l2, four in l3, three in l4
// (the lessons hold 8). morgen moved to u2, wanneer to u3, de datum to u48 and
// het seizoen to u26 to make room.
// Their meanings carry "(month)" so april/september/november/december are not
// free passes. de vakantie is a filler of this slot (not in the allocation).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT9 = {
  id: "nl-u9",
  lang: "nl",
  title: "Dagen, maanden en seizoenen",
  order: 9,
  stage: "a1",
  lessons: [
    {
      id: "nl-u9l1",
      unit: 9,
      lesson: 1,
      title: "Monday to Saturday, January and February",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the weekdays and the first two months, and say what you do on a day, with the day first and the verb second: Maandag werk ik.",
      items: [
        { id: "nl-u9l1-maandag", type: "vocab", front: "maandag", reading: "maandag", meaning: "Monday", example: { jp: "Maandag werk ik in Utrecht.", en: "On Monday I work in Utrecht." }, accept: ["Mon", "on Monday", "Mondays"], drill: { jp: "Het is maandag", en: "It is Monday" }, hint: "MAAN-dakh: moon-day, exactly like Monday. Days are lowercase. No 'on' needed — and the day first pushes the verb ahead of ik: Maandag werk ik." },
        { id: "nl-u9l1-dinsdag", type: "vocab", front: "dinsdag", reading: "dinsdag", meaning: "Tuesday", example: { jp: "Dinsdag werkt mijn vader in Rotterdam.", en: "On Tuesday my father works in Rotterdam." }, accept: ["Tue", "on Tuesday", "Tuesdays"], drill: { jp: "Hij komt dinsdag", en: "He is coming on Tuesday" }, hint: "DINS-dakh. Named after the old god Tiw, just like Tuesday." },
        { id: "nl-u9l1-woensdag", type: "vocab", front: "woensdag", reading: "woensdag", meaning: "Wednesday", example: { jp: "Woensdag eten we met opa en oma.", en: "On Wednesday we eat with grandpa and grandma." }, accept: ["Wed", "on Wednesday", "Wednesdays"], drill: { jp: "Komt Sanne woensdag", en: "Is Sanne coming on Wednesday" }, hint: "oe = oo: WOONS-dakh. Woden's day, like Wednesday. Many Dutch primary schools finish at noon on woensdag." },
        { id: "nl-u9l1-donderdag", type: "vocab", front: "donderdag", reading: "donderdag", meaning: "Thursday", example: { jp: "Donderdag drinken we koffie met Daan.", en: "On Thursday we are having coffee with Daan." }, accept: ["Thu", "on Thursday", "Thursdays"], drill: { jp: "Ik werk donderdag in Rotterdam", en: "I work in Rotterdam on Thursday" }, hint: "DON-der-dakh: donder = thunder, so thunder-day — Thor's day, Thursday." },
        { id: "nl-u9l1-vrijdag", type: "vocab", front: "vrijdag", reading: "vrijdag", meaning: "Friday", example: { jp: "Vrijdag gaan we naar het museum.", en: "On Friday we are going to the museum." }, accept: ["Fri", "on Friday", "Fridays"], drill: { jp: "Lotte komt vrijdag", en: "Lotte is coming on Friday" }, hint: "v sounds close to f, ij = 'ay': VRAY-dakh. Frigg's day, like Friday." },
        { id: "nl-u9l1-zaterdag", type: "vocab", front: "zaterdag", reading: "zaterdag", meaning: "Saturday", example: { jp: "Zaterdag ga ik naar de markt.", en: "On Saturday I go to the market." }, accept: ["Sat", "on Saturday", "Saturdays"], drill: { jp: "De markt is zaterdag", en: "The market is on Saturday" }, hint: "ZAA-ter-dakh: Saturn's day. The big market and shopping day." },
        { id: "nl-u9l1-januari", type: "vocab", front: "januari", reading: "januari", meaning: "January (month)", example: { jp: "Het is januari en het is koud.", en: "It is January and it is cold." }, accept: ["January", "Jan", "the month of January"], drill: { jp: "Mijn verjaardag is in januari", en: "My birthday is in January" }, hint: "YAN-u-aa-ree, j = y. Months are lowercase in Dutch: januari, not Januari. In januari = in January — no extra word needed." },
        { id: "nl-u9l1-februari", type: "vocab", front: "februari", reading: "februari", meaning: "February (month)", example: { jp: "In februari is het nat en koud.", en: "In February it is wet and cold." }, accept: ["February", "Feb", "the month of February"], drill: { jp: "Wij hebben vakantie in februari", en: "We have a holiday in February" }, hint: "fay-bru-AA-ree. Lowercase: februari. Many schools have a week off in februari, the krokusvakantie (crocus holiday)." },
      ],
    },
    {
      id: "nl-u9l2",
      unit: 9,
      lesson: 2,
      title: "Sunday, the week and today — March, April and May",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about the week and the weekend, say what you do today, and name March, April and May: Vandaag is het zondag.",
      items: [
        { id: "nl-u9l2-zondag", type: "vocab", front: "zondag", reading: "zondag", meaning: "Sunday", example: { jp: "Zondag eten we met de familie.", en: "On Sunday we eat with the family." }, accept: ["Sun", "on Sunday", "Sundays"], drill: { jp: "Kom jij zondag", en: "Are you coming on Sunday" }, hint: "ZON-dakh — zon is the sun from unit 8, so this one is free. Note Kom jij: with jij after the verb the -t drops." },
        { id: "nl-u9l2-weekend", type: "vocab", front: "het weekend", reading: "hetweekend", meaning: "weekend", example: { jp: "Wat doe jij in het weekend?", en: "What do you do at the weekend?" }, accept: ["the weekend", "Saturday and Sunday", "weekends"], drill: { jp: "Ik werk in het weekend", en: "I work at the weekend" }, hint: "Borrowed from English, said the Dutch way: WEEK-ent. A het-word. In het weekend = at the weekend." },
        { id: "nl-u9l2-week", type: "vocab", front: "de week", reading: "deweek", meaning: "week", example: { jp: "Ik werk vier dagen in de week.", en: "I work four days a week." }, accept: ["the week", "seven days", "weeks"], drill: { jp: "Hoe was de week", en: "How was the week" }, hint: "Long ee: wayk. Plural weken. In de week = a week, per week: twee dagen in de week." },
        { id: "nl-u9l2-dag", type: "vocab", front: "de dag", reading: "dedag", meaning: "day", example: { jp: "Een week heeft zeven dagen.", en: "A week has seven days." }, accept: ["the day", "daytime", "days"], drill: { jp: "Het is de dag voor mijn verjaardag", en: "It is the day before my birthday" }, hint: "Throaty ch at the end: dakh. Plural dagen. The greeting dag (unit 2) is short for goedendag — same word, the article makes it the noun." },
        { id: "nl-u9l2-vandaag", type: "vocab", front: "vandaag", reading: "vandaag", meaning: "today", example: { jp: "Vandaag is het maandag.", en: "Today it is Monday." }, accept: ["this day", "on this day", "the present day"], drill: { jp: "Het regent vandaag", en: "It is raining today" }, hint: "van + dag, 'of the day': van-DAAKH. Put it first and the verb stays second: Vandaag is het maandag." },
        { id: "nl-u9l2-maart", type: "vocab", front: "maart", reading: "maart", meaning: "March (month)", example: { jp: "In maart komt de lente.", en: "In March spring comes." }, accept: ["March", "Mar", "the month of March"], drill: { jp: "Maart is een natte maand", en: "March is a wet month" }, hint: "Long aa: maart. Lowercase in Dutch. The lente starts on 20 or 21 maart." },
        { id: "nl-u9l2-april", type: "vocab", front: "april", reading: "april", meaning: "April (month)", example: { jp: "In april regent het.", en: "In April it rains." }, accept: ["April", "Apr", "the month of April"], drill: { jp: "Mijn zus komt in april", en: "My sister is coming in April" }, hint: "a-PRIL — stress at the end, unlike English. Lowercase: april. 1 april is a day for jokes here too." },
        { id: "nl-u9l3-mei", type: "vocab", front: "mei", reading: "mei", meaning: "May (month)", example: { jp: "In mei is het lekker warm.", en: "In May it is nicely warm." }, accept: ["May", "the month of May", "fifth month"], drill: { jp: "Wij gaan in mei naar België", en: "We are going to Belgium in May" }, hint: "ei = 'ay': MAY, almost like English. Lowercase: mei. Not mij (me) — same sound, different spelling." },
      ],
    },
    {
      id: "nl-u9l3",
      unit: 9,
      lesson: 3,
      title: "Yesterday, month, year and birthday — June to September",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about yesterday, a month, a year and a birthday, and name June to September: Mijn verjaardag is in juli.",
      items: [
        { id: "nl-u9l3-gisteren", type: "vocab", front: "gisteren", reading: "gisteren", meaning: "yesterday", example: { jp: "Gisteren was het koud.", en: "Yesterday it was cold." }, accept: ["the day before", "the previous day", "on the day before"], drill: { jp: "Hij was gisteren in Utrecht", en: "He was in Utrecht yesterday" }, hint: "Throaty g: KHIS-te-ruh — the same word as yesterday (Dutch g, English y). Short form gister is common. Past goes with past: Gisteren was het koud." },
        { id: "nl-u9l3-maand", type: "vocab", front: "de maand", reading: "demaand", meaning: "month", example: { jp: "Over een maand ga ik naar België.", en: "In a month I am going to Belgium." }, accept: ["the month", "months", "calendar month"], drill: { jp: "In de maand mei is het warm", en: "In the month of May it is warm" }, hint: "Long aa, final d = t: maant. Plural maanden. Month names are lowercase in Dutch: in de maand mei, in januari." },
        { id: "nl-u9l3-jaar", type: "vocab", front: "het jaar", reading: "hetjaar", meaning: "year", example: { jp: "Ik ben twintig jaar oud.", en: "I am twenty years old." }, accept: ["years", "calendar year", "annum"], drill: { jp: "Het jaar heeft twaalf maanden", en: "The year has twelve months" }, hint: "j = y: yaar. Plural jaren — but after a number it stays singular: twintig jaar oud." },
        { id: "nl-u9l3-verjaardag", type: "vocab", front: "de verjaardag", reading: "deverjaardag", meaning: "birthday", example: { jp: "Wanneer is jouw verjaardag?", en: "When is your birthday?" }, accept: ["the birthday", "birthdays", "day of birth"], drill: { jp: "Wij gaan morgen naar de verjaardag", en: "We are going to the birthday party tomorrow" }, hint: "ver-JAAR-dakh: jaar + dag. Plural verjaardagen. At a Dutch birthday you congratulate everyone in the room — Gefeliciteerd! — not just the birthday person." },
        { id: "nl-u9l3-juni", type: "vocab", front: "juni", reading: "juni", meaning: "June (month)", example: { jp: "In juni is het zomer.", en: "In June it is summer." }, accept: ["June", "Jun", "the month of June"], drill: { jp: "Is jouw verjaardag in juni", en: "Is your birthday in June" }, hint: "YU-nee — j = y, u as in French. Lowercase: juni. Easy to mix up with juli, so say the n clearly." },
        { id: "nl-u9l4-juli", type: "vocab", front: "juli", reading: "juli", meaning: "July (month)", example: { jp: "In juli is het warm en droog.", en: "In July it is warm and dry." }, accept: ["July", "Jul", "the month of July"], drill: { jp: "De zon is warm in juli", en: "The sun is warm in July" }, hint: "YU-lee. Lowercase: juli. To keep it apart from juni, people often say yu-LIE, with the stress at the end." },
        { id: "nl-u9l4-augustus", type: "vocab", front: "augustus", reading: "augustus", meaning: "August (month)", example: { jp: "In augustus zijn wij in België.", en: "In August we are in Belgium." }, accept: ["August", "Aug", "the month of August"], drill: { jp: "Augustus is een warme maand", en: "August is a warm month" }, hint: "ow-KHUS-tus — au as in 'how', throaty g. Lowercase: augustus. The big holiday month." },
        { id: "nl-u12l1-september", type: "vocab", front: "september", reading: "september", meaning: "September (month)", example: { jp: "In september komt de herfst.", en: "In September autumn comes." }, accept: ["September", "Sep", "Sept", "the month of September"], drill: { jp: "Mijn verjaardag is in september", en: "My birthday is in September" }, hint: "sep-TEM-ber, as in English, but lowercase: september. A month put first works like a time word — the verb stays second: In september komt de herfst." },
      ],
    },
    {
      id: "nl-u9l4",
      unit: 9,
      lesson: 4,
      title: "The four seasons — October to December",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the seasons and the last three months, and say what the weather does in each: In de herfst regent het.",
      items: [
        { id: "nl-u9l4-lente", type: "vocab", front: "de lente", reading: "delente", meaning: "spring (season)", example: { jp: "In de lente is Nederland groen.", en: "In spring the Netherlands is green." }, accept: ["springtime", "spring season", "the spring"], drill: { jp: "De lente komt vroeg", en: "Spring is coming early" }, hint: "LEN-tuh, the final e a soft 'uh'. Also het voorjaar (fore-year) — same season. In de lente = in spring." },
        { id: "nl-u9l4-zomer", type: "vocab", front: "de zomer", reading: "dezomer", meaning: "summer", example: { jp: "In de zomer is het warm.", en: "In summer it is warm." }, accept: ["summertime", "summer season", "the summer"], drill: { jp: "De zomer is lekker warm", en: "The summer is nice and warm" }, hint: "ZOH-mer. Plural zomers. lekker warm = nicely warm — lekker praises more than food." },
        { id: "nl-u9l4-herfst", type: "vocab", front: "de herfst", reading: "deherfst", meaning: "autumn", example: { jp: "In de herfst regent het.", en: "In autumn it rains." }, accept: ["fall", "autumn season", "the autumn"], drill: { jp: "De herfst is nat en grijs", en: "Autumn is wet and grey" }, hint: "HERFST — the same word as English 'harvest'. Also het najaar (after-year)." },
        { id: "nl-u9l4-winter", type: "vocab", front: "de winter", reading: "dewinter", meaning: "winter", example: { jp: "In de winter zie je sneeuw.", en: "In winter you see snow." }, accept: ["wintertime", "winter season", "the winter"], drill: { jp: "De winter is koud", en: "Winter is cold" }, hint: "w is close to v: WIN-ter. Plural winters. In a hard winter the canals freeze and the whole country skates." },
        { id: "nl-u9l4-vakantie", type: "vocab", front: "de vakantie", reading: "devakantie", meaning: "holiday (vacation)", example: { jp: "In de zomer hebben we vakantie.", en: "In summer we have a holiday." }, accept: ["vacation", "holidays", "time off"], drill: { jp: "De vakantie is in juli", en: "The holiday is in July" }, hint: "va-KAN-see — ti sounds like 'see'. Plural vakanties. Op vakantie = on holiday. School summer holidays are staggered by region." },
        { id: "nl-u12l1-oktober", type: "vocab", front: "oktober", reading: "oktober", meaning: "October (month)", example: { jp: "In oktober is de lucht grijs en nat.", en: "In October the sky is grey and wet." }, accept: ["October", "Oct", "the month of October"], drill: { jp: "Het regent in oktober", en: "It rains in October" }, hint: "ok-TOH-ber — with a k, not a c. Lowercase: oktober." },
        { id: "nl-u17l1-november", type: "vocab", front: "november", reading: "november", meaning: "November (month)", example: { jp: "November is grijs, nat en koud.", en: "November is grey, wet and cold." }, accept: ["November", "Nov", "the month of November"], drill: { jp: "Mijn zus komt in november", en: "My sister is coming in November" }, hint: "no-VEM-ber, as in English but lowercase: november. On 11 november, in many places, children go door to door with lanterns (Sint-Maarten)." },
        { id: "nl-u17l1-december", type: "vocab", front: "december", reading: "december", meaning: "December (month)", example: { jp: "In december is het winter.", en: "In December it is winter." }, accept: ["December", "Dec", "the month of December"], drill: { jp: "De sneeuw komt in december", en: "The snow comes in December" }, hint: "day-SEM-ber — c = s. Lowercase: december. Sinterklaas on 5 december, then Christmas." },
      ],
    },
  ],
};

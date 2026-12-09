// NL Unit 5 — Getallen en tijd ("Numbers and time") — A1
// Slot: numbers + clock. 0–12, 20, 100, and telling the time. Conventions:
// nl/unit1.js header — binding.
//
// `één` (one) and `een` (a/an, u1) share the ASCII fold "een" — the documented
// fold class (header rule 4): it only warns and is engine-handled. Drills for één
// carry the accents, so the cloze blank is the stressed word.
// THE DUTCH CLOCK COUNTS TOWARD THE NEXT HOUR: half drie = 2:30, and
// "vijf over half drie" = 2:35. It is the single biggest trap here, so half,
// over and voor each show it in an example rather than in a rule.
// Calendar words are u9's; parts of the day are u17's (allocation Boundaries).
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT5 = {
  id: "nl-u5",
  lang: "nl",
  title: "Getallen en tijd",
  order: 5,
  stage: "a1",
  lessons: [
    {
      id: "nl-u5l1",
      unit: 5,
      lesson: 1,
      title: "Zero to five",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Count from zero to five and say how many brothers, sisters or children you have.",
      items: [
        { id: "nl-u5l1-nul", type: "vocab", front: "nul", reading: "nul", meaning: "zero", accept: ["0", "nought", "nil"], example: { jp: "Drie, twee, één, nul!", en: "Three, two, one, zero!" }, drill: { jp: "Het is nu twee-nul", en: "It is two-nil now" }, hint: "NUL, short u. Phone numbers are read digit by digit, and Dutch mobiles start nul zes (06). Football scores too: twee-nul = 2–0." },
        { id: "nl-u5l1-een", type: "vocab", front: "één", reading: "een", meaning: "one", accept: ["1", "a single", "just one"], example: { jp: "Ik heb één broer en twee zussen.", en: "I have one brother and two sisters." }, drill: { jp: "Wij hebben één kind", en: "We have one child" }, hint: "AYN, stressed. The accents only mark the stress, to tell it from een (a, said \"un\"): een huis = a house, één huis = ONE house. Typed without accents it is still accepted." },
        { id: "nl-u5l1-twee", type: "vocab", front: "twee", reading: "twee", meaning: "two", accept: ["2", "a pair", "a couple"], example: { jp: "Wij hebben twee kinderen.", en: "We have two children." }, drill: { jp: "Ik zie twee huizen", en: "I see two houses" }, hint: "TVAY — after t the w is a light v. The noun after it goes plural: twee broers, twee huizen." },
        { id: "nl-u5l1-drie", type: "vocab", front: "drie", reading: "drie", meaning: "three", accept: ["3", "a trio", "three of them"], example: { jp: "Mijn ouders hebben drie kinderen.", en: "My parents have three children." }, drill: { jp: "Zij spreekt drie talen", en: "She speaks three languages" }, hint: "DREE (ie = ee). Drie uur = three o'clock." },
        { id: "nl-u5l1-vier", type: "vocab", front: "vier", reading: "vier", meaning: "four", accept: ["4", "a foursome", "four of them"], example: { jp: "Het meisje is vier.", en: "The girl is four." }, drill: { jp: "Hij heeft vier broers", en: "He has four brothers" }, hint: "VEER — v close to f, ie = ee. Ages need no \"years old\": ik ben vier." },
        { id: "nl-u5l1-vijf", type: "vocab", front: "vijf", reading: "vijf", meaning: "five", accept: ["5", "five of them", "number five"], example: { jp: "Het is vijf over drie.", en: "It's five past three." }, drill: { jp: "Mijn zoon is vijf", en: "My son is five" }, hint: "VAYF (ij). Vijf over drie = 3:05. Don't mix it up with vier." },
      ],
    },
    {
      id: "nl-u5l2",
      unit: 5,
      lesson: 2,
      title: "Six to eleven",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Count from six to eleven and say someone's age or the hour.",
      items: [
        { id: "nl-u5l2-zes", type: "vocab", front: "zes", reading: "zes", meaning: "six", accept: ["6", "half a dozen", "six of them"], example: { jp: "Het meisje is zes en haar broer is vier.", en: "The girl is six and her brother is four." }, drill: { jp: "Ik werk zes uur", en: "I work six hours" }, hint: "ZES — the z buzzes, unlike German. The 06 of a mobile number is nul zes." },
        { id: "nl-u5l2-zeven", type: "vocab", front: "zeven", reading: "zeven", meaning: "seven", accept: ["7", "seven of them", "a seven"], example: { jp: "Het is zeven uur.", en: "It's seven o'clock." }, drill: { jp: "Mijn oma heeft zeven kinderen", en: "My grandma has seven children" }, hint: "ZAY-vuh — v close to f, and the final -n usually drops." },
        { id: "nl-u5l2-acht", type: "vocab", front: "acht", reading: "acht", meaning: "eight", accept: ["8", "eight of them", "an eight"], example: { jp: "Het is acht uur en ik werk.", en: "It's eight o'clock and I'm working." }, drill: { jp: "Het kind is acht", en: "The child is eight" }, hint: "AKHT, with the throat ch. Acht uur is the classic start of the working day." },
        { id: "nl-u5l2-negen", type: "vocab", front: "negen", reading: "negen", meaning: "nine", accept: ["9", "nine of them", "a nine"], example: { jp: "Het is negen uur.", en: "It's nine o'clock." }, drill: { jp: "Mijn broer is negen", en: "My brother is nine" }, hint: "NAY-khuh — the g is the throat sound, and the final -n drops." },
        { id: "nl-u5l2-tien", type: "vocab", front: "tien", reading: "tien", meaning: "ten", accept: ["10", "ten of them", "a ten"], example: { jp: "Het is tien over acht.", en: "It's ten past eight." }, drill: { jp: "Mijn dochter is tien", en: "My daughter is ten" }, hint: "TEEN (ie = ee). Een tien is the top school mark — a perfect score." },
        { id: "nl-u5l2-elf", type: "vocab", front: "elf", reading: "elf", meaning: "eleven", accept: ["11", "eleven of them", "an eleven"], example: { jp: "Het is elf uur.", en: "It's eleven o'clock." }, drill: { jp: "Zij is elf en hij is twaalf", en: "She is eleven and he is twelve" }, hint: "ELF — spelled like the English elf, but only ever the number." },
      ],
    },
    {
      id: "nl-u5l3",
      unit: 5,
      lesson: 3,
      title: "Twelve, twenty, a hundred — and the clock",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say 12, 20 and 100, ask what time it is, and say the hour and the minutes.",
      items: [
        { id: "nl-u5l3-twaalf", type: "vocab", front: "twaalf", reading: "twaalf", meaning: "twelve", accept: ["12", "a dozen", "twelve of them"], example: { jp: "Joost is twaalf en hij spreekt Engels.", en: "Joost is twelve and he speaks English." }, drill: { jp: "Het is twaalf uur", en: "It is twelve o'clock" }, hint: "TVAALF — tw = tv, long aa. Twaalf uur is noon or midnight." },
        { id: "nl-u5l3-twintig", type: "vocab", front: "twintig", reading: "twintig", meaning: "twenty", accept: ["20", "a score", "twenty of them"], example: { jp: "Mijn zus is twintig.", en: "My sister is twenty." }, drill: { jp: "Ik ben twintig", en: "I am twenty" }, hint: "TVIN-tukh. Units come FIRST above twenty, joined with en: eenentwintig (one-and-twenty) = 21, vijfentwintig = 25." },
        { id: "nl-u5l3-honderd", type: "vocab", front: "honderd", reading: "honderd", meaning: "a hundred", accept: ["100", "one hundred", "hundred"], example: { jp: "Mijn opa is honderd!", en: "My grandpa is a hundred!" }, drill: { jp: "Ik zie honderd huizen", en: "I see a hundred houses" }, hint: "HON-dert (final d = t). No een in front: honderd = a hundred. Tweehonderd = 200, written as one word." },
        { id: "nl-u5l3-uur", type: "vocab", front: "het uur", reading: "hetuur", meaning: "hour; o'clock", accept: ["an hour", "60 minutes", "time (o'clock)"], example: { jp: "Het is drie uur.", en: "It's three o'clock." }, drill: { jp: "Het uur is om", en: "The hour is up" }, hint: "UUR — the rounded Dutch uu. Both hour and o'clock: drie uur = three o'clock OR three hours. Plural uren, but after a number it stays uur. Het uur is om = the hour is up (om here = over/up)." },
        { id: "nl-u5l3-minuut", type: "vocab", front: "de minuut", reading: "deminuut", meaning: "minute", accept: ["min", "sixty seconds", "minute"], example: { jp: "Ik heb tien minuten.", en: "I have ten minutes." }, drill: { jp: "De minuut is om", en: "The minute is up" }, hint: "mee-NUUT, stress on the end. Plural: minuten. Clock times leave it out: vijf over drie, not vijf minuten over drie. Een minuutje = just a minute. De minuut is om = the minute is up (om here = over/up)." },
        { id: "nl-u5l3-nu", type: "vocab", front: "nu", reading: "nu", meaning: "now", accept: ["right now", "at the moment", "currently"], example: { jp: "Nu werk ik in Utrecht.", en: "Now I work in Utrecht." }, drill: { jp: "Het is nu twaalf uur", en: "It is twelve o'clock now" }, hint: "NUU, rounded uu. Watch the word order: Nu werk ik — nu first, verb second, subject third." },
        { id: "nl-u5l3-eerste", type: "vocab", front: "eerste", reading: "eerste", meaning: "first (ordinal)", accept: ["first", "1st", "number one", "the first one"], example: { jp: "Mijn eerste kind is een meisje.", en: "My first child is a girl." }, drill: { jp: "Daan is de eerste", en: "Daan is the first" }, hint: "EER-stuh, long ee. The ordinal of één, and it always ends in -e: de eerste, het eerste. Then tweede, derde, vierde… Not the adverb eerst (coming in unit 17), which means 'first, before anything else'." },
      ],
    },
    {
      id: "nl-u5l4",
      unit: 5,
      lesson: 4,
      title: "Half past, quarter to, early and late",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask hoe laat is het?, read half, quarter and minute times the Dutch way, and say you're early or late.",
      items: [
        { id: "nl-u5l4-half", type: "vocab", front: "half", reading: "half", meaning: "half (to the next hour)", accept: ["halfway", "one half", "half an hour before"], example: { jp: "Het is half drie.", en: "It's half past two." }, drill: { jp: "Het is nu half negen", en: "It is half past eight now" }, hint: "HALF — and the trap: half drie is half an hour BEFORE three, so 2:30. Dutch counts toward the coming hour. Half past three is half vier." },
        { id: "nl-u5l4-kwart", type: "vocab", front: "kwart", reading: "kwart", meaning: "quarter (of an hour)", accept: ["quarter", "fifteen minutes", "quarter hour"], example: { jp: "Het is kwart over vier.", en: "It's a quarter past four." }, drill: { jp: "Het is kwart voor acht", en: "It is a quarter to eight" }, hint: "KVART (kw = kv). Kwart over drie = 3:15, kwart voor drie = 2:45. A quarter of an hour as a length of time is een kwartier." },
        { id: "nl-u5l4-over", type: "vocab", front: "over", reading: "over", meaning: "past (the hour)", accept: ["after", "past", "about (a topic)"], example: { jp: "Het is vijf over half drie.", en: "It's twenty-five to three." }, drill: { jp: "Het is kwart over negen", en: "It is a quarter past nine" }, hint: "OH-ver. Clock: vijf over drie = 3:05, and vijf over half drie = 2:35 — five past the half. Also \"about\" (over Nederland) and \"over, across\" (over de brug)." },
        { id: "nl-u5l4-voor", type: "vocab", front: "voor", reading: "voor", meaning: "to (before the hour)", accept: ["before", "for", "in front of"], example: { jp: "Het is tien voor half vijf.", en: "It's twenty past four." }, drill: { jp: "Het is vijf voor twaalf", en: "It is five to twelve" }, hint: "VOHR. Clock: tien voor drie = 2:50; tien voor half vijf = 4:20 — ten before the half. Elsewhere: \"for\" (voor jou) and \"before, in front of\". Vijf voor twaalf also means \"at the last minute\"." },
        { id: "nl-u5l4-laat", type: "vocab", front: "laat", reading: "laat", meaning: "late", accept: ["delayed", "behind time", "tardy"], example: { jp: "Hoe laat is het? — Het is negen uur.", en: "What time is it? — It's nine o'clock." }, drill: { jp: "Sorry ik ben te laat", en: "Sorry I am late" }, hint: "LAAT, long aa. Hoe laat is het? = what time is it? (literally, how late is it?). Te laat = too late." },
        { id: "nl-u5l4-vroeg", type: "vocab", front: "vroeg", reading: "vroeg", meaning: "early", accept: ["in good time", "at an early hour", "ahead of time"], example: { jp: "Het is vroeg: het is zes uur.", en: "It's early: it's six o'clock." }, drill: { jp: "Ik werk vroeg", en: "I work early" }, hint: "VROOKH — oe = oo, throat g at the end. Te vroeg = too early. The same spelling is also the past of vragen, to ask — later." },
        { id: "nl-u5l4-laatste", type: "vocab", front: "laatste", reading: "laatste", meaning: "last (final)", accept: ["last", "final", "the last one", "latest"], example: { jp: "Ik ben laat: ik ben de laatste.", en: "I'm late: I'm the last one." }, drill: { jp: "Het is de laatste minuut", en: "It is the last minute" }, hint: "LAAT-stuh — laat (late) + -ste, 'the latest', so the last. Always with -e: de laatste, het laatste. Opposite: de eerste." },
        { id: "nl-u5l4-vanaf", type: "vocab", front: "vanaf", reading: "vanaf", meaning: "from (onwards)", accept: ["from", "starting from", "as of", "from … on"], example: { jp: "Ik werk vanaf acht uur.", en: "I work from eight o'clock." }, drill: { jp: "Vanaf nu spreek ik Nederlands", en: "From now on I speak Dutch" }, hint: "fan-AF, stress at the end. For a starting point in time or place: vanaf acht uur, vanaf nu (from now on). Put first, the verb stays second: Vanaf nu spreek ik…" },
      ],
    },
  ],
};

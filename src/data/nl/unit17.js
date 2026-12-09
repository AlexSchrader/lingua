// NL Unit 17 — Mijn dag ("My day") — A1
// Slot u17, coverage strand ("Vocabulary 3"). Theme fixed by the A1 allocation:
// the daily routine and the adverbs that order it. u5 owns clock words, u9 the
// calendar, this unit the parts of the day. Conventions: nl/unit1.js.
//
// V2 IS THE POINT OF LESSON 3. eerst, dan, daarna, meestal and soms all take the
// first slot freely, and every one of them pushes the subject behind the verb:
// "Eerst douche ik", never "Eerst ik douche". The examples front them on purpose.
// 's ochtends / 's avonds / 's nachts are the adverb forms of the nouns — taught
// in the hints, never carded (unit1.js rule 1: one word, one mastery track).
// Separable/reflexive verbs (aankleden, thuiskomen, afwassen) follow rule 2:
// the drill keeps the verb whole after a modal.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT17 = {
  id: "nl-u17",
  lang: "nl",
  title: "Mijn dag",
  order: 17,
  stage: "a1",
  lessons: [
    {
      id: "nl-u17l1",
      unit: 17,
      lesson: 1,
      title: "Parts of the day, quarter hours and seconds",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say when in the day something happens and how soon: Om zeven uur sta ik op, 's avonds kijk ik televisie, over een kwartier ben ik thuis.",
      items: [
        { id: "nl-u17l1-ochtend", type: "vocab", front: "de ochtend", reading: "deochtend", meaning: "morning", example: { jp: "In de ochtend drink ik koffie.", en: "In the morning I drink coffee." }, accept: ["mornings", "forenoon", "in the morning"], drill: { jp: "De ochtend begint vroeg", en: "The morning starts early" }, hint: "OKH-tent: throat ch, and the final d says t. Plural: ochtenden. 's Ochtends (SOKH-tents) = in the morning. De morgen means the same — but morgen on its own is tomorrow (u9)." },
        { id: "nl-u17l1-middag", type: "vocab", front: "de middag", reading: "demiddag", meaning: "afternoon", example: { jp: "In de middag werk ik thuis.", en: "In the afternoon I work at home." }, accept: ["afternoons", "early afternoon", "in the afternoon"], drill: { jp: "De middag is warm en mooi", en: "The afternoon is warm and lovely" }, hint: "MID-dakh, throat g at the end. Plural: middagen. Literally 'mid-day', but it is the AFTERNOON, roughly 12 to 6; noon itself is twaalf uur. 's Middags = in the afternoon. Hence goedemiddag (u2)." },
        { id: "nl-u17l1-avond", type: "vocab", front: "de avond", reading: "deavond", meaning: "evening", example: { jp: "'s Avonds eten we om zes uur.", en: "In the evening we eat at six." }, accept: ["evenings", "in the evening", "eve"], drill: { jp: "De avond begint om zeven uur", en: "The evening starts at seven" }, hint: "AA-vont — the final d says t. Plural: avonden. 's Avonds = in the evening. Het avondeten (u6) is the evening meal, and in the Netherlands it is early — around six." },
        { id: "nl-u17l1-nacht", type: "vocab", front: "de nacht", reading: "denacht", meaning: "night", example: { jp: "'s Nachts is het hier heel koud.", en: "At night it is very cold here." }, accept: ["nights", "night-time", "in the night"], drill: { jp: "De nacht was heel koud", en: "The night was very cold" }, hint: "NAKHT — the throat ch. Plural: nachten. 's Nachts = at night. Goedenacht exists, but at bedtime people say welterusten (u2) or slaap lekker." },
        { id: "nl-u17l1-om", type: "vocab", front: "om", reading: "om", meaning: "at (a clock time)", example: { jp: "Om zeven uur sta ik op.", en: "At seven o'clock I get up." }, accept: ["around", "round", "at the time"], drill: { jp: "Wij eten om zes uur", en: "We eat at six o'clock" }, hint: "OM, short o. The clock 'at': om drie uur, om half acht (= 7:30 — half counts toward the NEXT hour, u5). Also 'around': om het huis. A fronted om … uur sends the verb second: Om zeven uur sta ik op." },
        { id: "nl-u17l1-tijd", type: "vocab", front: "de tijd", reading: "detijd", meaning: "time", example: { jp: "Ik heb vandaag geen tijd.", en: "I have no time today." }, accept: ["times", "time of day", "period"], drill: { jp: "De tijd gaat snel", en: "Time flies" }, hint: "TAYT — ij is roughly 'ay', final d says t. Plural: tijden. Heb je tijd? = Are you free? The clock time is asked with Hoe laat is het? Op tijd = on time." },
        { id: "nl-u17l1-kwartier", type: "vocab", front: "het kwartier", reading: "hetkwartier", meaning: "quarter of an hour (15 minutes)", example: { jp: "Ik ben over een kwartier thuis.", en: "I'll be home in a quarter of an hour." }, accept: ["15 minutes", "fifteen minutes", "quarter hour"], drill: { jp: "Het kwartier is voorbij", en: "The quarter of an hour is over" }, hint: "kwar-TEER, stress at the end, ie = ee. A het-word; after a number it stays singular: drie kwartier = 45 minutes. Kwart (unit 5) is the clock word — kwart over drie; het kwartier is the stretch of time." },
        { id: "nl-u17l1-seconde", type: "vocab", front: "de seconde", reading: "deseconde", meaning: "second (unit of time)", example: { jp: "Een seconde, ik kom!", en: "One second, I'm coming!" }, accept: ["sec", "seconds", "split second"], drill: { jp: "De seconde is heel kort", en: "The second is very short" }, hint: "suh-KON-duh, stress on kon. A de-word; plural seconden. Not the ordinal 'second' — that is tweede (unit 5). Een minuut heeft zestig seconden." },
      ],
    },
    {
      id: "nl-u17l2",
      unit: 17,
      lesson: 2,
      title: "Getting up and getting ready",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Describe your morning — shower, towel, soap: Ik ben om zes uur wakker, ik douche, ik ontbijt en dan kleed ik me aan.",
      items: [
        { id: "nl-u17l2-wakker", type: "vocab", front: "wakker", reading: "wakker", meaning: "awake", example: { jp: "Ik ben om zes uur wakker, maar ik sta om zeven uur op.", en: "I am awake at six, but I get up at seven." }, accept: ["up (not asleep)", "wide awake", "woken up"], drill: { jp: "Is het kind al wakker", en: "Is the child awake yet" }, hint: "WAK-ker. Wakker worden = to wake up; wakker maken = to wake someone up. Ben je al wakker? = Are you up yet?" },
        { id: "nl-u17l2-douchen", type: "vocab", front: "douchen", reading: "douchen", meaning: "to shower", example: { jp: "Ik douche altijd in de ochtend.", en: "I always shower in the morning." }, accept: ["take a shower", "have a shower", "wash (in the shower)"], drill: { jp: "Ik wil nu douchen", en: "I want to shower now" }, hint: "DOO-shen — French spelling, French sound: ou = 'oo', ch = 'sh'. ik douche, jij doucht. De douche is the shower itself. Perfect: heeft gedoucht." },
        { id: "nl-u17l2-ontbijten", type: "vocab", front: "ontbijten", reading: "ontbijten", meaning: "to have breakfast", example: { jp: "We ontbijten om half acht met brood en kaas.", en: "We have breakfast at half past seven with bread and cheese." }, accept: ["eat breakfast", "breakfast", "have a breakfast"], drill: { jp: "Ik wil thuis ontbijten", en: "I want to have breakfast at home" }, hint: "ont-BAY-ten, stress on bij. Inseparable: ik ontbijt, jij ontbijt (the t is already there). Past ontbeet — perfect heeft ontbeten. Het ontbijt (u6) is the meal." },
        { id: "nl-u17l2-tandenpoetsen", type: "vocab", front: "tandenpoetsen", reading: "tandenpoetsen", meaning: "to brush your teeth", example: { jp: "Eerst tandenpoetsen, dan naar bed!", en: "First brush your teeth, then off to bed!" }, accept: ["brush teeth", "brush one's teeth", "clean your teeth"], drill: { jp: "Ik ga nu tandenpoetsen", en: "I am going to brush my teeth now" }, hint: "TAN-den-poot-sen: tanden (teeth) + poetsen (polish), written as one word. In a main clause people usually take it apart: ik poets mijn tanden. The bare infinitive is also a parent's command: Tandenpoetsen!" },
        { id: "nl-u17l2-aankleden", type: "vocab", front: "aankleden", reading: "aankleden", meaning: "to get dressed", example: { jp: "Ik kleed me snel aan, want ik ben laat.", en: "I get dressed quickly, because I am late." }, accept: ["dress", "put clothes on", "dress oneself"], drill: { jp: "Ik moet me snel aankleden", en: "I have to get dressed quickly" }, hint: "AAN-klay-den. Separable AND reflexive: ik kleed me aan, jij kleedt je aan, hij kleedt zich aan. Compare aantrekken (u15), which takes the garment: ik trek mijn jas aan. Opposite: uitkleden." },
        { id: "nl-u17l2-klaar", type: "vocab", front: "klaar", reading: "klaar", meaning: "ready", example: { jp: "Om acht uur ben ik klaar en ga ik de deur uit.", en: "At eight I am ready and I leave the house." }, accept: ["done", "finished", "all set"], drill: { jp: "Ben je al klaar", en: "Are you ready yet" }, hint: "KLAAR, long aa. Ben je klaar? means both 'Are you ready?' and 'Are you done?' — context decides. Klaar! = Done! De deur uit gaan = to leave the house." },
        { id: "nl-u17l2-handdoek", type: "vocab", front: "de handdoek", reading: "dehanddoek", meaning: "towel", example: { jp: "Waar is mijn handdoek? Ik wil douchen.", en: "Where is my towel? I want to have a shower." }, accept: ["towels", "bath towel", "hand towel"], drill: { jp: "De handdoek is nat", en: "The towel is wet" }, hint: "HANT-dook — de hand + de doek (cloth); the d of hand is said t. A de-word; plural handdoeken." },
        { id: "nl-u17l2-zeep", type: "vocab", front: "de zeep", reading: "dezeep", meaning: "soap", example: { jp: "Was je handen met zeep.", en: "Wash your hands with soap." }, accept: ["bar of soap", "liquid soap", "hand soap"], drill: { jp: "De zeep is in de badkamer", en: "The soap is in the bathroom" }, hint: "ZAYP, long ee. A de-word, no everyday plural; een stuk zeep = a bar of soap." },
      ],
    },
    {
      id: "nl-u17l3",
      unit: 17,
      lesson: 3,
      title: "First, then, after that",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Tell your day in order — eerst, dan, daarna — and say how often: meestal, soms, with the verb kept second.",
      items: [
        { id: "nl-u17l3-eerst", type: "vocab", front: "eerst", reading: "eerst", meaning: "first (at first)", example: { jp: "Eerst douche ik, dan drink ik koffie.", en: "First I shower, then I drink coffee." }, accept: ["at first", "first of all", "to begin with"], drill: { jp: "Ik wil eerst ontbijten", en: "I want to have breakfast first" }, hint: "AYRST, long ee. The adverb of order: eerst douchen, dan ontbijten. It takes the first slot, so the verb comes next: Eerst douche ik. 'The first' as a number is de eerste." },
        { id: "nl-u17l3-dan", type: "vocab", front: "dan", reading: "dan", meaning: "then (next)", example: { jp: "Om zeven uur sta ik op en dan douche ik.", en: "I get up at seven and then I shower." }, accept: ["next", "so then", "in that case"], drill: { jp: "Dan gaan we naar huis", en: "Then we go home" }, hint: "DAN, short a. 'Then' in a sequence, and 'then, in that case': Dan ga ik niet. After a comparison it means 'than': groter dan. A fronted dan pushes the subject behind the verb: dan douche ik." },
        { id: "nl-u17l3-daarna", type: "vocab", front: "daarna", reading: "daarna", meaning: "after that", example: { jp: "Ik eet om zes uur. Daarna kijk ik televisie.", en: "I eat at six. After that I watch TV." }, accept: ["afterwards", "afterward", "later on"], drill: { jp: "Daarna drinken we koffie", en: "After that we drink coffee" }, hint: "daar-NAA, stressed at the end: daar (there, u7) + na (after). Like dan it takes the first slot and the verb follows: Daarna kijk ik televisie." },
        { id: "nl-u17l3-meestal", type: "vocab", front: "meestal", reading: "meestal", meaning: "usually", example: { jp: "Meestal ontbijt ik om acht uur.", en: "I usually have breakfast at eight." }, accept: ["mostly", "most of the time", "generally"], drill: { jp: "Wij eten meestal thuis", en: "We usually eat at home" }, hint: "MAY-stal, from meest (most). It sits right after the verb — wij eten meestal thuis — or first, pushing the verb second: Meestal ontbijt ik thuis." },
        { id: "nl-u17l3-soms", type: "vocab", front: "soms", reading: "soms", meaning: "sometimes", example: { jp: "Soms werk ik thuis, soms in de stad.", en: "Sometimes I work at home, sometimes in town." }, accept: ["at times", "occasionally", "sometimes", "now and then"], drill: { jp: "Ik drink soms thee", en: "I sometimes drink tea" }, hint: "SOMS, short o. On the scale from u12: nooit · soms · vaak · altijd. Fronted, it pushes the verb second like the rest: Soms werk ik thuis." },
        { id: "nl-u17l3-gewoon", type: "vocab", front: "gewoon", reading: "gewoon", meaning: "just (simply)", example: { jp: "Ik ben niet ziek, ik ben gewoon moe.", en: "I am not ill, I am just tired." }, accept: ["normal", "ordinary", "simply"], drill: { jp: "Ik ga gewoon naar huis", en: "I am just going home" }, hint: "khuh-WOHN — the ge- starts in the throat. As an adjective it is 'ordinary': een gewone dag. As an adverb it is one of the commonest Dutch fillers, 'just': ik ga gewoon naar huis." },
      ],
    },
    {
      id: "nl-u17l4",
      unit: 17,
      lesson: 4,
      title: "Evenings at home",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Say what you do in the evening: thuiskomen, koken, afwassen, televisie kijken — and catch the news.",
      items: [
        { id: "nl-u17l4-thuiskomen", type: "vocab", front: "thuiskomen", reading: "thuiskomen", meaning: "to come home", example: { jp: "Mijn vader komt om zes uur thuis.", en: "My father comes home at six." }, accept: ["get home", "arrive home", "come back home"], drill: { jp: "Ik wil vandaag vroeg thuiskomen", en: "I want to get home early today" }, hint: "TUYS-koh-men: thuis (u16) + komen (u3). Separable: ik kom om zes uur thuis — after a modal it stays whole: ik wil vroeg thuiskomen. Perfect with zijn: is thuisgekomen." },
        { id: "nl-u17l4-koken", type: "vocab", front: "koken", reading: "koken", meaning: "to cook", example: { jp: "Wie kookt er vandaag?", en: "Who is cooking today?" }, accept: ["make dinner", "boil", "do the cooking"], drill: { jp: "Mijn vriend kan heel goed koken", en: "My boyfriend can cook very well" }, hint: "KOH-ken. ik kook (two o's: closed syllable). Also 'to boil': het water kookt. Perfect: heeft gekookt. De kok = the cook." },
        { id: "nl-u17l4-afwassen", type: "vocab", front: "afwassen", reading: "afwassen", meaning: "to do the dishes", example: { jp: "Ik kook en jij wast af.", en: "I cook and you do the dishes." }, accept: ["wash up", "wash the dishes", "do the washing-up"], drill: { jp: "Wie moet er vandaag afwassen", en: "Who has to do the dishes today" }, hint: "AF-was-sen: af + wassen (u16). Separable: ik was af, jij wast af — after a modal: ik moet nog afwassen. De afwas = the dishes. Many homes now have a vaatwasser (dishwasher)." },
        { id: "nl-u17l4-kijken", type: "vocab", front: "kijken", reading: "kijken", meaning: "to look (watch)", example: { jp: "Kijk, daar is Sanne!", en: "Look, there is Sanne!" }, accept: ["watch", "have a look", "look at"], drill: { jp: "Mag ik ook kijken", en: "May I have a look too" }, hint: "KAY-ken — ij is roughly 'ay'. kijken is to LOOK on purpose; zien (u1) is to SEE. Televisie kijken = to watch TV; kijken naar = to look at. Past keek, keken — perfect heeft gekeken." },
        { id: "nl-u17l4-televisie", type: "vocab", front: "de televisie", reading: "detelevisie", meaning: "television", example: { jp: "'s Avonds kijken we televisie.", en: "In the evening we watch TV." }, accept: ["TV", "telly", "TV set"], drill: { jp: "De televisie is heel groot", en: "The television is very big" }, hint: "tay-luh-VEE-zee — the s says z and -sie says 'zee'. Usually shortened to de tv (tay-VAY). Plural: televisies. Watching it takes no article: ik kijk televisie." },
        { id: "nl-u17l4-nieuws", type: "vocab", front: "het nieuws", reading: "hetnieuws", meaning: "news", example: { jp: "Om acht uur kijk ik naar het nieuws.", en: "At eight o'clock I watch the news." }, accept: ["news bulletin", "newscast", "current events"], drill: { jp: "Het nieuws begint om zeven uur", en: "The news starts at seven" }, hint: "NEEWS — ieuw is one gliding sound, 'ee' sliding into 'oo'. A het-word, no plural, and singular like English: het nieuws is goed. The TV news programme is also called het journaal." },
      ],
    },
  ],
};

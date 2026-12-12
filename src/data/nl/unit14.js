// NL Unit 14 — Het perfectum en de -e ("The perfect and the adjective -e") — A1
// Slot: grammar-3 (block 2). Conventions: nl/unit1.js header (binding).
//   l1  THE PERFECT WITH hebben: hebben + participle at the END —
//       "Ik heb een nieuwe fiets gekregen". New verbs name their participle in the
//       hint; participles are NEVER cards (one lexeme, one track).
//   l2  THE PERFECT WITH zijn: verbs of change/motion and blijven —
//       "Wij zijn naar Utrecht verhuisd", "Wat is er gebeurd?", "Ben je ooit…?"
//   l3  DE- vs HET-WORDS, pointed at: die/dat, deze/dit, welk(e), elk(e), ander(e).
//   l4  THE ADJECTIVE -e: after de/het/die/dit/deze and with de-words → -e;
//       een + het-word → NO -e ("een bekend museum", "Wat een vreemd weer!");
//       eigen never changes.
// welk / elk / ander are headworded in the BASE form (header rule 3); the -e is
// the lesson. `vorige` is carded exactly as the allocation names it (the form a
// learner meets far more, vorige week); its het-form vorig jaar is in the hint.
// Fillers beyond the allocation: krijgen, geven, vinden, nemen, denken, blijven,
// gebeuren, vallen, verhuizen, welk, elk, ander, eigen, belangrijk, vreemd,
// echt, bekend.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT14 = {
  id: "nl-u14",
  lang: "nl",
  title: "Het perfectum en de -e",
  order: 14,
  stage: "a1",
  lessons: [
    {
      id: "nl-u14l1",
      unit: 14,
      lesson: 1,
      title: "What you have done: the perfect with hebben",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Say what you did with hebben + participle at the end: Ik heb een nieuwe fiets gekregen.",
      items: [
        { id: "nl-u14l1-geleden", type: "vocab", front: "geleden", reading: "geleden", meaning: "ago", example: { jp: "Twee jaar geleden heb ik in Utrecht gewoond.", en: "Two years ago I lived in Utrecht." }, accept: ["back (in time)", "earlier (ago)", "before now"], drill: { jp: "Ik was een week geleden ziek", en: "I was ill a week ago" }, hint: "khuh-LAY-duh. Always AFTER the time: twee jaar geleden. Fronted, it pushes the verb second: Twee jaar geleden heb ik… gewoond — participle at the very end." },
        { id: "nl-u14l1-krijgen", type: "vocab", front: "krijgen", reading: "krijgen", meaning: "to get", example: { jp: "Ik heb een nieuwe fiets gekregen.", en: "I got a new bike." }, accept: ["receive", "be given", "obtain"], drill: { jp: "Wanneer kan ik het krijgen", en: "When can I get it" }, hint: "KRAY-khuh. ik krijg, jij krijgt; past kreeg. Perfect: heeft gekregen. The perfect is the everyday past in speech: Ik heb… gekregen = I got." },
        { id: "nl-u14l1-geven", type: "vocab", front: "geven", reading: "geven", meaning: "to give", example: { jp: "Wat heb je haar gegeven?", en: "What did you give her?" }, accept: ["hand (over)", "donate", "present"], drill: { jp: "Kun je me het brood geven", en: "Can you give me the bread" }, hint: "KHAY-vuh. ik geef (v becomes f at the end), jij geeft; past gaf. Perfect: heeft gegeven." },
        { id: "nl-u14l1-vinden", type: "vocab", front: "vinden", reading: "vinden", meaning: "to find", example: { jp: "Heb je het station gevonden?", en: "Did you find the station?" }, accept: ["think (opinion)", "consider", "find (opinion)"], drill: { jp: "Wij vinden Nederlands moeilijk", en: "We find Dutch difficult" }, hint: "Short i: VIN-duh. ik vind; past vond. Perfect: heeft gevonden. Also the opinion verb: Ik vind het leuk = I like it. Wat vind jij? = what do you think?" },
        { id: "nl-u14l1-nemen", type: "vocab", front: "nemen", reading: "nemen", meaning: "to take", example: { jp: "Ik heb een broodje kaas genomen.", en: "I had a cheese roll." }, accept: ["grab", "have (food)", "pick (choose)"], drill: { jp: "Wat wil jij nemen", en: "What do you want to have" }, hint: "NAY-muh. ik neem, jij neemt; past nam. Perfect: heeft genomen. Ordering: Ik neem een koffie = I'll have a coffee. meenemen (unit 13) is built on it." },
        { id: "nl-u14l1-denken", type: "vocab", front: "denken", reading: "denken", meaning: "to think", example: { jp: "Ik heb altijd gedacht dat hij Engels was.", en: "I always thought he was English." }, accept: ["believe (think)", "suppose", "reckon"], drill: { jp: "Ik kan niet goed denken", en: "I cannot think straight" }, hint: "Short e: DEN-kuh. ik denk; past dacht. Perfect: heeft gedacht (irregular, like English thought). Ik denk dat… sends the verb to the end." },
        { id: "nl-u14l1-lijken", type: "vocab", front: "lijken", reading: "lijken", meaning: "to seem", example: { jp: "Hij lijkt moe.", en: "He seems tired." }, accept: ["seem", "appear", "look (seem)"], drill: { jp: "Dat kan raar lijken", en: "That may seem strange" }, hint: "LAY-kuh — ij = 'ay'. Past leek, perfect heeft geleken. Lijken = to seem; lijken op (coming in unit 43) = to look like someone." },
      ],
    },
    {
      id: "nl-u14l2",
      unit: 14,
      lesson: 2,
      title: "Where you have been: the perfect with zijn — and worden",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Use zijn instead of hebben for staying, moving, becoming and happening — Wij zijn verhuisd, Wat is er gebeurd? — and say what someone becomes: Hij wordt dertig.",
      items: [
        { id: "nl-u14l2-ooit", type: "vocab", front: "ooit", reading: "ooit", meaning: "ever", example: { jp: "Ben je ooit in België geweest?", en: "Have you ever been to Belgium?" }, accept: ["at any time", "once (ever)", "someday"], drill: { jp: "Heb jij ooit bier gedronken", en: "Have you ever drunk beer" }, hint: "oo + i glide: oyt. Its opposite is nooit (unit 12). Note zijn's own perfect: ben … geweest." },
        { id: "nl-u14l2-pas", type: "vocab", front: "pas", reading: "pas", meaning: "only just", example: { jp: "Ik heb pas gegeten.", en: "I have only just eaten." }, accept: ["just (recently)", "not until", "only (pas)"], drill: { jp: "Hij komt pas morgen", en: "He is not coming until tomorrow" }, hint: "Short a: pas. 'Only just' with the perfect: Ik heb pas gegeten. 'Not until' with a time: Hij komt pas morgen. (de pas, a card or pass, is a different word.)" },
        { id: "nl-u14l2-blijven", type: "vocab", front: "blijven", reading: "blijven", meaning: "to stay", example: { jp: "Ik ben een week in Utrecht gebleven.", en: "I stayed in Utrecht for a week." }, accept: ["remain", "keep (doing)", "stay on"], drill: { jp: "Wij blijven hier vandaag", en: "We are staying here today" }, hint: "BLAY-vuh. ik blijf; past bleef. Perfect: IS gebleven — zijn, even though you didn't move." },
        { id: "nl-u14l2-gebeuren", type: "vocab", front: "gebeuren", reading: "gebeuren", meaning: "to happen", example: { jp: "Wat is er gebeurd?", en: "What happened?" }, accept: ["occur", "take place", "come about"], drill: { jp: "Dat kan gebeuren", en: "That can happen" }, hint: "khuh-BEU-ruh, eu rounded. Perfect: IS gebeurd — the ge- is already there, so none is added. Wat is er gebeurd? = what happened?" },
        { id: "nl-u14l2-vallen", type: "vocab", front: "vallen", reading: "vallen", meaning: "to fall", example: { jp: "Opa is gisteren gevallen.", en: "Grandpa fell yesterday." }, accept: ["drop", "fall down", "tumble"], drill: { jp: "Er gaat sneeuw vallen", en: "Snow is going to fall" }, hint: "Short a, v close to f: VAH-luh. ik val; past viel. Perfect: IS gevallen. Het valt mee = it's not as bad as expected." },
        { id: "nl-u14l2-verhuizen", type: "vocab", front: "verhuizen", reading: "verhuizen", meaning: "to move (house)", example: { jp: "Wij zijn naar Utrecht verhuisd.", en: "We moved to Utrecht." }, accept: ["move house", "relocate", "move home"], drill: { jp: "Wij willen naar Rotterdam verhuizen", en: "We want to move to Rotterdam" }, hint: "ver-HUY-zuh (ui!). Perfect: IS verhuisd — z becomes s at the end. No extra ge-: ver- is already there." },
        { id: "nl-u14l2-ineens", type: "vocab", front: "ineens", reading: "ineens", meaning: "all at once (suddenly; in one go)", example: { jp: "Ineens regent het.", en: "Suddenly it is raining." }, accept: ["suddenly", "all of a sudden", "in one go"], drill: { jp: "Hij is ineens gevallen", en: "He suddenly fell" }, hint: "in-AYNS, stress on the second syllable. In + eens, 'in one go' — and it keeps that sense too: ik betaal alles ineens = I pay it all at once. Opeens (coming in unit 74) only means suddenly. Put first, it pushes the verb into second place: Ineens regent het." },
        { id: "nl-u70l1-worden", type: "vocab", front: "worden", reading: "worden", meaning: "to become (passive: to be)", example: { jp: "Het wordt koud, en ik word moe.", en: "It's getting cold, and I'm getting tired." }, accept: ["become", "turn into", "get (become)"], drill: { jp: "Mijn zus wil dokter worden", en: "My sister wants to become a doctor" }, hint: "WOR-duh. Irregular: ik word, jij wordt, hij wordt — past werd/werden — perfect is geworden, with zijn. Become: ik word moe, hij wordt dertig. With a participle it makes the passive: het huis wordt gebouwd = the house is being built. Beter worden (coming in unit 25) is this verb." },
      ],
    },
    {
      id: "nl-u14l3",
      unit: 14,
      lesson: 3,
      title: "This, that, which, every, other",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Point at things with the right word for de- and het-words — deze man, dit huis, die kerk, dat land — and ask welke?",
      items: [
        { id: "nl-u14l3-die", type: "vocab", front: "die", reading: "die", meaning: "that (de-words)", example: { jp: "Die man is mijn vader.", en: "That man is my father." }, accept: ["those", "that one", "who (die)"], drill: { jp: "Die kerk is heel oud", en: "That church is very old" }, hint: "Long ie: dee. For de-words and ALL plurals: die man, die huizen. A het-word takes dat: dat huis. Also 'who/which': de man die hier woont." },
        { id: "nl-u14l3-dit", type: "vocab", front: "dit", reading: "dit", meaning: "this (het-words)", example: { jp: "Dit huis is nieuw.", en: "This house is new." }, accept: ["this one", "this here", "this thing"], drill: { jp: "Ik wil dit brood", en: "I want this bread" }, hint: "Short i: dit. Only singular het-words: dit huis, dit jaar. De-words and plurals take deze." },
        { id: "nl-u14l3-deze", type: "vocab", front: "deze", reading: "deze", meaning: "this (de-words)", example: { jp: "Deze week werk ik in Rotterdam.", en: "This week I am working in Rotterdam." }, accept: ["these", "these ones", "this one (de-word)"], drill: { jp: "Deze soep is lekker", en: "This soup is tasty" }, hint: "DAY-zuh. de-words and ALL plurals: deze week, deze huizen. The pairs: deze/dit (here), die/dat (there)." },
        { id: "nl-u14l3-welk", type: "vocab", front: "welk", reading: "welk", meaning: "which", example: { jp: "Welke dag is het vandaag?", en: "Which day is it today?" }, accept: ["which one", "what (which)", "which ones"], drill: { jp: "Welk land is dat", en: "Which country is that" }, hint: "Short e: welk. Behaves like an adjective: welke with de-words and plurals (welke dag), welk with het-words (welk land)." },
        { id: "nl-u14l3-elk", type: "vocab", front: "elk", reading: "elk", meaning: "every", example: { jp: "Ik drink elke dag koffie.", en: "I drink coffee every day." }, accept: ["each", "every one", "each one"], drill: { jp: "Elk jaar gaan wij naar België", en: "Every year we go to Belgium" }, hint: "Short e: elk. Same pattern as welk: elke dag (de-word), elk jaar (het-word, no -e). ieder means the same." },
        { id: "nl-u14l3-ander", type: "vocab", front: "ander", reading: "ander", meaning: "other", example: { jp: "Ik wil een andere fiets.", en: "I want a different bike." }, accept: ["another", "different", "else"], drill: { jp: "Wij willen een ander huis", en: "We want another house" }, hint: "AN-der. een andere fiets (de-word), de andere man, but een ander huis — een + het-word, no -e. Something else = iets anders." },
      ],
    },
    {
      id: "nl-u14l4",
      unit: 14,
      lesson: 4,
      title: "Adjectives before the noun: when to add -e",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Put an adjective before a noun with or without -e — een belangrijke dag, een bekend museum, vorige week, vorig jaar.",
      items: [
        { id: "nl-u14l4-vorig", type: "vocab", front: "vorig", reading: "vorig", meaning: "last (previous)", example: { jp: "Vorige week ben ik ziek geweest.", en: "Last week I was ill." }, accept: ["previous", "preceding", "the one before"], drill: { jp: "Ik was vorig jaar in Gent", en: "I was in Ghent last year" }, hint: "VOH-rukh, throat g. Headword vorig; it takes -e before a de-word — vorige week, vorige maand (VOH-ru-khuh) — but stays bare before a het-word with no article: vorig jaar. The whole -e rule in one word. Fronted time → verb second." },
        { id: "nl-u14l4-eigen", type: "vocab", front: "eigen", reading: "eigen", meaning: "own", example: { jp: "Daan heeft nu een eigen huis.", en: "Daan now has a house of his own." }, accept: ["one's own", "personal", "private (own)"], drill: { jp: "Dat is mijn eigen fiets", en: "That is my own bike" }, hint: "AY-khuh, ei = 'ay'. The exception: it NEVER takes -e — mijn eigen fiets, een eigen huis." },
        { id: "nl-u14l4-belangrijk", type: "vocab", front: "belangrijk", reading: "belangrijk", meaning: "important", example: { jp: "Vandaag is een belangrijke dag.", en: "Today is an important day." }, accept: ["significant", "essential", "major"], drill: { jp: "Water is heel belangrijk", en: "Water is very important" }, hint: "be-LANG-rayk. een belangrijke dag (de-word → -e), het belangrijke jaar (het → -e), een belangrijk jaar (een + het-word → no -e)." },
        { id: "nl-u14l4-vreemd", type: "vocab", front: "vreemd", reading: "vreemd", meaning: "strange", example: { jp: "Wat een vreemd weer!", en: "What strange weather!" }, accept: ["weird", "odd", "foreign"], drill: { jp: "Dat is heel vreemd", en: "That is very strange" }, hint: "v close to f, long ee: vraymt. Wat een vreemd weer (een + het-word: no -e), een vreemde man. Also 'foreign': een vreemde taal." },
        { id: "nl-u14l4-echt", type: "vocab", front: "echt", reading: "echt", meaning: "real (genuine)", example: { jp: "Is dit een echte Rembrandt?", en: "Is this a real Rembrandt?" }, accept: ["really", "genuine", "truly"], drill: { jp: "De soep is echt lekker", en: "The soup is really tasty" }, hint: "Short e + throaty ch: ekht. As an adjective it takes -e (een echte Rembrandt); as an adverb, never (echt lekker = really tasty). Echt? = Really?" },
        { id: "nl-u14l4-bekend", type: "vocab", front: "bekend", reading: "bekend", meaning: "well-known", example: { jp: "Het Rijksmuseum is een bekend museum.", en: "The Rijksmuseum is a well-known museum." }, accept: ["familiar", "known", "well known", "famous"], drill: { jp: "Die straat is bekend", en: "That street is well known" }, hint: "be-KENT, from kennen (unit 13). een bekend museum (een + het-word: no -e), een bekende stad, het bekende museum." },
      ],
    },
  ],
};

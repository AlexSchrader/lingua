// IT Unit 12 — La frase base (slot: grammar-1) — A1
// The basic sentence: essere and avere with their subject pronouns, negation
// with non, ci sono beside u7's c'è, questo/quello, chi/cosa, and the joiners
// anche/ma/o. Grammar is carried by the examples: pronouns appear only for
// contrast (§4c), non sits straight before the verb, niente needs non.
// Relies on u2–u11 for nouns, adjectives and the first verbs (stare, volere,
// parlare, mangiare, andare…). No prepositions yet (di/a/in/con/per are u13),
// so no articulated prepositions; no past tense (u14).
export const IT_UNIT12 = {
  id: "it-u12",
  lang: "it",
  title: "La frase base",
  order: 12,
  stage: "a1",
  lessons: [
    // Lesson 1: essere and the singular pronouns, and how to say what is NOT.
    {
      id: "it-u12l1",
      unit: 12,
      lesson: 1,
      title: "Io sono, tu sei",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say who and what someone is — sono Marco, lei è simpatica — and turn it into a negative with non.",
      items: [
        { id: "it-u12l1-essere", type: "vocab", front: "essere", reading: "essere", meaning: "to be", example: { jp: "Sono Marco, sono italiano e sono studente.", en: "I'm Marco, I'm Italian and I'm a student." }, drill: { jp: "È importante essere gentili.", en: "It's important to be kind." }, accept: ["being", "to exist", "am / are / is"], hint: "\"ES-seh-reh\" — stress on the first syllable. Wildly irregular: sono, sei, è, siamo, siete, sono. Sono is both \"I am\" and \"they are\"." },
        { id: "it-u12l1-io", type: "vocab", front: "io", reading: "io", meaning: "I", example: { jp: "Io parlo italiano, lui parla inglese.", en: "I speak Italian, he speaks English." }, drill: { jp: "Io prendo un caffè.", en: "I'll have a coffee." }, accept: ["myself", "I myself", "me"], hint: "\"EE-oh\" — two syllables, and no capital letter mid-sentence. Usually dropped (sono Marco, not io sono Marco): say io only for contrast." },
        { id: "it-u12l1-tu", type: "vocab", front: "tu", reading: "tu", meaning: "you", example: { jp: "Tu sei Giulia? Io sono Anna.", en: "Are you Giulia? I'm Anna." }, drill: { jp: "Tu sei molto gentile.", en: "You are very kind." }, accept: ["yourself", "you yourself", "thou"], hint: "\"TOO\" — ONE person, informally: friends, family, children, people your age. For a stranger or your boss use Lei (come sta?). Several people = voi." },
        { id: "it-u12l1-lui", type: "vocab", front: "lui", reading: "lui", meaning: "he", example: { jp: "Lui è Paolo, è medico e lavora molto.", en: "He's Paolo, he's a doctor and he works a lot." }, drill: { jp: "Lui non lavora oggi.", en: "He isn't working today." }, accept: ["him", "he himself", "that guy"], hint: "\"LOO-ee\" — two vowels, stress on the u. Also the stressed \"him\": con lui (with him)." },
        { id: "it-u12l1-lei", type: "vocab", front: "lei", reading: "lei", meaning: "she", example: { jp: "Lei è Chiara: è simpatica e gentile.", en: "She's Chiara: she's nice and kind." }, drill: { jp: "Lei parla molto bene.", en: "She speaks very well." }, accept: ["her", "she herself", "that woman"], hint: "\"LAY\" — one syllable. Capitalised, Lei is also the polite \"you\", with the he/she verb: Lei è italiano? = Are you Italian?" },
        { id: "it-u12l1-non", type: "vocab", front: "non", reading: "non", meaning: "not", example: { jp: "Non sono italiano, sono inglese.", en: "I'm not Italian, I'm English." }, drill: { jp: "Marco non mangia carne.", en: "Marco doesn't eat meat." }, accept: ["don't", "doesn't", "isn't"], hint: "\"NON\" — it goes straight before the verb: non parlo, non è. Only an object pronoun can squeeze in between: non mi piace." },
      ],
    },
    // Lesson 2: avere, the plural pronouns, there are, and this.
    {
      id: "it-u12l2",
      unit: 12,
      lesson: 2,
      title: "Noi abbiamo",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what people have and how many things there are — abbiamo due figli, ci sono tre chiese — and point to this one.",
      items: [
        { id: "it-u12l2-avere", type: "vocab", front: "avere", reading: "avere", meaning: "to have", example: { jp: "Ho un fratello e due sorelle.", en: "I have a brother and two sisters." }, drill: { jp: "È bello avere un cane.", en: "It's nice to have a dog." }, accept: ["to own", "to possess", "having"], hint: "\"ah-VEH-reh\" — the h in ho, hai, ha, hanno is silent; it only tells ho (I have) from o (or). Italian HAS hunger and age: ho fame, ho venti anni." },
        { id: "it-u12l2-noi", type: "vocab", front: "noi", reading: "noi", meaning: "we", example: { jp: "Noi siamo italiani, voi siete inglesi?", en: "We're Italian — are you English?" }, drill: { jp: "Noi abbiamo due figli.", en: "We have two children." }, accept: ["us", "we ourselves", "ourselves"], hint: "\"NOY\" — rhymes with boy. Verbs with noi almost always end in -iamo: siamo, abbiamo, parliamo." },
        { id: "it-u12l2-voi", type: "vocab", front: "voi", reading: "voi", meaning: "you all", example: { jp: "Ciao ragazzi, voi siete fratelli?", en: "Hi guys, are you brothers?" }, drill: { jp: "Voi siete molto simpatici.", en: "You are all very nice." }, accept: ["you guys", "y'all", "you lot", "you people"], hint: "\"VOY\" — you to two or more people, friends or not. One person is tu. Verbs end in -te: siete, avete, parlate." },
        { id: "it-u12l2-loro", type: "vocab", front: "loro", reading: "loro", meaning: "they", example: { jp: "Loro sono Anna e Paolo: hanno due bambini.", en: "They're Anna and Paolo: they have two children." }, drill: { jp: "Loro non sono italiani.", en: "They aren't Italian." }, accept: ["them", "those people", "they themselves"], hint: "\"LOH-roh\" — stress on the first syllable. Verbs with loro end in -no: sono, hanno, parlano. It also means \"their\": la loro casa. Later you meet l'oro (gold), which types the same: context tells them apart." },
        { id: "it-u12l2-cisono", type: "vocab", front: "ci sono", reading: "cisono", meaning: "there are", example: { jp: "Qui ci sono tre chiese e un museo.", en: "There are three churches and a museum here." }, drill: { jp: "Ci sono due bambini e un cane.", en: "There are two children and a dog." }, accept: ["there're", "there exist", "are there"], hint: "\"chee SOH-noh\" — the plural of c'è: c'è un bar, ci sono due bar. Without ci, sono qui means \"they are here\"." },
        { id: "it-u12l2-questo", type: "vocab", front: "questo", reading: "questo", meaning: "this", example: { jp: "Questo è Marco e questa è Giulia.", en: "This is Marco and this is Giulia." }, drill: { jp: "Questo vino è buono.", en: "This wine is good." }, accept: ["this one", "this thing", "these"], hint: "\"KWES-toh\" — it agrees like an adjective: questo vino, questa casa, questi, queste. Before a vowel: quest'anno." },
      ],
    },
    // Lesson 3: asking who and what, and pointing: that, here, there, here is.
    {
      id: "it-u12l3",
      unit: 12,
      lesson: 3,
      title: "Chi è? Cos'è?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask who someone is and what something is, and point things out — quello è il museo, il bagno è qui — and link two ideas with che: la ragazza che parla italiano.",
      items: [
        { id: "it-u12l3-chi", type: "vocab", front: "chi", reading: "chi", meaning: "who", example: { jp: "Chi è quella ragazza?", en: "Who is that girl?" }, drill: { jp: "Chi parla inglese qui", en: "Who speaks English here" }, accept: ["whom", "whoever", "which person"], hint: "\"KEE\" — ch is a hard k. Only for people: chi è? = who is it? For things use cosa." },
        { id: "it-u12l3-cosa", type: "vocab", front: "cosa", reading: "cosa", meaning: "what", example: { jp: "Cosa bevi, Marco?", en: "What are you drinking, Marco?" }, drill: { jp: "Cosa fai oggi", en: "What are you doing today" }, accept: ["what thing", "which thing", "thing"], hint: "\"KAW-za\" — literally \"thing\". Che cosa and plain che mean the same; cosa is the everyday spoken one. Before è it shortens: cos'è?" },
        { id: "it-u12l3-quello", type: "vocab", front: "quello", reading: "quello", meaning: "that", example: { jp: "Questo è nuovo, quello è vecchio.", en: "This one is new, that one is old." }, drill: { jp: "Quello è il museo.", en: "That is the museum." }, accept: ["that one", "that thing", "those"], hint: "\"KWEL-loh\" — before a noun it changes like the article: quel vino, quello zio, quella casa, quell'uomo. Standing alone: quello, quella." },
        { id: "it-u12l3-qui", type: "vocab", front: "qui", reading: "qui", meaning: "here", example: { jp: "Il bagno è qui, a destra.", en: "The bathroom is here, on the right." }, drill: { jp: "Marco non è qui.", en: "Marco isn't here." }, accept: ["over here", "in here", "this place"], hint: "\"KWEE\" — no accent, unlike lì and là. Qua means the same." },
        { id: "it-u12l3-li", type: "vocab", front: "lì", reading: "li", meaning: "there", example: { jp: "Il museo è lì, a sinistra.", en: "The museum is there, on the left." }, drill: { jp: "La stazione è lì.", en: "The station is there." }, accept: ["over there", "in there", "that place"], hint: "\"LEE\" — the accent is not optional: li without it means \"them\". Là means the same, a little further off." },
        { id: "it-u12l3-che", type: "vocab", front: "che", reading: "che", meaning: "which/that (connector)", example: { jp: "La ragazza che parla italiano è Giulia.", en: "The girl who speaks Italian is Giulia." }, drill: { jp: "Il ragazzo che lavora qui", en: "The boy who works here" }, accept: ["who", "which", "that", "what"], hint: "\"KEH\" — ch is a hard k. Italian's all-purpose link word: who, which, that — and it is never dropped the way English drops that (the girl I know = la ragazza CHE conosco). In a question it means what: Che lavoro fai?" },
      ],
    },
    // Lesson 4: joining and qualifying — also, but, or, very, how, nothing.
    {
      id: "it-u12l4",
      unit: 12,
      lesson: 4,
      title: "Anche, ma, o",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Join two simple sentences and qualify them — piccola ma bella, rosso o bianco, molto buono — and say there is nothing.",
      items: [
        { id: "it-u12l4-anche", type: "vocab", front: "anche", reading: "anche", meaning: "also", example: { jp: "Luca è simpatico e anche molto gentile.", en: "Luca is nice and also very kind." }, drill: { jp: "Anche Giulia beve il vino.", en: "Giulia drinks wine too." }, accept: ["too", "as well", "even"], hint: "\"AHN-keh\" — ch is k. It goes right before the word it adds: anche Giulia = Giulia too. Anch'io = me too." },
        { id: "it-u12l4-ma", type: "vocab", front: "ma", reading: "ma", meaning: "but", example: { jp: "La casa è piccola ma bella.", en: "The house is small but beautiful." }, drill: { jp: "Costa molto ma è buono.", en: "It costs a lot but it's good." }, accept: ["however", "yet", "though"], hint: "\"MAH\" — short and everywhere. Ma no! = no way!" },
        { id: "it-u12l4-o", type: "vocab", front: "o", reading: "o", meaning: "or", example: { jp: "Vuoi un caffè o un tè?", en: "Do you want a coffee or a tea?" }, drill: { jp: "Oggi o domani va bene.", en: "Today or tomorrow is fine." }, accept: ["either", "otherwise", "alternatively"], hint: "\"OH\" — one letter, no accent, no h: ho with an h is \"I have\". O… o… = either… or…" },
        { id: "it-u12l4-molto", type: "vocab", front: "molto", reading: "molto", meaning: "very", example: { jp: "Roma è molto bella e molto antica.", en: "Rome is very beautiful and very old." }, drill: { jp: "Mi piace molto Roma.", en: "I like Rome a lot." }, accept: ["a lot", "much", "really", "many"], hint: "\"MOHL-toh\" — before an adjective it never changes (molto bella); before a noun it agrees (molti amici, molta acqua)." },
        { id: "it-u12l4-come", type: "vocab", front: "come", reading: "come", meaning: "how", example: { jp: "Come ti chiami? — Mi chiamo Sara.", en: "What's your name? — My name is Sara." }, drill: { jp: "Lui parla come un italiano.", en: "He speaks like an Italian." }, accept: ["like", "as", "in what way"], hint: "\"KOH-meh\" — nothing to do with English come. It also means \"like / as\": bianco come la neve. Before è it shortens: com'è?" },
        { id: "it-u12l4-niente", type: "vocab", front: "niente", reading: "niente", meaning: "nothing", example: { jp: "Non c'è niente qui.", en: "There's nothing here." }, drill: { jp: "Oggi non mangio niente.", en: "I'm not eating anything today." }, accept: ["anything", "not anything", "nothing at all"], hint: "\"NYEN-teh\" — with a verb it needs non as well: non c'è niente, literally \"there isn't nothing\". The double negative is correct Italian." },
      ],
    },
  ],
};

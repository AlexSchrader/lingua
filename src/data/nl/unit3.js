// NL Unit 3 — Jezelf voorstellen ("Introducing yourself") — A1
// Slot: introductions. Name, where you live, where you're from, which languages
// you speak, what you do. Conventions: nl/unit1.js header — binding.
//
// THE PRESENT TENSE IS MODELLED, NOT CARDED (header rule 2): ik woon / jij woont /
// woon jij? / wij wonen all live under the one infinitive card. The person
// pronouns (hij, zij, wij, jullie) arrive here so every ending has a subject.
// Professions take NO article: "Daan is student" — shown in de student.
// Two fronts beyond the allocation fill the slot: `studeren` (study at
// university, kept apart from leren) and `een beetje` (a little) — the one
// phrase every beginner needs: "Ik spreek een beetje Nederlands."
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT3 = {
  id: "nl-u3",
  lang: "nl",
  title: "Jezelf voorstellen",
  order: 3,
  stage: "a1",
  lessons: [
    {
      id: "nl-u3l1",
      unit: 3,
      lesson: 1,
      title: "Your name and mine — who, what, when",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say your name, ask someone theirs — politely with uw — and ask who someone is, what they do and when.",
      items: [
        { id: "nl-u3l1-heten", type: "vocab", front: "heten", reading: "heten", meaning: "to be called", accept: ["be named", "called", "named"], example: { jp: "Hoi, ik heet Sanne. Hoe heet jij?", en: "Hi, I'm Sanne. What's your name?" }, drill: { jp: "Zij heten Sanne en Daan", en: "They are called Sanne and Daan" }, hint: "HAY-tuh. Ik heet Sanne = my name is Sanne (literally, I am called). Hoe heet jij? / Hoe heet u? Past: heette." },
        { id: "nl-u3l1-naam", type: "vocab", front: "de naam", reading: "denaam", meaning: "name", accept: ["full name", "what someone is called", "name"], example: { jp: "Mijn naam is Daan Visser.", en: "My name is Daan Visser." }, drill: { jp: "Wat is de naam", en: "What is the name" }, hint: "NAAM, long aa. Plural: namen. Mijn naam is… is a touch more formal than ik heet…. De voornaam = first name, de achternaam = surname." },
        { id: "nl-u3l1-mijn", type: "vocab", front: "mijn", reading: "mijn", meaning: "my", accept: ["mine", "my own", "of mine"], example: { jp: "Het is mijn huis.", en: "It's my house." }, drill: { jp: "Mijn naam is Joost", en: "My name is Joost" }, hint: "MAYN (ij). The same before de-words, het-words and plurals: mijn naam, mijn huis. In speech often m'n." },
        { id: "nl-u3l1-jouw", type: "vocab", front: "jouw", reading: "jouw", meaning: "your (informal)", accept: ["your", "yours", "your informal"], example: { jp: "Wat is jouw naam?", en: "What's your name?" }, drill: { jp: "Is het jouw huis", en: "Is it your house" }, hint: "YOW (ou = ow). The stressed form; unstressed it's je: je naam, je huis. Formal: uw. Jouw is always \"your\" — the object \"you\" is jou, no w." },
        { id: "nl-u3l1-wie", type: "vocab", front: "wie", reading: "wie", meaning: "who", accept: ["whom", "which person", "who?"], example: { jp: "Wie is mevrouw Bakker?", en: "Who is Mrs Bakker?" }, drill: { jp: "Wie woont in het huis", en: "Who lives in the house" }, hint: "WEE — a soft w, close to v, and ie = ee. Wie ben jij? sounds blunt; Hoe heet jij? is friendlier." },
        { id: "nl-u3l1-wat", type: "vocab", front: "wat", reading: "wat", meaning: "what", accept: ["that which", "what thing", "what"], example: { jp: "Wat doe jij? — Ik werk.", en: "What do you do? — I work." }, drill: { jp: "Wat studeert Sanne in Utrecht", en: "What is Sanne studying in Utrecht" }, hint: "WAT, short a. Wat is jouw naam? Wat doe jij? A bare Wat? is blunt — pardon? or sorry? is politer." },
        { id: "nl-u72l1-uw", type: "vocab", front: "uw", reading: "uw", meaning: "your (formal)", example: { jp: "Wat is uw naam, meneer?", en: "What is your name, sir?" }, accept: ["your", "your formal", "your polite"], drill: { jp: "Uw huis is oud mevrouw", en: "Your house is old madam" }, hint: "UUW — the uu of u gliding into a w. The possessive of u: uw naam, uw huis — one form for de- and het-words. Jouw (this lesson) is the jij-version." },
        { id: "nl-u9l3-wanneer", type: "vocab", front: "wanneer", reading: "wanneer", meaning: "when", example: { jp: "Wanneer leer jij Nederlands?", en: "When are you learning Dutch?" }, accept: ["at what time", "what day", "on which day"], drill: { jp: "Wanneer komt Sanne", en: "When is Sanne coming" }, hint: "wa-NEER, stress at the end. A question word comes first and the verb right after it: Wanneer kom jij? (jij after the verb: no -t)." },
      ],
    },
    {
      id: "nl-u3l2",
      unit: 3,
      lesson: 2,
      title: "He, she, we and you all",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say where you and other people live, with the right verb ending for each person.",
      items: [
        { id: "nl-u3l2-hij", type: "vocab", front: "hij", reading: "hij", meaning: "he", accept: ["he (stressed)", "that man", "he himself"], example: { jp: "Hij heet Daan en hij woont in Utrecht.", en: "He's called Daan and he lives in Utrecht." }, drill: { jp: "Hij heet Bram", en: "He is called Bram" }, hint: "HAY (ij). The verb adds -t: hij woont, hij werkt. As an object it's hem: ik zie hem." },
        { id: "nl-u3l2-zij", type: "vocab", front: "zij", reading: "zij", meaning: "she / they", accept: ["she", "they", "she herself", "they themselves"], example: { jp: "Lotte en Noor? Zij wonen in Rotterdam.", en: "Lotte and Noor? They live in Rotterdam." }, drill: { jp: "Zij woont in Amsterdam", en: "She lives in Amsterdam" }, hint: "ZAY. Stressed zij is she OR they — the verb tells you which: zij woont (she), zij wonen (they). Unstressed, both are ze. Formal you is u, never zij." },
        { id: "nl-u3l2-wij", type: "vocab", front: "wij", reading: "wij", meaning: "we", accept: ["we (stressed)", "you and I", "we ourselves"], example: { jp: "Wij zijn Sanne en Daan.", en: "We are Sanne and Daan." }, drill: { jp: "Wij komen uit Nederland", en: "We come from the Netherlands" }, hint: "WAY. Unstressed: we. The wij-form of a verb is the infinitive: wij wonen, wij werken. As an object it's ons." },
        { id: "nl-u3l2-jullie", type: "vocab", front: "jullie", reading: "jullie", meaning: "you (plural)", accept: ["you all", "you guys", "y'all"], example: { jp: "Hallo! Spreken jullie Engels?", en: "Hello! Do you speak English?" }, drill: { jp: "Hoe heten jullie", en: "What are your names" }, hint: "YUL-lee. Plural you for a group you'd say jij to one by one. The verb takes the -en form: jullie wonen. Also \"your\" for a group: jullie huis." },
        { id: "nl-u3l2-wonen", type: "vocab", front: "wonen", reading: "wonen", meaning: "to live (reside)", accept: ["live", "reside", "dwell", "make one's home"], example: { jp: "Ik woon in Amsterdam, en jij?", en: "I live in Amsterdam — and you?" }, drill: { jp: "Zij wonen in een oud huis", en: "They live in an old house" }, hint: "WOH-nuh. Only WHERE you live: ik woon in Utrecht. Being alive is leven. ik woon, jij woont, woon jij? — past woonde." },
        { id: "nl-u3l2-in", type: "vocab", front: "in", reading: "in", meaning: "in (inside)", accept: ["inside", "within", "into"], example: { jp: "Daan woont in Utrecht.", en: "Daan lives in Utrecht." }, drill: { jp: "Wij zijn in het huis", en: "We are in the house" }, hint: "As in English: in Nederland, in het huis. Cities and countries always take in, never \"at\". In de stad = in town." },
      ],
    },
    {
      id: "nl-u3l3",
      unit: 3,
      lesson: 3,
      title: "Where you're from, what you speak",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say which country you come from and which languages you speak, and ask someone else.",
      items: [
        { id: "nl-u3l3-komen", type: "vocab", front: "komen", reading: "komen", meaning: "to come", accept: ["come", "arrive", "get here"], example: { jp: "Ik kom uit Nederland. En u?", en: "I'm from the Netherlands. And you?" }, drill: { jp: "Zij komen uit België", en: "They come from Belgium" }, hint: "KOH-muh. Irregular past: kwam/kwamen, perfect is gekomen. Ik kom uit… = I'm from…. Kom! = come on!" },
        { id: "nl-u3l3-uit", type: "vocab", front: "uit", reading: "uit", meaning: "from (origin); out", accept: ["from", "out of", "out"], example: { jp: "Kom jij uit Engeland?", en: "Are you from England?" }, drill: { jp: "Hij komt uit Engeland", en: "He comes from England" }, hint: "UYT, with the rounded ui. Ik kom uit Engeland = I'm from England. Also \"out\": uit het huis = out of the house." },
        { id: "nl-u3l3-land", type: "vocab", front: "het land", reading: "hetland", meaning: "country", accept: ["land", "nation", "state"], example: { jp: "Nederland is mijn land.", en: "The Netherlands is my country." }, drill: { jp: "Hoe heet het land", en: "What is the country called" }, hint: "LANT (final d = t). A het-word; plural landen. It also means land, countryside: op het land." },
        { id: "nl-u3l3-spreken", type: "vocab", front: "spreken", reading: "spreken", meaning: "to speak", accept: ["speak", "talk", "converse"], example: { jp: "Spreek jij Engels? — Ja, en een beetje Nederlands.", en: "Do you speak English? — Yes, and a little Dutch." }, drill: { jp: "Zij spreken Nederlands en Engels", en: "They speak Dutch and English" }, hint: "SPRAY-kuh. Irregular past: sprak/spraken, perfect heeft gesproken. Spreek jij…? — the -t is gone with jij after the verb." },
        { id: "nl-u3l3-nederlands", type: "vocab", front: "het Nederlands", reading: "hetnederlands", meaning: "Dutch (the language)", accept: ["Dutch", "the Dutch language", "Netherlandic"], example: { jp: "Ik spreek Nederlands, en Sanne spreekt Engels.", en: "I speak Dutch, and Sanne speaks English." }, drill: { jp: "Hoe heet het in het Nederlands", en: "What is it called in Dutch" }, hint: "NAY-der-lants. Like every language name it's a het-word, but usually said bare: ik spreek Nederlands. In het Nederlands = in Dutch. The country is Nederland." },
        { id: "nl-u3l3-engels", type: "vocab", front: "het Engels", reading: "hetengels", meaning: "English (the language)", accept: ["English", "English language", "the language of England"], example: { jp: "Spreekt u Engels?", en: "Do you speak English?" }, drill: { jp: "Wat is lachen in het Engels", en: "What is lachen in English" }, hint: "ENG-uls. Most Dutch people speak it well and may switch to it — Nederlands, alsjeblieft! keeps you practising. In het Engels = in English." },
      ],
    },
    {
      id: "nl-u3l4",
      unit: 3,
      lesson: 4,
      title: "Learning, studying, working",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what you do — study, work, learn Dutch — and that you speak a language a little.",
      items: [
        { id: "nl-u3l4-leren", type: "vocab", front: "leren", reading: "leren", meaning: "to learn (also: teach)", accept: ["learn", "teach", "pick up"], example: { jp: "Ik leer Nederlands, en Daan leert Engels.", en: "I'm learning Dutch, and Daan is learning English." }, drill: { jp: "Jullie leren Nederlands", en: "You are learning Dutch" }, hint: "LAY-ruh. Both learn AND teach: ik leer Nederlands (I'm learning it), zij leert mij Nederlands (she teaches me). Past leerde, perfect heeft geleerd." },
        { id: "nl-u3l4-werken", type: "vocab", front: "werken", reading: "werken", meaning: "to work", accept: ["work", "labour", "have a job", "labor"], example: { jp: "Ik werk in Rotterdam.", en: "I work in Rotterdam." }, drill: { jp: "Werken jullie in Utrecht", en: "Do you work in Utrecht" }, hint: "WER-kuh. ik werk, hij werkt, werk jij? — past werkte. The work itself is het werk; a job is de baan." },
        { id: "nl-u3l4-studeren", type: "vocab", front: "studeren", reading: "studeren", meaning: "to study (at university)", accept: ["study", "be a student", "go to university"], example: { jp: "Sanne studeert in Utrecht.", en: "Sanne studies in Utrecht." }, drill: { jp: "Wij studeren in Amsterdam", en: "We study in Amsterdam" }, hint: "stuu-DAY-ruh. For higher education: zij studeert in Leiden. Learning a language or a skill is leren. Past studeerde." },
        { id: "nl-u3l4-student", type: "vocab", front: "de student", reading: "destudent", meaning: "student", accept: ["university student", "college student", "undergraduate"], example: { jp: "Daan is student.", en: "Daan is a student." }, drill: { jp: "De student woont in Leiden", en: "The student lives in Leiden" }, hint: "stuu-DENT. Plural: studenten. Note: no article for what someone IS — Daan is student, ik ben student. A school pupil is de leerling." },
        { id: "nl-u3l4-taal", type: "vocab", front: "de taal", reading: "detaal", meaning: "language", accept: ["tongue", "speech", "lingo"], example: { jp: "Ik spreek de taal een beetje.", en: "I speak the language a little." }, drill: { jp: "Ik leer de taal", en: "I am learning the language" }, hint: "TAAL, long aa. Plural: talen. De moedertaal = mother tongue. Nederlands is een taal; Nederland is een land." },
        { id: "nl-u3l4-eenbeetje", type: "vocab", front: "een beetje", reading: "eenbeetje", meaning: "a little (bit)", accept: ["a bit", "slightly", "somewhat", "a little bit"], example: { jp: "Ik spreek een beetje Nederlands.", en: "I speak a little Dutch." }, drill: { jp: "Hij spreekt een beetje Engels", en: "He speaks a little English" }, hint: "un BAY-tyuh. Beetje is a frozen diminutive of beet (a bite), so it is learned whole. The most useful sentence of your first year: Ik spreek een beetje Nederlands." },
      ],
    },
  ],
};

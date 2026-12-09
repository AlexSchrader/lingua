// NL Unit 20 — School en werk ("School and work") — A1
// Slot u20, coverage strand ("Vocabulary 6"), the last A1 unit. Theme fixed by
// the A1 allocation: school and the workplace. Conventions: nl/unit1.js.
//
// Two article-less idioms the hints teach, because English uses an article:
// naar school / op school, naar kantoor / op kantoor. And huiswerk MAKEN, not doen.
// werken (u3) is the verb; het werk here is the noun — a derived lexeme, not a
// re-teach. de vraag / vragen likewise.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT20 = {
  id: "nl-u20",
  lang: "nl",
  title: "School en werk",
  order: 20,
  stage: "a1",
  lessons: [
    {
      id: "nl-u20l1",
      unit: 20,
      lesson: 1,
      title: "At school",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about your school or course: the teacher, the lesson, the class, the books and the paper you write on.",
      items: [
        { id: "nl-u20l1-school", type: "vocab", front: "de school", reading: "deschool", meaning: "school", example: { jp: "Mijn zoon gaat met de fiets naar school.", en: "My son cycles to school." }, accept: ["schools", "school building", "school"], drill: { jp: "De school is niet ver", en: "The school is not far" }, hint: "SKHOHL — sch is s + the throat g. Plural: scholen. Naar school = to school, op school = at school — no article in either." },
        { id: "nl-u20l1-leraar", type: "vocab", front: "de leraar", reading: "deleraar", meaning: "teacher", example: { jp: "Onze leraar komt uit Engeland.", en: "Our teacher comes from England." }, accept: ["schoolteacher", "tutor", "instructor"], drill: { jp: "De leraar spreekt heel langzaam", en: "The teacher speaks very slowly" }, hint: "LAY-raar. Plural: leraren. From leren (u3). A woman teacher is de lerares. Young children call their teacher juf (miss) or meester (sir)." },
        { id: "nl-u20l1-les", type: "vocab", front: "de les", reading: "deles", meaning: "lesson", example: { jp: "Ik heb vandaag Nederlandse les.", en: "I have a Dutch lesson today." }, accept: ["class (lesson)", "lessons", "lecture"], drill: { jp: "De les begint om negen uur", en: "The lesson starts at nine" }, hint: "LES, short e. Plural: lessen. Les hebben = to have a lesson; Nederlandse les = Dutch class. Note the -e: het Nederlands becomes Nederlandse before a noun." },
        { id: "nl-u20l1-klas", type: "vocab", front: "de klas", reading: "deklas", meaning: "class (group)", example: { jp: "Er zijn twintig kinderen in de klas.", en: "There are twenty children in the class." }, accept: ["classroom", "form (school)", "year group"], drill: { jp: "De klas is heel rustig", en: "The class is very quiet" }, hint: "KLAS, short a. Plural: klassen. Both the group of pupils and their room. In welke klas zit je? = What year are you in?" },
        { id: "nl-u20l1-boek", type: "vocab", front: "het boek", reading: "hetboek", meaning: "book", example: { jp: "Het boek ligt op de tafel.", en: "The book is on the table." }, accept: ["books", "textbook", "novel"], drill: { jp: "Het boek is heel leuk", en: "The book is really good" }, hint: "Rhymes with 'spook' — oe is the long 'oo' of 'food', not the short oo of English 'book'. A het-word, plural boeken. Books LIE (liggen, u16) on the table." },
        { id: "nl-u20l1-pen", type: "vocab", front: "de pen", reading: "depen", meaning: "pen", example: { jp: "Heb je een pen?", en: "Do you have a pen?" }, accept: ["pens", "ballpoint", "biro"], drill: { jp: "De pen is zwart", en: "The pen is black" }, hint: "PEN, as in English. Plural: pennen — double n to keep the e short. Pen en papier = pen and paper." },
        { id: "nl-u20l1-punt", type: "vocab", front: "het punt", reading: "hetpunt", meaning: "point (dot, full stop)", example: { jp: "Ik heb acht punten voor de toets.", en: "I got eight points for the test." }, accept: ["point", "dot", "full stop", "period"], drill: { jp: "Dat is het punt", en: "That is the point" }, hint: "Short u, like 'uh': punt. A het-word; plural punten. A dot, a full stop, a point in a game or test, or a point you make: Dat is een goed punt." },
        { id: "nl-u20l1-papier", type: "vocab", front: "het papier", reading: "hetpapier", meaning: "paper", example: { jp: "Heb jij een pen en papier? Ik schrijf het op.", en: "Have you got a pen and paper? I'll write it down." }, accept: ["sheet of paper", "piece of paper", "papers"], drill: { jp: "Het papier is wit", en: "The paper is white" }, hint: "pa-PEER, stress at the end, ie = ee. A het-word; plural papieren — your papers, your documents. Een stuk papier = a piece of paper." },
      ],
    },
    {
      id: "nl-u20l2",
      unit: 20,
      lesson: 2,
      title: "Reading, writing, asking",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Read, write, ask and answer a question, and get through a test: Weet jij het antwoord?",
      items: [
        { id: "nl-u20l2-schrijven", type: "vocab", front: "schrijven", reading: "schrijven", meaning: "to write", example: { jp: "Ik schrijf mijn naam in het boek.", en: "I write my name in the book." }, accept: ["write down", "put in writing", "jot down"], drill: { jp: "Kun jij dat schrijven", en: "Can you write that" }, hint: "SKHRAY-ven: sch (s + throat g), then ij ≈ 'ay'. Past schreef, schreven — perfect heeft geschreven." },
        { id: "nl-u20l2-lezen", type: "vocab", front: "lezen", reading: "lezen", meaning: "to read", example: { jp: "'s Avonds lees ik een boek.", en: "In the evening I read a book." }, accept: ["read out", "go through", "be reading"], drill: { jp: "Ik wil dit boek lezen", en: "I want to read this book" }, hint: "LAY-zen — the s says z between vowels. ik lees, jij leest — past las, lazen — perfect heeft gelezen." },
        { id: "nl-u20l2-vragen", type: "vocab", front: "vragen", reading: "vragen", meaning: "to ask", example: { jp: "Vraag het de leraar!", en: "Ask the teacher!" }, accept: ["ask for", "inquire", "ask a question"], drill: { jp: "Wat wil jij vragen", en: "What do you want to ask" }, hint: "VRAA-khen, throat g. Past vroeg, vroegen (or vraagde) — perfect heeft gevraagd. Careful: vroeg is also 'early' (u5). De vraag is the noun." },
        { id: "nl-u20l2-vraag", type: "vocab", front: "de vraag", reading: "devraag", meaning: "question", example: { jp: "Ik heb een vraag.", en: "I have a question." }, accept: ["questions", "query", "inquiry"], drill: { jp: "De vraag is moeilijk", en: "The question is difficult" }, hint: "VRAAKH — ends in the throat. Plural: vragen (the same spelling as the verb). Een vraag stellen = to ask a question." },
        { id: "nl-u20l2-antwoord", type: "vocab", front: "het antwoord", reading: "hetantwoord", meaning: "answer", example: { jp: "Weet jij het antwoord?", en: "Do you know the answer?" }, accept: ["reply", "response", "answers"], drill: { jp: "Het antwoord is goed", en: "The answer is right" }, hint: "ANT-wohrt — the final d says t. A het-word, plural antwoorden. The verb is antwoorden, to answer." },
        { id: "nl-u20l2-toets", type: "vocab", front: "de toets", reading: "detoets", meaning: "test (at school)", example: { jp: "Morgen heb ik een toets, dus ik moet leren.", en: "Tomorrow I have a test, so I have to study." }, accept: ["quiz", "school test", "test"], drill: { jp: "De toets is heel moeilijk", en: "The test is very difficult" }, hint: "TOOTS — oe is 'oo'. Plural: toetsen. A test at school or on a course; the big final exam is het examen. Also a key on a keyboard or a piano." },
        { id: "nl-u20l2-tekst", type: "vocab", front: "de tekst", reading: "detekst", meaning: "text", example: { jp: "Lees de tekst en schrijf het antwoord.", en: "Read the text and write the answer." }, accept: ["text", "passage", "written piece", "lyrics"], drill: { jp: "De tekst is heel moeilijk", en: "The text is very difficult" }, hint: "TEKST, said much as in English. A de-word; plural teksten. The words of a song are also de tekst." },
        { id: "nl-u20l2-opzoeken", type: "vocab", front: "opzoeken", reading: "opzoeken", meaning: "to look up (a word, information)", example: { jp: "Ik zoek het woord op.", en: "I'm looking the word up." }, accept: ["look up", "search for", "look something up", "visit (look up)"], drill: { jp: "Kun jij het antwoord opzoeken", en: "Can you look up the answer" }, hint: "OP-zoo-kuh — oe = 'oo'. Separable: ik zoek het op, perfect heb opgezocht. Also to visit someone: Ik zoek mijn oma op." },
      ],
    },
    {
      id: "nl-u20l3",
      unit: 20,
      lesson: 3,
      title: "At work",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say where you work and what your job is like: Ik werk op een kantoor, mijn collega's zijn leuk.",
      items: [
        { id: "nl-u20l3-werk", type: "vocab", front: "het werk", reading: "hetwerk", meaning: "work (noun)", example: { jp: "Ik ga met de fiets naar mijn werk.", en: "I cycle to work." }, accept: ["job (work)", "workplace", "labour", "labor"], drill: { jp: "Het werk is heel leuk", en: "The work is great fun" }, hint: "WERK. A het-word, no plural in this sense; from werken (u3). Naar mijn werk = to work; op het werk = at work." },
        { id: "nl-u20l3-kantoor", type: "vocab", front: "het kantoor", reading: "hetkantoor", meaning: "office", example: { jp: "Mijn vader werkt op een kantoor in Utrecht.", en: "My father works in an office in Utrecht." }, accept: ["offices", "workplace (office)", "bureau"], drill: { jp: "Het kantoor is in het centrum", en: "The office is in the centre" }, hint: "kan-TOHR, stressed at the end. A het-word, plural kantoren. Dutch works OP a kantoor, and goes naar kantoor with no article." },
        { id: "nl-u20l3-baan", type: "vocab", front: "de baan", reading: "debaan", meaning: "job", example: { jp: "Ik heb een nieuwe baan!", en: "I have a new job!" }, accept: ["position", "post (job)", "employment"], drill: { jp: "De baan is leuk maar moeilijk", en: "The job is fun but hard" }, hint: "BAAN, long aa. Plural: banen. A paid position; it also means a lane or track — een tennisbaan, de snelweg heeft drie banen." },
        { id: "nl-u20l3-collega", type: "vocab", front: "de collega", reading: "decollega", meaning: "colleague", example: { jp: "Mijn collega's zijn heel leuk.", en: "My colleagues are really nice." }, accept: ["co-worker", "workmate", "fellow worker"], drill: { jp: "De collega komt uit België", en: "The colleague comes from Belgium" }, hint: "ko-LAY-kha, throat g. Plural: collega's. Dutch colleagues say jij to each other — usually to the boss too." },
        { id: "nl-u20l3-baas", type: "vocab", front: "de baas", reading: "debaas", meaning: "boss", example: { jp: "Mijn baas werkt ook in het weekend.", en: "My boss works at weekends too." }, accept: ["manager", "chief", "boss"], drill: { jp: "De baas is er niet", en: "The boss is not here" }, hint: "BAAS, long aa. Plural: bazen (s → z). Informal; in writing de manager or de leidinggevende. The English 'boss' comes from this word." },
        { id: "nl-u20l3-computer", type: "vocab", front: "de computer", reading: "decomputer", meaning: "computer", example: { jp: "Op kantoor werk ik met de computer.", en: "At the office I work on the computer." }, accept: ["PC", "computers", "computer"], drill: { jp: "De computer is heel oud", en: "The computer is very old" }, hint: "kom-PYOO-ter — the English word with Dutch vowels. Plural: computers. Op de computer = on the computer." },
        { id: "nl-u20l3-succes", type: "vocab", front: "het succes", reading: "hetsucces", meaning: "success (good luck!)", example: { jp: "Succes met je nieuwe baan!", en: "Good luck with your new job!" }, accept: ["success", "good luck", "triumph", "achievement"], drill: { jp: "Het succes komt langzaam", en: "Success comes slowly" }, hint: "suk-SES — stress at the end. A het-word. Succes! on its own = good luck! — what you say before a test or an interview." },
      ],
    },
    {
      id: "nl-u20l4",
      unit: 20,
      lesson: 4,
      title: "Busy or free",
      cefr: "A1",
      dominantMode: "produce",
      canDo: "Say whether you are busy or free, make an appointment, take a break, and talk about homework and practice: Ik ben bezig met mijn huiswerk. Ik ben morgen vrij.",
      items: [
        { id: "nl-u20l4-huiswerk", type: "vocab", front: "het huiswerk", reading: "hethuiswerk", meaning: "homework", example: { jp: "Ik maak mijn huiswerk in de keuken.", en: "I do my homework in the kitchen." }, accept: ["schoolwork (at home)", "home assignment", "assignments"], drill: { jp: "Het huiswerk is te moeilijk", en: "The homework is too difficult" }, hint: "HUYS-werk: huis + werk, so a het-word; no plural. Huiswerk MAKEN, not doen: ik maak mijn huiswerk." },
        { id: "nl-u20l4-oefenen", type: "vocab", front: "oefenen", reading: "oefenen", meaning: "to practise", example: { jp: "Ik oefen mijn Nederlands met Sanne.", en: "I practise my Dutch with Sanne." }, accept: ["practice", "rehearse", "train", "to practice"], drill: { jp: "Wij moeten veel oefenen", en: "We have to practise a lot" }, hint: "OO-fe-nen — oe is 'oo'. Perfect: heeft geoefend. De oefening = the exercise. Oefenen, oefenen, oefenen: that is how Dutch sticks." },
        { id: "nl-u20l4-woord", type: "vocab", front: "het woord", reading: "hetwoord", meaning: "word", example: { jp: "Ik ken dit woord niet.", en: "I do not know this word." }, accept: ["words", "term", "vocabulary word"], drill: { jp: "Het woord is heel lang", en: "The word is very long" }, hint: "WOHRT — the final d says t. A het-word, plural woorden. Wat betekent dit woord? = What does this word mean?" },
        { id: "nl-u20l4-afspraak", type: "vocab", front: "de afspraak", reading: "deafspraak", meaning: "appointment", example: { jp: "Ik heb om drie uur een afspraak met de dokter.", en: "I have an appointment with the doctor at three." }, accept: ["meeting (arranged)", "date (arranged)", "arrangement"], drill: { jp: "De afspraak is morgen om tien uur", en: "The appointment is tomorrow at ten" }, hint: "AF-spraak: the noun of afspreken (u13, to arrange) — something agreed. Plural: afspraken. Dutch life runs on them: even a coffee with a friend is een afspraak. Een afspraak maken = to make an appointment." },
        { id: "nl-u20l4-vrij", type: "vocab", front: "vrij", reading: "vrij", meaning: "free (off work)", example: { jp: "Op zaterdag ben ik vrij.", en: "On Saturday I am off." }, accept: ["off (not working)", "day off", "not busy"], drill: { jp: "Ben jij morgen vrij", en: "Are you free tomorrow" }, hint: "VRAY — ij is roughly 'ay'. Free of work, or free to choose: een vrije dag = a day off. Free of cost is gratis (u18)." },
        { id: "nl-u20l4-pauze", type: "vocab", front: "de pauze", reading: "depauze", meaning: "break", example: { jp: "Om twaalf uur hebben we pauze.", en: "At twelve we have a break." }, accept: ["pause", "coffee break", "lunch break"], drill: { jp: "De pauze is te kort", en: "The break is too short" }, hint: "POW-ze — au as in 'house', then z and a soft -e. Plural: pauzes. Pauze hebben = to have a break; no article needed." },
        { id: "nl-u20l4-lijst", type: "vocab", front: "de lijst", reading: "delijst", meaning: "list", example: { jp: "Ik maak een lijst met woorden.", en: "I'm making a list of words." }, accept: ["list", "checklist", "listing", "roster"], drill: { jp: "De lijst ligt op tafel", en: "The list is on the table" }, hint: "LAYST — ij = 'ay'. A de-word; plural lijsten. Also a frame: de fotolijst." },
        { id: "nl-u20l4-bezig", type: "vocab", front: "bezig", reading: "bezig", meaning: "busy (doing something)", example: { jp: "Ik ben bezig met mijn huiswerk.", en: "I'm busy with my homework." }, accept: ["occupied", "at work on", "working on"], drill: { jp: "Ik ben nu bezig", en: "I'm busy right now" }, hint: "BAY-zukh, -ig = -ukh. Busy DOING something: bezig zijn met = to be working on. For what you are doing right now Dutch uses aan het + infinitive: ik ben aan het koken = I'm cooking; or zitten/staan/liggen te: ik zit te lezen = I'm (sitting) reading. Druk (unit 10) is busy in the sense of hectic." },
      ],
    },
  ],
};

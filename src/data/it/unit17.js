// IT Unit 17 — Scuola e lavoro (slot: coverage-3) — A1
// The classroom, asking and answering, the workplace, and the when/how-often
// core (presto, tardi, adesso, sempre, spesso, di solito) placed nowhere else.
// Relies on: u3 il lavoro/lavorare/studiare/l'insegnante, u13 the reading/
// writing verbs and prepositions, u14 the passato prossimo, u16 clothes/shop.
// Note: presto (early) is the root of u2's formula a presto (see you soon) —
// two cards, two lexical items (§7). Possessives wait for u20.
export const IT_UNIT17 = {
  id: "it-u17",
  lang: "it",
  title: "Scuola e lavoro",
  order: 17,
  stage: "a1",
  lessons: [
    {
      id: "it-u17l1",
      unit: 17,
      lesson: 1,
      title: "In classe",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the things in a classroom — a lesson, a book, a pen, a notebook — and ask a question in class.",
      items: [
        { id: "it-u17l1-laclasse", type: "vocab", front: "la classe", reading: "laclasse", meaning: "class (group of pupils)", example: { jp: "In classe siamo venti studenti.", en: "There are twenty of us students in the class." }, drill: { jp: "La classe ascolta l'insegnante", en: "The class listens to the teacher" }, accept: ["class", "classroom", "form", "school class"], hint: "\"KLAHS-seh\" — the group of pupils, and the room: in classe = in class. Feminine despite the -e." },
        { id: "it-u17l1-lalezione", type: "vocab", front: "la lezione", reading: "lalezione", meaning: "lesson", example: { jp: "La lezione comincia alle otto e finisce alle dieci.", en: "The lesson starts at eight and finishes at ten." }, drill: { jp: "Oggi la lezione è difficile", en: "Today the lesson is difficult" }, accept: ["lecture", "lessons", "tutorial"], hint: "\"leh-TSYOH-neh\" — zi is ts. Every -zione noun is feminine." },
        { id: "it-u17l1-illibro", type: "vocab", front: "il libro", reading: "illibro", meaning: "book", example: { jp: "Leggo un libro in italiano.", en: "I'm reading a book in Italian." }, drill: { jp: "Il libro è sul tavolo", en: "The book is on the table" }, accept: ["books", "volume", "textbook"], hint: "\"LEE-broh\" — false friend: la libreria is a bookshop, not a library (that is la biblioteca)." },
        { id: "it-u17l1-lapenna", type: "vocab", front: "la penna", reading: "lapenna", meaning: "pen", example: { jp: "Scrivo con la penna nera.", en: "I write with the black pen." }, drill: { jp: "La penna rossa è di Luca", en: "The red pen is Luca's" }, accept: ["pens", "ballpoint", "biro"], hint: "\"PEN-na\" — hold the nn: with one n, pena means pity or penalty." },
        { id: "it-u17l1-ilquaderno", type: "vocab", front: "il quaderno", reading: "ilquaderno", meaning: "notebook", example: { jp: "Scrivo le parole nel quaderno.", en: "I write the words in the notebook." }, drill: { jp: "Il quaderno è pieno", en: "The notebook is full" }, accept: ["exercise book", "notepad", "copybook"], hint: "\"kwa-DER-noh\" — qu is always kw. The paper exercise book you write in at school." },
        { id: "it-u17l1-ladomanda", type: "vocab", front: "la domanda", reading: "ladomanda", meaning: "question", example: { jp: "Scusi, posso fare una domanda?", en: "Excuse me, may I ask a question?" }, drill: { jp: "La domanda è molto facile", en: "The question is very easy" }, accept: ["query", "questions", "request"], hint: "\"doh-MAHN-da\" — fare una domanda = to ask a question. Not a \"demand\"." },
      ],
    },
    {
      id: "it-u17l2",
      unit: 17,
      lesson: 2,
      title: "Imparare",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask and answer, learn and teach — say you don't know the answer, or that a word is hard.",
      items: [
        { id: "it-u17l2-larisposta", type: "vocab", front: "la risposta", reading: "larisposta", meaning: "answer", example: { jp: "Non so la risposta.", en: "I don't know the answer." }, drill: { jp: "La risposta è nel libro", en: "The answer is in the book" }, accept: ["reply", "response", "answers"], hint: "\"ree-SPOS-ta\" — the noun of rispondere. Feminine." },
        { id: "it-u17l2-rispondere", type: "vocab", front: "rispondere", reading: "rispondere", meaning: "to reply", example: { jp: "Marco non risponde al telefono.", en: "Marco isn't answering the phone." }, drill: { jp: "Devo rispondere alla domanda", en: "I have to answer the question" }, accept: ["answer", "respond", "write back"], hint: "\"ree-SPON-deh-reh\" — stress on SPON. You answer TO someone or something: rispondo a Sara." },
        { id: "it-u17l2-chiedere", type: "vocab", front: "chiedere", reading: "chiedere", meaning: "to ask", example: { jp: "Chiedo il conto al cameriere.", en: "I ask the waiter for the bill." }, drill: { jp: "Voglio chiedere una cosa", en: "I want to ask something" }, accept: ["ask for", "request", "inquire"], hint: "\"KYEH-deh-reh\" — ch is a hard k. You ask something TO someone: chiedo a Paolo." },
        { id: "it-u17l2-imparare", type: "vocab", front: "imparare", reading: "imparare", meaning: "to learn", example: { jp: "Imparo l'italiano con un libro.", en: "I'm learning Italian from a book." }, drill: { jp: "È difficile imparare una lingua", en: "It's difficult to learn a language" }, accept: ["pick up", "master", "get the hang of"], hint: "\"im-pa-RAH-reh\" — stress on RA. Imparare a memoria = to learn by heart." },
        { id: "it-u17l2-insegnare", type: "vocab", front: "insegnare", reading: "insegnare", meaning: "to teach", example: { jp: "Paolo insegna italiano a Londra.", en: "Paolo teaches Italian in London." }, drill: { jp: "Elena vuole insegnare in una scuola", en: "Elena wants to teach in a school" }, accept: ["instruct", "educate", "tutor"], hint: "\"in-seh-NYAH-reh\" — gn is ny. L'insegnante is the one who insegna." },
        { id: "it-u17l2-laparola", type: "vocab", front: "la parola", reading: "laparola", meaning: "word", example: { jp: "Questa parola è difficile.", en: "This word is difficult." }, drill: { jp: "Non capisco la parola", en: "I don't understand the word" }, accept: ["words", "term", "vocabulary word"], hint: "\"pa-ROH-la\" — stress on RO. Parola per parola = word for word." },
      ],
    },
    {
      id: "it-u17l3",
      unit: 17,
      lesson: 3,
      title: "In ufficio",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about work — colleagues, the boss, a meeting, your company, your salary — and an exam.",
      items: [
        { id: "it-u17l3-ilcollega", type: "vocab", front: "il collega", reading: "ilcollega", meaning: "colleague", example: { jp: "Il collega di Marco è simpatico.", en: "Marco's colleague is nice." }, drill: { jp: "Il collega arriva domani", en: "The colleague arrives tomorrow" }, accept: ["co-worker", "coworker", "workmate"], hint: "\"kol-LEH-ga\" — masculine despite the -a: il collega, la collega; plural i colleghi." },
        { id: "it-u17l3-ilcapo", type: "vocab", front: "il capo", reading: "ilcapo", meaning: "boss", example: { jp: "Il capo è in riunione.", en: "The boss is in a meeting." }, drill: { jp: "Il capo è molto gentile", en: "The boss is very kind" }, accept: ["manager", "chief", "head", "supervisor"], hint: "\"KAH-poh\" — the boss, and also the head or tip of something: il capo della famiglia." },
        { id: "it-u17l3-lariunione", type: "vocab", front: "la riunione", reading: "lariunione", meaning: "meeting", example: { jp: "La riunione comincia alle dieci.", en: "The meeting starts at ten." }, drill: { jp: "Oggi la riunione è lunga", en: "Today the meeting is long" }, accept: ["meetings", "staff meeting", "gathering"], hint: "\"ree-oo-NYOH-neh\" — ri + unione, a re-union. Feminine, like every -ione noun." },
        { id: "it-u17l3-lazienda", type: "vocab", front: "l'azienda", reading: "lazienda", meaning: "company", example: { jp: "Lavoro in un'azienda italiana.", en: "I work for an Italian company." }, drill: { jp: "L'azienda è molto grande", en: "The company is very big" }, accept: ["firm", "business", "enterprise"], hint: "\"lad-DZYEN-da\" — the z here is a dz. Feminine: un'azienda." },
        { id: "it-u17l3-lostipendio", type: "vocab", front: "lo stipendio", reading: "lostipendio", meaning: "salary", example: { jp: "Lo stipendio arriva il dieci del mese.", en: "The salary comes in on the tenth of the month." }, drill: { jp: "Lo stipendio è basso", en: "The salary is low" }, accept: ["wage", "wages", "pay", "income"], hint: "\"stee-PEN-dyoh\" — lo, because s + consonant. Your monthly pay; an English stipend is much smaller." },
        { id: "it-u17l3-lesame", type: "vocab", front: "l'esame", reading: "lesame", meaning: "exam", example: { jp: "Domani ho un esame di italiano.", en: "Tomorrow I have an Italian exam." }, drill: { jp: "L'esame è stato difficile", en: "The exam was difficult" }, accept: ["test", "examination", "exams"], hint: "\"leh-ZAH-meh\" — a single s between vowels is a z. Masculine: un esame. Fare un esame = to take an exam." },
      ],
    },
    {
      id: "it-u17l4",
      unit: 17,
      lesson: 4,
      title: "Sempre o spesso?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say when and how often — early, late, now, always, often, usually.",
      items: [
        { id: "it-u17l4-presto", type: "vocab", front: "presto", reading: "presto", meaning: "early", example: { jp: "Domani parto presto.", en: "Tomorrow I'm leaving early." }, drill: { jp: "La lezione finisce presto", en: "The lesson finishes early" }, accept: ["soon", "in good time", "early on"], hint: "\"PRES-toh\" — early, and also soon: a presto! = see you soon." },
        { id: "it-u17l4-tardi", type: "vocab", front: "tardi", reading: "tardi", meaning: "late", example: { jp: "Ieri sono tornato tardi.", en: "Yesterday I came back late." }, drill: { jp: "Arrivo tardi alla riunione", en: "I'm arriving late to the meeting" }, accept: ["later", "too late", "late in the day"], hint: "\"TAR-dee\" — an adverb: arrivo tardi. A più tardi = see you later." },
        { id: "it-u17l4-adesso", type: "vocab", front: "adesso", reading: "adesso", meaning: "now", example: { jp: "Adesso non posso, scusi.", en: "I can't right now, sorry." }, drill: { jp: "Devo uscire adesso", en: "I have to go out now" }, accept: ["right now", "at the moment", "currently"], hint: "\"ah-DES-so\" — hold the ss. Ora means the same, and is also \"hour\"." },
        { id: "it-u17l4-sempre", type: "vocab", front: "sempre", reading: "sempre", meaning: "always", example: { jp: "Marco arriva sempre tardi.", en: "Marco always arrives late." }, drill: { jp: "Mangio sempre al ristorante", en: "I always eat at the restaurant" }, accept: ["every time", "all the time", "forever"], hint: "\"SEM-preh\" — it goes AFTER the verb: mangio sempre qui. Per sempre = forever." },
        { id: "it-u17l4-spesso", type: "vocab", front: "spesso", reading: "spesso", meaning: "often", example: { jp: "Vado spesso al mercato.", en: "I often go to the market." }, drill: { jp: "Il capo è spesso in riunione", en: "The boss is often in a meeting" }, accept: ["frequently", "a lot", "regularly"], hint: "\"SPES-so\" — hold the ss, and put it after the verb. As an adjective it means thick." },
        { id: "it-u17l4-disolito", type: "vocab", front: "di solito", reading: "disolito", meaning: "usually", example: { jp: "Di solito prendo il caffè al bar.", en: "I usually have a coffee at the bar." }, drill: { jp: "La domenica di solito dormo molto", en: "On Sundays I usually sleep a lot" }, accept: ["normally", "generally", "as a rule"], hint: "\"dee SOH-lee-toh\" — a fixed pair, often at the start: di solito bevo il tè. Il solito = the usual." },
      ],
    },
  ],
};

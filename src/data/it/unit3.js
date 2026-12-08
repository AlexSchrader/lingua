// IT Unit 3 — Mi presento (slot: self) — A1
// The self-introduction: name, where you live, nationality and language, job and
// study, age/address/phone, and greeting people. Lesson 1 also carries the two
// drill frames every later verb card leans on: `mi piace` + infinitive and
// `volere` (voglio + infinitive). "È + FREE adjective + infinitive" (È importante
// studiare) is the other frame. Essere is u12, so "I am" is avoided: this unit
// introduces with mi chiamo / faccio l'insegnante / è italiano.
// ⚠️ abitare uses bare `a` + city (abito a Roma) — the one preposition used
// before u13, because there is no natural frame for "live" without it.
export const IT_UNIT3 = {
  id: "it-u3",
  lang: "it",
  title: "Mi presento",
  order: 3,
  stage: "a1",
  lessons: [
    // Lesson 1: name, where you live, and the two frames — mi piace, volere.
    {
      id: "it-u3l1",
      unit: 3,
      lesson: 1,
      title: "Mi chiamo…",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say your name and surname, the city you live in, and what you like or want — Mi chiamo Anna, abito a Roma, mi piace il gelato.",
      items: [
        { id: "it-u3l1-mipiace", type: "vocab", front: "mi piace", reading: "mipiace", meaning: "I like", example: { jp: "Mi piace la pizza, e mi piace il gelato!", en: "I like pizza, and I like ice cream!" }, drill: { jp: "Mi piace il pesce", en: "I like the fish" }, accept: ["I love", "I enjoy", "I'm fond of", "it pleases me"], hint: "\"mee PYAH-cheh\" — literally \"it pleases me\": the thing you like is the subject. A plural thing takes piacciono: Mi piacciono le pizze." },
        { id: "it-u3l1-volere", type: "vocab", front: "volere", reading: "volere", meaning: "to want", example: { jp: "Voglio un gelato, e Marco vuole una pizza.", en: "I want an ice cream, and Marco wants a pizza." }, drill: { jp: "È normale volere un gelato", en: "It's normal to want an ice cream" }, accept: ["to wish", "to desire", "to wish for", "wanting"], hint: "\"voh-LEH-reh\" — irregular: voglio, vuoi, vuole, vogliamo, volete, vogliono. Voglio + infinitive = I want to: Voglio parlare italiano." },
        { id: "it-u3l1-chiamarsi", type: "vocab", front: "chiamarsi", reading: "chiamarsi", meaning: "to be called", example: { jp: "Mi chiamo Luca, e l'amico si chiama Marco.", en: "My name is Luca, and my friend is called Marco." }, drill: { jp: "È normale chiamarsi Rossi", en: "It's normal to be called Rossi" }, accept: ["to be named", "to go by", "to be known as"], hint: "\"kyah-MAR-see\" — reflexive, literally \"to call oneself\": mi chiamo, ti chiami, si chiama. Come ti chiami? = what's your name?" },
        { id: "it-u3l1-ilnome", type: "vocab", front: "il nome", reading: "ilnome", meaning: "name", example: { jp: "Il nome è Chiara, e il cognome è Rossi.", en: "The first name is Chiara, and the surname is Rossi." }, drill: { jp: "Il nome è speciale", en: "The name is special" }, accept: ["first name", "given name", "forename", "names"], hint: "\"NOH-meh\" — the first name; the family name is il cognome. Masculine, though it ends in -e." },
        { id: "it-u3l1-ilcognome", type: "vocab", front: "il cognome", reading: "ilcognome", meaning: "surname", example: { jp: "Rossi è un cognome famoso.", en: "Rossi is a famous surname." }, drill: { jp: "Scusi il cognome per favore", en: "Excuse me your surname please" }, accept: ["last name", "family name", "second name"], hint: "\"kohn-YOH-meh\" — gn is ny. Co- + nome: the name you share with the family. Rossi is the commonest in Italy." },
        { id: "it-u3l1-abitare", type: "vocab", front: "abitare", reading: "abitare", meaning: "to reside", example: { jp: "Abito a Roma, e Giulia abita a Milano.", en: "I live in Rome, and Giulia lives in Milan." }, drill: { jp: "Voglio abitare a Venezia", en: "I want to live in Venice" }, accept: ["live", "to live in", "dwell", "to inhabit"], hint: "\"ah-bee-TAH-reh\" — but abito is stressed on the FIRST syllable: AH-bee-toh. Live in a city = abitare a: abito a Roma." },
      ],
    },
    // Lesson 2: where you are from and what you speak.
    {
      id: "it-u3l2",
      unit: 3,
      lesson: 2,
      title: "Di dove sei?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what nationality someone is and which languages you speak — Marco è italiano, parlo inglese e italiano.",
      items: [
        { id: "it-u3l2-italiano", type: "vocab", front: "italiano", reading: "italiano", meaning: "Italian", example: { jp: "Marco è italiano e Giulia è italiana.", en: "Marco is Italian and Giulia is Italian." }, drill: { jp: "Il gelato è italiano", en: "The ice cream is Italian" }, accept: ["from Italy", "Italian language", "an Italian"], hint: "\"ee-tah-LYAH-noh\" — no capital letter in Italian: nationalities and languages are lower case. It agrees: italiano, italiana, italiani." },
        { id: "it-u3l2-inglese", type: "vocab", front: "inglese", reading: "inglese", meaning: "English", example: { jp: "Parlo inglese e studio italiano.", en: "I speak English and I study Italian." }, drill: { jp: "Il film è inglese", en: "The film is English" }, accept: ["from England", "British", "English language"], hint: "\"een-GLEH-zeh\" — s between vowels is a z. One form for both genders: un signore inglese, una signora inglese." },
        { id: "it-u3l2-americano", type: "vocab", front: "americano", reading: "americano", meaning: "American", example: { jp: "Sara è americana e parla inglese.", en: "Sara is American and speaks English." }, drill: { jp: "Lo studente è americano", en: "The student is American" }, accept: ["from America", "from the US", "US"], hint: "\"ah-meh-ree-KAH-noh\" — stress on KAH. It agrees: americano, americana. Un americano is also a long black coffee." },
        { id: "it-u3l2-ilpaese", type: "vocab", front: "il paese", reading: "ilpaese", meaning: "country", example: { jp: "L'Italia è un paese fantastico.", en: "Italy is a fantastic country." }, drill: { jp: "Il paese è famoso", en: "The country is famous" }, accept: ["nation", "land", "village", "countries"], hint: "\"pah-EH-zeh\" — three syllables, s = z. Also a small town or village: il paese is the place you come from." },
        { id: "it-u3l2-lalingua", type: "vocab", front: "la lingua", reading: "lalingua", meaning: "language", example: { jp: "L'italiano è una lingua romantica.", en: "Italian is a romantic language." }, drill: { jp: "La lingua è interessante", en: "The language is interesting" }, accept: ["tongue", "languages", "idiom"], hint: "\"LEEN-gwa\" — also the tongue in your mouth, just as in English." },
        { id: "it-u3l2-parlare", type: "vocab", front: "parlare", reading: "parlare", meaning: "to speak", example: { jp: "Parlo inglese, e Anna parla italiano.", en: "I speak English, and Anna speaks Italian." }, drill: { jp: "Voglio parlare italiano", en: "I want to speak Italian" }, accept: ["to talk", "to chat", "to converse", "speaking"], hint: "\"par-LAH-reh\" — the model -are verb: parlo, parli, parla, parliamo, parlate, parlano. A language takes no article after it: parlo italiano." },
      ],
    },
    // Lesson 3: work and study.
    {
      id: "it-u3l3",
      unit: 3,
      lesson: 3,
      title: "Che lavoro fai?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what you do — faccio l'insegnante, studio italiano — and whether you like your work.",
      items: [
        { id: "it-u3l3-illavoro", type: "vocab", front: "il lavoro", reading: "illavoro", meaning: "job", example: { jp: "Il lavoro è interessante.", en: "The job is interesting." }, drill: { jp: "Mi piace il lavoro", en: "I like the work" }, accept: ["work", "occupation", "employment", "profession"], hint: "\"lah-VOH-roh\" — the noun from lavorare. Careful: lavoro is also \"I work\" (lavoro a Roma)." },
        { id: "it-u3l3-lavorare", type: "vocab", front: "lavorare", reading: "lavorare", meaning: "to work", example: { jp: "Marco lavora, e Giulia studia.", en: "Marco works, and Giulia studies." }, drill: { jp: "Mi piace lavorare la notte", en: "I like working at night" }, accept: ["to labour", "to be employed", "to toil", "working", "to labor"], hint: "\"lah-voh-RAH-reh\" — regular -are: lavoro, lavori, lavora. Lavorare la notte = to work nights." },
        { id: "it-u3l3-lostudente", type: "vocab", front: "lo studente", reading: "lostudente", meaning: "student", example: { jp: "Luca è uno studente americano.", en: "Luca is an American student." }, drill: { jp: "Lo studente parla italiano", en: "The student speaks Italian" }, accept: ["pupil", "learner", "students", "schoolboy"], hint: "\"stoo-DEN-teh\" — lo, not il, because s + consonant (and uno, not un). A female student is la studentessa." },
        { id: "it-u3l3-studiare", type: "vocab", front: "studiare", reading: "studiare", meaning: "to study", example: { jp: "Studio italiano, e Paolo studia inglese.", en: "I study Italian, and Paolo studies English." }, drill: { jp: "È importante studiare le lingue", en: "It's important to study languages" }, accept: ["to learn", "to revise", "to read up", "studying"], hint: "\"stoo-DYAH-reh\" — the i is part of the stem, so it is not doubled: studio, studi (you study), studia." },
        { id: "it-u3l3-linsegnante", type: "vocab", front: "l'insegnante", reading: "linsegnante", meaning: "teacher", example: { jp: "L'insegnante parla italiano e inglese.", en: "The teacher speaks Italian and English." }, drill: { jp: "L'insegnante si chiama Rossi", en: "The teacher is called Rossi" }, accept: ["instructor", "tutor", "schoolteacher", "teachers"], hint: "\"leen-sen-YAHN-teh\" — one form for both: un insegnante (a man), un'insegnante (a woman); the apostrophe shows the gender." },
        { id: "it-u3l3-fare", type: "vocab", front: "fare", reading: "fare", meaning: "to do", example: { jp: "Faccio l'insegnante, e Marco fa lo studente.", en: "I'm a teacher, and Marco is a student." }, drill: { jp: "Mi piace fare sport", en: "I like doing sport" }, accept: ["to make", "to carry out", "to perform", "doing"], hint: "\"FAH-reh\" — irregular: faccio, fai, fa, facciamo, fate, fanno. Your job is something you DO: faccio l'insegnante = I'm a teacher." },
      ],
    },
    // Lesson 4: the details on a form, greeting, and stare.
    {
      id: "it-u3l4",
      unit: 3,
      lesson: 4,
      title: "Quanti anni hai?",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Give the details a form asks for — age, address, phone, married or not — greet people, and say you are well with sto bene.",
      items: [
        { id: "it-u3l4-leta", type: "vocab", front: "l'età", reading: "leta", meaning: "age", example: { jp: "Il nome, il cognome e l'età, per favore.", en: "Your first name, surname and age, please." }, drill: { jp: "L'età è importante", en: "Age is important" }, accept: ["how old", "years of age", "ages"], hint: "\"leh-TAH\" — feminine: un'età. Like la città, it ends in an accented à and never changes in the plural." },
        { id: "it-u3l4-lindirizzo", type: "vocab", front: "l'indirizzo", reading: "lindirizzo", meaning: "address", example: { jp: "L'indirizzo è Piazza Navona, Roma.", en: "The address is Piazza Navona, Rome." }, drill: { jp: "Scusi l'indirizzo per favore", en: "Excuse me the address please" }, accept: ["home address", "street address", "addresses", "email address"], hint: "\"leen-dee-REET-tso\" — masculine: un indirizzo. zz is a held ts. Also an email address: l'indirizzo email." },
        { id: "it-u3l4-iltelefono", type: "vocab", front: "il telefono", reading: "iltelefono", meaning: "phone", example: { jp: "Il telefono è moderno, e il computer è fantastico.", en: "The phone is modern, and the computer is fantastic." }, drill: { jp: "Voglio il telefono", en: "I want the phone" }, accept: ["telephone", "mobile", "cellphone", "phone number"], hint: "\"teh-LEH-foh-noh\" — stress on the second syllable. Italians answer it with Pronto? (ready?)." },
        { id: "it-u3l4-sposato", type: "vocab", front: "sposato", reading: "sposato", meaning: "married", example: { jp: "Giulia è sposata.", en: "Giulia is married." }, drill: { jp: "Il signore è sposato", en: "The gentleman is married" }, accept: ["wed", "wedded", "hitched"], hint: "\"spoh-ZAH-toh\" — it agrees: sposato (a man), sposata (a woman). Married TO someone is sposato con." },
        { id: "it-u3l4-salutare", type: "vocab", front: "salutare", reading: "salutare", meaning: "to greet", example: { jp: "Saluto la signora: Buongiorno!", en: "I greet the lady: Good morning!" }, drill: { jp: "Voglio salutare la signora", en: "I want to say hello to the lady" }, accept: ["to say hello", "to say hello to", "to say goodbye", "to salute"], hint: "\"sah-loo-TAH-reh\" — it covers hello AND goodbye: Saluta Marco! = say hi to Marco (or say bye). Il saluto = a greeting." },
        { id: "it-u3l4-stare", type: "vocab", front: "stare", reading: "stare", meaning: "to stay", example: { jp: "Sto bene, grazie. E Marco, come sta?", en: "I'm well, thanks. And Marco, how is he?" }, drill: { jp: "Voglio stare bene", en: "I want to be well" }, accept: ["to be (how you are)", "to remain", "to keep", "to feel"], hint: "\"STAH-reh\" — irregular: sto, stai, sta, stiamo, state, stanno. How you ARE uses stare, not essere: sto bene — the stai in come stai." },
      ],
    },
  ],
};

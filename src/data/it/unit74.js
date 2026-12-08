// IT Unit 74 — Le parole di ogni giorno (slot: coverage) — B1
// Coverage: the high-frequency general nouns no theme owns — modo, fatto,
// parte, punto, caso, inizio, fine, situazione, sistema… Measured gap: none was
// carded in A1+A2+u51–u73. la cosa is NOT carded (u12's cosa is the same
// lexeme). Examples lean on set phrases built from these nouns (in questo modo,
// il fatto è che, alla fine, in fondo, in prima fila) and name them in the
// hints; il tema and il sistema are flagged as masculine despite their -a.
export const IT_UNIT74 = {
  id: "it-u74",
  lang: "it",
  title: "Le parole di ogni giorno",
  order: 74,
  stage: "b1",
  lessons: [
    // Lesson 1: the most general nouns of all.
    {
      id: "it-u74l1",
      unit: 74,
      lesson: 1,
      title: "Cose e modi",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Steer a conversation with the commonest general nouns — say what kind of thing you mean, the way to do it, and what the real point is.",
      items: [
        { id: "it-u74l1-ilgenere", type: "vocab", front: "il genere", reading: "ilgenere", meaning: "sort", example: { jp: "Questo genere di film non mi piace, perché la storia è sempre la stessa.", en: "I don't like this kind of film, because the story is always the same." }, drill: { jp: "Questo è il genere di musica che amo", en: "This is the kind of music I love" }, accept: ["kind", "type", "genre", "gender"], hint: "\"JEH-neh-reh\" — stress on JEH. Also grammatical gender and a film or book genre. In genere = generally, usually." },
        { id: "it-u74l1-ilmodo", type: "vocab", front: "il modo", reading: "ilmodo", meaning: "way", example: { jp: "Il modo più semplice per imparare una lingua è parlarla ogni giorno, anche se all'inizio è difficile.", en: "The simplest way to learn a language is to speak it every day, even if it's hard at first." }, drill: { jp: "Il modo giusto è chiedere", en: "The right way is to ask" }, accept: ["manner", "method", "means", "fashion"], hint: "\"MOH-doh\" — in questo modo = this way; in ogni modo = anyway; in modo che (u69) = so that." },
        { id: "it-u74l1-ilfatto", type: "vocab", front: "il fatto", reading: "ilfatto", meaning: "fact", example: { jp: "Il fatto è che non ho tempo, quindi devo dire di no.", en: "The thing is I don't have time, so I have to say no." }, drill: { jp: "Il fatto è successo ieri", en: "The incident happened yesterday" }, accept: ["event", "matter", "incident", "deed"], hint: "\"FAT-toh\" — the same word as fatto, the past participle of fare: \"a done thing\". Il fatto è che… = the thing is…; sono fatti miei = that's my business." },
        { id: "it-u74l1-laparte", type: "vocab", front: "la parte", reading: "laparte", meaning: "part", example: { jp: "La parte più difficile è finita, quindi adesso possiamo rilassarci.", en: "The hardest part is over, so now we can relax." }, drill: { jp: "Questa è la parte migliore del film", en: "This is the best part of the film" }, accept: ["portion", "section", "piece", "side"], hint: "\"PAR-teh\" — feminine. Fare parte di = to be part of; da parte di = from, on behalf of; a parte = apart from." },
        { id: "it-u74l1-ilpunto", type: "vocab", front: "il punto", reading: "ilpunto", meaning: "point", example: { jp: "Il punto è che, se non studi, non superi l'esame.", en: "The point is that if you don't study, you won't pass the exam." }, drill: { jp: "Non hai capito il punto", en: "You haven't understood the point" }, accept: ["dot", "full stop", "spot", "issue"], hint: "\"POON-toh\" — also a dot and the full stop. A un certo punto = at a certain point; il punto di vista = point of view." },
        { id: "it-u74l1-ilcaso", type: "vocab", front: "il caso", reading: "ilcaso", meaning: "case", example: { jp: "In questo caso è meglio chiamare il medico, perché la febbre è troppo alta.", en: "In this case it's better to call the doctor, because the fever is too high." }, drill: { jp: "Il caso è molto complicato", en: "The case is very complicated" }, accept: ["instance", "circumstance", "matter", "chance"], hint: "\"KAH-zo\" — single s between vowels, a z sound. Also chance: per caso = by chance; in caso di = in the event of." },
      ],
    },
    // Lesson 2: start, end, middle, bottom — where things are.
    {
      id: "it-u74l2",
      unit: 74,
      lesson: 2,
      title: "Inizio e fine",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say where something is in space or time — at the beginning, in the end, in the centre, at the bottom, in the front row.",
      items: [
        { id: "it-u74l2-linizio", type: "vocab", front: "l'inizio", reading: "linizio", meaning: "beginning", example: { jp: "All'inizio il lavoro era difficile, ma adesso mi trovo bene con i colleghi.", en: "At first the job was hard, but now I get on well with my colleagues." }, drill: { jp: "L'inizio del film è lento", en: "The beginning of the film is slow" }, accept: ["start", "outset", "opening", "commencement"], hint: "\"ee-NEET-tsyo\" — masculine: un inizio. All'inizio = at first. Its verb is iniziare, a twin of cominciare." },
        { id: "it-u74l2-lafine", type: "vocab", front: "la fine", reading: "lafine", meaning: "end", example: { jp: "Alla fine del mese sono sempre senza denaro, perché spendo troppo.", en: "At the end of the month I'm always out of money, because I spend too much." }, drill: { jp: "La fine del libro è triste", en: "The end of the book is sad" }, accept: ["ending", "finish", "conclusion", "close"], hint: "\"FEE-neh\" — LA fine is the end; IL fine is the aim (il fine settimana is \"the week's end\" all the same). Alla fine = in the end." },
        { id: "it-u74l2-ilcentro", type: "vocab", front: "il centro", reading: "ilcentro", meaning: "centre", example: { jp: "Abitiamo in centro, quindi non abbiamo bisogno della macchina.", en: "We live in the centre, so we don't need a car." }, drill: { jp: "Il centro è pieno di turisti", en: "The centre is full of tourists" }, accept: ["middle", "downtown", "town centre", "heart (of a place)", "center", "town center"], hint: "\"CHEN-troh\" — ce is soft. In centro (no article) = in town, downtown; al centro di = in the middle of." },
        { id: "it-u74l2-ilfondo", type: "vocab", front: "il fondo", reading: "ilfondo", meaning: "bottom", example: { jp: "Le chiavi sono in fondo alla borsa, perché le ho messe lì stamattina.", en: "The keys are at the bottom of the bag, because I put them there this morning." }, drill: { jp: "Il fondo del bicchiere è sporco", en: "The bottom of the glass is dirty" }, accept: ["back", "far end", "depths", "foot (of a page)"], hint: "\"FON-doh\" — in fondo a = at the bottom of / at the far end of: in fondo alla strada. In fondo alone = deep down, all things considered." },
        { id: "it-u74l2-lafila", type: "vocab", front: "la fila", reading: "lafila", meaning: "row", example: { jp: "Ci siamo seduti in prima fila, così vedevamo bene gli attori.", en: "We sat in the front row, so we could see the actors well." }, drill: { jp: "La fila per i biglietti è lunga", en: "The line for tickets is long" }, accept: ["line", "queue", "rank", "file"], hint: "\"FEE-la\" — a row of seats or a line of people: fare la fila = to queue (la coda too). Di fila = in a row: tre giorni di fila." },
        { id: "it-u74l2-ilcampo", type: "vocab", front: "il campo", reading: "ilcampo", meaning: "field", example: { jp: "Il campo da calcio è dietro la scuola, quindi i ragazzi giocano lì ogni pomeriggio.", en: "The football pitch is behind the school, so the kids play there every afternoon." }, drill: { jp: "Il campo è pieno di fiori", en: "The field is full of flowers" }, accept: ["pitch", "court", "domain", "area of expertise"], hint: "\"KAM-poh\" — farm field, sports pitch, and a field of work: nel mio campo. On the phone, non c'è campo = there's no signal." },
      ],
    },
    // Lesson 3: what something is about — topics, conditions, aspects.
    {
      id: "it-u74l3",
      unit: 74,
      lesson: 3,
      title: "Di che si tratta?",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Say what a meeting, a book or a deal is about — the situation, the topic, the theme, the conditions and the aspect that matters most.",
      items: [
        { id: "it-u74l3-lasituazione", type: "vocab", front: "la situazione", reading: "lasituazione", meaning: "situation", example: { jp: "La situazione è complicata, ma se lavoriamo insieme possiamo risolverla.", en: "The situation is complicated, but if we work together we can sort it out." }, drill: { jp: "La situazione non è semplice", en: "The situation isn't simple" }, accept: ["state of affairs", "position", "circumstances", "the way things are"], hint: "\"see-too-at-TSYO-neh\" — feminine, like every -zione noun. Plural le situazioni." },
        { id: "it-u74l3-largomento", type: "vocab", front: "l'argomento", reading: "largomento", meaning: "topic", example: { jp: "L'argomento della lezione di oggi è la storia di Roma, quindi ho portato una mappa.", en: "The topic of today's lesson is the history of Rome, so I've brought a map." }, drill: { jp: "L'argomento della riunione è il bilancio", en: "The topic of the meeting is the budget" }, accept: ["subject", "subject matter", "issue", "what it's about"], hint: "\"ar-go-MEN-toh\" — masculine: un argomento. FALSE FRIEND: it is a topic, not a quarrel (that is una lite / una discussione)." },
        { id: "it-u74l3-iltema", type: "vocab", front: "il tema", reading: "iltema", meaning: "theme", example: { jp: "Il tema della mostra è la natura, perciò ci sono molte fotografie di montagne.", en: "The theme of the exhibition is nature, so there are lots of photographs of mountains." }, drill: { jp: "Il tema del romanzo è la guerra", en: "The novel's theme is war" }, accept: ["motif", "central idea", "essay", "school essay"], hint: "\"TEH-ma\" — MASCULINE despite the -a (Greek, like il problema): i temi. At school un tema is an essay." },
        { id: "it-u74l3-lacondizione", type: "vocab", front: "la condizione", reading: "lacondizione", meaning: "condition", example: { jp: "Ti presto la macchina, ma la condizione è che tu me la restituisca domani.", en: "I'll lend you the car, but the condition is that you give it back to me tomorrow." }, drill: { jp: "La condizione è che paghi tu", en: "The condition is that you pay" }, accept: ["term", "requirement", "state", "proviso"], hint: "\"kon-dee-TSYO-neh\" — feminine. A condizione che (u69) = on condition that; in buone condizioni = in good shape." },
        { id: "it-u74l3-lattivita", type: "vocab", front: "l'attività", reading: "lattivita", meaning: "activity", example: { jp: "Nuotare è l'attività che preferisco, perché mi rilassa dopo il lavoro.", en: "Swimming is the activity I like best, because it relaxes me after work." }, drill: { jp: "L'attività preferita di Luca è correre", en: "Luca's favourite activity is running" }, accept: ["pastime", "pursuit", "occupation", "business"], hint: "\"at-tee-vee-TAH\" — feminine: un'attività; stress on the end, and it never changes in the plural. Also a business: ha un'attività in centro." },
        { id: "it-u74l3-laspetto", type: "vocab", front: "l'aspetto", reading: "laspetto", meaning: "aspect", example: { jp: "L'aspetto che mi piace di più di questo lavoro è la libertà, anche se lo stipendio è basso.", en: "The aspect I like most about this job is the freedom, even though the pay is low." }, drill: { jp: "L'aspetto più importante è il prezzo", en: "The most important aspect is the price" }, accept: ["side", "feature", "look", "appearance"], hint: "\"as-PET-toh\" — masculine: un aspetto. Also how someone looks: hai un bell'aspetto = you look well." },
      ],
    },
    // Lesson 4: wholes and their parts.
    {
      id: "it-u74l4",
      unit: 74,
      lesson: 4,
      title: "Gruppi e sistemi",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Describe how something is put together — a group, a system, the elements and the basis of it — and talk about an object you can't name.",
      items: [
        { id: "it-u74l4-ilgruppo", type: "vocab", front: "il gruppo", reading: "ilgruppo", meaning: "group", example: { jp: "Il gruppo parte alle otto, quindi dobbiamo essere puntuali.", en: "The group leaves at eight, so we have to be on time." }, drill: { jp: "Il gruppo di turisti è arrivato", en: "The group of tourists has arrived" }, accept: ["band", "team", "bunch", "party of people"], hint: "\"GROOP-poh\" — held pp. Also a music band: un gruppo rock. In gruppo = as a group." },
        { id: "it-u74l4-ilsistema", type: "vocab", front: "il sistema", reading: "ilsistema", meaning: "system", example: { jp: "Il sistema non funziona più, perciò dobbiamo comprare un nuovo programma.", en: "The system doesn't work any more, so we have to buy a new program." }, drill: { jp: "Il sistema è troppo complicato", en: "The system is too complicated" }, accept: ["setup", "network", "structure", "scheme"], hint: "\"see-STEH-ma\" — MASCULINE despite the -a (like il problema, il tema): i sistemi." },
        { id: "it-u74l4-loggetto", type: "vocab", front: "l'oggetto", reading: "loggetto", meaning: "object", example: { jp: "Ho trovato un oggetto strano in cantina, ma non so a cosa serva.", en: "I found a strange object in the cellar, but I don't know what it's for." }, drill: { jp: "L'oggetto è sul tavolo", en: "The object is on the table" }, accept: ["thing", "item", "article", "email subject line"], hint: "\"od-JET-toh\" — masculine: un oggetto. In an email, Oggetto: is the subject line." },
        { id: "it-u74l4-lelemento", type: "vocab", front: "l'elemento", reading: "lelemento", meaning: "element", example: { jp: "Il prezzo è un elemento importante, però conta anche la qualità.", en: "The price is an important element, but the quality counts too." }, drill: { jp: "L'elemento più importante è la qualità", en: "The most important element is quality" }, accept: ["component", "factor", "ingredient", "constituent"], hint: "\"eh-leh-MEN-toh\" — masculine: un elemento. Of a person, informally: è un elemento = he's a character." },
        { id: "it-u74l4-labase", type: "vocab", front: "la base", reading: "labase", meaning: "basis", example: { jp: "Il riso è la base di molti piatti, perché costa poco e piace a tutti.", en: "Rice is the basis of many dishes, because it's cheap and everyone likes it." }, drill: { jp: "La base della pizza è sottile", en: "The pizza base is thin" }, accept: ["foundation", "grounds", "footing", "groundwork"], hint: "\"BAH-zeh\" — single s, a z sound. A base di = based on; di base = basic: un corso di base." },
        { id: "it-u74l4-lavoce", type: "vocab", front: "la voce", reading: "lavoce", meaning: "voice", example: { jp: "Ho riconosciuto la tua voce subito, anche se non ci sentivamo da anni.", en: "I recognised your voice straight away, even though we hadn't spoken for years." }, drill: { jp: "La voce di Anna è dolce", en: "Anna's voice is sweet" }, accept: ["tone of voice", "speaking voice", "entry (in a list)", "rumour", "rumor"], hint: "\"VOH-cheh\" — ce is soft. A voce alta = aloud; also an entry in a list or dictionary, and a rumour: corre voce che… = rumour has it…" },
      ],
    },
  ],
};

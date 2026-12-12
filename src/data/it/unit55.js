// IT Unit 55 — Le notizie e la società (slot: news) — B1
// Following and discussing the news: the media (il telegiornale, l'articolo,
// il titolo, la cronaca), public events and protest (la manifestazione, lo
// sciopero, la folla), social problems (la disoccupazione, la criminalità, la
// disuguaglianza) and the institutions (lo Stato, il parlamento, il ministro).
// Relies on A2 u32 la notizia / il giornale / il governo / la legge / la politica
// / l'elezione / la crisi / la povertà, and on ritenere / approvare (u51).
// lo Stato keeps its capital S (the nation) in every drill.
export const IT_UNIT55 = {
  id: "it-u55",
  lang: "it",
  title: "Le notizie e la società",
  order: 55,
  stage: "b1",
  lessons: [
    {
      id: "it-u55l1",
      unit: 55,
      lesson: 1,
      title: "Il telegiornale",
      cefr: "B1",
      dominantMode: "recognize",
      canDo: "Follow a news story and tell someone what the headline said, who was interviewed and how readers took it.",
      items: [
        { id: "it-u55l1-iltelegiornale", type: "vocab", front: "il telegiornale", reading: "iltelegiornale", meaning: "TV news", example: { jp: "Ogni sera guardo il telegiornale, anche se le notizie sono quasi sempre brutte.", en: "Every evening I watch the TV news, even though the news is nearly always bad." }, drill: { jp: "Il telegiornale comincia alle otto", en: "The TV news starts at eight" }, accept: ["news bulletin", "evening news", "television news", "newscast"], hint: "\"teh-leh-jor-NAH-leh\" — tele + giornale. Everyone calls it il tg (tee-JEE)." },
        { id: "it-u55l1-larticolo", type: "vocab", front: "l'articolo", reading: "larticolo", meaning: "article", example: { jp: "Ho letto un articolo sulla crisi, ma non ho capito tutto.", en: "I read an article about the crisis, but I didn't understand all of it." }, drill: { jp: "L'articolo è troppo lungo", en: "The article is too long" }, accept: ["piece", "story", "column", "item"], hint: "\"ar-TEE-koh-loh\" — stress on TEE. Masculine: un articolo. Also a grammar article (l'articolo determinativo) and an item for sale." },
        { id: "it-u55l1-iltitolo", type: "vocab", front: "il titolo", reading: "iltitolo", meaning: "headline", example: { jp: "Il titolo dice una cosa, però l'articolo ne dice un'altra.", en: "The headline says one thing, but the article says another." }, drill: { jp: "Ho letto solo il titolo", en: "I only read the headline" }, accept: ["title", "heading", "headlines", "caption"], hint: "\"TEE-toh-loh\" — stress on TEE. Both a headline and the title of a book or film. I titoli = the headlines." },
        { id: "it-u55l1-lacronaca", type: "vocab", front: "la cronaca", reading: "lacronaca", meaning: "news report", example: { jp: "Leggo sempre la cronaca locale, perché voglio sapere cosa succede in città.", en: "I always read the local news, because I want to know what's happening in town." }, drill: { jp: "La cronaca di oggi è triste", en: "Today's news report is sad" }, accept: ["local news", "news section", "chronicle"], hint: "\"KROH-nah-ka\" — stress on KROH. La cronaca nera = crime news; la cronaca rosa = celebrity gossip." },
        { id: "it-u55l1-lintervista", type: "vocab", front: "l'intervista", reading: "lintervista", meaning: "interview", example: { jp: "Nell'intervista il ministro ha parlato della crisi, ma non ha risposto alle domande.", en: "In the interview the minister talked about the crisis, but he didn't answer the questions." }, drill: { jp: "L'intervista è andata molto bene", en: "The interview went very well" }, accept: ["press interview", "q and a", "talk", "questioning"], hint: "\"een-ter-VEES-ta\" — feminine: un'intervista. A JOB interview is il colloquio (u24)." },
        { id: "it-u55l1-illettore", type: "vocab", front: "il lettore", reading: "illettore", meaning: "reader", example: { jp: "Molti lettori hanno scritto al giornale, perché l'articolo non è piaciuto a nessuno.", en: "Many readers wrote to the paper, because nobody liked the article." }, drill: { jp: "Il lettore deve capire tutto", en: "The reader must understand everything" }, accept: ["readers", "reading public", "audience", "one who reads"], hint: "\"let-TOH-reh\" — hold the tt. Feminine: la lettrice. Also a device: il lettore di ebook." },
      ],
    },
    {
      id: "it-u55l2",
      unit: 55,
      lesson: 2,
      title: "In piazza",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Report a public event — what happened, who went on strike or protested, and how big the crowd was.",
      items: [
        { id: "it-u55l2-levento", type: "vocab", front: "l'evento", reading: "levento", meaning: "event", example: { jp: "L'evento era gratis, perciò è venuta tantissima gente.", en: "The event was free, so loads of people came." }, drill: { jp: "L'evento comincia alle nove", en: "The event starts at nine" }, accept: ["occasion", "happening", "function", "affair"], hint: "\"eh-VEN-toh\" — masculine: un evento. Often a big public occasion: un grande evento sportivo." },
        { id: "it-u55l2-accadere", type: "vocab", front: "accadere", reading: "accadere", meaning: "to occur", example: { jp: "Nessuno sa ancora cosa sia accaduto, perché la polizia non ha detto niente.", en: "Nobody knows yet what happened, because the police haven't said anything." }, drill: { jp: "Può accadere a tutti", en: "It can happen to anyone" }, accept: ["to happen", "to take place", "to come about", "to befall"], hint: "\"ak-kah-DEH-reh\" — conjugated like cadere (u14), with essere: è accaduto. A written succedere." },
        { id: "it-u55l2-lamanifestazione", type: "vocab", front: "la manifestazione", reading: "lamanifestazione", meaning: "demonstration", example: { jp: "Molti studenti hanno partecipato alla manifestazione, anche se pioveva.", en: "Many students took part in the demonstration, even though it was raining." }, drill: { jp: "La manifestazione è finita tardi", en: "The demonstration ended late" }, accept: ["protest", "march", "rally", "demo"], hint: "\"mah-nee-fes-tah-TSYOH-neh\" — feminine, like every -zione. Also any public event: una manifestazione sportiva." },
        { id: "it-u55l2-losciopero", type: "vocab", front: "lo sciopero", reading: "losciopero", meaning: "strike", example: { jp: "Domani c'è lo sciopero dei treni, quindi vado al lavoro in macchina.", en: "Tomorrow there's a train strike, so I'm driving to work." }, drill: { jp: "Lo sciopero dura tutto il giorno", en: "The strike lasts all day" }, accept: ["walkout", "industrial action", "work stoppage", "strike action"], hint: "\"SHOH-peh-roh\" — sc before i is sh; stress on SHOH. Lo, not il (s + consonant). Fare sciopero = to go on strike." },
        { id: "it-u55l2-protestare", type: "vocab", front: "protestare", reading: "protestare", meaning: "to protest", example: { jp: "I cittadini protestano perché ritengono che la legge sia sbagliata.", en: "The citizens are protesting because they consider the law wrong." }, drill: { jp: "Abbiamo il diritto di protestare", en: "We have the right to protest" }, accept: ["to demonstrate", "to complain", "to object", "to rally"], hint: "\"pro-tes-TAH-reh\" — stress on TAH. Protestare contro qualcosa = to protest against something. La protesta = the protest." },
        { id: "it-u55l2-lafolla", type: "vocab", front: "la folla", reading: "lafolla", meaning: "crowd", example: { jp: "C'era una folla enorme in piazza, perciò non siamo riusciti a vedere niente.", en: "There was a huge crowd in the square, so we couldn't see anything." }, drill: { jp: "La folla aspetta il presidente", en: "The crowd is waiting for the president" }, accept: ["throng", "mob", "multitude", "masses"], hint: "\"FOL-la\" — hold the ll. Feminine. Una folla di gente = a crowd of people." },
      ],
    },
    {
      id: "it-u55l3",
      unit: 55,
      lesson: 3,
      title: "Problemi sociali",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Discuss a social problem — what causes it and what it leads to — in plain words rather than slogans.",
      items: [
        { id: "it-u55l3-ladisoccupazione", type: "vocab", front: "la disoccupazione", reading: "ladisoccupazione", meaning: "unemployment", example: { jp: "La disoccupazione è aumentata, quindi molti giovani lasciano il paese.", en: "Unemployment has risen, so many young people are leaving the country." }, drill: { jp: "La disoccupazione è un problema serio", en: "Unemployment is a serious problem" }, accept: ["joblessness", "being out of work", "unemployment rate", "lack of jobs"], hint: "\"dee-zok-koo-pah-TSYOH-neh\" — feminine. From disoccupato (u24), jobless." },
        { id: "it-u55l3-limmigrazione", type: "vocab", front: "l'immigrazione", reading: "limmigrazione", meaning: "immigration", example: { jp: "Si parla molto di immigrazione, ma pochi conoscono i numeri veri.", en: "People talk a lot about immigration, but few know the real numbers." }, drill: { jp: "L'immigrazione cambia la società", en: "Immigration changes society" }, accept: ["migration", "inward migration", "influx of migrants", "immigrating"], hint: "\"eem-mee-grah-TSYOH-neh\" — feminine: un'immigrazione. Its opposite is l'emigrazione — Italy's own history." },
        { id: "it-u55l3-laviolenza", type: "vocab", front: "la violenza", reading: "laviolenza", meaning: "violence", example: { jp: "La violenza non risolve mai niente, perché porta solo altra violenza.", en: "Violence never solves anything, because it only brings more violence." }, drill: { jp: "La violenza è sempre sbagliata", en: "Violence is always wrong" }, accept: ["brutality", "force", "aggression", "violent acts"], hint: "\"vee-oh-LEN-tsa\" — z is ts. Feminine. Violento = violent." },
        { id: "it-u55l3-ilrazzismo", type: "vocab", front: "il razzismo", reading: "ilrazzismo", meaning: "racism", example: { jp: "Il razzismo è ancora un problema, anche se molti dicono il contrario.", en: "Racism is still a problem, even though many people say the opposite." }, drill: { jp: "Il razzismo nasce dalla paura", en: "Racism is born of fear" }, accept: ["racial prejudice", "racial discrimination", "bigotry", "racialism"], hint: "\"rat-TSEEZ-moh\" — zz is a held ts. Masculine. Razzista = racist (same for m and f)." },
        { id: "it-u55l3-lacriminalita", type: "vocab", front: "la criminalità", reading: "lacriminalita", meaning: "criminality", example: { jp: "In questo quartiere c'è molta criminalità, perciò la sera non esco da sola.", en: "There's a lot of crime in this neighbourhood, so I don't go out alone in the evening." }, drill: { jp: "La criminalità è diminuita quest'anno", en: "Crime has fallen this year" }, accept: ["crime", "crime rate", "lawlessness", "criminal activity"], hint: "\"kree-mee-nah-lee-TAH\" — stress at the end; feminine, unchanged in the plural. Crime as a phenomenon; a single crime is un crimine or un reato." },
        { id: "it-u55l3-ladisuguaglianza", type: "vocab", front: "la disuguaglianza", reading: "ladisuguaglianza", meaning: "inequality", example: { jp: "La disuguaglianza tra ricchi e poveri cresce, mentre il governo non fa niente.", en: "Inequality between rich and poor is growing, while the government does nothing." }, drill: { jp: "La disuguaglianza divide il paese", en: "Inequality divides the country" }, accept: ["disparity", "unfairness", "imbalance", "inequity"], hint: "\"dee-zoo-gwah-LYAHN-tsa\" — dis + uguale (u37) + -anza. Feminine." },
      ],
    },
    {
      id: "it-u55l4",
      unit: 55,
      lesson: 4,
      title: "Lo Stato",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Explain who does what in the state — parliament, ministers, parties, the president — and give your view of how it works.",
      items: [
        { id: "it-u55l4-lostato", type: "vocab", front: "lo Stato", reading: "lostato", meaning: "state (nation)", example: { jp: "Lo Stato deve proteggere i cittadini, ma non può controllare tutto.", en: "The state must protect its citizens, but it can't control everything." }, drill: { jp: "Lavoro per lo Stato", en: "I work for the state" }, accept: ["nation", "country", "commonwealth", "nation state"], hint: "\"STAH-toh\" — lo, not il (s + consonant). Capital S for the nation; with a small s, lo stato is a condition: lo stato civile = marital status." },
        { id: "it-u55l4-ilparlamento", type: "vocab", front: "il parlamento", reading: "ilparlamento", meaning: "parliament", example: { jp: "Il parlamento ha approvato la legge, anche se molti cittadini hanno protestato.", en: "Parliament passed the law, even though many citizens protested." }, drill: { jp: "Il parlamento vota la legge oggi", en: "Parliament votes on the law today" }, accept: ["legislature", "the house", "congress", "assembly"], hint: "\"par-lah-MEN-toh\" — masculine. From parlare: the place where they talk. Italy's has two houses, la Camera and il Senato." },
        { id: "it-u55l4-ilministro", type: "vocab", front: "il ministro", reading: "ilministro", meaning: "minister", example: { jp: "Il ministro ha promesso nuovi posti di lavoro, ma nessuno gli crede.", en: "The minister promised new jobs, but nobody believes him." }, drill: { jp: "Il ministro parla con i giornalisti", en: "The minister is talking to the journalists" }, accept: ["government minister", "secretary", "cabinet member", "secretary of state"], hint: "\"mee-NEES-troh\" — stress on NEES. Il primo ministro = the prime minister. Formal usage keeps il ministro for a woman too, though la ministra is spreading." },
        { id: "it-u55l4-ilpartito", type: "vocab", front: "il partito", reading: "ilpartito", meaning: "political party", example: { jp: "Ho votato per un piccolo partito, anche se sapevo che non avrebbe vinto.", en: "I voted for a small party, even though I knew it wouldn't win." }, drill: { jp: "Il partito ha perso le elezioni", en: "The party lost the election" }, accept: ["party", "political group", "faction", "political organisation", "political organization"], hint: "\"par-TEE-toh\" — stress on TEE. It is also the past participle of partire (è partito = he left); context tells you which." },
        { id: "it-u55l4-lademocrazia", type: "vocab", front: "la democrazia", reading: "lademocrazia", meaning: "democracy", example: { jp: "In una democrazia tutti possono votare, anche se non tutti lo fanno.", en: "In a democracy everyone can vote, even if not everyone does." }, drill: { jp: "La democrazia ha bisogno di tutti", en: "Democracy needs everyone" }, accept: ["democratic system", "democratic government", "rule by the people", "self-government"], hint: "\"deh-moh-krah-TSEE-a\" — stress on TSEE, and the i is said. Feminine. Democratico = democratic." },
        { id: "it-u55l4-ilpresidente", type: "vocab", front: "il presidente", reading: "ilpresidente", meaning: "president", example: { jp: "Il presidente parlerà stasera, quindi tutti guarderanno il telegiornale.", en: "The president will speak tonight, so everyone will watch the news." }, drill: { jp: "Il presidente arriva domani", en: "The president arrives tomorrow" }, accept: ["head of state", "chairman", "chair", "chairperson"], hint: "\"preh-zee-DEN-teh\" — s is z. Same form for both genders: il / la presidente. Also the chair of a club or a company." },
      ],
    },
  ],
};

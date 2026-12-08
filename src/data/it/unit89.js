// IT Unit 89 — Prove e fonti (slot: evidence) — B2
// Evidence and sources: proof and confirmation, citing and consulting sources,
// reading data (average, sample, chart, poll) and spotting misinformation.
// Relies on B1 dimostrare/confermare (u75/u62), il testimone and l'indagine
// (u83), la notizia/il giornale (u32), l'articolo (u55) and u88's tesi and
// confutare. la fonte is "source of information" because u84 la sorgente owns
// "source (of a river)". il testo is not used (not taught); l'articolo stands in.
// FREE: Dante
export const IT_UNIT89 = {
  id: "it-u89",
  lang: "it",
  title: "Prove e fonti",
  order: 89,
  stage: "b2",
  lessons: [
    {
      id: "it-u89l1",
      unit: 89,
      lesson: 1,
      title: "Le prove",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Ask for proof and weigh it — check a claim, confirm it, and say when the evidence is beyond dispute.",
      items: [
        { id: "it-u89l1-laprova", type: "vocab", front: "la prova", reading: "laprova", meaning: "proof", example: { jp: "Se non ci sono prove, non possiamo dire che sia stato lui a rubare il denaro.", en: "If there's no proof, we can't say it was he who stole the money." }, drill: { jp: "Finalmente abbiamo la prova", en: "At last we have the proof" }, accept: ["evidence", "piece of evidence", "test", "trial run"], hint: "\"PRAW-va\" — from provare (u16), so it is also a test or a rehearsal: la prova generale = the dress rehearsal. Evidence in court = le prove." },
        { id: "it-u89l1-latestimonianza", type: "vocab", front: "la testimonianza", reading: "latestimonianza", meaning: "testimony", example: { jp: "La testimonianza della vittima ha convinto il giudice, perché nessun altro aveva visto il ladro.", en: "The victim's testimony convinced the judge, because nobody else had seen the thief." }, drill: { jp: "La testimonianza del vicino è importante", en: "The neighbour's testimony is important" }, accept: ["witness statement", "statement", "deposition", "evidence given"], hint: "\"tes-tee-moh-NYAN-tsa\" — from il testimone (u83). Also figurative: una testimonianza del passato = a testament to the past." },
        { id: "it-u89l1-laconferma", type: "vocab", front: "la conferma", reading: "laconferma", meaning: "confirmation", example: { jp: "Il sondaggio è solo una conferma di ciò che sospettavamo da mesi, cioè che la gente è stanca.", en: "The poll is just confirmation of what we had suspected for months, namely that people are tired." }, drill: { jp: "Aspetto la conferma del medico", en: "I'm waiting for the doctor's confirmation" }, accept: ["corroboration", "affirmation", "acknowledgement", "proof that it's so", "acknowledgment"], hint: "\"kon-FER-ma\" — the noun of confermare (u62). Ho bisogno di una conferma scritta = I need it confirmed in writing." },
        { id: "it-u89l1-verificare", type: "vocab", front: "verificare", reading: "verificare", meaning: "to verify", example: { jp: "Prima di condividere una notizia, è meglio verificare se la fonte è attendibile.", en: "Before sharing a news story, it's better to check whether the source is trustworthy." }, drill: { jp: "Prima devo verificare la notizia", en: "First I have to verify the news" }, accept: ["to check", "to confirm", "to fact-check", "to make sure"], hint: "\"veh-ree-fee-KAH-reh\" — verìfico, verìfichi (the h keeps the c hard). More formal than controllare." },
        { id: "it-u89l1-comprovare", type: "vocab", front: "comprovare", reading: "comprovare", meaning: "to substantiate", example: { jp: "L'avvocato ha presentato documenti che comprovano che il suo cliente era innocente.", en: "The lawyer presented documents proving that his client was innocent." }, drill: { jp: "Non è facile comprovare questa accusa", en: "It isn't easy to substantiate this accusation" }, accept: ["to back up", "to corroborate", "to bear out", "to prove"], hint: "\"kom-proh-VAH-reh\" — con + provare, formal and legal: la documentazione comprovante = supporting documents. In speech: dimostrare." },
        { id: "it-u89l1-inconfutabile", type: "vocab", front: "inconfutabile", reading: "inconfutabile", meaning: "irrefutable", example: { jp: "Le prove sono inconfutabili, eppure lui continua a dire che non ne sapeva niente.", en: "The evidence is irrefutable, and yet he keeps saying he knew nothing about it." }, drill: { jp: "Questo è un fatto inconfutabile", en: "This is an irrefutable fact" }, accept: ["indisputable", "undeniable", "incontrovertible", "beyond dispute"], hint: "\"een-kon-foo-TAH-bee-leh\" — in- + confutare (u88) + -abile: it cannot be refuted. One form for both genders; plural inconfutabili." },
      ],
    },
    {
      id: "it-u89l2",
      unit: 89,
      lesson: 2,
      title: "Le fonti",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Cite and check your sources — who wrote it, where it is quoted, what you consulted and what you didn't.",
      items: [
        { id: "it-u89l2-lafonte", type: "vocab", front: "la fonte", reading: "lafonte", meaning: "source of information", example: { jp: "Il giornalista non vuole dire il nome della sua fonte, perché la metterebbe in pericolo.", en: "The journalist won't give his source's name, because it would put her in danger." }, drill: { jp: "Qual è la fonte di questa notizia", en: "What is the source of this news" }, accept: ["source", "informant", "origin of a story", "where it comes from"], hint: "\"FON-teh\" — feminine, despite the -e. Literally a spring of water; da fonti attendibili = from reliable sources. A river's source is la sorgente (u84)." },
        { id: "it-u89l2-lacitazione", type: "vocab", front: "la citazione", reading: "lacitazione", meaning: "quotation", example: { jp: "Ha aperto il discorso con una citazione di Dante, che però non era esatta.", en: "She opened the speech with a quotation from Dante, which however wasn't accurate." }, drill: { jp: "La citazione non è precisa", en: "The quotation isn't accurate" }, accept: ["quote", "citation", "summons", "passage quoted"], hint: "\"chee-ta-TSYOH-neh\" — from citare (u77). In law it is also a summons: citazione in giudizio." },
        { id: "it-u89l2-ilriferimento", type: "vocab", front: "il riferimento", reading: "ilriferimento", meaning: "reference", example: { jp: "Nell'articolo manca ogni riferimento alle fonti, quindi non possiamo verificare quello che dice.", en: "The article has no reference to its sources at all, so we can't verify what it says." }, drill: { jp: "Manca il riferimento alla fonte", en: "The reference to the source is missing" }, accept: ["mention", "allusion", "point of reference", "citation of a source"], hint: "\"ree-feh-ree-MEN-toh\" — from riferire (u70). Con riferimento a = with reference to; un punto di riferimento = a landmark, or a role model." },
        { id: "it-u89l2-consultare", type: "vocab", front: "consultare", reading: "consultare", meaning: "to consult", example: { jp: "Prima di scrivere la tesi ho consultato moltissimi libri, ma nessuno parlava di questo tema.", en: "Before writing my thesis I consulted a great many books, but none of them dealt with this topic." }, drill: { jp: "Devi consultare un esperto", en: "You must consult an expert" }, accept: ["to look up", "to refer to", "to seek advice from", "to check with"], hint: "\"kon-sool-TAH-reh\" — you consult a book, a doctor or a map the same way: consultare il medico, consultare la mappa." },
        { id: "it-u89l2-lautore", type: "vocab", front: "l'autore", reading: "lautore", meaning: "author", example: { jp: "L'autore sostiene che il romanzo sia una storia vera, ma molti lettori ne dubitano.", en: "The author claims the novel is a true story, but many readers doubt it." }, drill: { jp: "L'autore del libro è famoso", en: "The author of the book is famous" }, accept: ["writer", "creator", "originator", "perpetrator"], hint: "\"ow-TOH-reh\" — masculine: un autore; a woman is l'autrice. Also whoever did it: l'autore del furto = the thief." },
        { id: "it-u89l2-labibliografia", type: "vocab", front: "la bibliografia", reading: "labibliografia", meaning: "bibliography", example: { jp: "Se la bibliografia è troppo breve, l'insegnante penserà che tu non abbia letto abbastanza.", en: "If the bibliography is too short, the teacher will think you haven't read enough." }, drill: { jp: "La bibliografia è alla fine", en: "The bibliography is at the end" }, accept: ["reading list", "list of sources", "references", "works cited"], hint: "\"bee-blyoh-gra-FEE-a\" — stress on FEE. Greek biblio- (book) + -grafia (writing), like geografia." },
      ],
    },
    {
      id: "it-u89l3",
      unit: 89,
      lesson: 3,
      title: "I dati",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Read a chart, a table or a poll and say what the data show — and what a small sample can't prove.",
      items: [
        { id: "it-u89l3-ildato", type: "vocab", front: "il dato", reading: "ildato", meaning: "data point", example: { jp: "Il dato è chiaro: la disoccupazione è aumentata, anche se il governo dice il contrario.", en: "The figure is clear: unemployment has risen, even if the government says the opposite." }, drill: { jp: "Il dato più importante è questo", en: "The most important figure is this one" }, accept: ["datum", "figure", "statistic", "fact"], hint: "\"DAH-toh\" — literally \"given\" (from dare). Italian counts it: un dato, i dati — English data is already the plural." },
        { id: "it-u89l3-lamedia", type: "vocab", front: "la media", reading: "lamedia", meaning: "average", example: { jp: "In media gli italiani leggono pochi libri, ma i giovani leggono più della media.", en: "On average Italians read few books, but young people read more than the average." }, drill: { jp: "La media è più alta", en: "The average is higher" }, accept: ["mean", "norm", "middle value", "grade average"], hint: "\"MEH-dya\" — in media = on average; at school la media is your grade average. Not \"the media\": those are i media." },
        { id: "it-u89l3-ilcampione", type: "vocab", front: "il campione", reading: "ilcampione", meaning: "sample", example: { jp: "Hanno scelto un campione di mille persone, ma i risultati non valgono per tutto il paese.", en: "They picked a sample of a thousand people, but the results don't hold for the whole country." }, drill: { jp: "Il campione è troppo piccolo", en: "The sample is too small" }, accept: ["specimen", "sample group", "test sample", "champion"], hint: "\"kam-PYOH-neh\" — it also means champion: il campione del mondo. Un campione rappresentativo = a representative sample." },
        { id: "it-u89l3-ilgrafico", type: "vocab", front: "il grafico", reading: "ilgrafico", meaning: "graph", example: { jp: "Come si vede nel grafico, le spese sono aumentate mentre il reddito è rimasto uguale.", en: "As you can see in the graph, spending has risen while income has stayed the same." }, drill: { jp: "Il grafico mostra una crescita", en: "The graph shows growth" }, accept: ["chart", "diagram", "plot", "graphic designer"], hint: "\"GRAH-fee-koh\" — stress on GRA; plural grafici (soft c). Also a graphic designer: fa il grafico." },
        { id: "it-u89l3-latabella", type: "vocab", front: "la tabella", reading: "latabella", meaning: "data table", example: { jp: "Nella tabella trovi i dati di tutti gli anni, così puoi confrontarli facilmente.", en: "In the table you'll find the figures for every year, so you can compare them easily." }, drill: { jp: "La tabella mostra i risultati", en: "The table shows the results" }, accept: ["table", "chart of figures", "spreadsheet", "grid"], hint: "\"ta-BEL-la\" — a table of figures, never the furniture (il tavolo). La tabella oraria = a timetable." },
        { id: "it-u89l3-ilsondaggio", type: "vocab", front: "il sondaggio", reading: "ilsondaggio", meaning: "opinion poll", example: { jp: "Secondo l'ultimo sondaggio il partito ha perso molti voti, anche se resta il primo del paese.", en: "According to the latest poll the party has lost a lot of votes, although it remains the biggest in the country." }, drill: { jp: "Il sondaggio è stato pubblicato ieri", en: "The poll was published yesterday" }, accept: ["poll", "survey", "opinion survey", "questionnaire"], hint: "\"son-DAJ-joh\" — from sondare, to sound out (the depth of water). Plural sondaggi." },
      ],
    },
    {
      id: "it-u89l4",
      unit: 89,
      lesson: 4,
      title: "Vero o falso",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Spot misinformation — call a hoax a hoax, say how a headline distorts the facts, and name a source you would trust instead.",
      items: [
        { id: "it-u89l4-labufala", type: "vocab", front: "la bufala", reading: "labufala", meaning: "hoax", example: { jp: "Quella notizia era una bufala, ma ormai l'avevano condivisa migliaia di persone.", en: "That story was a hoax, but by then thousands of people had shared it." }, drill: { jp: "La bufala è stata smentita subito", en: "The hoax was denied straight away" }, accept: ["fake news", "fake story", "fabrication", "made-up story"], hint: "\"BOO-fa-la\" — literally a female buffalo (mozzarella di bufala). Slang for a fake story or a con: che bufala! = what a load of rubbish!" },
        { id: "it-u89l4-ladisinformazione", type: "vocab", front: "la disinformazione", reading: "ladisinformazione", meaning: "disinformation", example: { jp: "La disinformazione viaggia più veloce della verità, perché fa leva sulle paure.", en: "Disinformation travels faster than the truth, because it plays on fears." }, drill: { jp: "La disinformazione è un pericolo serio", en: "Disinformation is a serious danger" }, accept: ["misinformation", "propaganda", "false information", "fake news campaign"], hint: "\"dee-zeen-for-ma-TSYOH-neh\" — the s here is a z sound. Feminine, and uncountable like its English twin." },
        { id: "it-u89l4-smentire", type: "vocab", front: "smentire", reading: "smentire", meaning: "to issue a denial", example: { jp: "Il governo ha smentito la notizia, ma molti continuano a credere che sia vera.", en: "The government denied the story, but many people still believe it's true." }, drill: { jp: "Il ministro ha dovuto smentire tutto", en: "The minister had to deny everything" }, accept: ["to deny", "to contradict publicly", "to debunk", "to belie"], hint: "\"zmen-TEE-reh\" — literally to un-lie it (s- + mentire, to lie): smentisco, smentisci. Una smentita = an official denial." },
        { id: "it-u89l4-distorcere", type: "vocab", front: "distorcere", reading: "distorcere", meaning: "to distort", example: { jp: "Il titolo distorce completamente il senso dell'intervista, perché cita solo metà della frase.", en: "The headline completely distorts the meaning of the interview, because it quotes only half the sentence." }, drill: { jp: "Non bisogna distorcere i fatti", en: "You mustn't distort the facts" }, accept: ["to twist", "to warp", "to misrepresent", "to bend"], hint: "\"dees-TOR-cheh-reh\" — stress on TOR. Past participle distorto, as torcere → torto." },
        { id: "it-u89l4-ingannevole", type: "vocab", front: "ingannevole", reading: "ingannevole", meaning: "misleading", example: { jp: "La pubblicità è ingannevole, perché promette risultati che il prodotto non può garantire.", en: "The advert is misleading, because it promises results the product can't guarantee." }, drill: { jp: "Il titolo è molto ingannevole", en: "The headline is very misleading" }, accept: ["deceptive", "deceitful", "delusive", "false"], hint: "\"een-gan-NEH-voh-leh\" — from ingannare (to deceive) + -evole. La pubblicità ingannevole = false advertising, a legal term." },
        { id: "it-u89l4-attendibile", type: "vocab", front: "attendibile", reading: "attendibile", meaning: "trustworthy", example: { jp: "Benché il sito sembri serio, non è attendibile, perché non cita mai le sue fonti.", en: "Although the site looks serious, it isn't trustworthy, because it never cites its sources." }, drill: { jp: "Questo sito non è attendibile", en: "This site isn't trustworthy" }, accept: ["reliable", "credible", "dependable", "authoritative"], hint: "\"at-ten-DEE-bee-leh\" — stress on DEE. Used of sources and figures; for people and machines Italian prefers affidabile (u78)." },
      ],
    },
  ],
};

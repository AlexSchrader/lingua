// IT Unit 104 — Media e narrazione (slot: media) — B2
// The press as an institution (broadcasters, mastheads, the newsroom), the craft
// of telling a story (narrator, twist, ending, setting), public opinion and how
// a storm spreads online, and the line between informing and manipulating.
// Relies on B1 u55/u64 giornale, telegiornale, articolo, titolo, intervista,
// trama, personaggio, puntata, pubblicità, commento, and u89 fonte/bufala.
// 'i media' is NOT carded (article-stripped it collides with u89 la media).
// FREE: video
export const IT_UNIT104 = {
  id: "it-u104",
  lang: "it",
  title: "Media e narrazione",
  order: 104,
  stage: "b2",
  lessons: [
    {
      id: "it-u104l1",
      unit: 104,
      lesson: 1,
      title: "La stampa",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Talk about how the media are organised — broadcasters, newspaper titles, TV schedules and the newsroom behind them.",
      items: [
        { id: "it-u104l1-lastampa", type: "vocab", front: "la stampa", reading: "lastampa", meaning: "the press", example: { jp: "La stampa ha parlato molto del caso, ma pochi giornali hanno verificato le fonti.", en: "The press talked a lot about the case, but few papers checked their sources." }, drill: { jp: "La stampa locale ha scritto poco", en: "The local press wrote little" }, accept: ["newspapers", "print media", "journalists", "printing"], hint: "\"STAHM-pa\" — from stampare, to print (la stampante, u33). Also printing itself: la stampa di un libro. La libertà di stampa = press freedom." },
        { id: "it-u104l1-lemittente", type: "vocab", front: "l'emittente", reading: "lemittente", meaning: "broadcaster", example: { jp: "L'emittente ha cancellato il programma dopo due puntate, perché il pubblico non lo guardava.", en: "The broadcaster cancelled the programme after two episodes, because the audience wasn't watching it." }, drill: { jp: "L'emittente privata ha molti spettatori", en: "The private broadcaster has a lot of viewers" }, accept: ["broadcasting company", "TV station", "radio station", "network"], hint: "\"eh-meet-TEN-teh\" — feminine, because it stands for la stazione emittente: un'emittente. From emettere, to emit." },
        { id: "it-u104l1-latestata", type: "vocab", front: "la testata", reading: "latestata", meaning: "newspaper title", example: { jp: "La testata è molto antica, però negli ultimi anni ha perso metà dei suoi lettori.", en: "The paper is very old, but in recent years it has lost half its readers." }, drill: { jp: "La testata ha un nuovo direttore", en: "The paper has a new editor-in-chief" }, accept: ["masthead", "news outlet", "newspaper", "periodical"], hint: "\"tes-TAH-ta\" — from la testa (head): the paper's name at the head of page one, then the paper itself. Also a headbutt. Feminine." },
        { id: "it-u104l1-ilpalinsesto", type: "vocab", front: "il palinsesto", reading: "ilpalinsesto", meaning: "TV schedule", example: { jp: "Il palinsesto dell'estate è pieno di vecchi film, perché i programmi nuovi cominciano solo a settembre.", en: "The summer schedule is full of old films, because the new programmes only start in September." }, drill: { jp: "Il palinsesto cambia ogni settimana", en: "The schedule changes every week" }, accept: ["programme schedule", "broadcast schedule", "TV listings", "lineup", "program schedule"], hint: "\"pa-leen-SES-toh\" — stress on SES. Originally a parchment scraped and written over — fitting for a schedule that keeps changing." },
        { id: "it-u104l1-ilredattore", type: "vocab", front: "il redattore", reading: "ilredattore", meaning: "editor", example: { jp: "Il redattore ha tagliato metà dell'articolo, quindi il giornalista si è lamentato con il direttore.", en: "The editor cut half the article, so the journalist complained to the editor-in-chief." }, drill: { jp: "Il redattore controlla ogni articolo", en: "The editor checks every article" }, accept: ["copy editor", "sub-editor", "staff writer", "desk editor"], hint: "\"reh-dat-TOH-reh\" — feminine: la redattrice. Il redattore capo = the editor-in-chief. False friend: l'editore (coming in u123) is the PUBLISHER." },
        { id: "it-u104l1-laredazione", type: "vocab", front: "la redazione", reading: "laredazione", meaning: "editorial office", example: { jp: "La redazione lavora fino a mezzanotte, perché il giornale deve essere pronto prima dell'alba.", en: "The editorial office works until midnight, because the paper has to be ready before dawn." }, drill: { jp: "La redazione è al terzo piano", en: "The newsroom is on the third floor" }, accept: ["newsroom", "editorial staff", "editorial team", "editorial board"], hint: "\"reh-da-TSYOH-neh\" — feminine. Both the place and the people in it, and also the drafting of a text: la redazione di un documento." },
      ],
    },
    {
      id: "it-u104l2",
      unit: 104,
      lesson: 2,
      title: "Raccontare",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Discuss how a novel or film is told — who narrates it, where it is set, where the twist lands and how it ends.",
      items: [
        { id: "it-u104l2-lanarrazione", type: "vocab", front: "la narrazione", reading: "lanarrazione", meaning: "narrative", example: { jp: "La narrazione segue tre personaggi, ma il lettore capisce solo alla fine che sono la stessa persona.", en: "The narrative follows three characters, but the reader only realises at the end that they are the same person." }, drill: { jp: "La narrazione è lenta ma affascinante", en: "The narrative is slow but fascinating" }, accept: ["narration", "storytelling", "story", "account"], hint: "\"na-ra-TSYOH-neh\" — feminine; hold the rr. From narrare, the formal twin of raccontare. Also the 'story' a politician tells about events." },
        { id: "it-u104l2-ilnarratore", type: "vocab", front: "il narratore", reading: "ilnarratore", meaning: "narrator", example: { jp: "Il narratore racconta la storia in prima persona, quindi sappiamo solo ciò che pensa lui.", en: "The narrator tells the story in the first person, so we only know what he thinks." }, drill: { jp: "Il narratore non dice la verità", en: "The narrator doesn't tell the truth" }, accept: ["storyteller", "teller", "voice of the story", "narrating voice"], hint: "\"na-ra-TOH-reh\" — feminine: la narratrice. Un narratore inaffidabile = an unreliable narrator." },
        { id: "it-u104l2-ilcolpodiscena", type: "vocab", front: "il colpo di scena", reading: "ilcolpodiscena", meaning: "plot twist", example: { jp: "Il colpo di scena arriva nell'ultima puntata, quando scopriamo che il protagonista era il colpevole.", en: "The twist comes in the final episode, when we discover that the main character was the culprit." }, drill: { jp: "Il colpo di scena mi ha sorpreso", en: "The plot twist surprised me" }, accept: ["twist", "surprise twist", "turn of events", "twist in the tale"], hint: "\"KOL-poh dee SHEH-na\" — literally a blow of the scene. Used for real life too: un colpo di scena in tribunale." },
        { id: "it-u104l2-ilfinale", type: "vocab", front: "il finale", reading: "ilfinale", meaning: "ending", example: { jp: "Il finale del romanzo è aperto, così ogni lettore può immaginare cosa succede dopo.", en: "The novel's ending is open, so every reader can imagine what happens next." }, drill: { jp: "Il finale mi ha deluso", en: "The ending disappointed me" }, accept: ["end of a story", "conclusion", "close", "denouement"], hint: "\"fee-NAH-leh\" — masculine for the ending of a story; la finale is the final of a competition. Un finale a sorpresa = a surprise ending." },
        { id: "it-u104l2-lepilogo", type: "vocab", front: "l'epilogo", reading: "lepilogo", meaning: "epilogue", example: { jp: "Nell'epilogo il narratore torna in Sicilia, e il lettore scopre cosa è successo ai personaggi trent'anni dopo.", en: "In the epilogue the narrator goes back to Sicily, and the reader finds out what happened to the characters thirty years later." }, drill: { jp: "L'epilogo spiega tutta la storia", en: "The epilogue explains the whole story" }, accept: ["afterword", "coda", "conclusion of a story", "postscript"], hint: "\"eh-PEE-loh-goh\" — stress on PI. Masculine: un epilogo. Also figurative: l'epilogo di una vicenda = how an affair ended." },
        { id: "it-u104l2-ambientato", type: "vocab", front: "ambientato", reading: "ambientato", meaning: "set in", example: { jp: "Il film è ambientato a Napoli negli anni Cinquanta, quando la città era ancora molto povera.", en: "The film is set in Naples in the fifties, when the city was still very poor." }, drill: { jp: "Il romanzo è ambientato a Venezia", en: "The novel is set in Venice" }, accept: ["set", "located", "taking place in", "situated"], hint: "\"am-byen-TAH-toh\" — from l'ambiente (u34), environment and setting. Agrees: una storia ambientata a Roma. Always ambientato a/in + a place or a period." },
      ],
    },
    {
      id: "it-u104l3",
      unit: 104,
      lesson: 3,
      title: "L'opinione pubblica",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Follow and comment on a public storm — how a video goes viral, how a controversy or a scandal grows, and the gossip around it.",
      items: [
        { id: "it-u104l3-lopinionepubblica", type: "vocab", front: "l'opinione pubblica", reading: "lopinionepubblica", meaning: "public opinion", example: { jp: "L'opinione pubblica è cambiata in pochi giorni, dopo che la stampa ha pubblicato le fotografie.", en: "Public opinion changed within a few days, after the press published the photographs." }, drill: { jp: "L'opinione pubblica è divisa", en: "Public opinion is divided" }, accept: ["the public", "popular opinion", "general opinion", "public sentiment"], hint: "\"oh-pee-NYOH-neh POOB-blee-ka\" — feminine, so pubblica agrees. Sondaggi (u89) measure it; la stampa shapes it." },
        { id: "it-u104l3-isocial", type: "vocab", front: "i social", reading: "isocial", meaning: "social media", example: { jp: "I social hanno cambiato il giornalismo, perché oggi le notizie arrivano prima sul telefono che sul giornale.", en: "Social media have changed journalism, because today news reaches your phone before the paper." }, drill: { jp: "I social sono pieni di bufale", en: "Social media are full of hoaxes" }, accept: ["social networks", "social networking", "socials", "social platforms"], hint: "\"ee SOH-shal\" — the English word said the Italian way, masculine and only in the plural: i social, sui social. In full: i social network." },
        { id: "it-u104l3-virale", type: "vocab", front: "virale", reading: "virale", meaning: "viral", example: { jp: "Il video è diventato virale in poche ore, anche se nessuno sa chi l'abbia girato.", en: "The video went viral within a few hours, even though nobody knows who shot it." }, drill: { jp: "Questo video è diventato virale", en: "This video has gone viral" }, accept: ["gone viral", "spreading fast", "widely shared", "all over the internet"], hint: "\"vee-RAH-leh\" — one form for both genders: una foto virale. From virus, as in English. Diventare virale = to go viral." },
        { id: "it-u104l3-lapolemica", type: "vocab", front: "la polemica", reading: "lapolemica", meaning: "controversy", example: { jp: "La decisione del sindaco ha provocato una polemica enorme, perché nessuno era stato consultato.", en: "The mayor's decision caused a huge controversy, because nobody had been consulted." }, drill: { jp: "La polemica è durata settimane", en: "The controversy went on for weeks" }, accept: ["dispute", "row", "public argument", "polemic"], hint: "\"poh-LEH-mee-ka\" — stress on LE. Feminine. Fare polemica = to stir things up; polemico = argumentative." },
        { id: "it-u104l3-loscandalo", type: "vocab", front: "lo scandalo", reading: "loscandalo", meaning: "scandal", example: { jp: "Lo scandalo ha costretto il ministro a dimettersi, anche se lui continua a negare tutto.", en: "The scandal forced the minister to resign, even though he keeps denying everything." }, drill: { jp: "Lo scandalo ha diviso il partito", en: "The scandal split the party" }, accept: ["outrage", "disgrace", "affair", "public disgrace"], hint: "\"SKAHN-da-loh\" — lo before s + consonant; stress on the first syllable. Che scandalo! = how outrageous!" },
        { id: "it-u104l3-ilpettegolezzo", type: "vocab", front: "il pettegolezzo", reading: "ilpettegolezzo", meaning: "gossip", example: { jp: "Non è una notizia, è solo un pettegolezzo, quindi non dovresti condividerlo con tutti.", en: "It's not news, it's just gossip, so you shouldn't share it with everyone." }, drill: { jp: "Il pettegolezzo corre veloce in paese", en: "Gossip travels fast in a village" }, accept: ["rumour", "tittle-tattle", "hearsay", "idle talk", "rumor"], hint: "\"pet-teh-goh-LET-tsoh\" — hold the tt and the zz. Often plural: i pettegolezzi. A gossip (the person) is un pettegolo." },
      ],
    },
    {
      id: "it-u104l4",
      unit: 104,
      lesson: 4,
      title: "Informare o manipolare",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Judge a news source — whether it investigates or sensationalises, stays impartial or takes sides, and what it is not allowed to say.",
      items: [
        { id: "it-u104l4-lacensura", type: "vocab", front: "la censura", reading: "lacensura", meaning: "censorship", example: { jp: "Durante la dittatura la censura controllava i giornali, perciò molti scrittori hanno lasciato il paese.", en: "During the dictatorship censorship controlled the papers, so many writers left the country." }, drill: { jp: "La censura vieta questo libro", en: "The censors ban this book" }, accept: ["censoring", "suppression", "banning", "the censors"], hint: "\"chen-SOO-ra\" — feminine. Also the censors' office itself. Censurare = to censor." },
        { id: "it-u104l4-ilgiornalismo", type: "vocab", front: "il giornalismo", reading: "ilgiornalismo", meaning: "journalism", example: { jp: "Il giornalismo di qualità costa caro, quindi molte testate ormai preferiscono notizie veloci e facili.", en: "Quality journalism is expensive, so many papers now prefer quick, easy news." }, drill: { jp: "Il giornalismo locale sta sparendo", en: "Local journalism is disappearing" }, accept: ["reporting", "news reporting", "the news business", "newspaper work"], hint: "\"jor-na-LEEZ-moh\" — masculine. From il giornale (u32) and il giornalista (u24). Il giornalismo d'inchiesta = investigative journalism." },
        { id: "it-u104l4-linchiesta", type: "vocab", front: "l'inchiesta", reading: "linchiesta", meaning: "investigative report", example: { jp: "L'inchiesta del giornale ha dimostrato che il denaro pubblico era stato usato male, e due settimane dopo il sindaco si è dimesso.", en: "The paper's investigation showed that public money had been misused, and two weeks later the mayor resigned." }, drill: { jp: "L'inchiesta ha sconvolto la città", en: "The investigation shocked the city" }, accept: ["investigation", "exposé", "inquiry", "probe"], hint: "\"een-KYES-ta\" — feminine: un'inchiesta. A journalist's or a commission's investigation; the police's is l'indagine (u83)." },
        { id: "it-u104l4-sensazionalistico", type: "vocab", front: "sensazionalistico", reading: "sensazionalistico", meaning: "sensationalist", example: { jp: "Il titolo era sensazionalistico, ma l'articolo era molto più equilibrato.", en: "The headline was sensationalist, but the article was much more balanced." }, drill: { jp: "Questo giornale è troppo sensazionalistico", en: "This paper is too sensationalist" }, accept: ["sensational", "lurid", "tabloid", "attention-grabbing"], hint: "\"sen-sa-tsyoh-na-LEES-tee-koh\" — stress on LIS. Agrees: una notizia sensazionalistica. Il sensazionalismo = sensationalism." },
        { id: "it-u104l4-imparziale", type: "vocab", front: "imparziale", reading: "imparziale", meaning: "impartial", example: { jp: "Un giornalista dovrebbe essere imparziale, anche se è impossibile non avere opinioni.", en: "A journalist should be impartial, even if it's impossible to have no opinions." }, drill: { jp: "Il giudice deve restare imparziale", en: "The judge must stay impartial" }, accept: ["unbiased", "neutral", "even-handed", "fair-minded"], hint: "\"eem-par-TSYAH-leh\" — one form for both genders. in- + parziale (partial); the noun is l'imparzialità." },
        { id: "it-u104l4-diparte", type: "vocab", front: "di parte", reading: "diparte", meaning: "biased", example: { jp: "Il suo commento è di parte, dato che lavora per lo stesso partito del ministro.", en: "His comment is biased, given that he works for the minister's own party." }, drill: { jp: "Questo articolo è chiaramente di parte", en: "This article is clearly biased" }, accept: ["partisan", "one-sided", "partial", "slanted"], hint: "\"dee PAR-teh\" — literally of a side; it never changes for gender or number: notizie di parte. The opposite is imparziale." },
      ],
    },
  ],
};

// IT Unit 92 — Politica e diritto (slot: politics) — B2
// The constitutional frame (costituzione, repubblica, the two houses), the
// political process (campaign, coalition, reform, decree, repeal), legality and
// legitimacy, and a court case through to appeal. Relies on A2 u32 (governo,
// legge, politica), B1 u55 (Stato, parlamento, ministro, partito), u83
// (tribunale, giudice, sentenza, testimone) and u89 la prova / inconfutabile.
// il processo (trial) is NOT carded: u56 owns il processo = process. Il Senato
// and la Camera are capitalised as institutions in sentences, as Italian does.
// FREE: referendum
export const IT_UNIT92 = {
  id: "it-u92",
  lang: "it",
  title: "Politica e diritto",
  order: 92,
  stage: "b2",
  lessons: [
    {
      id: "it-u92l1",
      unit: 92,
      lesson: 1,
      title: "Le istituzioni",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Explain how a parliamentary republic fits together — the constitution, the two houses, the majority and the opposition.",
      items: [
        { id: "it-u92l1-lacostituzione", type: "vocab", front: "la costituzione", reading: "lacostituzione", meaning: "constitution", example: { jp: "La costituzione è stata scritta dopo la guerra, quando l'Italia è diventata una repubblica.", en: "The constitution was written after the war, when Italy became a republic." }, drill: { jp: "La costituzione garantisce i diritti", en: "The constitution guarantees rights" }, accept: ["charter", "founding law", "basic law", "physical make-up"], hint: "\"kos-tee-too-TSYOH-neh\" — also your build: di costituzione robusta = sturdily built. Italy's dates from 1948." },
        { id: "it-u92l1-larepubblica", type: "vocab", front: "la repubblica", reading: "larepubblica", meaning: "republic", example: { jp: "Nel 1946 gli italiani hanno scelto la repubblica, anche se la differenza di voti non è stata enorme.", en: "In 1946 Italians chose the republic, even though the margin of votes wasn't huge." }, drill: { jp: "La repubblica è nata dopo la guerra", en: "The republic was born after the war" }, accept: ["commonwealth", "republican state", "res publica", "the state"], hint: "\"reh-POOB-blee-ka\" — stress on POOB, hold the bb. The 2nd of June is the Festa della Repubblica." },
        { id: "it-u92l1-ildeputato", type: "vocab", front: "il deputato", reading: "ildeputato", meaning: "member of parliament", example: { jp: "Il deputato ha presentato un progetto di legge, ma la maggioranza l'ha respinto.", en: "The MP put forward a bill, but the majority rejected it." }, drill: { jp: "Il deputato ha cambiato partito", en: "The MP has switched parties" }, accept: ["MP", "deputy", "representative", "congressman"], hint: "\"deh-poo-TAH-toh\" — a member of the Camera dei Deputati, the lower house. A woman is la deputata." },
        { id: "it-u92l1-ilsenato", type: "vocab", front: "il senato", reading: "ilsenato", meaning: "senate", example: { jp: "Una legge passa solo se la approvano entrambe le camere, cioè la Camera dei deputati e il Senato.", en: "A law only passes if both houses approve it, that is the Chamber of Deputies and the Senate." }, drill: { jp: "Il Senato ha approvato la legge", en: "The Senate passed the law" }, accept: ["upper house", "upper chamber", "second chamber", "the senators"], hint: "\"seh-NAH-toh\" — capital S for the institution: il Senato della Repubblica. A member is un senatore." },
        { id: "it-u92l1-lamaggioranza", type: "vocab", front: "la maggioranza", reading: "lamaggioranza", meaning: "majority", example: { jp: "La maggioranza ha votato a favore, ma l'opposizione ha già annunciato che farà ricorso.", en: "The majority voted in favour, but the opposition has already announced it will appeal." }, drill: { jp: "La maggioranza non è d'accordo", en: "The majority doesn't agree" }, accept: ["most people", "greater part", "ruling majority", "the bulk"], hint: "\"maj-joh-RAN-tsa\" — from maggiore (u37). La maggioranza assoluta = an absolute majority; in parliament, the government side." },
        { id: "it-u92l1-lopposizione", type: "vocab", front: "l'opposizione", reading: "lopposizione", meaning: "opposition", example: { jp: "L'opposizione sostiene che il governo non abbia mantenuto le promesse fatte durante la campagna elettorale.", en: "The opposition claims the government hasn't kept the promises it made during the election campaign." }, drill: { jp: "L'opposizione critica la nuova riforma", en: "The opposition criticises the new reform" }, accept: ["resistance", "opposing parties", "the other side", "dissent"], hint: "\"op-poh-zee-TSYOH-neh\" — feminine: un'opposizione. From opporsi, to oppose. Also plain resistance: senza opposizione." },
      ],
    },
    {
      id: "it-u92l2",
      unit: 92,
      lesson: 2,
      title: "Fare politica",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Follow a campaign through to government — the candidates, the coalition, the reform they promised and the decrees that follow.",
      items: [
        { id: "it-u92l2-lacampagnaelettorale", type: "vocab", front: "la campagna elettorale", reading: "lacampagnaelettorale", meaning: "election campaign", example: { jp: "Durante la campagna elettorale tutti promettono di ridurre le tasse, ma dopo il voto se ne dimenticano.", en: "During the election campaign everyone promises to cut taxes, but after the vote they forget about it." }, drill: { jp: "La campagna elettorale è appena cominciata", en: "The election campaign has just started" }, accept: ["electoral campaign", "campaign", "campaign trail", "run-up to the election"], hint: "\"kam-PA-nya eh-let-toh-RAH-leh\" — la campagna is also the countryside (u18). Any campaign: campagna pubblicitaria = advertising campaign." },
        { id: "it-u92l2-ilcandidato", type: "vocab", front: "il candidato", reading: "ilcandidato", meaning: "candidate", example: { jp: "Il candidato ha promesso più lavoro per i giovani, ma non ha detto dove avrebbe trovato il denaro.", en: "The candidate promised more jobs for young people, but didn't say where he would find the money." }, drill: { jp: "Il candidato ha perso le elezioni", en: "The candidate lost the election" }, accept: ["nominee", "applicant", "contender", "runner"], hint: "\"kan-dee-DAH-toh\" — also a job applicant or exam candidate. Candidarsi = to stand for election." },
        { id: "it-u92l2-lacoalizione", type: "vocab", front: "la coalizione", reading: "lacoalizione", meaning: "coalition", example: { jp: "Nessun partito ha la maggioranza da solo, quindi serve una coalizione tra partiti molto diversi, che non sarà facile tenere insieme.", en: "No party has a majority on its own, so a coalition of very different parties is needed, which won't be easy to hold together." }, drill: { jp: "La coalizione è durata solo un anno", en: "The coalition lasted only a year" }, accept: ["alliance", "bloc", "union of parties", "coalition government"], hint: "\"koh-a-lee-TSYOH-neh\" — five syllables: ko-a-li-tsyo-ne. Feminine. Un governo di coalizione = a coalition government." },
        { id: "it-u92l2-lariforma", type: "vocab", front: "la riforma", reading: "lariforma", meaning: "reform", example: { jp: "La riforma delle pensioni è necessaria, però non deve pesare solo sui più poveri.", en: "Pension reform is necessary, but it mustn't weigh only on the poorest." }, drill: { jp: "La riforma è stata approvata ieri", en: "The reform was passed yesterday" }, accept: ["reformation", "overhaul", "restructuring", "change in the law"], hint: "\"ree-FOR-ma\" — riformare = to reform. La Riforma, with a capital R, is the Protestant Reformation." },
        { id: "it-u92l2-ildecreto", type: "vocab", front: "il decreto", reading: "ildecreto", meaning: "decree", example: { jp: "Il governo ha approvato un decreto, perché non c'era tempo di aspettare il parlamento.", en: "The government passed a decree, because there was no time to wait for parliament." }, drill: { jp: "Il presidente ha firmato il decreto", en: "The president signed the decree" }, accept: ["edict", "ordinance", "executive order", "order"], hint: "\"deh-KREH-toh\" — an order the government issues itself. Il decreto-legge is the emergency kind, which parliament must confirm within 60 days." },
        { id: "it-u92l2-abrogare", type: "vocab", front: "abrogare", reading: "abrogare", meaning: "to repeal", example: { jp: "Se la maggioranza dei cittadini vota sì al referendum, la legge viene abrogata.", en: "If the majority of citizens vote yes in the referendum, the law is repealed." }, drill: { jp: "Vogliono abrogare la legge", en: "They want to repeal the law" }, accept: ["to revoke", "to abolish", "to annul", "to rescind"], hint: "\"ab-roh-GAH-reh\" — present: àbrogo, àbroga. An Italian referendum can only abrogate an existing law, never write a new one." },
      ],
    },
    {
      id: "it-u92l3",
      unit: 92,
      lesson: 3,
      title: "La legalità",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Argue whether something is legal and whether it is legitimate — the bill, the norm behind it and the rights it protects.",
      items: [
        { id: "it-u92l3-ildisegnodilegge", type: "vocab", front: "il disegno di legge", reading: "ildisegnodilegge", meaning: "draft bill", example: { jp: "Il governo ha presentato un disegno di legge sull'immigrazione, che il parlamento discuterà a partire da lunedì.", en: "The government has tabled a bill on immigration, which parliament will debate starting on Monday." }, drill: { jp: "Il disegno di legge è pronto", en: "The bill is ready" }, accept: ["bill", "draft law", "proposed law", "legislative bill"], hint: "\"dee-ZEH-nyoh dee LEJ-jeh\" — literally \"design of a law\"; il disegno alone is a drawing. The press abbreviates it ddl." },
        { id: "it-u92l3-lanorma", type: "vocab", front: "la norma", reading: "lanorma", meaning: "legal norm", example: { jp: "Secondo la norma attuale, chi lavora da casa ha diritto agli stessi permessi degli altri dipendenti.", en: "Under the current rule, people who work from home are entitled to the same leave as other employees." }, drill: { jp: "La norma vale per tutti", en: "The rule applies to everyone" }, accept: ["rule", "regulation", "provision", "standard"], hint: "\"NOR-ma\" — also the norm: di norma = as a rule; a norma di legge = in accordance with the law." },
        { id: "it-u92l3-legittimo", type: "vocab", front: "legittimo", reading: "legittimo", meaning: "legitimate", example: { jp: "La protesta è legittima, purché non diventi violenta.", en: "The protest is legitimate, provided it doesn't turn violent." }, drill: { jp: "È un desiderio legittimo", en: "It's a legitimate wish" }, accept: ["lawful", "rightful", "justifiable", "legal"], hint: "\"leh-JEET-tee-moh\" — stress on JEET. Legittima difesa = self-defence." },
        { id: "it-u92l3-illegale", type: "vocab", front: "illegale", reading: "illegale", meaning: "illegal", example: { jp: "Anche se tutti lo fanno, parcheggiare sul marciapiede resta illegale e si rischia una multa.", en: "Even though everyone does it, parking on the pavement is still illegal and you risk a fine." }, drill: { jp: "Questo contratto è illegale", en: "This contract is illegal" }, accept: ["unlawful", "against the law", "illicit", "outlawed"], hint: "\"eel-leh-GAH-leh\" — in- becomes il- before l, so the l doubles: illegale, illogico. One form for both genders." },
        { id: "it-u92l3-tutelare", type: "vocab", front: "tutelare", reading: "tutelare", meaning: "to safeguard", example: { jp: "La legge deve tutelare i lavoratori, anche quando questo costa caro alle aziende.", en: "The law must protect workers, even when that costs companies dearly." }, drill: { jp: "Bisogna tutelare i più deboli", en: "The weakest must be protected" }, accept: ["to protect", "to defend", "to look after", "to shield"], hint: "\"too-teh-LAH-reh\" — tutèlo, tutèli. Formal and legal: la tutela = protection, and also guardianship of a child." },
        { id: "it-u92l3-lacittadinanza", type: "vocab", front: "la cittadinanza", reading: "lacittadinanza", meaning: "citizenship", example: { jp: "Ha ottenuto la cittadinanza dopo dieci anni di residenza, anche se parlava italiano perfettamente da molto tempo.", en: "She got citizenship after ten years' residence, even though she had spoken Italian perfectly for a long time." }, drill: { jp: "Ho chiesto la cittadinanza l'anno scorso", en: "I applied for citizenship last year" }, accept: ["nationality", "citizenry", "civic status", "the citizens"], hint: "\"cheet-ta-dee-NAN-tsa\" — from il cittadino (u32). Also the citizens of a town as a body: la cittadinanza è invitata." },
      ],
    },
    {
      id: "it-u92l4",
      unit: 92,
      lesson: 4,
      title: "Il ricorso",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Follow a court case to the end — prosecution and defence, an acquittal or a conviction, an appeal and the damages paid.",
      items: [
        { id: "it-u92l4-ilricorso", type: "vocab", front: "il ricorso", reading: "ilricorso", meaning: "appeal (legal)", example: { jp: "Se la sentenza è sbagliata, l'avvocato può fare ricorso, e il caso verrà giudicato di nuovo.", en: "If the verdict is wrong, the lawyer can appeal, and the case will be tried again." }, drill: { jp: "Il ricorso è stato respinto", en: "The appeal was rejected" }, accept: ["legal appeal", "recourse", "petition", "resort"], hint: "\"ree-KOR-soh\" — from ricorrere, to have recourse. Fare ricorso = to appeal; also recourse: il ricorso alla forza = the use of force." },
        { id: "it-u92l4-limputato", type: "vocab", front: "l'imputato", reading: "limputato", meaning: "defendant", example: { jp: "L'imputato ha sempre negato tutto, ma le prove erano inconfutabili.", en: "The defendant always denied everything, but the evidence was irrefutable." }, drill: { jp: "L'imputato si è dichiarato innocente", en: "The defendant pleaded not guilty" }, accept: ["the accused", "suspect on trial", "respondent", "prisoner at the bar"], hint: "\"eem-poo-TAH-toh\" — masculine: un imputato; a woman is l'imputata. From imputare, to charge with." },
        { id: "it-u92l4-assolvere", type: "vocab", front: "assolvere", reading: "assolvere", meaning: "to acquit", example: { jp: "Il tribunale l'ha assolto per mancanza di prove, anche se molti sono ancora convinti che sia colpevole.", en: "The court acquitted him for lack of evidence, although many are still convinced he's guilty." }, drill: { jp: "Il giudice potrebbe assolvere l'imputato", en: "The judge could acquit the defendant" }, accept: ["to clear", "to absolve", "to find not guilty", "to exonerate"], hint: "\"as-SOL-veh-reh\" — past assolto, as risolvere → risolto. Also to absolve a sin, and to fulfil a duty: assolvere un compito." },
        { id: "it-u92l4-ladifesa", type: "vocab", front: "la difesa", reading: "ladifesa", meaning: "defence", example: { jp: "La difesa sostiene che l'imputato non era in città quella notte, e ha tre testimoni che lo confermano.", en: "The defence maintains the defendant wasn't in town that night, and it has three witnesses who confirm it." }, drill: { jp: "La difesa ha chiesto più tempo", en: "The defence asked for more time" }, accept: ["defense", "defence lawyers", "protection", "guard", "defense lawyers"], hint: "\"dee-FEH-za\" — s between vowels is a z sound. From difendere. Also defence in sport, and il ministero della Difesa." },
        { id: "it-u92l4-ilpubblicoministero", type: "vocab", front: "il pubblico ministero", reading: "ilpubblicoministero", meaning: "public prosecutor", example: { jp: "Secondo il pubblico ministero l'imputato sapeva tutto, ma la difesa sostiene il contrario.", en: "According to the public prosecutor the defendant knew everything, but the defence argues the opposite." }, drill: { jp: "Il pubblico ministero ha chiesto la condanna", en: "The prosecutor asked for a conviction" }, accept: ["prosecutor", "PM", "district attorney", "crown prosecutor"], hint: "\"POOB-blee-koh mee-nee-STEH-roh\" — abbreviated PM, and it is a magistrate, not a minister: il ministero here means the office." },
        { id: "it-u92l4-risarcire", type: "vocab", front: "risarcire", reading: "risarcire", meaning: "to compensate", example: { jp: "Se un'assicurazione rifiuta di risarcire il danno, puoi rivolgerti a un avvocato.", en: "If an insurer refuses to pay for the damage, you can turn to a lawyer." }, drill: { jp: "L'azienda deve risarcire i clienti", en: "The company has to compensate its customers" }, accept: ["to reimburse", "to indemnify", "to pay damages", "to make amends"], hint: "\"ree-zar-CHEE-reh\" — an -isc verb: risarcisco. Il risarcimento (dei danni) = compensation, damages." },
      ],
    },
  ],
};

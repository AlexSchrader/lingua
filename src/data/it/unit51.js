// IT Unit 51 — Secondo me (slot: opinion) — B1
// Stating, backing and rejecting a view: secondo me / mi pare / ritenere, the
// verbs of agreeing and backing (approvare, concordare, appoggiare), of polite
// disagreement (contraddire, obiettare, negare) and of being persuaded (avere
// torto, ammettere, il compromesso). Relies on A2 pensare/credere (u19),
// sembrare (u38), dubitare/convincere (u47), d'accordo (u43), hai ragione (u44)
// and the connectives of u29/u36. Congiuntivo after ritengo che / mi pare che /
// negare che is used as Italian requires (drilled formally at u69). il dubbio is
// not carded (gloss collides with dubitare).
export const IT_UNIT51 = {
  id: "it-u51",
  lang: "it",
  title: "Secondo me",
  order: 51,
  stage: "b1",
  lessons: [
    {
      id: "it-u51l1",
      unit: 51,
      lesson: 1,
      title: "Secondo me",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Give your opinion on a question and say where it comes from — in my opinion, it seems to me that, from my point of view.",
      items: [
        { id: "it-u51l1-secondome", type: "vocab", front: "secondo me", reading: "secondome", meaning: "in my opinion", example: { jp: "Secondo me il film è troppo lungo, anche se la storia è interessante.", en: "In my opinion the film is too long, even though the story is interesting." }, drill: { jp: "Secondo me Marco ha ragione", en: "In my opinion Marco is right" }, accept: ["i think", "in my view", "to my mind", "as i see it"], hint: "\"seh-KON-doh meh\" — secondo + a person = according to: secondo Marco, secondo lei. No che after it and no congiuntivo: Secondo me è vero." },
        { id: "it-u51l1-lopinione", type: "vocab", front: "l'opinione", reading: "lopinione", meaning: "opinion", example: { jp: "Rispetto la tua opinione, però non la condivido.", en: "I respect your opinion, but I don't share it." }, drill: { jp: "L'opinione di Giulia è importante", en: "Giulia's opinion is important" }, accept: ["view", "belief", "judgment", "what someone thinks"], hint: "\"oh-pee-NYOH-neh\" — feminine: un'opinione. Cambiare opinione = to change your mind." },
        { id: "it-u51l1-ilpuntodivista", type: "vocab", front: "il punto di vista", reading: "ilpuntodivista", meaning: "point of view", example: { jp: "Dal mio punto di vista la legge è giusta, ma capisco chi non è d'accordo.", en: "From my point of view the law is fair, but I understand those who disagree." }, drill: { jp: "Capisco il punto di vista di Luca", en: "I understand Luca's point of view" }, accept: ["viewpoint", "perspective", "standpoint", "angle"], hint: "\"POON-toh dee VEE-sta\" — literally \"point of sight\". Dal mio punto di vista = from my point of view (da + il = dal)." },
        { id: "it-u51l1-ritenere", type: "vocab", front: "ritenere", reading: "ritenere", meaning: "to deem", example: { jp: "Ritengo che sia necessario cambiare la legge, perché così non funziona.", en: "I consider it necessary to change the law, because it doesn't work like this." }, drill: { jp: "Possiamo ritenere il progetto finito", en: "We can consider the project finished" }, accept: ["to consider", "to believe", "to judge", "to hold"], hint: "\"ree-teh-NEH-reh\" — conjugates like tenere: ritengo, ritieni, ritiene. Ritengo che + congiuntivo: ritengo che sia giusto. More formal than penso." },
        { id: "it-u51l1-mipare", type: "vocab", front: "mi pare", reading: "mipare", meaning: "it seems to me", example: { jp: "Mi pare che Luca sia stanco, quindi stasera restiamo a casa.", en: "It seems to me that Luca is tired, so tonight we're staying home." }, drill: { jp: "Mi pare giusto così", en: "That seems fair to me" }, accept: ["it seems", "it looks to me", "i get the impression", "i have the feeling"], hint: "\"mee PAH-reh\" — from parere, a softer cousin of sembrare: mi pare = mi sembra. Mi pare che + congiuntivo: mi pare che sia vero." },
        { id: "it-u51l1-esprimere", type: "vocab", front: "esprimere", reading: "esprimere", meaning: "to express", example: { jp: "È importante esprimere la propria opinione, anche quando gli altri non sono d'accordo.", en: "It's important to express your own opinion, even when the others don't agree." }, drill: { jp: "Non è facile esprimere un'opinione diversa", en: "It isn't easy to express a different opinion" }, accept: ["to voice", "to state", "to put into words", "to convey"], hint: "\"es-PREE-meh-reh\" — stress on PREE. Past participle espresso — the same word as the coffee, \"pressed out\"." },
      ],
    },
    {
      id: "it-u51l2",
      unit: 51,
      lesson: 2,
      title: "Sono con te",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Back someone's proposal — say you agree, that you support it, that it is obviously right — and say so with conviction.",
      items: [
        { id: "it-u51l2-approvare", type: "vocab", front: "approvare", reading: "approvare", meaning: "to approve", example: { jp: "Il sindaco ha approvato il progetto, anche se molti cittadini non erano d'accordo.", en: "The mayor approved the project, even though many citizens didn't agree." }, drill: { jp: "Il governo deve approvare la legge", en: "The government must pass the law" }, accept: ["to endorse", "to sanction", "to pass", "to agree to"], hint: "\"ap-pro-VAH-reh\" — hold the pp. Approvare una legge = to pass a law; approvare un'idea = to approve of it." },
        { id: "it-u51l2-concordare", type: "vocab", front: "concordare", reading: "concordare", meaning: "to concur", example: { jp: "Concordo con te su questo, ma il prezzo mi sembra troppo alto.", en: "I agree with you on this, but the price seems too high to me." }, drill: { jp: "Tutti devono concordare la data", en: "Everyone has to agree on the date" }, accept: ["to agree", "to be in agreement", "to see eye to eye", "to agree on"], hint: "\"kon-kor-DAH-reh\" — concordare con qualcuno = to agree with someone; concordare qualcosa = to agree ON something (a date, a price). Formal: in speech, sono d'accordo." },
        { id: "it-u51l2-appoggiare", type: "vocab", front: "appoggiare", reading: "appoggiare", meaning: "to support", example: { jp: "Appoggio il tuo progetto perché è utile a tutta la città.", en: "I support your project because it's useful to the whole city." }, drill: { jp: "Non posso appoggiare questo governo", en: "I can't support this government" }, accept: ["to back", "to stand behind", "to side with", "to lean"], hint: "\"ap-poj-JAH-reh\" — hold pp and gg. Literally to lean something on: appoggiare la bici al muro. Leaning on someone → backing them." },
        { id: "it-u51l2-esatto", type: "vocab", front: "esatto", reading: "esatto", meaning: "exactly right", example: { jp: "La tua risposta è esatta, quindi hai vinto.", en: "Your answer is right, so you've won." }, drill: { jp: "Il conto non è esatto", en: "The bill isn't right" }, accept: ["exact", "correct", "precise", "spot on"], hint: "\"eh-ZAHT-toh\" — single s between vowels is a z sound. On its own, Esatto! = Exactly! — the commonest way to agree in speech." },
        { id: "it-u51l2-senzaltro", type: "vocab", front: "senz'altro", reading: "senzaltro", meaning: "definitely", example: { jp: "Verrò senz'altro alla tua festa, anche se arriverò tardi.", en: "I'll definitely come to your party, even if I'll arrive late." }, drill: { jp: "Domani chiamo senz'altro Giulia", en: "Tomorrow I'll definitely call Giulia" }, accept: ["certainly", "without fail", "for sure", "of course"], hint: "\"sen-TSAHL-troh\" — senza + altro, the a dropped: \"without anything else\". A warm, firm yes: Vieni? — Senz'altro!" },
        { id: "it-u51l2-ovvio", type: "vocab", front: "ovvio", reading: "ovvio", meaning: "obvious", example: { jp: "È ovvio che Marco ha ragione, ma nessuno vuole ammetterlo.", en: "It's obvious that Marco is right, but nobody wants to admit it." }, drill: { jp: "Il problema è ovvio", en: "The problem is obvious" }, accept: ["clear", "plain", "self-evident", "apparent"], hint: "\"OV-vyoh\" — hold the vv. Ovviamente = obviously. È ovvio che usually takes the indicative in speech; formal writing also uses the congiuntivo." },
      ],
    },
    {
      id: "it-u51l3",
      unit: 51,
      lesson: 3,
      title: "Non la penso così",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Disagree with a proposal without giving offence — raise an objection, contradict politely, say what you would reject.",
      items: [
        { id: "it-u51l3-contraddire", type: "vocab", front: "contraddire", reading: "contraddire", meaning: "to contradict", example: { jp: "Non voglio contraddirti, ma secondo me i numeri dicono un'altra cosa.", en: "I don't want to contradict you, but in my opinion the numbers say something else." }, drill: { jp: "Non mi piace contraddire mio padre", en: "I don't like contradicting my father" }, accept: ["to gainsay", "to argue against", "to go against", "to say the opposite"], hint: "\"kon-trad-DEE-reh\" — conjugates like dire: contraddico, contraddici, ha contraddetto. Contraddirsi = to contradict yourself." },
        { id: "it-u51l3-obiettare", type: "vocab", front: "obiettare", reading: "obiettare", meaning: "to raise an objection", example: { jp: "Se nessuno ha niente da obiettare, allora cominciamo la riunione.", en: "If nobody has any objection, then let's start the meeting." }, drill: { jp: "Vorrei obiettare su un punto", en: "I'd like to object on one point" }, accept: ["to object", "to raise objections", "to take exception", "to counter"], hint: "\"oh-byet-TAH-reh\" — the i is a y glide. Niente da obiettare = no objection. The noun is l'obiezione." },
        { id: "it-u51l3-criticare", type: "vocab", front: "criticare", reading: "criticare", meaning: "to criticise", example: { jp: "È facile criticare il governo, ma è difficile fare meglio.", en: "It's easy to criticise the government, but it's hard to do better." }, drill: { jp: "Non è giusto criticare i colleghi", en: "It isn't fair to criticise your colleagues" }, accept: ["to criticize", "to find fault", "to censure", "to knock"], hint: "\"kree-tee-KAH-reh\" — stress on KAH. An h keeps the c hard before i: critichi. La critica = criticism." },
        { id: "it-u51l3-negare", type: "vocab", front: "negare", reading: "negare", meaning: "to deny", example: { jp: "Non posso negare che il progetto abbia dei problemi, però funziona.", en: "I can't deny that the project has some problems, but it works." }, drill: { jp: "Lui continua a negare tutto", en: "He keeps denying everything" }, accept: ["to dispute", "to disavow", "to say it isn't so", "to refuse"], hint: "\"neh-GAH-reh\" — hard g: neghi, neghiamo (the h keeps it hard). Negare che + congiuntivo: nego che sia vero." },
        { id: "it-u51l3-respingere", type: "vocab", front: "respingere", reading: "respingere", meaning: "to reject", example: { jp: "Il comune ha respinto la nostra richiesta, quindi dobbiamo cambiare il progetto.", en: "The council rejected our request, so we have to change the project." }, drill: { jp: "Il sindaco può respingere la richiesta", en: "The mayor can reject the request" }, accept: ["to turn down", "to dismiss", "to push back", "to rebuff"], hint: "\"res-PEEN-jeh-reh\" — stress on PEEN. Irregular past: ho respinto. Literally to push back (spingere, u46)." },
        { id: "it-u51l3-ildibattito", type: "vocab", front: "il dibattito", reading: "ildibattito", meaning: "debate", example: { jp: "Il dibattito è stato lungo, eppure nessuno ha cambiato opinione.", en: "The debate was long, and yet nobody changed their mind." }, drill: { jp: "Il dibattito di stasera è importante", en: "Tonight's debate is important" }, accept: ["discussion", "argument", "dispute", "exchange of views"], hint: "\"dee-BAHT-tee-toh\" — stress on BAHT, hold the tt. Masculine. Un dibattito televisivo = a TV debate." },
      ],
    },
    {
      id: "it-u51l4",
      unit: 51,
      lesson: 4,
      title: "Ragione e torto",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Admit when you are wrong, insist when you are right, and talk your way to a compromise.",
      items: [
        { id: "it-u51l4-averetorto", type: "vocab", front: "avere torto", reading: "averetorto", meaning: "to be wrong", example: { jp: "Se pensi che io abbia torto, dimmi perché.", en: "If you think I'm wrong, tell me why." }, drill: { jp: "Non mi piace avere torto", en: "I don't like being wrong" }, accept: ["to be mistaken", "to be in the wrong", "to be incorrect", "to be off base"], hint: "\"ah-VEH-reh TOR-toh\" — with avere, not essere: ho torto, hai torto. The opposite of avere ragione (hai ragione, u44)." },
        { id: "it-u51l4-persuadere", type: "vocab", front: "persuadere", reading: "persuadere", meaning: "to persuade", example: { jp: "Ho cercato di persuaderlo, ma lui non mi ha ascoltato.", en: "I tried to persuade him, but he didn't listen to me." }, drill: { jp: "Voglio persuadere mia madre a venire", en: "I want to persuade my mother to come" }, accept: ["to talk into", "to win over", "to coax", "to sway"], hint: "\"per-swah-DEH-reh\" — stress on DEH. Past: ho persuaso. A little more literary than convincere, the everyday word." },
        { id: "it-u51l4-laconvinzione", type: "vocab", front: "la convinzione", reading: "laconvinzione", meaning: "conviction", example: { jp: "Parla con convinzione, però le sue parole non mi convincono.", en: "He speaks with conviction, but his words don't convince me." }, drill: { jp: "La convinzione di Paolo è forte", en: "Paolo's conviction is strong" }, accept: ["firm belief", "certainty", "persuasion", "confidence"], hint: "\"kon-veen-TSYOH-neh\" — z is ts. Feminine, like every -zione noun. From convincere (u47)." },
        { id: "it-u51l4-insistere", type: "vocab", front: "insistere", reading: "insistere", meaning: "to insist", example: { jp: "Se insisti così tanto, allora vengo anch'io.", en: "If you insist so much, then I'll come too." }, drill: { jp: "Non devi insistere con lei", en: "You mustn't push her" }, accept: ["to persist", "to keep on", "to press", "to be adamant"], hint: "\"een-SEES-teh-reh\" — stress on SEES. Past ho insistito. Insistere su qualcosa = to insist on something; insistere a fare = to keep on doing." },
        { id: "it-u51l4-ammettere", type: "vocab", front: "ammettere", reading: "ammettere", meaning: "to admit", example: { jp: "Devo ammettere che avevi ragione, anche se mi costa dirlo.", en: "I have to admit you were right, even though it costs me to say it." }, drill: { jp: "È difficile ammettere un errore", en: "It's hard to admit a mistake" }, accept: ["to acknowledge", "to concede", "to confess", "to own up"], hint: "\"am-MET-teh-reh\" — hold mm and tt. Past ho ammesso. Also to let in: essere ammesso all'università." },
        { id: "it-u51l4-ilcompromesso", type: "vocab", front: "il compromesso", reading: "ilcompromesso", meaning: "compromise", example: { jp: "Abbiamo trovato un compromesso, così tutti sono contenti.", en: "We found a compromise, so everyone is happy." }, drill: { jp: "Il compromesso è necessario", en: "Compromise is necessary" }, accept: ["middle ground", "deal", "trade-off", "settlement"], hint: "\"kom-pro-MES-soh\" — masculine, hold the ss. Scendere a compromessi = to make compromises (literally to come down to them)." },
      ],
    },
  ],
};

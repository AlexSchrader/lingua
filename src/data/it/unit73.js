// IT Unit 73 — Registro 2 — ammorbidire (slot: register) — B1
// Softening and formality. Polite requests (gentilmente, se non Le dispiace,
// sarebbe così gentile da…), softeners that blunt a statement (mi chiedevo se,
// diciamo, se non sbaglio), the formal-register verbs of offices and forms
// (recarsi, effettuare, usufruire…) and the vocabulary of courtesy. Builds on
// u72's Lei register (capital Le / La in formal text). per caso is A2 (u49) and
// not carded again; the condizionale used in requests is A2 Grammar 5.
export const IT_UNIT73 = {
  id: "it-u73",
  lang: "it",
  title: "Registro 2 — ammorbidire",
  order: 73,
  stage: "b1",
  lessons: [
    // Lesson 1: asking politely — adverbs and formulas that wrap a request.
    {
      id: "it-u73l1",
      unit: 73,
      lesson: 1,
      title: "Chiedere con garbo",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Ask a stranger or an office for something politely — if possible, if you don't mind, would you be so kind as to — instead of a bare command.",
      items: [
        { id: "it-u73l1-gentilmente", type: "vocab", front: "gentilmente", reading: "gentilmente", meaning: "kindly", example: { jp: "Le chiedo gentilmente di spegnere il cellulare, perché lo spettacolo sta per cominciare.", en: "I kindly ask you to turn off your phone, because the show is about to start." }, drill: { jp: "Può gentilmente chiudere la porta", en: "Could you kindly close the door" }, accept: ["politely", "nicely", "graciously", "please"], hint: "\"jen-teel-MEN-teh\" — gentile drops its e before -mente. Può gentilmente…? turns an order into a polite request." },
        { id: "it-u73l1-cortesemente", type: "vocab", front: "cortesemente", reading: "cortesemente", meaning: "courteously", example: { jp: "Il cameriere ci ha risposto cortesemente, anche se il ristorante era pieno.", en: "The waiter answered us courteously, even though the restaurant was full." }, drill: { jp: "Le chiedo cortesemente di aspettare", en: "I courteously ask you to wait" }, accept: ["with courtesy", "civilly", "respectfully", "in a polite way"], hint: "\"kor-teh-zeh-MEN-teh\" — from cortese (polite) + -mente. A notch more formal than gentilmente: notices and official letters love it." },
        { id: "it-u73l1-sepossibile", type: "vocab", front: "se possibile", reading: "sepossibile", meaning: "if possible", example: { jp: "Vorrei un tavolo vicino alla finestra, se possibile, perché mio padre ha sempre caldo.", en: "I'd like a table near the window, if possible, because my father always feels hot." }, drill: { jp: "Vorrei partire presto se possibile", en: "I'd like to leave early if possible" }, accept: ["if you can", "where possible", "if it's possible", "if at all possible"], hint: "\"seh pos-SEE-bee-leh\" — short for se è possibile; no verb needed. Tacked onto a request it takes away the pressure." },
        { id: "it-u73l1-senonledispiace", type: "vocab", front: "se non Le dispiace", reading: "senonledispiace", meaning: "if you don't mind", example: { jp: "Se non Le dispiace, apro la finestra, perché qui fa molto caldo.", en: "If you don't mind, I'll open the window, because it's very hot in here." }, drill: { jp: "Mi siedo qui se non Le dispiace", en: "I'll sit here if you don't mind" }, accept: ["if you don't object", "if that's all right", "if it's ok with you", "if you wouldn't mind"], hint: "\"seh non leh dee-SPYAH-cheh\" — Le is formal \"to you\", capital in writing. To a friend: se non ti dispiace. Same verb as mi dispiace (I'm sorry)." },
        { id: "it-u73l1-volevochiedere", type: "vocab", front: "volevo chiedere", reading: "volevochiedere", meaning: "I wanted to ask", example: { jp: "Scusi, volevo chiedere se il museo è aperto anche la domenica.", en: "Excuse me, I wanted to ask if the museum is open on Sundays too." }, drill: { jp: "Volevo chiedere una cosa al medico", en: "I wanted to ask the doctor something" }, accept: ["i'd like to ask", "i was going to ask", "may i ask", "i meant to ask"], hint: "\"vo-LEH-vo KYEH-deh-reh\" — the imperfetto softens: volevo (I wanted) is gentler than voglio (I want). The standard way to open a question at a counter." },
        { id: "it-u73l1-sarebbecosigentileda", type: "vocab", front: "sarebbe così gentile da", reading: "sarebbecosigentileda", meaning: "would you be so kind as to", example: { jp: "Sarebbe così gentile da aiutarmi con la valigia, visto che è molto pesante?", en: "Would you be so kind as to help me with the suitcase, since it's very heavy?" }, drill: { jp: "Sarebbe così gentile da aspettare qui", en: "Would you be so kind as to wait here" }, accept: ["would you be so kind", "could you kindly", "would you mind", "would you please"], hint: "\"sa-REB-beh ko-ZEE jen-TEE-leh da\" — condizionale of essere + da + infinitive. Lei form; to a friend: saresti così gentile da…? The politest request there is." },
      ],
    },
    // Lesson 2: softeners — words that blunt a statement or a question.
    {
      id: "it-u73l2",
      unit: 73,
      lesson: 2,
      title: "Ammorbidire",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Soften what you say so it doesn't sound blunt — I was wondering if, let's say, if I'm not mistaken, so to speak — and offer a fallback plan.",
      items: [
        { id: "it-u73l2-michiedevose", type: "vocab", front: "mi chiedevo se", reading: "michiedevose", meaning: "I was wondering if", example: { jp: "Mi chiedevo se potesse spostare la riunione, perché giovedì sono fuori città.", en: "I was wondering if you could move the meeting, because on Thursday I'm out of town." }, drill: { jp: "Mi chiedevo se fosse libero stasera", en: "I was wondering if you were free tonight" }, accept: ["i wondered if", "i was wondering whether", "i wonder if", "i was asking myself if"], hint: "\"mee kyeh-DEH-vo seh\" — chiedersi = to ask oneself, to wonder. The congiuntivo usually follows: mi chiedevo se potesse… (Lei) / se potessi… (tu)." },
        { id: "it-u73l2-eventualmente", type: "vocab", front: "eventualmente", reading: "eventualmente", meaning: "if need be", example: { jp: "Eventualmente possiamo prendere un taxi, se l'autobus non arriva.", en: "If need be we can take a taxi, if the bus doesn't come." }, drill: { jp: "Eventualmente La chiamo domani", en: "If necessary I'll call you tomorrow" }, accept: ["if necessary", "possibly", "should the need arise", "if it comes to that"], hint: "\"eh-ven-twal-MEN-teh\" — FALSE FRIEND: it never means \"eventually\" (that is alla fine or prima o poi). It offers a fallback: eventualmente… = if it turns out to be needed." },
        { id: "it-u73l2-unpo", type: "vocab", front: "un po'", reading: "unpo", meaning: "a bit", example: { jp: "Sono un po' stanco, quindi stasera preferisco restare a casa.", en: "I'm a bit tired, so tonight I'd rather stay home." }, drill: { jp: "Il caffè è un po' amaro", en: "The coffee is a bit bitter" }, accept: ["a little", "slightly", "somewhat", "a little bit"], hint: "\"oon POH\" — un poco cut short, and the apostrophe marks the cut (never po or pò). Un po' di + noun = some: un po' di pane. It softens a complaint: è un po' caro." },
        { id: "it-u73l2-diciamo", type: "vocab", front: "diciamo", reading: "diciamo", meaning: "let's say", example: { jp: "Il ristorante non è, diciamo, il migliore della città, però costa poco.", en: "The restaurant isn't, let's say, the best in town, but it's cheap." }, drill: { jp: "Diciamo che non è facile", en: "Let's say it isn't easy" }, accept: ["let's just say", "shall we say", "we could say", "say"], hint: "\"dee-CHAH-mo\" — noi form of dire. Dropped mid-sentence it waters down a criticism; diciamo che… = let's put it this way…" },
        { id: "it-u73l2-senonsbaglio", type: "vocab", front: "se non sbaglio", reading: "senonsbaglio", meaning: "if I'm not mistaken", example: { jp: "Se non sbaglio, il treno parte alle otto, quindi abbiamo ancora tempo.", en: "If I'm not mistaken, the train leaves at eight, so we still have time." }, drill: { jp: "Lei è il nuovo medico se non sbaglio", en: "You're the new doctor if I'm not mistaken" }, accept: ["if i'm not wrong", "unless i'm mistaken", "if i'm right", "if i remember rightly"], hint: "\"seh non ZBAH-lyo\" — from sbagliare (u47). It turns a flat fact into a polite check, so the other person can correct you without embarrassment." },
        { id: "it-u73l2-percosidire", type: "vocab", front: "per così dire", reading: "percosidire", meaning: "so to speak", example: { jp: "Marco è, per così dire, un artista, anche se lavora in banca.", en: "Marco is, so to speak, an artist, even though he works in a bank." }, drill: { jp: "È una vacanza per così dire", en: "It's a holiday so to speak" }, accept: ["as it were", "in a manner of speaking", "so to say", "you might say"], hint: "\"per ko-ZEE DEE-reh\" — \"to say it like that\". It flags a word as not quite the right one, often with a smile." },
      ],
    },
    // Lesson 3: formal-register verbs — the ones in notices, forms and emails.
    {
      id: "it-u73l3",
      unit: 73,
      lesson: 3,
      title: "Il registro formale",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Understand and follow an official notice or a form — go to the counter, make a transfer, provide a document, apply for a passport.",
      items: [
        { id: "it-u73l3-recarsi", type: "vocab", front: "recarsi", reading: "recarsi", meaning: "to make one's way", example: { jp: "I clienti devono recarsi allo sportello tre, dove un impiegato controlla i documenti.", en: "Customers must go to counter three, where a clerk checks the documents." }, drill: { jp: "Il turista deve recarsi in ufficio", en: "The tourist must go to the office" }, accept: ["to go", "to proceed", "to head", "to betake oneself"], hint: "\"reh-KAR-see\" — formal andare, reflexive: mi reco, si reca. Notices and letters say it; in conversation you say andare." },
        { id: "it-u73l3-effettuare", type: "vocab", front: "effettuare", reading: "effettuare", meaning: "to carry out", example: { jp: "Per effettuare un bonifico bisogna compilare questo modulo e portarlo allo sportello.", en: "To make a transfer you have to fill in this form and take it to the counter." }, drill: { jp: "Bisogna effettuare il bonifico entro venerdì", en: "The transfer must be made by Friday" }, accept: ["to make", "to perform", "to execute", "to effect"], hint: "\"ef-fet-too-AH-reh\" — held ff and tt. Formal fare: effettuare un pagamento, una prenotazione, un controllo." },
        { id: "it-u73l3-fornire", type: "vocab", front: "fornire", reading: "fornire", meaning: "to provide", example: { jp: "L'azienda deve fornire il computer ai dipendenti, perché il lavoro si fa da casa.", en: "The company has to provide the computer to employees, because the work is done from home." }, drill: { jp: "Deve fornire il codice fiscale", en: "You must provide your tax code" }, accept: ["to supply", "to furnish", "to give", "to deliver"], hint: "\"for-NEE-reh\" — an -isc- verb: fornisco, fornisce. Fornire qualcosa a qualcuno = provide something to someone." },
        { id: "it-u73l3-richiedere", type: "vocab", front: "richiedere", reading: "richiedere", meaning: "to apply for", example: { jp: "Per richiedere il passaporto bisogna prendere un appuntamento, e ci vogliono alcune settimane.", en: "To apply for a passport you need to book an appointment, and it takes a few weeks." }, drill: { jp: "Devo richiedere un nuovo passaporto", en: "I need to apply for a new passport" }, accept: ["to request", "to ask for", "to apply", "to require"], hint: "\"ree-kyeh-DEH-reh\" — chiedere + ri-, and conjugated the same: richiesto. Also \"to require\": il lavoro richiede tempo. la richiesta (u41) is its noun." },
        { id: "it-u73l3-usufruire", type: "vocab", front: "usufruire", reading: "usufruire", meaning: "to make use of", example: { jp: "Gli studenti possono usufruire dello sconto, purché abbiano un documento.", en: "Students can take advantage of the discount, provided they have an ID." }, drill: { jp: "I clienti possono usufruire del parcheggio", en: "Customers can use the car park" }, accept: ["to benefit from", "to take advantage of", "to enjoy", "to avail oneself of"], hint: "\"oo-zoo-froo-EE-reh\" — always with di: usufruire di un servizio. An -isc- verb: usufruisco. Pure bureaucratic register." },
        { id: "it-u73l3-provvedere", type: "vocab", front: "provvedere", reading: "provvedere", meaning: "to see to", example: { jp: "Se il riscaldamento non funziona, deve provvedere il proprietario.", en: "If the heating doesn't work, the landlord has to see to it." }, drill: { jp: "Ci deve provvedere il comune", en: "The council has to see to it" }, accept: ["to take care of", "to provide for", "to look after it", "to arrange"], hint: "\"prov-veh-DEH-reh\" — held vv; conjugates like vedere. Provvedere a qualcosa = see to something; ci provvedo io = I'll see to it." },
      ],
    },
    // Lesson 4: the vocabulary of courtesy — adjectives and abstract nouns.
    {
      id: "it-u73l4",
      unit: 73,
      lesson: 4,
      title: "Gentilezza",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Thank someone formally for their help and their time, say you would appreciate a reply, and ask whether a person or a place is available.",
      items: [
        { id: "it-u73l4-grato", type: "vocab", front: "grato", reading: "grato", meaning: "grateful", example: { jp: "Le sono molto grato, perché senza di Lei non avrei mai trovato casa.", en: "I'm very grateful to you, because without you I'd never have found a home." }, drill: { jp: "Il nonno è molto grato", en: "Grandad is very grateful" }, accept: ["thankful", "obliged", "appreciative", "indebted"], hint: "\"GRA-toh\" — essere grato a qualcuno = be grateful to someone; feminine grata. More formal than grazie: Le sarei grato se… = I would be grateful if…" },
        { id: "it-u73l4-gradire", type: "vocab", front: "gradire", reading: "gradire", meaning: "to appreciate", example: { jp: "Gradirei una risposta entro venerdì, visto che la scadenza è lunedì.", en: "I would appreciate a reply by Friday, since the deadline is Monday." }, drill: { jp: "Il cliente sembra gradire il vino", en: "The customer seems to like the wine" }, accept: ["to welcome", "to enjoy", "to like", "to be pleased with"], hint: "\"gra-DEE-reh\" — an -isc- verb: gradisco. Gradisce un caffè? = would you like a coffee? (Lei). Gradirei… = I would appreciate…" },
        { id: "it-u73l4-lacortesia", type: "vocab", front: "la cortesia", reading: "lacortesia", meaning: "courtesy", example: { jp: "La cortesia del cameriere ci è piaciuta molto, quindi gli abbiamo lasciato la mancia.", en: "We really liked the waiter's courtesy, so we left him a tip." }, drill: { jp: "La cortesia non costa niente", en: "Courtesy costs nothing" }, accept: ["politeness", "good manners", "civility", "favour", "favor"], hint: "\"kor-teh-ZEE-a\" — stress on ZEE. Per cortesia = please (a formal per favore); mi fa una cortesia? = could you do me a favour?" },
        { id: "it-u73l4-disponibile", type: "vocab", front: "disponibile", reading: "disponibile", meaning: "available", example: { jp: "Il medico non è disponibile oggi, ma può riceverLa domani mattina.", en: "The doctor isn't available today, but he can see you tomorrow morning." }, drill: { jp: "Il posto è ancora disponibile", en: "The seat is still available" }, accept: ["free", "on hand", "obtainable", "willing to help"], hint: "\"dee-spo-NEE-bee-leh\" — one form for both genders. Of a person it also means helpful, willing: è una persona molto disponibile." },
        { id: "it-u73l4-ladisponibilita", type: "vocab", front: "la disponibilità", reading: "ladisponibilita", meaning: "willingness", example: { jp: "La disponibilità del medico è stata enorme, visto che ci ha ricevuto anche di domenica.", en: "The doctor's helpfulness was enormous, since he saw us even on a Sunday." }, drill: { jp: "Grazie per la disponibilità signora", en: "Thank you for your help madam" }, accept: ["helpfulness", "readiness", "availability", "readiness to help"], hint: "\"dee-spo-nee-bee-lee-TAH\" — stress on the accented end; never changes in the plural. Grazie per la disponibilità closes almost every formal email." },
        { id: "it-u73l4-ilgarbo", type: "vocab", front: "il garbo", reading: "ilgarbo", meaning: "tact", example: { jp: "Le ha detto di no con garbo, quindi nessuno si è arrabbiato.", en: "He told her no tactfully, so nobody got angry." }, drill: { jp: "Il garbo di Marco piace a tutti", en: "Everyone likes Marco's tact" }, accept: ["grace", "politeness", "finesse", "good grace"], hint: "\"GAR-boh\" — con garbo (no article) = tactfully, gracefully. The opposite is sgarbato, rude." },
      ],
    },
  ],
};

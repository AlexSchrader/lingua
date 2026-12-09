// IT Unit 72 — Registro 1 — tu o Lei? (slot: register) — B1
// Formal address made explicit. A1 taught scusi / per favore / grazie / prego /
// arrivederci as plain formulas (u2); this unit teaches choosing tu or Lei, the
// formal letter and email (Egregio…, Gentile Signora…, distinti saluti), formal
// thanks and apology, and the phone and the counter. Every formal example uses
// Lei + 3rd-person verb, with Lei / La / Le / Sua capitalised as in a letter;
// each hint gives the tu form to contrast. Softeners and formal-register verbs
// are u73.
// FREE: Rossi, Bianchi
export const IT_UNIT72 = {
  id: "it-u72",
  lang: "it",
  title: "Registro 1 — tu o Lei?",
  order: 72,
  stage: "b1",
  lessons: [
    // Lesson 1: choosing the address form, and the formulas of a formal meeting.
    {
      id: "it-u72l1",
      unit: 72,
      lesson: 1,
      title: "Tu o Lei?",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Choose between tu and Lei with someone new, meet them formally, offer them a seat and say goodbye in the formal register.",
      items: [
        { id: "it-u72l1-daredeltu", type: "vocab", front: "dare del tu", reading: "daredeltu", meaning: "to be on first-name terms", example: { jp: "Puoi dare del tu al capo, perché in questo ufficio siamo tutti giovani.", en: "You can call the boss tu, because in this office we're all young." }, drill: { jp: "Qui puoi dare del tu a tutti", en: "Here you can use tu with everyone" }, accept: ["to use tu", "to address informally", "to use the informal you", "to be on informal terms"], hint: "\"DA-reh del TOO\" — literally \"to give of the tu\". Ci diamo del tu? = shall we drop the formalities? Between young people and colleagues it is the default." },
        { id: "it-u72l1-daredellei", type: "vocab", front: "dare del Lei", reading: "daredellei", meaning: "to address formally", example: { jp: "Con i clienti bisogna dare del Lei, anche quando sono più giovani di te.", en: "With clients you have to use Lei, even when they're younger than you." }, drill: { jp: "Devo dare del Lei al capo", en: "I have to use Lei with the boss" }, accept: ["to use Lei", "to use the formal you", "to be on formal terms", "to speak formally"], hint: "\"DA-reh del LAY\" — Lei is the 3rd-person \"she\" used as a polite \"you\", so its verb is 3rd person: Lei è (you are), not tu sei. Strangers, shops, offices, older people." },
        { id: "it-u72l1-piacere", type: "vocab", front: "piacere", reading: "piacere", meaning: "pleased to meet you", example: { jp: "Piacere, io sono Giulia, e Lei è il nuovo ingegnere, vero?", en: "Pleased to meet you, I'm Giulia, and you're the new engineer, right?" }, drill: { jp: "Piacere io sono Marco", en: "Nice to meet you I'm Marco" }, accept: ["nice to meet you", "pleasure", "how do you do", "delighted"], hint: "\"pya-CHEH-reh\" — said with a handshake, to tu and Lei alike. The reply is Piacere mio (the pleasure is mine). It is also the verb behind mi piace." },
        { id: "it-u72l1-arrivederla", type: "vocab", front: "ArrivederLa", reading: "arrivederla", meaning: "goodbye to you (formal)", example: { jp: "ArrivederLa, signor Rossi, e grazie per la pazienza.", en: "Goodbye, Mr Rossi, and thank you for being so patient." }, drill: { jp: "ArrivederLa e grazie di tutto", en: "Goodbye and thanks for everything" }, accept: ["goodbye", "farewell", "goodbye sir", "goodbye madam"], hint: "\"ar-ree-veh-DER-la\" — arrivederci with the polite La glued on, capital L in writing. To one person you address as Lei; arrivederci works with anyone." },
        { id: "it-u72l1-siaccomodi", type: "vocab", front: "si accomodi", reading: "siaccomodi", meaning: "please take a seat", example: { jp: "Si accomodi pure, perché il medico arriva fra poco.", en: "Do take a seat, because the doctor will be here shortly." }, drill: { jp: "Prego si accomodi qui", en: "Please take a seat here" }, accept: ["take a seat", "please sit down", "make yourself comfortable", "come in"], hint: "\"see ak-KOH-mo-dee\" — stress on KOH. Formal imperative of accomodarsi; to a friend it is accomodati. Said at a door it means \"come in\", at a desk \"sit down\"." },
        { id: "it-u72l1-leiemoltogentile", type: "vocab", front: "Lei è molto gentile", reading: "leiemoltogentile", meaning: "that's very kind of you", example: { jp: "Lei è molto gentile, ma non posso accettare il regalo.", en: "That's very kind of you, but I can't accept the present." }, drill: { jp: "Grazie signora Lei è molto gentile", en: "Thank you madam you're very kind" }, accept: ["you're very kind", "how kind of you", "you are very kind", "very kind of you"], hint: "\"LAY EH MOL-toh jen-TEE-leh\" — è, not sei: Lei takes the 3rd person. To a friend: sei molto gentile." },
      ],
    },
    // Lesson 2: the formal letter / email — opening, attaching, closing.
    {
      id: "it-u72l2",
      unit: 72,
      lesson: 2,
      title: "Una mail formale",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Write a formal email to an office or a stranger — open it properly, say what is attached, and close with the right formula.",
      items: [
        { id: "it-u72l2-egregio", type: "vocab", front: "egregio", reading: "egregio", meaning: "esteemed", example: { jp: "Egregio avvocato, Le scrivo perché vorrei un appuntamento la prossima settimana.", en: "Dear Sir, I'm writing because I'd like an appointment next week." }, drill: { jp: "Egregio signor Rossi Le mando il contratto", en: "Dear Mr Rossi I'm sending you the contract" }, accept: ["dear sir", "distinguished", "respected", "honourable", "honorable"], hint: "\"eh-GREH-jo\" — the most formal opening of a letter, usually to a man with a title: Egregio avvocato. To a woman: Gentile Signora. Feminine egregia is rarer." },
        { id: "it-u72l2-gentilesignora", type: "vocab", front: "Gentile Signora", reading: "gentilesignora", meaning: "Dear Madam", example: { jp: "Gentile Signora Bianchi, Le scrivo perché il Suo pacco è arrivato in ufficio.", en: "Dear Mrs Bianchi, I'm writing because your parcel has arrived at the office." }, drill: { jp: "Gentile Signora La ringrazio molto", en: "Dear Madam thank you very much" }, accept: ["dear mrs", "dear ma'am", "dear lady", "madam"], hint: "\"jen-TEE-leh see-NYO-ra\" — the standard polite opening, capital S in a letter. Gentile Signore for a man; Gentili Signori for several. Caro / Cara is for people you know." },
        { id: "it-u72l2-cordialisaluti", type: "vocab", front: "cordiali saluti", reading: "cordialisaluti", meaning: "kind regards", example: { jp: "La ringrazio per la risposta e Le mando cordiali saluti.", en: "Thank you for your reply, and kind regards." }, drill: { jp: "Cordiali saluti anche a Suo marito", en: "Kind regards to your husband too" }, accept: ["best regards", "warm regards", "regards", "best wishes"], hint: "\"kor-DYAH-lee sa-LOO-tee\" — the everyday formal sign-off: polite but warm. To a friend: un abbraccio or a presto." },
        { id: "it-u72l2-distintisaluti", type: "vocab", front: "distinti saluti", reading: "distintisaluti", meaning: "yours faithfully", example: { jp: "Distinti saluti è più freddo di cordiali saluti, quindi lo uso solo con gli uffici.", en: "Distinti saluti is colder than cordiali saluti, so I only use it with offices." }, drill: { jp: "Chiudo la lettera con distinti saluti", en: "I close the letter with yours faithfully" }, accept: ["yours sincerely", "respectfully yours", "yours truly", "with respect"], hint: "\"dee-STEEN-tee sa-LOO-tee\" — \"distinguished greetings\". The coolest, most official close: banks, offices, a complaint. Never to anyone you know." },
        { id: "it-u72l2-inallegato", type: "vocab", front: "in allegato", reading: "inallegato", meaning: "please find attached", example: { jp: "Le mando in allegato il modulo, così può controllare se è tutto giusto.", en: "I'm sending you the form attached, so you can check that everything is right." }, drill: { jp: "In allegato trova la fattura", en: "Please find the invoice attached" }, accept: ["attached", "as an attachment", "enclosed", "herewith"], hint: "\"een al-leh-GAH-toh\" — l'allegato is the attachment itself. In allegato trova… = attached you will find… (trova, not trovi: Lei)." },
        { id: "it-u72l2-restoinattesa", type: "vocab", front: "resto in attesa", reading: "restoinattesa", meaning: "I look forward to hearing from you", example: { jp: "Resto in attesa di una Sua risposta e La ringrazio fin d'ora.", en: "I look forward to your reply, and thank you in advance." }, drill: { jp: "Resto in attesa di notizie", en: "I await news" }, accept: ["i await your reply", "looking forward to your reply", "awaiting your reply", "i look forward to your answer"], hint: "\"RES-toh een at-TEH-za\" — \"I remain in waiting\". Add di + what you are waiting for: resto in attesa di una Sua risposta. Sua with a capital S: your (formal)." },
      ],
    },
    // Lesson 3: formal thanks and apology, and their everyday answers.
    {
      id: "it-u72l3",
      unit: 72,
      lesson: 3,
      title: "La ringrazio",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Thank and apologise to a stranger or a client in the formal register, offer them your help, and accept their thanks gracefully.",
      items: [
        { id: "it-u72l3-laringrazio", type: "vocab", front: "La ringrazio", reading: "laringrazio", meaning: "I thank you", example: { jp: "La ringrazio per la pazienza, perché so che ha aspettato molto.", en: "Thank you for your patience, because I know you've waited a long time." }, drill: { jp: "La ringrazio per la risposta", en: "Thank you for the answer" }, accept: ["thank you", "thanks", "many thanks", "i'm grateful"], hint: "\"la reen-GRAHT-tsyo\" — La is formal \"you\" (capital in writing) as the object of ringraziare. To a friend: ti ringrazio. Add per + what: La ringrazio per l'aiuto." },
        { id: "it-u72l3-lechiedoscusa", type: "vocab", front: "Le chiedo scusa", reading: "lechiedoscusa", meaning: "I apologise", example: { jp: "Le chiedo scusa per il ritardo, ma c'era un guasto sulla linea.", en: "I apologise for the delay, but there was a fault on the line." }, drill: { jp: "Le chiedo scusa per l'errore", en: "I apologise for the mistake" }, accept: ["i'm sorry", "i beg your pardon", "please forgive me", "my apologies", "I apologize"], hint: "\"leh KYEH-doh SKOO-za\" — \"I ask you (for) pardon\": Le is formal \"to you\". To a friend: ti chiedo scusa. Stronger than scusi, which is just \"excuse me\"." },
        { id: "it-u72l3-asuadisposizione", type: "vocab", front: "a Sua disposizione", reading: "asuadisposizione", meaning: "at your service", example: { jp: "Se ha altre domande, sono a Sua disposizione tutto il giorno.", en: "If you have any other questions, I'm at your service all day." }, drill: { jp: "Il nostro ufficio è a Sua disposizione", en: "Our office is at your service" }, accept: ["at your disposal", "available to you", "here to help you", "yours to command"], hint: "\"a SOO-a dee-spo-zee-TSYO-neh\" — Sua with a capital: your (formal). To a friend: a tua disposizione. The close of almost every formal email: resto a Sua disposizione." },
        { id: "it-u72l3-noncedeche", type: "vocab", front: "non c'è di che", reading: "noncediche", meaning: "no need to thank me", example: { jp: "Quando una signora mi ringrazia per la gentilezza, rispondo sempre che non c'è di che.", en: "When a lady thanks me for my kindness, I always answer that it's nothing." }, drill: { jp: "Non c'è di che signora", en: "Don't mention it madam" }, accept: ["don't mention it", "you're welcome", "not at all", "my pleasure"], hint: "\"non cheh dee KEH\" — \"there's nothing to (thank) for\". Works with tu and Lei alike; warmer than prego." },
        { id: "it-u72l3-graziemille", type: "vocab", front: "grazie mille", reading: "graziemille", meaning: "thanks a million", example: { jp: "Grazie mille per il regalo, anche se non dovevi.", en: "Thanks so much for the present, even though you shouldn't have." }, drill: { jp: "Grazie mille per la cena", en: "Thanks a lot for the dinner" }, accept: ["thanks a lot", "many thanks", "thank you so much", "thanks so much"], hint: "\"GRAHT-tsyeh MEEL-leh\" — \"a thousand thanks\". Fine for tu and Lei; the reply is prego or non c'è di che." },
        { id: "it-u72l3-scusiildisturbo", type: "vocab", front: "scusi il disturbo", reading: "scusiildisturbo", meaning: "sorry to bother you", example: { jp: "Scusi il disturbo, ma sa se questo treno si ferma a Bologna?", en: "Sorry to bother you, but do you know if this train stops in Bologna?" }, drill: { jp: "Scusi il disturbo posso entrare", en: "Sorry to bother you may I come in" }, accept: ["sorry to disturb you", "sorry to trouble you", "excuse the interruption", "excuse me for bothering you"], hint: "\"SKOO-zee eel dee-STOOR-boh\" — scusi is the Lei imperative; to a friend: scusa il disturbo. il disturbo = the bother, the trouble." },
      ],
    },
    // Lesson 4: the phone and the counter — the formal formulas staff use.
    {
      id: "it-u72l4",
      unit: 72,
      lesson: 4,
      title: "Al telefono",
      cefr: "B1",
      dominantMode: "recall",
      canDo: "Handle a formal phone call or a shop counter — ask who is speaking, be put on hold and put through, and understand what the assistant asks you.",
      items: [
        { id: "it-u72l4-conchiparlo", type: "vocab", front: "con chi parlo", reading: "conchiparlo", meaning: "who am I speaking to?", example: { jp: "Buongiorno, con chi parlo? Cercavo la signora Bianchi, ma forse ho sbagliato numero.", en: "Good morning, who am I speaking to? I was looking for Mrs Bianchi, but maybe I've dialled the wrong number." }, drill: { jp: "Pronto con chi parlo", en: "Hello who am I speaking to" }, accept: ["who's speaking", "who is this", "who am i talking to", "who's calling"], hint: "\"kon KEE PAR-lo\" — \"with whom do I speak?\". Italians answer the phone with Pronto (literally \"ready\")." },
        { id: "it-u72l4-attendainlinea", type: "vocab", front: "attenda in linea", reading: "attendainlinea", meaning: "please hold", example: { jp: "Attenda in linea, per favore, perché in questo momento tutti i colleghi sono impegnati.", en: "Please hold, because at the moment all our colleagues are busy." }, drill: { jp: "Signora attenda in linea un attimo", en: "Madam please hold for a moment" }, accept: ["hold the line", "stay on the line", "hold on please", "please hold the line"], hint: "\"at-TEN-da een LEE-neh-a\" — attenda is the Lei imperative of attendere (formal \"wait\"); a friend would hear aspetta. The recorded voice of every Italian call centre." },
        { id: "it-u72l4-lepasso", type: "vocab", front: "Le passo", reading: "lepasso", meaning: "I'll put you through", example: { jp: "Le passo subito la signora Bianchi, così può parlare direttamente con lei.", en: "I'll put you straight through to Mrs Bianchi, so you can speak to her directly." }, drill: { jp: "Adesso Le passo il mio collega", en: "Now I'll put you through to my colleague" }, accept: ["i'll transfer you", "i'll connect you", "i'm putting you through", "i'll pass you over"], hint: "\"leh PAS-so\" — \"I pass to you\": Le is formal \"to you\". To a friend: ti passo Marco (I'll hand you over to Marco)." },
        { id: "it-u72l4-unattimo", type: "vocab", front: "un attimo", reading: "unattimo", meaning: "just a moment", example: { jp: "Aspetti un attimo, per favore, perché devo trovare il Suo numero.", en: "Wait a moment, please, because I have to find your number." }, drill: { jp: "Un attimo e arrivo", en: "Just a moment and I'm coming" }, accept: ["one moment", "just a second", "hang on", "wait a moment"], hint: "\"oon AT-tee-mo\" — held tt. l'attimo = an instant. Un attimo! works with tu and Lei; only the verb before it changes: aspetta (tu) / aspetti (Lei)." },
        { id: "it-u72l4-desidera", type: "vocab", front: "desidera", reading: "desidera", meaning: "what would you like?", example: { jp: "Buongiorno signora, cosa desidera? Se vuole, oggi il pesce è freschissimo.", en: "Good morning madam, what would you like? If you want, the fish is very fresh today." }, drill: { jp: "Buongiorno signora che cosa desidera", en: "Good morning madam what would you like" }, accept: ["what can i get you", "can i help you", "what do you need", "what will you have"], hint: "\"deh-ZEE-deh-ra\" — stress on ZEE. desiderare in the Lei form: \"(what) do you wish?\". To a friend: cosa vuoi? The shop assistant's opening line." },
        { id: "it-u72l4-midica", type: "vocab", front: "mi dica", reading: "midica", meaning: "how can I help?", example: { jp: "Mi dica pure, sono qui apposta per aiutarLa.", en: "Go ahead, I'm here precisely to help you." }, drill: { jp: "Sì mi dica pure", en: "Yes go ahead" }, accept: ["tell me", "go ahead", "how can i help you", "what can i do for you"], hint: "\"mee DEE-ka\" — the Lei imperative of dire, \"tell me\". To a friend: dimmi. Clerks and waiters say it to open the conversation." },
      ],
    },
  ],
};

// IT Unit 109 — Registro 3 — la deferenza (slot: register) — B2
// Deference above the everyday formal register: titles (dottore, onorevole, Sua
// Eccellenza), the letter salutations Esimio and Spettabile, deferential requests,
// formal thanks and apologies, and the closings of an official letter. Builds on
// B1 u72/u73 (dare del Lei, egregio, Gentile Signora, cordiali/distinti saluti,
// Le chiedo scusa, resto in attesa). Lei / La / Le / Sua stay capitalised as in a
// letter, also when glued onto an infinitive (esserLe, conoscerLa); capitalised
// fronts keep their capitals in the drill.
// FREE: Rossi, Bianchi
export const IT_UNIT109 = {
  id: "it-u109",
  lang: "it",
  title: "Registro 3 — la deferenza",
  order: 109,
  stage: "b2",
  lessons: [
    // Lesson 1: titles and forms of address in speech and on paper.
    {
      id: "it-u109l1",
      unit: 109,
      lesson: 1,
      title: "Titoli",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Address people by the title Italian expects — a graduate, a lecturer, an MP, an ambassador — and open a letter to an eminent person or to a firm.",
      items: [
        { id: "it-u109l1-ildottore", type: "vocab", front: "il dottore", reading: "ildottore", meaning: "Dr", example: { jp: "In Italia chiunque abbia una laurea può farsi chiamare dottore, anche se non è medico.", en: "In Italy anyone with a degree can be called dottore, even if they aren't a doctor." }, drill: { jp: "Il dottore è in riunione", en: "The doctor is in a meeting" }, accept: ["doctor", "doc", "physician"], hint: "\"dot-TOH-reh\" — before a surname it drops the -e: il dottor Rossi; feminine la dottoressa. In Italy every graduate is dottore, not only physicians." },
        { id: "it-u109l1-ilprofessore", type: "vocab", front: "il professore", reading: "ilprofessore", meaning: "professor", example: { jp: "Il professore ci ha concesso una settimana in più, perché la tesi era molto lunga.", en: "The professor gave us an extra week, because the thesis was very long." }, drill: { jp: "Il professore ha corretto la tesi", en: "The professor has corrected the thesis" }, accept: ["lecturer", "teacher", "prof", "schoolteacher"], hint: "\"pro-fes-SOH-reh\" — drops the -e before a name: il professor Bianchi; feminine la professoressa. Used for secondary-school teachers as well as university staff." },
        { id: "it-u109l1-lonorevole", type: "vocab", front: "l'onorevole", reading: "lonorevole", meaning: "the Honourable", example: { jp: "L'onorevole Rossi ha votato contro la legge, anche se il suo partito era d'accordo.", en: "The Honourable Mr Rossi voted against the law, even though his party agreed with it." }, drill: { jp: "L'onorevole non ha risposto alla domanda", en: "The Honourable member didn't answer the question" }, accept: ["MP", "member of parliament", "deputy", "honorable", "the Honorable"], hint: "\"oh-no-REH-vo-leh\" — the title of a member of parliament, written On. Rossi. Masculine or feminine by the person: un onorevole, un'onorevole." },
        { id: "it-u109l1-suaeccellenza", type: "vocab", front: "Sua Eccellenza", reading: "suaeccellenza", meaning: "Your Excellency", example: { jp: "Sua Eccellenza parlerà per primo, e dopo di lui prenderanno la parola i ministri.", en: "His Excellency will speak first, and after him the ministers will take the floor." }, drill: { jp: "Sua Eccellenza arriverà alle dieci", en: "His Excellency will arrive at ten" }, accept: ["His Excellency", "Her Excellency", "Excellency"], hint: "\"SOO-a ek-chel-LEN-tsa\" — for ambassadors, prefects and bishops, always with capitals. The verb is 3rd person, as with Lei: Sua Eccellenza arriverà." },
        { id: "it-u109l1-esimio", type: "vocab", front: "Esimio", reading: "esimio", meaning: "eminent", example: { jp: "Esimio Professore, Le scrivo perché vorrei chiederLe un'opinione sulla mia tesi.", en: "Dear Professor, I am writing to you because I would like to ask your opinion on my thesis." }, drill: { jp: "Esimio professore Le scrivo da Bologna", en: "Dear Professor I am writing to you from Bologna" }, accept: ["distinguished", "illustrious", "esteemed", "most eminent"], hint: "\"eh-ZEE-mee-oh\" — the most deferential letter opening, a step above Egregio: Esimio Professore. Feminine Esimia. Old-fashioned anywhere outside a letter." },
        { id: "it-u109l1-spettabile", type: "vocab", front: "Spettabile", reading: "spettabile", meaning: "Messrs", example: { jp: "Spettabile Comune, Vi scrivo perché la mia richiesta non ha ancora ricevuto risposta.", en: "To the Town Council: I am writing because my request has not yet received a reply." }, drill: { jp: "Spettabile Comune di Bologna", en: "To the Town Council of Bologna" }, accept: ["Dear Sirs", "to whom it may concern", "respected", "gentlemen"], hint: "\"spet-TAH-bee-leh\" — opens a letter to a firm or an office, never to a person; on envelopes Spett.le. The firm is then addressed as Voi, not Lei." },
      ],
    },
    // Lesson 2: asking with deference.
    {
      id: "it-u109l2",
      unit: 109,
      lesson: 2,
      title: "Chiedere con deferenza",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Make a request to a superior or a stranger in the most deferential register — take the liberty, ask if they'd mind, say you'd be grateful — and offer your help at a counter.",
      items: [
        { id: "it-u109l2-mipermettodi", type: "vocab", front: "mi permetto di", reading: "mipermettodi", meaning: "I take the liberty of", example: { jp: "Mi permetto di scriverLe perché il professor Bianchi mi ha dato il Suo indirizzo.", en: "I take the liberty of writing to you because Professor Bianchi gave me your address." }, drill: { jp: "Mi permetto di ricordarLe la scadenza", en: "May I remind you of the deadline" }, accept: ["may I", "allow me to", "I venture to", "let me"], hint: "\"mee per-MET-toh dee\" — permettersi = to allow oneself. Opens a request you have no right to make: polite, never servile." },
        { id: "it-u109l2-vorrebbegentilmente", type: "vocab", front: "vorrebbe gentilmente", reading: "vorrebbegentilmente", meaning: "would you kindly", example: { jp: "Vorrebbe gentilmente spedirmi il contratto, così lo posso leggere prima della riunione?", en: "Would you kindly send me the contract, so I can read it before the meeting?" }, drill: { jp: "Vorrebbe gentilmente chiudere la porta", en: "Would you kindly close the door" }, accept: ["could you kindly", "would you please", "would you be so good as to", "kindly"], hint: "\"vor-REB-beh jen-teel-MEN-teh\" — conditional of volere in the Lei form, + infinitive: \"would you (be so good as to)\". To a friend: vorresti." },
        { id: "it-u109l2-sareigratose", type: "vocab", front: "sarei grato se", reading: "sareigratose", meaning: "I would be grateful if", example: { jp: "Le sarei grato se potesse rispondermi entro la fine del mese, perché il progetto comincia a gennaio.", en: "I would be grateful if you could reply by the end of the month, because the project starts in January." }, drill: { jp: "Sarei grato se mi rispondesse presto", en: "I'd be grateful if you answered soon" }, accept: ["I'd be grateful if", "I would appreciate it if", "I'd be obliged if", "I would be thankful if"], hint: "\"sa-RAY GRAH-toh seh\" — conditional of essere + grato, then se + congiuntivo imperfetto: se potesse, se mi rispondesse. A woman writes sarei grata." },
        { id: "it-u109l2-ledispiacerebbe", type: "vocab", front: "Le dispiacerebbe", reading: "ledispiacerebbe", meaning: "would you mind", example: { jp: "Le dispiacerebbe spostare la macchina, visto che è proprio davanti all'uscita?", en: "Would you mind moving your car, since it's right in front of the exit?" }, drill: { jp: "Le dispiacerebbe aprire la finestra", en: "Would you mind opening the window" }, accept: ["do you mind", "would it bother you", "would you object", "would it trouble you"], hint: "\"leh dees-pya-cheh-REB-beh\" — dispiacere in the conditional with the polite Le: \"would it displease you\" + infinitive. The gracious answer: No, si figuri." },
        { id: "it-u109l2-lapregodi", type: "vocab", front: "La prego di", reading: "lapregodi", meaning: "I kindly ask you to", example: { jp: "La prego di attendere qui, perché il direttore è ancora in riunione.", en: "I kindly ask you to wait here, because the director is still in a meeting." }, drill: { jp: "La prego di aspettare un momento", en: "Please wait a moment" }, accept: ["please", "I beg you to", "I ask you to", "I would ask you to"], hint: "\"la PREH-go dee\" — pregare = to beg, to pray. La, capitalised, is Lei as a direct object: \"I beg you\". To a friend: ti prego di." },
        { id: "it-u109l2-possoesserleutile", type: "vocab", front: "posso esserLe utile", reading: "possoesserleutile", meaning: "may I be of assistance", example: { jp: "Mi dica pure se posso esserLe utile, perché conosco bene questo ufficio.", en: "Do tell me if I can be of help, because I know this office well." }, drill: { jp: "Buongiorno signora posso esserLe utile", en: "Good morning madam may I help you" }, accept: ["can I help you", "may I help you", "how can I help", "can I be of help"], hint: "\"POS-so ES-ser-leh OO-tee-leh\" — Le (to you) glued onto essere, keeping its capital inside the word. The shop and office \"can I help you?\"." },
      ],
    },
    // Lesson 3: formal thanks and apologies.
    {
      id: "it-u109l3",
      unit: 109,
      lesson: 3,
      title: "Ringraziare e scusarsi",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Thank someone formally and apologise in writing for a delay or a disruption, in the register of an official reply or a public speech.",
      items: [
        { id: "it-u109l3-sentitamente", type: "vocab", front: "sentitamente", reading: "sentitamente", meaning: "most sincerely", example: { jp: "La ringrazio sentitamente per la Sua pazienza, che ci ha permesso di risolvere il problema in pochi giorni.", en: "I thank you most sincerely for your patience, which allowed us to solve the problem in a few days." }, drill: { jp: "Vi ringraziamo sentitamente di tutto", en: "We thank you sincerely for everything" }, accept: ["heartily", "sincerely", "from the heart", "warmly"], hint: "\"sen-tee-ta-MEN-teh\" — from sentito, heartfelt. It lives next to ringraziare: ringrazio sentitamente = I thank you most sincerely." },
        { id: "it-u109l3-riconoscente", type: "vocab", front: "riconoscente", reading: "riconoscente", meaning: "thankful", example: { jp: "Le sono molto riconoscente, perché senza i Suoi consigli non avrei mai trovato lavoro.", en: "I am very thankful to you, because without your advice I would never have found a job." }, drill: { jp: "Ti sono davvero riconoscente", en: "I'm truly grateful to you" }, accept: ["grateful", "obliged", "appreciative", "indebted"], hint: "\"ree-ko-no-SHEN-teh\" — essere riconoscente a qualcuno. One form for both genders; la riconoscenza = gratitude. Deeper than grato." },
        { id: "it-u109l3-miscusoper", type: "vocab", front: "mi scuso per", reading: "miscusoper", meaning: "I apologise for", example: { jp: "Mi scuso per il ritardo, ma c'era molto traffico in centro.", en: "I apologise for the delay, but there was a lot of traffic in the centre." }, drill: { jp: "Mi scuso per l'errore", en: "I apologise for the mistake" }, accept: ["I'm sorry for", "sorry for", "I apologize for", "my apologies for"], hint: "\"mee SKOO-zo per\" — scusarsi per + noun or past infinitive: mi scuso per averLa disturbata. A written, adult apology, firmer than scusa." },
        { id: "it-u109l3-linconveniente", type: "vocab", front: "l'inconveniente", reading: "linconveniente", meaning: "inconvenience", example: { jp: "Ci scusiamo per l'inconveniente, ma il servizio tornerà alla normalità entro un'ora.", en: "We apologise for the inconvenience, but the service will be back to normal within an hour." }, drill: { jp: "L'inconveniente è stato risolto", en: "The problem has been solved" }, accept: ["trouble", "nuisance", "drawback", "disruption"], hint: "\"een-kon-veh-NYEN-teh\" — masculine: un inconveniente. The notice-board apology: ci scusiamo per l'inconveniente." },
        { id: "it-u109l3-onorato", type: "vocab", front: "onorato", reading: "onorato", meaning: "honoured", example: { jp: "Sono onorato di essere qui stasera, perché questo premio è molto importante per me.", en: "I am honoured to be here tonight, because this prize means a great deal to me." }, drill: { jp: "Mi sento molto onorato stasera", en: "I feel very honoured tonight" }, accept: ["privileged", "flattered", "honored"], hint: "\"oh-no-RAH-toh\" — essere onorato di + infinitive. It agrees: sono onorata, said by a woman. The h of English honour is gone." },
        { id: "it-u109l3-lieto", type: "vocab", front: "lieto", reading: "lieto", meaning: "delighted", example: { jp: "Sono lieto di comunicarLe che la Sua domanda è stata accolta.", en: "I am delighted to inform you that your application has been accepted." }, drill: { jp: "Sono lieto di conoscerLa", en: "I'm delighted to meet you" }, accept: ["glad", "pleased", "happy", "very pleased"], hint: "\"LYEH-toh\" — the formal glad. Molto lieto! = pleased to meet you. Il lieto fine = the happy ending." },
      ],
    },
    // Lesson 4: closing a formal letter.
    {
      id: "it-u109l4",
      unit: 109,
      lesson: 4,
      title: "Chiudere una lettera",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Close a formal letter or a signed declaration correctly — extend your regards, thank the reader for their attention, sign on someone's behalf and choose the closing an authority expects.",
      items: [
        { id: "it-u109l4-porgere", type: "vocab", front: "porgere", reading: "porgere", meaning: "to proffer", example: { jp: "La ringrazio per la Sua disponibilità e Le porgo i miei più cordiali saluti.", en: "I thank you for your helpfulness and extend to you my warmest regards." }, drill: { jp: "Desidero porgere le mie scuse", en: "I wish to offer my apologies" }, accept: ["to extend", "to offer", "to hand", "to present"], hint: "\"POR-jeh-reh\" — porgo, porgi; past porto. To hand something over, and in letters to extend: porgere i saluti, le scuse, le condoglianze." },
        { id: "it-u109l4-conosservanza", type: "vocab", front: "con osservanza", reading: "conosservanza", meaning: "respectfully yours", example: { jp: "Distinti saluti va bene per un'azienda, ma a un giudice si scrive con osservanza.", en: "Distinti saluti is fine for a company, but to a judge you write con osservanza." }, drill: { jp: "Con osservanza Marco Rossi", en: "Respectfully yours Marco Rossi" }, accept: ["respectfully", "yours respectfully", "with respect", "with due respect"], hint: "\"kon os-ser-VAN-tsa\" — the closing for an authority: a judge, a ministry, a rector. L'osservanza = observance, respect for a rule." },
        { id: "it-u109l4-lasuacorteseattenzione", type: "vocab", front: "la Sua cortese attenzione", reading: "lasuacorteseattenzione", meaning: "your kind attention", example: { jp: "La ringrazio per la Sua cortese attenzione e resto in attesa di una Sua risposta.", en: "Thank you for your kind attention; I look forward to your reply." }, drill: { jp: "Grazie per la Sua cortese attenzione", en: "Thank you for your kind attention" }, accept: ["your kind consideration", "your courteous attention", "your consideration", "your attention"], hint: "\"la SOO-a kor-TEH-zeh at-ten-TSYOH-neh\" — Sua capitalised = your (Lei). Alla cortese attenzione di … (c.a.) heads a letter to a named person." },
        { id: "it-u109l4-infede", type: "vocab", front: "in fede", reading: "infede", meaning: "in good faith (above a signature)", example: { jp: "Dichiaro di aver letto il regolamento e di accettarlo. In fede, Giulia Bianchi.", en: "I declare that I have read the regulations and accept them. In good faith, Giulia Bianchi." }, drill: { jp: "Metto in fede prima della firma", en: "I put in fede before the signature" }, accept: ["faithfully", "truthfully", "on my word"], hint: "\"een FEH-deh\" — \"in good faith\": closes a signed declaration or certificate, right above the signature. Not for an ordinary letter." },
        { id: "it-u109l4-anomedi", type: "vocab", front: "a nome di", reading: "anomedi", meaning: "on behalf of", example: { jp: "Vi scrivo a nome di tutti i genitori, che sono preoccupati perché la scuola resterà chiusa per un mese.", en: "I am writing to you on behalf of all the parents, who are worried because the school will stay closed for a month." }, drill: { jp: "Parlo a nome di tutta la classe", en: "I'm speaking on behalf of the whole class" }, accept: ["in the name of", "for", "representing", "speaking for"], hint: "\"a NOH-meh dee\" — a nome mio, a nome Suo. At a restaurant: un tavolo a nome Rossi = a table under the name Rossi." },
        { id: "it-u109l4-pregiarsidi", type: "vocab", front: "pregiarsi di", reading: "pregiarsidi", meaning: "to have the honour of", example: { jp: "Ci pregiamo di comunicarVi che la Vostra richiesta è stata accolta.", en: "We have the honour of informing you that your request has been granted." }, drill: { jp: "La città può pregiarsi di due musei", en: "The city can boast two museums" }, accept: ["to be honoured to", "to be proud of", "to take pride in", "to boast", "to have the honor of", "to be honored to"], hint: "\"preh-JAR-see dee\" — il pregio = worth. The letter formula: ci pregiamo di informarVi. With a noun it means to boast of: la città si pregia di un bel museo." },
      ],
    },
  ],
};

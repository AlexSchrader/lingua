// IT Unit 41 — Uffici e burocrazia (slot: coverage-a2-2) — A2
// Coverage: the post office, the bank and the paperwork counter — the three
// places A1 + u21–u39 never entered (A1 has only la banca and il denaro; u27 has
// i contanti, il bancomat, il portafoglio, la coda). Relies on u23 il ritardo,
// u27 la scatola, u30 l'affitto and la spazzatura, u38 imperfetto, u39 futuro.
// Deferred: firmare (the verb) and richiedere — taught here only through la
// firma and la richiesta, and named in the hints.
export const IT_UNIT41 = {
  id: "it-u41",
  lang: "it",
  title: "Uffici e burocrazia",
  order: 41,
  stage: "a2",
  lessons: [
    {
      id: "it-u41l1",
      unit: 41,
      lesson: 1,
      title: "Alla posta",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Send a letter or a parcel at the post office — buy a stamp, address the envelope and post it.",
      items: [
        { id: "it-u41l1-laposta", type: "vocab", front: "la posta", reading: "laposta", meaning: "mail", example: { jp: "La posta arriva ogni mattina alle dieci.", en: "The mail arrives every morning at ten." }, drill: { jp: "Oggi la posta è in ritardo.", en: "Today the mail is late." }, accept: ["post", "post office", "postal service", "letters"], hint: "\"POS-ta\" — both the mail and the post office: vado alla posta = I'm going to the post office. Feminine." },
        { id: "it-u41l1-lalettera", type: "vocab", front: "la lettera", reading: "lalettera", meaning: "letter", example: { jp: "Ho scritto una lunga lettera alla nonna.", en: "I wrote a long letter to Grandma." }, drill: { jp: "Leggo la lettera di Marco.", en: "I'm reading Marco's letter." }, accept: ["letters", "written letter", "note", "message"], hint: "\"LET-teh-ra\" — stress on the FIRST syllable, and hold the tt. Also a letter of the alphabet. Feminine." },
        { id: "it-u41l1-labusta", type: "vocab", front: "la busta", reading: "labusta", meaning: "envelope", example: { jp: "Metto la lettera nella busta e scrivo l'indirizzo.", en: "I put the letter in the envelope and write the address." }, drill: { jp: "La busta è sul tavolo.", en: "The envelope is on the table." }, accept: ["envelopes", "postal envelope", "plastic bag", "carrier bag"], hint: "\"BOOS-ta\" — feminine. Also the plastic bag at the supermarket till: vuole una busta?" },
        { id: "it-u41l1-ilfrancobollo", type: "vocab", front: "il francobollo", reading: "ilfrancobollo", meaning: "stamp", example: { jp: "Quanto costa un francobollo per Londra?", en: "How much is a stamp for London?" }, drill: { jp: "Devo comprare il francobollo per la lettera.", en: "I have to buy the stamp for the letter." }, accept: ["postage stamp", "stamps", "postage"], hint: "\"fran-ko-BOL-lo\" — franco (paid) + bollo (seal). You buy them at the post office or at the tabaccheria." },
        { id: "it-u41l1-ilpacco", type: "vocab", front: "il pacco", reading: "ilpacco", meaning: "parcel", example: { jp: "Il pacco è arrivato ieri, ma la scatola era rotta.", en: "The parcel arrived yesterday, but the box was broken." }, drill: { jp: "Domani porto il pacco alla posta.", en: "Tomorrow I'll take the parcel to the post office." }, accept: ["package", "packet", "parcels", "postal package"], hint: "\"PAK-ko\" — held kk. Plural i pacchi: the h keeps the k hard." },
        { id: "it-u41l1-spedire", type: "vocab", front: "spedire", reading: "spedire", meaning: "to post", example: { jp: "Ho spedito il pacco lunedì e arriverà venerdì.", en: "I posted the parcel on Monday and it will arrive on Friday." }, drill: { jp: "Devo spedire questa lettera oggi.", en: "I have to post this letter today." }, accept: ["to mail", "to send by post", "to ship", "to dispatch"], hint: "\"speh-DEE-reh\" — an -isc- verb: spedisco, spedisci, spedisce. Mandare is send in general; spedire is send through the post or a courier." },
      ],
    },
    {
      id: "it-u41l2",
      unit: 41,
      lesson: 2,
      title: "In banca",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Do everyday banking — open an account, take money out or pay it in, send a transfer, ask about a loan.",
      items: [
        { id: "it-u41l2-ilcontocorrente", type: "vocab", front: "il conto corrente", reading: "ilcontocorrente", meaning: "current account", example: { jp: "Ho aperto un conto corrente in una banca vicino a casa.", en: "I opened a current account at a bank near home." }, drill: { jp: "Il conto corrente costa poco.", en: "The current account costs little." }, accept: ["bank account", "checking account", "account", "current accounts"], hint: "\"KON-toh kor-REN-teh\" — literally a running account. Il conto on its own is the bill in a restaurant." },
        { id: "it-u41l2-prelevare", type: "vocab", front: "prelevare", reading: "prelevare", meaning: "to withdraw", example: { jp: "Ho prelevato cento euro al bancomat.", en: "I took a hundred euros out of the cash machine." }, drill: { jp: "Vado a prelevare al bancomat.", en: "I'm going to get cash at the cash machine." }, accept: ["to take out money", "to withdraw cash", "to take out", "to draw money"], hint: "\"preh-leh-VAH-reh\" — the bank word for taking cash out: prelevo 50 euro. The noun is il prelievo, which is also a blood test." },
        { id: "it-u41l2-versare", type: "vocab", front: "versare", reading: "versare", meaning: "to deposit", example: { jp: "Ogni mese verso cento euro sul conto corrente.", en: "Every month I pay a hundred euros into my current account." }, drill: { jp: "Domani devo versare questi contanti.", en: "Tomorrow I have to pay in this cash." }, accept: ["to pay in", "to put in money", "to bank", "to pour"], hint: "\"ver-SAH-reh\" — at the bank, to pay money in; at the table, to pour: versare il vino. One verb, both senses." },
        { id: "it-u41l2-ilprestito", type: "vocab", front: "il prestito", reading: "ilprestito", meaning: "loan", example: { jp: "Abbiamo chiesto un prestito alla banca per la casa.", en: "We asked the bank for a loan for the house." }, drill: { jp: "Il prestito è troppo caro.", en: "The loan is too expensive." }, accept: ["loans", "bank loan", "lending", "credit"], hint: "\"PRES-tee-toh\" — stress on the FIRST syllable. Chiedere un prestito = to ask for a loan; prestare = to lend." },
        { id: "it-u41l2-ilbonifico", type: "vocab", front: "il bonifico", reading: "ilbonifico", meaning: "bank transfer", example: { jp: "Pago l'affitto con un bonifico ogni mese.", en: "I pay the rent by bank transfer every month." }, drill: { jp: "Il bonifico arriva domani.", en: "The transfer arrives tomorrow." }, accept: ["transfer", "wire transfer", "money transfer", "bank wire"], hint: "\"bo-NEE-fee-ko\" — stress on the second syllable. Fare un bonifico = to make a transfer: it is how Italians pay rent and bills." },
        { id: "it-u41l2-lamoneta", type: "vocab", front: "la moneta", reading: "lamoneta", meaning: "coin", example: { jp: "Ho solo monete da un euro nel portafoglio.", en: "I've only got one-euro coins in my wallet." }, drill: { jp: "Ho trovato la moneta sotto il divano.", en: "I found the coin under the sofa." }, accept: ["coins", "currency", "piece of money", "small coin"], hint: "\"mo-NEH-ta\" — feminine. A coin, or a currency: l'euro è la moneta europea. Money in general is il denaro or i soldi." },
      ],
    },
    {
      id: "it-u41l3",
      unit: 41,
      lesson: 3,
      title: "I documenti",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Handle paperwork — show your ID, fill in a form, sign it, and ask about a permit.",
      items: [
        { id: "it-u41l3-ildocumento", type: "vocab", front: "il documento", reading: "ildocumento", meaning: "document", example: { jp: "All'albergo mi hanno chiesto un documento.", en: "At the hotel they asked me for some ID." }, drill: { jp: "Il documento è nella borsa.", en: "The document is in the bag." }, accept: ["documents", "ID", "papers", "identity papers"], hint: "\"do-koo-MEN-toh\" — at any counter, Un documento, per favore means \"some ID, please\"." },
        { id: "it-u41l3-lacartadidentita", type: "vocab", front: "la carta d'identità", reading: "lacartadidentita", meaning: "identity card", example: { jp: "Per aprire un conto corrente devi portare la carta d'identità.", en: "To open a current account you have to bring your identity card." }, drill: { jp: "Ho perso la carta d'identità.", en: "I've lost my identity card." }, accept: ["ID card", "identity document", "national ID card", "ID"], hint: "\"KAR-ta dee-den-tee-TAH\" — stress on the final à. Di + identità elide to d'identità. Italians carry it everywhere." },
        { id: "it-u41l3-ilmodulo", type: "vocab", front: "il modulo", reading: "ilmodulo", meaning: "form", example: { jp: "Alla posta mi hanno dato un modulo da compilare.", en: "At the post office they gave me a form to fill in." }, drill: { jp: "Il modulo è troppo lungo.", en: "The form is too long." }, accept: ["forms", "application form", "paper form", "printed form"], hint: "\"MO-doo-lo\" — stress on the FIRST syllable. A form to fill in — not a shape, which is la forma." },
        { id: "it-u41l3-lafirma", type: "vocab", front: "la firma", reading: "lafirma", meaning: "signature", example: { jp: "Manca la tua firma su questo modulo.", en: "Your signature is missing on this form." }, drill: { jp: "Metto la firma qui sotto.", en: "I put my signature down here." }, accept: ["signatures", "autograph", "signing"], hint: "\"FEER-ma\" — false friend: not a firm (a company is l'azienda). The verb is firmare: firmi qui, per favore." },
        { id: "it-u41l3-compilare", type: "vocab", front: "compilare", reading: "compilare", meaning: "to fill in", example: { jp: "Ho compilato il modulo, ma ho dimenticato la firma.", en: "I filled in the form, but I forgot to sign it." }, drill: { jp: "Potete compilare tutto in italiano.", en: "You can fill everything in in Italian." }, accept: ["to fill out", "to complete", "to fill in a form"], hint: "\"kom-pee-LAH-reh\" — the everyday verb for forms: compilare un modulo. English compile is much narrower." },
        { id: "it-u41l3-ilpermesso", type: "vocab", front: "il permesso", reading: "ilpermesso", meaning: "permit", example: { jp: "Mio fratello aspetta il permesso di soggiorno da tre mesi.", en: "My brother has been waiting for his residence permit for three months." }, drill: { jp: "Il permesso è finalmente arrivato.", en: "The permit has finally arrived." }, accept: ["permission", "licence", "residence permit", "leave from work"], hint: "\"per-MES-so\" — held ss. Also permission, and Permesso? is what you say to squeeze past someone or step into a home. Il permesso di soggiorno = residence permit." },
        { id: "it-u41l3-firmare", type: "vocab", front: "firmare", reading: "firmare", meaning: "to sign", example: { jp: "Deve firmare qui e qui, poi il documento è pronto.", en: "You need to sign here and here, then the document is ready." }, drill: { jp: "Lei deve firmare il modulo", en: "You have to sign the form" }, accept: ["to sign off","to put your name","to autograph"], hint: "\"feer-MAH-reh\" — the verb of la firma. Firmi qui = sign here (Lei)." },
        { id: "it-u41l3-lacopia", type: "vocab", front: "la copia", reading: "lacopia", meaning: "copy", example: { jp: "Porti una copia della carta d'identità, per favore.", en: "Please bring a copy of your ID card." }, drill: { jp: "La copia del documento è pronta", en: "The copy of the document is ready" }, accept: ["photocopy","duplicate","copy of a document"], hint: "\"KOH-pya\" — stress on KOH. Una fotocopia is a photocopy; in due copie = in duplicate." },
      ],
    },
    {
      id: "it-u41l4",
      unit: 41,
      lesson: 4,
      title: "Allo sportello",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Wait your turn at a counter, book an appointment, make a request and give your tax code.",
      items: [
        { id: "it-u41l4-losportello", type: "vocab", front: "lo sportello", reading: "losportello", meaning: "counter", example: { jp: "C'è molta coda allo sportello della posta.", en: "There's a long queue at the post office counter." }, drill: { jp: "Lo sportello apre alle nove.", en: "The counter opens at nine." }, accept: ["service window", "counter window", "desk", "teller window"], hint: "\"spor-TEL-lo\" — lo before s + consonant. The service window at a bank, post office or town hall; also a car door." },
        { id: "it-u41l4-ilturno", type: "vocab", front: "il turno", reading: "ilturno", meaning: "someone's turn", example: { jp: "Prendo il numero e aspetto il mio turno.", en: "I take a number and wait for my turn." }, drill: { jp: "Il turno di notte è lungo.", en: "The night shift is long." }, accept: ["turn", "shift", "work shift", "go (turn)"], hint: "\"TOOR-no\" — È il mio turno = it's my turn. Also a work shift: il turno di notte. Not girare, the turn you take at a corner." },
        { id: "it-u41l4-lappuntamento", type: "vocab", front: "l'appuntamento", reading: "lappuntamento", meaning: "appointment", example: { jp: "Ho preso un appuntamento con il medico per giovedì.", en: "I've made an appointment with the doctor for Thursday." }, drill: { jp: "L'appuntamento è alle dieci.", en: "The appointment is at ten." }, accept: ["appointments", "date", "meeting time", "booking"], hint: "\"ap-poon-ta-MEN-toh\" — masculine: un appuntamento. Also a date with someone. Prendere un appuntamento = to make an appointment." },
        { id: "it-u41l4-larichiesta", type: "vocab", front: "la richiesta", reading: "larichiesta", meaning: "request", example: { jp: "Ho fatto la richiesta per il permesso un mese fa.", en: "I applied for the permit a month ago." }, drill: { jp: "Mandiamo la richiesta domani.", en: "We'll send the request tomorrow." }, accept: ["requests", "application", "demand", "query"], hint: "\"ree-KYES-ta\" — ch is a hard k. From richiedere, to apply for. Fare una richiesta = to put in a request or an application." },
        { id: "it-u41l4-ilcodicefiscale", type: "vocab", front: "il codice fiscale", reading: "ilcodicefiscale", meaning: "tax code", example: { jp: "Per il contratto d'affitto ho bisogno del codice fiscale.", en: "For the rental contract I need my tax code." }, drill: { jp: "Scrivi il codice fiscale qui.", en: "Write your tax code here." }, accept: ["tax number", "tax ID", "fiscal code", "tax identification number"], hint: "\"KO-dee-cheh fee-SKAH-leh\" — sixteen letters and numbers. You need it to rent a flat, open an account or see a doctor." },
        { id: "it-u41l4-latassa", type: "vocab", front: "la tassa", reading: "latassa", meaning: "tax", example: { jp: "Ogni anno paghiamo la tassa sulla spazzatura.", en: "Every year we pay the rubbish tax." }, drill: { jp: "La tassa è troppo alta.", en: "The tax is too high." }, accept: ["taxes", "fee", "duty", "levy"], hint: "\"TAS-sa\" — held ss. Pagare le tasse = to pay your taxes. Feminine." },
        { id: "it-u41l4-linformazione", type: "vocab", front: "l'informazione", reading: "linformazione", meaning: "information", example: { jp: "Allo sportello mi hanno dato un'informazione vecchia, così ho perso un'ora.", en: "At the counter they gave me out-of-date information, so I lost an hour." }, drill: { jp: "L'informazione è nuova", en: "The information is new" }, accept: ["info","piece of information","information desk"], hint: "\"een-for-ma-TSYOH-neh\" — countable in Italian: un'informazione, delle informazioni. Informazioni at a station = the information desk." },
        { id: "it-u41l4-ilpagamento", type: "vocab", front: "il pagamento", reading: "ilpagamento", meaning: "payment", example: { jp: "Il pagamento della tassa si fa allo sportello o in banca.", en: "The tax is paid at the counter or at the bank." }, drill: { jp: "Il pagamento arriva domani", en: "The payment arrives tomorrow" }, accept: ["paying","settlement","remittance"], hint: "\"pa-ga-MEN-toh\" — from pagare. Il pagamento con carta = card payment." },
      ],
    },
  ],
};

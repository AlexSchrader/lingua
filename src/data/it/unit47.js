// IT Unit 47 — Altri verbi utili (slot: coverage) — A2
// Coverage, part 2 of the frequent verbs no theme owns: getting things wrong and
// putting them right (sbagliare, l'errore, correggere), thinking and judging
// (rendersi conto, valere, importare), lending and borrowing (prestare vs
// prendere in prestito — Italian has no single verb for "borrow"), and
// fill / empty / weigh / measure. Relies on u46 and everything below it;
// congiuntivo after dubitare is deferred to B1 (examples use dubitare di).
export const IT_UNIT47 = {
  id: "it-u47",
  lang: "it",
  title: "Altri verbi utili",
  order: 47,
  stage: "a2",
  lessons: [
    {
      id: "it-u47l1",
      unit: 47,
      lesson: 1,
      title: "Sbagliare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about getting things wrong and putting them right — mistakes, corrections, checking, repeating and practising.",
      items: [
        { id: "it-u47l1-sbagliare", type: "vocab", front: "sbagliare", reading: "sbagliare", meaning: "to get wrong", example: { jp: "Scusi, ho sbagliato numero.", en: "Sorry, I've got the wrong number." }, drill: { jp: "Ho paura di sbagliare strada", en: "I'm afraid of taking the wrong road" }, accept: ["make a mistake", "be wrong", "err", "get it wrong"], hint: "\"zbah-LYAH-reh\" — sb sounds zb, gli is lly. Sbagliare strada / numero = take the wrong road / dial the wrong number. Sbagliato = wrong." },
        { id: "it-u47l1-lerrore", type: "vocab", front: "l'errore", reading: "lerrore", meaning: "mistake", example: { jp: "Ho fatto un errore nell'esame, ma il voto è buono.", en: "I made a mistake in the exam, but the mark is good." }, drill: { jp: "Questo è l'errore più grande", en: "This is the biggest mistake" }, accept: ["error", "fault", "blunder", "slip"], hint: "\"er-ROH-reh\" — rolled, held rr. Masculine: un errore. Fare un errore = to make a mistake." },
        { id: "it-u47l1-correggere", type: "vocab", front: "correggere", reading: "correggere", meaning: "to correct", example: { jp: "L'insegnante corregge i compiti la sera.", en: "The teacher marks the homework in the evening." }, drill: { jp: "Mi puoi correggere la lettera", en: "Can you correct the letter for me" }, accept: ["mark", "put right", "amend", "fix"], hint: "\"kor-REJ-jeh-reh\" — held rr and gg. Irregular past: corretto, which is also the adjective \"correct\". A caffè corretto is coffee \"corrected\" with a shot of grappa." },
        { id: "it-u47l1-controllare", type: "vocab", front: "controllare", reading: "controllare", meaning: "to check", example: { jp: "Prima di partire controllo sempre il passaporto.", en: "Before leaving I always check my passport." }, drill: { jp: "Devo controllare la posta", en: "I need to check the post" }, accept: ["verify", "inspect", "double-check", "look over"], hint: "\"kon-trol-LAH-reh\" — held ll. Mostly CHECK, not control: il controllo dei biglietti = the ticket check." },
        { id: "it-u47l1-ripetere", type: "vocab", front: "ripetere", reading: "ripetere", meaning: "to repeat", example: { jp: "Scusi, può ripetere? Parla troppo veloce.", en: "Sorry, could you repeat that? You're speaking too fast." }, drill: { jp: "Ripetere le parole aiuta molto", en: "Repeating the words helps a lot" }, accept: ["say again", "do again", "go over", "revise"], hint: "\"ree-PEH-teh-reh\" — stress on PEH. Può ripetere? = could you say that again? — the learner's most useful sentence." },
        { id: "it-u47l1-esercitarsi", type: "vocab", front: "esercitarsi", reading: "esercitarsi", meaning: "to practise", example: { jp: "Mi esercito ogni giorno: leggo, scrivo e ascolto la radio.", en: "I practise every day: I read, I write and I listen to the radio." }, drill: { jp: "È importante esercitarsi ogni giorno", en: "It's important to practise every day" }, accept: ["practice", "train", "drill", "rehearse", "to practice"], hint: "\"eh-zer-chee-TAR-see\" — reflexive: mi esercito. Esercitarsi a suonare = to practise playing. Un esercizio = an exercise." },
      ],
    },
    {
      id: "it-u47l2",
      unit: 47,
      lesson: 2,
      title: "Rendersi conto",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say you imagine, realise or doubt something, say what is worth something and what matters, and try to convince someone.",
      items: [
        { id: "it-u47l2-immaginare", type: "vocab", front: "immaginare", reading: "immaginare", meaning: "to imagine", example: { jp: "Immagina una casa sul lago, con un giardino pieno di fiori.", en: "Imagine a house on the lake, with a garden full of flowers." }, drill: { jp: "Non riesco a immaginare il futuro", en: "I can't imagine the future" }, accept: ["picture", "suppose", "envisage", "fancy"], hint: "\"eem-mah-jee-NAH-reh\" — held mm. Immagino = I suppose; Si immagini! (formal) = don't mention it." },
        { id: "it-u47l2-rendersiconto", type: "vocab", front: "rendersi conto", reading: "rendersiconto", meaning: "to realise", example: { jp: "Al ristorante mi sono reso conto che non avevo il portafoglio.", en: "At the restaurant I realised I didn't have my wallet." }, drill: { jp: "Non è facile rendersi conto del problema", en: "It isn't easy to realise the problem" }, accept: ["realize", "understand", "grasp", "see", "to realize"], hint: "\"REN-der-see KOHN-toh\" — past with essere: mi sono reso conto. False friend: realizzare means to achieve (u39), not to realise." },
        { id: "it-u47l2-valere", type: "vocab", front: "valere", reading: "valere", meaning: "to be worth", example: { jp: "Questo quadro vale molto: è di un artista famoso.", en: "This painting is worth a lot: it's by a famous artist." }, drill: { jp: "Una macchina vecchia non può valere tanto", en: "An old car can't be worth that much" }, accept: ["be worth it", "be valid", "count", "have value"], hint: "\"vah-LEH-reh\" — irregular: valgo, vale; past valso, with essere. Ne vale la pena = it's worth it." },
        { id: "it-u47l2-importare", type: "vocab", front: "importare", reading: "importare", meaning: "to matter", example: { jp: "Non importa se arrivi tardi, ti aspettiamo.", en: "It doesn't matter if you're late, we'll wait for you." }, drill: { jp: "Non sembra importare a nessuno", en: "Nobody seems to care" }, accept: ["be important", "care", "make a difference", "import"], hint: "\"eem-por-TAH-reh\" — works like piacere: mi importa = I care, non importa = never mind. Also \"to import\" goods." },
        { id: "it-u47l2-dubitare", type: "vocab", front: "dubitare", reading: "dubitare", meaning: "to doubt", example: { jp: "Ho dubitato di lui, ma aveva ragione.", en: "I doubted him, but he was right." }, drill: { jp: "Non devi dubitare degli amici", en: "You mustn't doubt your friends" }, accept: ["question", "distrust", "be unsure", "have doubts"], hint: "\"doo-bee-TAH-reh\" — stress on TAH. Dubitare DI qualcuno. Il dubbio = a doubt (double bb)." },
        { id: "it-u47l2-convincere", type: "vocab", front: "convincere", reading: "convincere", meaning: "to convince", example: { jp: "Ho provato a convincerla, ma non vuole venire.", en: "I tried to convince her, but she doesn't want to come." }, drill: { jp: "Non è facile convincere mio padre", en: "It isn't easy to convince my father" }, accept: ["persuade", "talk into", "win over", "get round"], hint: "\"kon-VEEN-cheh-reh\" — conjugates like vincere (u35): past convinto. Sono convinto = I'm sure." },
      ],
    },
    {
      id: "it-u47l3",
      unit: 47,
      lesson: 3,
      title: "Prestare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Lend and borrow things, give presents, split and swap — and say that something was stolen.",
      items: [
        { id: "it-u47l3-prestare", type: "vocab", front: "prestare", reading: "prestare", meaning: "to lend", example: { jp: "Mi presti la tua penna? Ho dimenticato la mia.", en: "Will you lend me your pen? I forgot mine." }, drill: { jp: "Posso prestare la macchina a Sara", en: "I can lend Sara the car" }, accept: ["loan", "lend out", "loan out", "let borrow"], hint: "\"preh-STAH-reh\" — one direction only: prestare = LEND. To borrow is prendere in prestito. Prestare attenzione = to pay attention." },
        { id: "it-u47l3-prendereinprestito", type: "vocab", front: "prendere in prestito", reading: "prendereinprestito", meaning: "to borrow", example: { jp: "Ho preso in prestito la bicicletta di mio fratello.", en: "I borrowed my brother's bike." }, drill: { jp: "Posso prendere in prestito il tuo libro", en: "Can I borrow your book" }, accept: ["borrow from", "take on loan", "get a loan of", "use for a while"], hint: "\"PREN-deh-reh een preh-STEE-toh\" — literally \"take on loan\" (il prestito, u41). Only prendere changes: ho preso in prestito." },
        { id: "it-u47l3-regalare", type: "vocab", front: "regalare", reading: "regalare", meaning: "to give as a present", example: { jp: "Per il suo compleanno regaliamo un libro ad Anna.", en: "For her birthday we're giving Anna a book." }, drill: { jp: "Voglio regalare un cappello al nonno", en: "I want to give Grandpa a hat" }, accept: ["give", "give a gift", "present", "gift"], hint: "\"reh-gah-LAH-reh\" — the verb of il regalo (u16). Te lo regalo! = keep it, it's a present!" },
        { id: "it-u47l3-dividere", type: "vocab", front: "dividere", reading: "dividere", meaning: "to split", example: { jp: "Dividiamo il conto in tre, va bene?", en: "Shall we split the bill three ways, OK?" }, drill: { jp: "Possiamo dividere la pizza con Marco", en: "We can share the pizza with Marco" }, accept: ["share", "divide", "split up", "separate"], hint: "\"dee-VEE-deh-reh\" — stress on VEE. Irregular past: diviso. Dividere il conto = split the bill." },
        { id: "it-u47l3-scambiare", type: "vocab", front: "scambiare", reading: "scambiare", meaning: "to swap", example: { jp: "Ci scambiamo i numeri di telefono?", en: "Shall we swap phone numbers?" }, drill: { jp: "Mi piace scambiare libri con gli amici", en: "I like swapping books with friends" }, accept: ["exchange", "trade", "switch", "swap over"], hint: "\"skahm-BYAH-reh\" — cambiare (u27) with s-. Also to mistake: ti ho scambiato per Marco = I took you for Marco." },
        { id: "it-u47l3-rubare", type: "vocab", front: "rubare", reading: "rubare", meaning: "to steal", example: { jp: "Ieri sera mi hanno rubato il portafoglio sull'autobus.", en: "Last night someone stole my wallet on the bus." }, drill: { jp: "Qualcuno vuole rubare la bicicletta", en: "Someone wants to steal the bike" }, accept: ["rob", "take", "nick", "pinch"], hint: "\"roo-BAH-reh\" — mi hanno rubato… = someone stole my… (Italian says \"they\"). A thief is un ladro." },
      ],
    },
    {
      id: "it-u47l4",
      unit: 47,
      lesson: 4,
      title: "Riempire e svuotare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Fill and empty things, weigh and measure them, cover them, and sort things out.",
      items: [
        { id: "it-u47l4-riempire", type: "vocab", front: "riempire", reading: "riempire", meaning: "to fill", example: { jp: "Riempio la bottiglia d'acqua prima di uscire.", en: "I fill my bottle with water before going out." }, drill: { jp: "Devi riempire il modulo", en: "You have to fill in the form" }, accept: ["fill up", "fill in", "stuff", "top up"], hint: "\"ree-em-PEE-reh\" — pieno (full, u10) is hiding inside it. Irregular: riempio, riempi. Riempire un modulo = fill in a form." },
        { id: "it-u47l4-svuotare", type: "vocab", front: "svuotare", reading: "svuotare", meaning: "to empty out", example: { jp: "Quando torno da un viaggio svuoto subito la valigia.", en: "When I get back from a trip I unpack my suitcase straight away." }, drill: { jp: "Puoi svuotare il frigorifero stasera", en: "Can you empty the fridge tonight" }, accept: ["empty", "clear out", "unload", "drain"], hint: "\"zvwoh-TAH-reh\" — vuoto (empty, u10) with s-, the \"undo\" prefix: make empty." },
        { id: "it-u47l4-sistemare", type: "vocab", front: "sistemare", reading: "sistemare", meaning: "to sort out", example: { jp: "Questo fine settimana sistemo l'armadio e la camera.", en: "This weekend I'm sorting out the wardrobe and the bedroom." }, drill: { jp: "Dobbiamo sistemare la cantina", en: "We have to tidy up the cellar" }, accept: ["arrange", "tidy up", "fix", "settle"], hint: "\"see-steh-MAH-reh\" — from il sistema (masculine despite the -a). Tidying, arranging, settling: ho sistemato tutto = I've sorted everything out." },
        { id: "it-u47l4-pesare", type: "vocab", front: "pesare", reading: "pesare", meaning: "to weigh", example: { jp: "Il commesso pesa la frutta: sono due chili.", en: "The shop assistant weighs the fruit: it's two kilos." }, drill: { jp: "Devo pesare la valigia prima del volo", en: "I have to weigh my suitcase before the flight" }, accept: ["weigh up", "weigh out", "be heavy", "weigh on"], hint: "\"peh-ZAH-reh\" — s between vowels is z. From il peso (u25). Quanto pesi? = how much do you weigh?" },
        { id: "it-u47l4-misurare", type: "vocab", front: "misurare", reading: "misurare", meaning: "to measure", example: { jp: "Prima di comprare il divano misuro il soggiorno.", en: "Before buying the sofa I measure the living room." }, drill: { jp: "Il medico deve misurare la febbre", en: "The doctor has to take the temperature" }, accept: ["measure up", "gauge", "measure out", "size up"], hint: "\"mee-zoo-RAH-reh\" — s is z. La misura = size, measurement. Misurare la febbre = to take someone's temperature." },
        { id: "it-u47l4-coprire", type: "vocab", front: "coprire", reading: "coprire", meaning: "to cover", example: { jp: "Copri la pentola, così l'acqua bolle prima.", en: "Cover the pan, so the water boils sooner." }, drill: { jp: "Devo coprire il divano con la coperta", en: "I have to cover the sofa with the blanket" }, accept: ["cover up", "hide", "wrap", "protect"], hint: "\"koh-PREE-reh\" — irregular past: coperto (also the cover charge, u43). La coperta = blanket: the thing that covers." },
      ],
    },
  ],
};

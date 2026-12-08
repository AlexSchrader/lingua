// IT Unit 13 — Verbi e preposizioni (slot: grammar-2) — A1
// The modals potere/dovere/sapere (and with u3's volere, the infinitive frames
// every later drill leans on), the simple prepositions di a da in su con per tra
// plus sotto, and the three regular conjugations (-are, -ere, -ire, and -isc-).
// From here the articulated prepositions (del, al, nel, sul, dal…) are usable —
// the preposition examples show the fusion (§4a). Still no past tense (u14).
export const IT_UNIT13 = {
  id: "it-u13",
  lang: "it",
  title: "Verbi e preposizioni",
  order: 13,
  stage: "a1",
  lessons: [
    // Lesson 1: can, must, know how — and di, a, da.
    {
      id: "it-u13l1",
      unit: 13,
      lesson: 1,
      title: "Posso e devo",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say what you can, must and know how to do — posso parlare, devo lavorare, so leggere — and say whose, where to and where from with di, a and da.",
      items: [
        { id: "it-u13l1-potere", type: "vocab", front: "potere", reading: "potere", meaning: "can", example: { jp: "Scusi, posso parlare con il medico?", en: "Excuse me, can I speak to the doctor?" }, drill: { jp: "Vorrei potere parlare italiano.", en: "I'd like to be able to speak Italian." }, accept: ["to be able to", "may", "could", "to be allowed to"], hint: "\"poh-TEH-reh\" — irregular: posso, puoi, può, possiamo, potete, possono. The next verb stays in the infinitive: posso andare. Before another verb it often shortens to poter." },
        { id: "it-u13l1-dovere", type: "vocab", front: "dovere", reading: "dovere", meaning: "must", example: { jp: "Oggi devo andare in banca.", en: "Today I have to go to the bank." }, drill: { jp: "È brutto dovere lavorare la domenica.", en: "It's awful having to work on Sundays." }, accept: ["to have to", "to need to", "should", "to owe"], hint: "\"doh-VEH-reh\" — devo, devi, deve, dobbiamo, dovete, devono. It also means \"to owe\": quanto devo? = how much do I owe?" },
        { id: "it-u13l1-sapere", type: "vocab", front: "sapere", reading: "sapere", meaning: "to know", example: { jp: "Sai parlare inglese? — Sì, ma non molto bene.", en: "Can you speak English? — Yes, but not very well." }, drill: { jp: "Voglio sapere dove abita.", en: "I want to know where he lives." }, accept: ["to know how to", "to find out", "to be aware of"], hint: "\"sah-PEH-reh\" — facts and skills: so, sai, sa, sappiamo, sapete, sanno. Non lo so = I don't know. A person or a place you KNOW is conoscere." },
        { id: "it-u13l1-di", type: "vocab", front: "di", reading: "di", meaning: "of", example: { jp: "Il fratello di Anna è il medico del paese.", en: "Anna's brother is the village doctor." }, drill: { jp: "Sono di Roma.", en: "I'm from Rome." }, accept: ["about", "made of", "than", "belonging to"], hint: "\"DEE\" — of, 's, and your home town: sono di Roma. It fuses with the article: di + il = del, di + la = della, di + l' = dell'." },
        { id: "it-u13l1-a", type: "vocab", front: "a", reading: "a", meaning: "at", example: { jp: "Abito a Roma ma lavoro al museo.", en: "I live in Rome but I work at the museum." }, drill: { jp: "Domani vado a Milano.", en: "Tomorrow I'm going to Milan." }, accept: ["to", "in (a town)", "at the"], hint: "\"AH\" — to, at, and in for a city: a Roma. It fuses with the article: al bar, alla stazione, all'ospedale. Before a vowel it can become ad." },
        { id: "it-u13l1-da", type: "vocab", front: "da", reading: "da", meaning: "from", example: { jp: "Abito qui da un anno.", en: "I've lived here for a year." }, drill: { jp: "Oggi vado da Giulia.", en: "Today I'm going to Giulia's." }, accept: ["since", "at the house of", "by"], hint: "\"DAH\" — no accent (dà = gives). From, by, at someone's place (da Giulia), and since/for with the present: abito qui da un anno. Fuses: dal medico, dalla stazione." },
      ],
    },
    // Lesson 2: placing things and people — in, on, with, for, between, under.
    {
      id: "it-u13l2",
      unit: 13,
      lesson: 2,
      title: "In, su, con, per, tra",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say where things are and who you are with — il telefono è sul letto, la banca è tra il bar e la farmacia, vado con Giulia.",
      items: [
        { id: "it-u13l2-in", type: "vocab", front: "in", reading: "in", meaning: "into", example: { jp: "D'estate andiamo in Sicilia.", en: "In summer we go to Sicily." }, drill: { jp: "Lavoro in un ufficio.", en: "I work in an office." }, accept: ["in", "inside", "within", "by (car, train)"], hint: "\"EEN\" — in, into, and to for countries, regions and shops: in Italia, in banca, in farmacia. With the article it fuses: nel, nella, nell'." },
        { id: "it-u13l2-su", type: "vocab", front: "su", reading: "su", meaning: "on", example: { jp: "Il telefono è sul letto.", en: "The phone is on the bed." }, drill: { jp: "Ci sono molti film su internet.", en: "There are lots of films on the internet." }, accept: ["onto", "on top of", "about (a topic)", "up"], hint: "\"SOO\" — no accent. On, onto, and about: un film su Roma. With the article: sul, sulla, sull'. Su! alone = come on!" },
        { id: "it-u13l2-con", type: "vocab", front: "con", reading: "con", meaning: "with", example: { jp: "Vado al museo con Giulia e Marco.", en: "I'm going to the museum with Giulia and Marco." }, drill: { jp: "Abito con un amico.", en: "I live with a friend." }, accept: ["together with", "along with", "using"], hint: "\"KON\" — with. It does not need to fuse: con il is always right (col is spoken only)." },
        { id: "it-u13l2-per", type: "vocab", front: "per", reading: "per", meaning: "for", example: { jp: "Studio l'italiano per lavoro.", en: "I'm studying Italian for work." }, drill: { jp: "Questo vino è per Marco.", en: "This wine is for Marco." }, accept: ["in order to", "through", "for the sake of"], hint: "\"PEHR\" — for, and \"in order to\" before a verb: per parlare. It never fuses in modern Italian: per il, per la." },
        { id: "it-u13l2-tra", type: "vocab", front: "tra", reading: "tra", meaning: "between", example: { jp: "La banca è tra il bar e la farmacia.", en: "The bank is between the bar and the pharmacy." }, drill: { jp: "Andiamo tra cinque minuti.", en: "We're going in five minutes." }, accept: ["among", "amid", "within (time)"], hint: "\"TRAH\" — between, among, and \"in\" for time from now: tra un'ora. Fra means exactly the same." },
        { id: "it-u13l2-sotto", type: "vocab", front: "sotto", reading: "sotto", meaning: "under", example: { jp: "Il cane dorme sotto il letto.", en: "The dog sleeps under the bed." }, drill: { jp: "C'è un bar sotto casa.", en: "There's a bar right outside my building." }, accept: ["below", "beneath", "underneath"], hint: "\"SOT-toh\" — hold the tt. Sotto casa = just downstairs, outside your building; sotto zero = below zero." },
      ],
    },
    // Lesson 3: the three regular conjugations, and the -isc- verbs.
    {
      id: "it-u13l3",
      unit: 13,
      lesson: 3,
      title: "Compro, leggo, capisco",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Conjugate regular -are, -ere and -ire verbs in the present — compro, leggo, apro, capisco — to say what you buy, read, write and understand.",
      items: [
        { id: "it-u13l3-comprare", type: "vocab", front: "comprare", reading: "comprare", meaning: "to buy", example: { jp: "Compro il pane e il latte al supermercato.", en: "I buy bread and milk at the supermarket." }, drill: { jp: "Voglio comprare una casa.", en: "I want to buy a house." }, accept: ["to purchase", "to get", "buying"], hint: "\"kom-PRAH-reh\" — a regular -are verb: compro, compri, compra, compriamo, comprate, comprano. In comprano the stress jumps back: KOM-pra-no." },
        { id: "it-u13l3-aprire", type: "vocab", front: "aprire", reading: "aprire", meaning: "to open", example: { jp: "Il museo apre alle nove.", en: "The museum opens at nine." }, drill: { jp: "Non posso aprire la bottiglia.", en: "I can't open the bottle." }, accept: ["opening", "to unlock", "to turn on (a tap)"], hint: "\"ah-PREE-reh\" — a regular -ire verb: apro, apri, apre, apriamo, aprite, aprono. Aperto = open." },
        { id: "it-u13l3-chiudere", type: "vocab", front: "chiudere", reading: "chiudere", meaning: "to close", example: { jp: "Il negozio chiude alle sette e mezza.", en: "The shop closes at half past seven." }, drill: { jp: "Devo chiudere l'ufficio.", en: "I have to close the office." }, accept: ["to shut", "closing", "to lock"], hint: "\"KYOO-deh-reh\" — stress on the first syllable, like most -ere verbs. Chiuso = closed: è chiuso!" },
        { id: "it-u13l3-scrivere", type: "vocab", front: "scrivere", reading: "scrivere", meaning: "to write", example: { jp: "Scrivo un'email a Giulia.", en: "I'm writing an email to Giulia." }, drill: { jp: "Non so scrivere bene.", en: "I can't write well." }, accept: ["writing", "to text", "to spell"], hint: "\"SKREE-veh-reh\" — stress on the first syllable. Come si scrive? = how do you spell it?" },
        { id: "it-u13l3-leggere", type: "vocab", front: "leggere", reading: "leggere", meaning: "to read", example: { jp: "Leggo bene l'italiano, ma non parlo bene.", en: "I read Italian well, but I don't speak well." }, drill: { jp: "Mi piace molto leggere.", en: "I really like reading." }, accept: ["reading", "to read aloud", "to read through"], hint: "\"LED-jeh-reh\" — stress on the first syllable. The gg goes hard before o: leggo (LEG-go), leggono — soft before e and i: legge, leggi." },
        { id: "it-u13l3-capire", type: "vocab", front: "capire", reading: "capire", meaning: "to understand", example: { jp: "Scusi, non capisco: parla inglese?", en: "Sorry, I don't understand — do you speak English?" }, drill: { jp: "Non è facile capire.", en: "It isn't easy to understand." }, accept: ["understanding", "to grasp", "to follow"], hint: "\"kah-PEE-reh\" — an -isc- verb: capisco, capisci, capisce, capiamo, capite, capiscono. Ho capito! = got it!" },
      ],
    },
    // Lesson 4: starting and finishing, and the senses.
    {
      id: "it-u13l4",
      unit: 13,
      lesson: 4,
      title: "Vedo e sento",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say when things start and finish and what you see, hear, watch and listen to — il film comincia alle otto, ascolto la radio.",
      items: [
        { id: "it-u13l4-cominciare", type: "vocab", front: "cominciare", reading: "cominciare", meaning: "to begin", example: { jp: "Il film comincia alle otto.", en: "The film starts at eight." }, drill: { jp: "Possiamo cominciare oggi.", en: "We can start today." }, accept: ["to start", "beginning", "starting"], hint: "\"koh-meen-CHAH-reh\" — ci keeps the c soft, and the i drops before e and i: comincio, cominci, comincia. Iniziare means the same." },
        { id: "it-u13l4-finire", type: "vocab", front: "finire", reading: "finire", meaning: "to finish", example: { jp: "Il lavoro finisce alle sei.", en: "Work finishes at six." }, drill: { jp: "Devo finire il lavoro.", en: "I have to finish the work." }, accept: ["to end", "finishing", "to complete", "to run out"], hint: "\"fee-NEE-reh\" — an -isc- verb like capire: finisco, finisci, finisce. È finito = it's over." },
        { id: "it-u13l4-ascoltare", type: "vocab", front: "ascoltare", reading: "ascoltare", meaning: "to listen", example: { jp: "Ascolto la radio e bevo un caffè.", en: "I listen to the radio and drink a coffee." }, drill: { jp: "Devi ascoltare il medico.", en: "You have to listen to the doctor." }, accept: ["to listen to", "listening", "to hear out"], hint: "\"ahs-kohl-TAH-reh\" — no preposition: ascolto la radio = I listen TO the radio. Ascolta! = listen!" },
        { id: "it-u13l4-guardare", type: "vocab", front: "guardare", reading: "guardare", meaning: "to watch", example: { jp: "Guardo un film con Marco.", en: "I'm watching a film with Marco." }, drill: { jp: "Mi piace guardare la neve.", en: "I like watching the snow." }, accept: ["to look at", "to look", "watching"], hint: "\"gwar-DAH-reh\" — no preposition: guardo la piazza = I look AT the square. Guarda! = look!" },
        { id: "it-u13l4-vedere", type: "vocab", front: "vedere", reading: "vedere", meaning: "to see", example: { jp: "Da qui vedo la chiesa e la piazza.", en: "From here I can see the church and the square." }, drill: { jp: "Voglio vedere il museo.", en: "I want to see the museum." }, accept: ["seeing", "to meet (someone)", "to spot"], hint: "\"veh-DEH-reh\" — stress on -de- (unlike chiudere and scrivere). Italian says vedo, not posso vedere. Ci vediamo! = see you!" },
        { id: "it-u13l4-sentire", type: "vocab", front: "sentire", reading: "sentire", meaning: "to hear", example: { jp: "Scusi, non sento bene: il telefono è vecchio.", en: "Sorry, I can't hear well: the phone is old." }, drill: { jp: "Mi piace sentire la pioggia.", en: "I like hearing the rain." }, accept: ["to feel", "to smell", "to taste", "hearing"], hint: "\"sen-TEE-reh\" — hear, but also smell, taste and feel: every sense except sight. Senti! = listen! / hey!" },
      ],
    },
  ],
};

// IT Unit 39 — Il futuro: domani farò (slot: drill) — A2
// Conjugation drill 2: the FUTURO SEMPLICE. 24 new verbs, and EVERY example and
// drill is in the futuro — plans, predictions, upcoming events, promises. A drill
// must keep the infinitive front whole, so drills put the futuro on a frame verb:
// dovrò / potrò / riuscirò a (u36) + infinitive, sarà difficile + infinitive, and a
// 3rd-person modal for the -si fronts (Luca dovrà laurearsi). Endings -ò -ai -à
// -emo -ete -anno on the infinitive stem, -are → -er-: parlerò, festeggerò.
export const IT_UNIT39 = {
  id: "it-u39",
  lang: "it",
  title: "Il futuro: domani farò",
  order: 39,
  stage: "a2",
  lessons: [
    // Lesson 1: plans and ambitions.
    {
      id: "it-u39l1",
      unit: 39,
      lesson: 1,
      title: "Progetti",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about your plans and ambitions — what you'll organise, become, improve and achieve — in the futuro semplice.",
      items: [
        { id: "it-u39l1-organizzare", type: "vocab", front: "organizzare", reading: "organizzare", meaning: "to organise", example: { jp: "Sabato organizzeremo una festa per tutti gli amici.", en: "On Saturday we'll throw a party for all our friends." }, drill: { jp: "Dovrò organizzare il viaggio.", en: "I'll have to organise the trip." }, accept: ["to organize", "to arrange", "to set up"], hint: "\"or-ga-need-DZAH-reh\" — zz is a voiced dz here. Futuro: -are verbs turn the a into e — organizzerò, never organizzarò." },
        { id: "it-u39l1-progettare", type: "vocab", front: "progettare", reading: "progettare", meaning: "to plan", example: { jp: "Domani Marco e Giulia progetteranno il giardino della casa nuova.", en: "Tomorrow Marco and Giulia will plan the garden of their new house." }, drill: { jp: "Potrò progettare la cucina.", en: "I'll be able to design the kitchen." }, accept: ["to design", "to plan out", "to devise"], hint: "\"pro-jet-TAH-reh\" — ge is soft. Futuro progetterò. Il progetto = the project. Architects progettano (design) a house." },
        { id: "it-u39l1-diventare", type: "vocab", front: "diventare", reading: "diventare", meaning: "to become", example: { jp: "Fra poco Luca diventerà papà.", en: "Luca will soon become a dad." }, drill: { jp: "Un giorno potrò diventare medico.", en: "One day I'll be able to become a doctor." }, accept: ["to turn into", "to grow into", "to get"], hint: "\"dee-ven-TAH-reh\" — futuro diventerò. Essere in the past: è diventato. A job takes no article: diventare medico." },
        { id: "it-u39l1-migliorare", type: "vocab", front: "migliorare", reading: "migliorare", meaning: "to improve", example: { jp: "Se studi ogni giorno, il tuo italiano migliorerà presto.", en: "If you study every day, your Italian will soon improve." }, drill: { jp: "Dovrò migliorare il mio italiano.", en: "I'll have to improve my Italian." }, accept: ["to get better", "to make better", "to enhance"], hint: "\"mee-lyo-RAH-reh\" — gli = lly. From migliore. Both with an object (migliorerò il mio italiano) and without (il tempo migliora)." },
        { id: "it-u39l1-raggiungere", type: "vocab", front: "raggiungere", reading: "raggiungere", meaning: "to reach", example: { jp: "Tu vai, io ti raggiungerò al ristorante fra poco.", en: "You go, I'll join you at the restaurant shortly." }, drill: { jp: "Potrò raggiungere la stazione a piedi.", en: "I'll be able to reach the station on foot." }, accept: ["to catch up with", "to get to", "to attain", "to join"], hint: "\"rad-JOON-jeh-reh\" — hold the gg. A place, a person (ti raggiungo = I'll join you) or a goal. Past participle raggiunto." },
        { id: "it-u39l1-realizzare", type: "vocab", front: "realizzare", reading: "realizzare", meaning: "to achieve", example: { jp: "Un giorno realizzerò il mio sogno e aprirò un ristorante.", en: "One day I'll fulfil my dream and open a restaurant." }, drill: { jp: "Potrò realizzare il progetto.", en: "I'll be able to carry out the project." }, accept: ["to fulfil", "to carry out", "to make happen", "to fulfill"], hint: "\"reh-a-leed-DZAH-reh\" — false friend: realizzare un sogno = to make a dream come true. To realise (understand) is rendersi conto." },
      ],
    },
    // Lesson 2: predictions and change.
    {
      id: "it-u39l2",
      unit: 39,
      lesson: 2,
      title: "Previsioni",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Make predictions about change — prices will go up, pollution will go down, problems will be solved — in the futuro.",
      items: [
        { id: "it-u39l2-aumentare", type: "vocab", front: "aumentare", reading: "aumentare", meaning: "to increase", example: { jp: "Fra poco i prezzi aumenteranno ancora.", en: "Soon prices will go up again." }, drill: { jp: "Dovranno aumentare lo stipendio.", en: "They'll have to raise the salary." }, accept: ["to go up", "to rise", "to raise"], hint: "\"ow-men-TAH-reh\" — au is \"ow\". Essere when something goes up (i prezzi sono aumentati), avere when someone raises it (hanno aumentato i prezzi)." },
        { id: "it-u39l2-diminuire", type: "vocab", front: "diminuire", reading: "diminuire", meaning: "to decrease", example: { jp: "Con la nuova legge, l'inquinamento diminuirà.", en: "With the new law, pollution will go down." }, drill: { jp: "Dovremo diminuire i rifiuti.", en: "We'll have to reduce waste." }, accept: ["to go down", "to reduce", "to lower", "to fall"], hint: "\"dee-mee-NWEE-reh\" — an -isc- verb: diminuisce, diminuiscono; futuro diminuirà. Opposite of aumentare." },
        { id: "it-u39l2-costruire", type: "vocab", front: "costruire", reading: "costruire", meaning: "to build", example: { jp: "Qui costruiranno un nuovo ospedale entro due anni.", en: "They'll build a new hospital here within two years." }, drill: { jp: "Potremo costruire una casa.", en: "We'll be able to build a house." }, accept: ["to construct", "to put up", "to erect"], hint: "\"kos-TRWEE-reh\" — -isc-: costruisco, costruisce. Past participle costruito. La costruzione = the building work." },
        { id: "it-u39l2-risolvere", type: "vocab", front: "risolvere", reading: "risolvere", meaning: "to solve", example: { jp: "Tranquillo: domani risolveremo il problema insieme.", en: "Relax: tomorrow we'll solve the problem together." }, drill: { jp: "Riusciremo a risolvere tutto.", en: "We'll manage to sort everything out." }, accept: ["to resolve", "to fix", "to sort out", "to work out"], hint: "\"ree-ZOL-veh-reh\" — stress on ZOL; the s is a z. Past participle risolto: problema risolto = problem solved." },
        { id: "it-u39l2-dipendere", type: "vocab", front: "dipendere", reading: "dipendere", meaning: "to depend", example: { jp: "Domani andremo al mare? Dipenderà dal tempo.", en: "Will we go to the seaside tomorrow? It'll depend on the weather." }, drill: { jp: "Non dovrò dipendere da nessuno.", en: "I won't have to depend on anyone." }, accept: ["to rely", "to be up to", "to hinge on"], hint: "\"dee-PEN-deh-reh\" — stress on PEN. dipendere DA: dipende da te = it's up to you. Dipende! = it depends!" },
        { id: "it-u39l2-sparire", type: "vocab", front: "sparire", reading: "sparire", meaning: "to disappear", example: { jp: "Fra cento anni molti animali spariranno.", en: "In a hundred years many animals will disappear." }, drill: { jp: "Il ghiaccio potrà sparire presto.", en: "The ice could disappear soon." }, accept: ["to vanish", "to go missing", "to fade away"], hint: "\"spa-REE-reh\" — -isc-: sparisco, sparisce. Essere in the past: è sparito." },
      ],
    },
    // Lesson 3: upcoming events.
    {
      id: "it-u39l3",
      unit: 39,
      lesson: 3,
      title: "Ci vedremo",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about events coming up — a phone call, a celebration, a graduation, guests, a meeting — and say what will be put off, in the futuro.",
      items: [
        { id: "it-u39l3-telefonare", type: "vocab", front: "telefonare", reading: "telefonare", meaning: "to make a phone call", example: { jp: "Ti telefonerò appena arriverò a Roma.", en: "I'll phone you as soon as I get to Rome." }, drill: { jp: "Dovrò telefonare alla nonna.", en: "I'll have to phone Grandma." }, accept: ["to phone", "to ring", "to give a call"], hint: "\"teh-leh-foh-NAH-reh\" — telefonare A qualcuno: ti telefono, le telefono. Chiamare takes a direct object: ti chiamo." },
        { id: "it-u39l3-festeggiare", type: "vocab", front: "festeggiare", reading: "festeggiare", meaning: "to celebrate", example: { jp: "Sabato festeggeremo la laurea di Giulia con una grande festa.", en: "On Saturday we'll celebrate Giulia's graduation with a big party." }, drill: { jp: "Potremo festeggiare insieme stasera.", en: "We'll be able to celebrate together tonight." }, accept: ["to party", "to have a celebration", "to mark (an occasion)"], hint: "\"fes-ted-JAH-reh\" — the futuro drops the i: festeggerò. From la festa." },
        { id: "it-u39l3-laurearsi", type: "vocab", front: "laurearsi", reading: "laurearsi", meaning: "to graduate", example: { jp: "Mia sorella si laureerà a luglio e poi cercherà lavoro.", en: "My sister will graduate in July and then look for a job." }, drill: { jp: "Luca dovrà laurearsi a giugno.", en: "Luca will have to graduate in June." }, accept: ["to get a degree", "to finish university", "to take a degree"], hint: "\"low-reh-AR-see\" — reflexive: mi laureo, si laurea; futuro mi laureerò (double e). From la laurea, the degree." },
        { id: "it-u39l3-ospitare", type: "vocab", front: "ospitare", reading: "ospitare", meaning: "to host", example: { jp: "Quest'estate ospiteremo due studenti stranieri.", en: "This summer we'll host two foreign students." }, drill: { jp: "Potremo ospitare tutti gli amici.", en: "We'll be able to put all our friends up." }, accept: ["to put up", "to have as a guest", "to accommodate"], hint: "\"os-pee-TAH-reh\" — stress on TAH. L'ospite = the guest AND the host. Ti ospito io = you can stay at mine." },
        { id: "it-u39l3-partecipare", type: "vocab", front: "partecipare", reading: "partecipare", meaning: "to take part", example: { jp: "Alla riunione di domani parteciperanno tutti i colleghi.", en: "All the colleagues will take part in tomorrow's meeting." }, drill: { jp: "Potrò partecipare alla riunione.", en: "I'll be able to take part in the meeting." }, accept: ["to participate", "to join in", "to attend"], hint: "\"par-teh-chee-PAH-reh\" — the present stresses the third syllable: par-TE-ci-po. partecipare A: partecipo alla festa." },
        { id: "it-u39l3-rimandare", type: "vocab", front: "rimandare", reading: "rimandare", meaning: "to postpone", example: { jp: "Siccome Luca è malato, rimanderemo la cena a sabato.", en: "Since Luca is ill, we'll put the dinner off until Saturday." }, drill: { jp: "Dovremo rimandare la partenza.", en: "We'll have to postpone the departure." }, accept: ["to put off", "to delay", "to send back"], hint: "\"ree-man-DAH-reh\" — ri + mandare (send again). Non rimandare a domani = don't put it off till tomorrow." },
      ],
    },
    // Lesson 4: promises and commitments.
    {
      id: "it-u39l4",
      unit: 39,
      lesson: 4,
      title: "Te lo prometto",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Make promises and commitments — I'll look after it, you'll get used to it, I'll keep my word — in the futuro.",
      items: [
        { id: "it-u39l4-promettere", type: "vocab", front: "promettere", reading: "promettere", meaning: "to promise", example: { jp: "Ti prometto che domani arriverò in orario.", en: "I promise I'll be on time tomorrow." }, drill: { jp: "Non potrò promettere niente.", en: "I won't be able to promise anything." }, accept: ["to pledge", "to give one's word", "to swear"], hint: "\"pro-MET-teh-reh\" — built on mettere: promesso. promettere DI + infinitive: prometto di studiare. La promessa = the promise." },
        { id: "it-u39l4-permettere", type: "vocab", front: "permettere", reading: "permettere", meaning: "to allow", example: { jp: "Il nuovo lavoro mi permetterà di viaggiare di più.", en: "The new job will let me travel more." }, drill: { jp: "Il capo dovrà permettere la pausa.", en: "The boss will have to allow the break." }, accept: ["to let", "to permit", "to enable"], hint: "\"per-MET-teh-reh\" — permettere a qualcuno DI fare: mi permette di uscire. Permesso? = may I come in? Non me lo posso permettere = I can't afford it." },
        { id: "it-u39l4-occuparsi", type: "vocab", front: "occuparsi", reading: "occuparsi", meaning: "to look after", example: { jp: "Mentre sarai in vacanza, mi occuperò io del gatto.", en: "While you're on holiday, I'll look after the cat." }, drill: { jp: "Chi potrà occuparsi del cane", en: "Who'll be able to look after the dog" }, accept: ["to take care of", "to deal with", "to handle"], hint: "\"ok-koo-PAR-see\" — occuparsi DI: mi occupo io dei bambini. Of your job too: di cosa ti occupi? = what do you do?" },
        { id: "it-u39l4-abituarsi", type: "vocab", front: "abituarsi", reading: "abituarsi", meaning: "to get used to", example: { jp: "Adesso è difficile, ma ti abituerai presto al nuovo lavoro.", en: "It's hard now, but you'll soon get used to the new job." }, drill: { jp: "Sarà difficile abituarsi al freddo.", en: "It'll be hard to get used to the cold." }, accept: ["to adapt", "to become accustomed", "to grow used to"], hint: "\"a-bee-TWAR-see\" — abituarsi A: mi abituo al caldo. From l'abitudine, the habit." },
        { id: "it-u39l4-mantenere", type: "vocab", front: "mantenere", reading: "mantenere", meaning: "to keep (a promise)", example: { jp: "Manterrò quello che ti ho promesso, anche se sarà difficile.", en: "I'll keep the promise I made you, even if it's hard." }, drill: { jp: "Dovrà mantenere la famiglia.", en: "He'll have to support the family." }, accept: ["to maintain", "to keep up", "to support"], hint: "\"man-teh-NEH-reh\" — conjugates like tenere: mantengo; futuro manterrò (double r). Keep a promise, keep something up, or support someone: mantenere la famiglia." },
        { id: "it-u39l4-interessarsi", type: "vocab", front: "interessarsi", reading: "interessarsi", meaning: "to be interested", example: { jp: "Quando sarai più grande, ti interesserai anche tu di politica.", en: "When you're older, you'll get interested in politics too." }, drill: { jp: "Marco dovrà interessarsi al progetto.", en: "Marco will have to take an interest in the project." }, accept: ["to take an interest", "to care about", "to be into"], hint: "\"een-teh-res-SAR-see\" — interessarsi DI or A: mi interesso di musica. Mi interessa = it interests me, no -si needed." },
      ],
    },
  ],
};

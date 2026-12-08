// IT Unit 46 — Verbi di tutti i giorni (slot: coverage) — A2
// Coverage: 24 high-frequency verbs no theme unit owns — explain/show/thank,
// switch on/off and handle things, body movement and force, and events
// (succedere, servire, durare). Reflexive fronts (accorgersi, muoversi, sedersi,
// fermarsi, fidarsi) keep the -si infinitive in the drill via an impersonal frame.
// Relies on: A1 modals (u3, u13), u14 passato prossimo, u38 imperfetto, u36 riuscire.
// u47 carries the second half (mistakes, thinking, lending, filling).
export const IT_UNIT46 = {
  id: "it-u46",
  lang: "it",
  title: "Verbi di tutti i giorni",
  order: 46,
  stage: "a2",
  lessons: [
    {
      id: "it-u46l1",
      unit: 46,
      lesson: 1,
      title: "Spiegare e mostrare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Ask someone to explain or show you something, thank them, ask to be forgiven, and say you recognised or noticed something.",
      items: [
        { id: "it-u46l1-spiegare", type: "vocab", front: "spiegare", reading: "spiegare", meaning: "to explain", example: { jp: "Puoi spiegare di nuovo la domanda? Non ho capito.", en: "Can you explain the question again? I didn't understand." }, drill: { jp: "Mi puoi spiegare il problema", en: "Can you explain the problem to me" }, accept: ["clarify", "make clear", "describe", "go through"], hint: "\"spyeh-GAH-reh\" — add an h to keep the g hard: io spiego, tu spieghi. Spiegare A qualcuno = to explain to someone." },
        { id: "it-u46l1-mostrare", type: "vocab", front: "mostrare", reading: "mostrare", meaning: "to show", example: { jp: "Il commesso mi mostra una giacca, ma è troppo cara.", en: "The shop assistant shows me a jacket, but it's too expensive." }, drill: { jp: "Voglio mostrare la città a Marco", en: "I want to show Marco the city" }, accept: ["display", "point out", "reveal", "present"], hint: "\"moh-STRAH-reh\" — the root of la mostra, an exhibition (u35). Mostrare qualcosa A qualcuno." },
        { id: "it-u46l1-ringraziare", type: "vocab", front: "ringraziare", reading: "ringraziare", meaning: "to thank", example: { jp: "Ho ringraziato la signora perché mi ha aiutato con la valigia.", en: "I thanked the lady because she helped me with my suitcase." }, drill: { jp: "Devo ringraziare la nonna per il regalo", en: "I have to thank Grandma for the present" }, accept: ["say thank you", "give thanks", "express thanks", "thank you"], hint: "\"reen-grah-TSYAH-reh\" — built on grazie. Ringraziare qualcuno PER qualcosa: ti ringrazio per il regalo." },
        { id: "it-u46l1-perdonare", type: "vocab", front: "perdonare", reading: "perdonare", meaning: "to forgive", example: { jp: "Mi dispiace per ieri: mi puoi perdonare?", en: "I'm sorry about yesterday — can you forgive me?" }, drill: { jp: "Non è facile perdonare un amico", en: "It isn't easy to forgive a friend" }, accept: ["pardon", "excuse", "let off", "absolve"], hint: "\"per-doh-NAH-reh\" — same root as English pardon. Mi perdoni, signora = excuse me / forgive me (formal)." },
        { id: "it-u46l1-riconoscere", type: "vocab", front: "riconoscere", reading: "riconoscere", meaning: "to recognise", example: { jp: "Non ti ho riconosciuto con il cappello nuovo!", en: "I didn't recognise you with the new hat!" }, drill: { jp: "Non riesco a riconoscere la strada", en: "I can't recognise the road" }, accept: ["recognize", "identify", "know", "spot", "to recognize"], hint: "\"ree-koh-NOH-sheh-reh\" — conoscere (u4) with ri-: to know again. Past riconosciuto; sc before e is sh." },
        { id: "it-u46l1-accorgersi", type: "vocab", front: "accorgersi", reading: "accorgersi", meaning: "to notice", example: { jp: "Non mi sono accorto che era già tardi.", en: "I didn't notice it was already late." }, drill: { jp: "È facile non accorgersi di niente", en: "It's easy not to notice anything" }, accept: ["spot", "become aware", "perceive", "pick up on"], hint: "\"ahk-KOR-jer-see\" — always reflexive, past with essere: mi sono accorto / accorta. Accorgersi DI qualcosa = to notice something." },
      ],
    },
    {
      id: "it-u46l2",
      unit: 46,
      lesson: 2,
      title: "Accendere e spegnere",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Switch things on and off, touch, shift and repair them, and pick things up.",
      items: [
        { id: "it-u46l2-accendere", type: "vocab", front: "accendere", reading: "accendere", meaning: "to switch on", example: { jp: "Quando torno a casa accendo subito la luce e la radio.", en: "When I get home I switch on the light and the radio straight away." }, drill: { jp: "Puoi accendere la luce per favore", en: "Can you switch on the light please" }, accept: ["turn on", "put on", "light", "ignite"], hint: "\"aht-CHEN-deh-reh\" — stress on CHEN. Past acceso: ho acceso il computer. Also to light a fire." },
        { id: "it-u46l2-spegnere", type: "vocab", front: "spegnere", reading: "spegnere", meaning: "to switch off", example: { jp: "Prima di andare a letto spengo il telefono.", en: "Before going to bed I switch off my phone." }, drill: { jp: "Devi spegnere la luce in cucina", en: "You have to switch off the kitchen light" }, accept: ["turn off", "put out", "shut off", "extinguish"], hint: "\"SPEH-nyeh-reh\" — gn is ny; stress on the first syllable. Irregular: spengo, spegni; past spento." },
        { id: "it-u46l2-toccare", type: "vocab", front: "toccare", reading: "toccare", meaning: "to touch", example: { jp: "Non toccare il piatto, è molto caldo!", en: "Don't touch the plate, it's very hot!" }, drill: { jp: "Il bambino vuole toccare il gatto", en: "The child wants to touch the cat" }, accept: ["feel", "handle", "lay hands on", "tap"], hint: "\"tohk-KAH-reh\" — held kk; add an h to keep it hard: tocchi. Tocca a te = it's your turn." },
        { id: "it-u46l2-spostare", type: "vocab", front: "spostare", reading: "spostare", meaning: "to shift", example: { jp: "Mi aiuti a spostare il divano? È troppo pesante.", en: "Will you help me shift the sofa? It's too heavy." }, drill: { jp: "Domani devo spostare la macchina", en: "Tomorrow I have to move the car" }, accept: ["move", "relocate", "move around", "put somewhere else"], hint: "\"spoh-STAH-reh\" — moving a THING (or a date). Moving yourself is muoversi; moving house is trasferirsi (u30)." },
        { id: "it-u46l2-riparare", type: "vocab", front: "riparare", reading: "riparare", meaning: "to repair", example: { jp: "Il meccanico ha riparato la macchina in un giorno.", en: "The mechanic repaired the car in one day." }, drill: { jp: "Mio padre sa riparare tutto", en: "My father can repair anything" }, accept: ["fix", "mend", "restore", "fix up"], hint: "\"ree-pah-RAH-reh\" — same root as repair. Also to shelter: ripararsi dalla pioggia = to take shelter from the rain." },
        { id: "it-u46l2-raccogliere", type: "vocab", front: "raccogliere", reading: "raccogliere", meaning: "to pick up", example: { jp: "In autunno raccogliamo le foglie in giardino.", en: "In autumn we gather up the leaves in the garden." }, drill: { jp: "Puoi raccogliere la penna per favore", en: "Can you pick up the pen please" }, accept: ["gather", "collect", "pick", "harvest"], hint: "\"rahk-KOH-lyeh-reh\" — gli is a soft lly. Irregular: raccolgo, past raccolto. From the floor, a collection, or a harvest." },
      ],
    },
    {
      id: "it-u46l3",
      unit: 46,
      lesson: 3,
      title: "Muoversi",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about moving your body — move, sit down, stop — and about pulling, pushing and throwing things.",
      items: [
        { id: "it-u46l3-muoversi", type: "vocab", front: "muoversi", reading: "muoversi", meaning: "to move", example: { jp: "Il gatto dorme sul divano e non si muove.", en: "The cat sleeps on the sofa and doesn't move." }, drill: { jp: "Non è facile muoversi in città", en: "It isn't easy to get around in the city" }, accept: ["get around", "get moving", "stir", "budge"], hint: "\"MWOH-ver-see\" — stress on the first syllable. Irregular: mi muovo, ci muoviamo. Muoviti! = get a move on!" },
        { id: "it-u46l3-sedersi", type: "vocab", front: "sedersi", reading: "sedersi", meaning: "to sit down", example: { jp: "Entra e siediti, arrivo subito.", en: "Come in and sit down, I'll be right there." }, drill: { jp: "Il signore vuole sedersi qui", en: "The gentleman wants to sit here" }, accept: ["sit", "take a seat", "be seated", "have a seat"], hint: "\"seh-DEHR-see\" — irregular: mi siedo, ti siedi. Seated = seduto. Formal \"please sit\": si accomodi." },
        { id: "it-u46l3-fermarsi", type: "vocab", front: "fermarsi", reading: "fermarsi", meaning: "to come to a stop", example: { jp: "Il treno si ferma a Bologna per dieci minuti.", en: "The train stops in Bologna for ten minutes." }, drill: { jp: "È meglio fermarsi qui stasera", en: "It's better to stop here tonight" }, accept: ["stop", "halt", "pull up", "stay"], hint: "\"fer-MAR-see\" — a bus stop is la fermata (u18). Fermarsi = stop yourself; fermare = stop someone or something else." },
        { id: "it-u46l3-tirare", type: "vocab", front: "tirare", reading: "tirare", meaning: "to pull", example: { jp: "Per aprire la porta devi tirare, non spingere.", en: "To open the door you have to pull, not push." }, drill: { jp: "Il cane vuole tirare la coperta", en: "The dog wants to pull the blanket" }, accept: ["tug", "drag", "draw", "yank"], hint: "\"tee-RAH-reh\" — written on doors: TIRARE = pull, SPINGERE = push. Tira vento = the wind is blowing." },
        { id: "it-u46l3-spingere", type: "vocab", front: "spingere", reading: "spingere", meaning: "to push", example: { jp: "C'era troppa gente e tutti spingevano per salire sul treno.", en: "There were too many people and everyone was pushing to get on the train." }, drill: { jp: "Mi aiuti a spingere la macchina", en: "Will you help me push the car" }, accept: ["shove", "press", "thrust", "nudge"], hint: "\"SPEEN-jeh-reh\" — stress on the first syllable. Irregular past: spinto. The push sign on Italian doors." },
        { id: "it-u46l3-lanciare", type: "vocab", front: "lanciare", reading: "lanciare", meaning: "to throw", example: { jp: "Luca lancia le chiavi a Sara dalla finestra.", en: "Luca throws the keys to Sara from the window." }, drill: { jp: "Non devi lanciare la pietra", en: "You mustn't throw the stone" }, accept: ["toss", "hurl", "fling", "launch"], hint: "\"lahn-CHAH-reh\" — same root as launch: lanciare un prodotto = to launch a product. The i only softens the c." },
      ],
    },
    {
      id: "it-u46l4",
      unit: 46,
      lesson: 4,
      title: "Che cosa succede?",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Ask what happened, say what something is for and how long it lasts, and talk about getting things, respect and trust.",
      items: [
        { id: "it-u46l4-succedere", type: "vocab", front: "succedere", reading: "succedere", meaning: "to happen", example: { jp: "Che cosa è successo ieri sera? Nessuno mi ha detto niente.", en: "What happened last night? Nobody told me anything." }, drill: { jp: "Può succedere a tutti", en: "It can happen to anyone" }, accept: ["occur", "take place", "come about", "go on"], hint: "\"soot-CHEH-deh-reh\" — past with essere: che cosa è successo? = what happened? NOT \"succeed\" — that is riuscire (u36)." },
        { id: "it-u46l4-servire", type: "vocab", front: "servire", reading: "servire", meaning: "to serve", example: { jp: "A che cosa serve questa scatola? — Serve per i documenti.", en: "What's this box for? — It's for documents." }, drill: { jp: "Il cameriere deve servire il vino", en: "The waiter has to serve the wine" }, accept: ["be useful", "be needed", "be for", "wait on"], hint: "\"ser-VEE-reh\" — two jobs: serve (food, a customer) and be needed: mi serve una penna = I need a pen. A che serve? = what's it for?" },
        { id: "it-u46l4-durare", type: "vocab", front: "durare", reading: "durare", meaning: "to go on for", example: { jp: "Il film dura due ore, ma non è mai noioso.", en: "The film lasts two hours, but it's never boring." }, drill: { jp: "La lezione non può durare tre ore", en: "The lesson can't last three hours" }, accept: ["last", "continue", "keep going", "endure"], hint: "\"doo-RAH-reh\" — past with essere: è durato un'ora. Durante (u28) = during — the same root: what lasts through." },
        { id: "it-u46l4-ottenere", type: "vocab", front: "ottenere", reading: "ottenere", meaning: "to obtain", example: { jp: "Dopo tre mesi ho finalmente ottenuto il permesso.", en: "After three months I finally got the permit." }, drill: { jp: "Non è facile ottenere un prestito", en: "It isn't easy to get a loan" }, accept: ["get", "gain", "achieve", "acquire"], hint: "\"ot-teh-NEH-reh\" — tenere (u38) with ot-, and it conjugates like it: ottengo, ottieni; past ottenuto." },
        { id: "it-u46l4-rispettare", type: "vocab", front: "rispettare", reading: "rispettare", meaning: "to respect", example: { jp: "Mio nonno era molto serio, ma tutti lo rispettavano.", en: "My grandfather was very serious, but everyone respected him." }, drill: { jp: "Dobbiamo rispettare la legge", en: "We must respect the law" }, accept: ["honour", "obey", "comply with", "observe", "honor"], hint: "\"ree-spet-TAH-reh\" — held tt. People AND rules: rispettare la legge = obey the law. Il rispetto = respect (noun)." },
        { id: "it-u46l4-fidarsi", type: "vocab", front: "fidarsi", reading: "fidarsi", meaning: "to trust", example: { jp: "Puoi fidarti di Paolo, è una persona onesta.", en: "You can trust Paolo, he's an honest person." }, drill: { jp: "È importante fidarsi degli amici", en: "It's important to trust your friends" }, accept: ["rely on", "count on", "believe in", "have faith in"], hint: "\"fee-DAR-see\" — always fidarsi DI: mi fido di te = I trust you. Fidelity and fido share the root." },
      ],
    },
  ],
};

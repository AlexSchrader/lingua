// IT Unit 48 — Aggettivi utili (slot: coverage) — A2
// Coverage: frequent adjectives A1 u10 and the A2 theme units left out —
// judging statements (vero, falso, giusto, chiaro), everyday opposites
// (corto/breve, ricco/povero, libero/impegnato), taste and cooking state
// (dolce, salato, amaro, fresco, crudo, cotto) and practical judgements.
// Every front is masculine singular, so every drill's noun is too (§5).
// dolce the adjective is a separate card from il dolce, dessert (u43).
export const IT_UNIT48 = {
  id: "it-u48",
  lang: "it",
  title: "Aggettivi utili",
  order: 48,
  stage: "a2",
  lessons: [
    {
      id: "it-u48l1",
      unit: 48,
      lesson: 1,
      title: "Vero o falso?",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say whether something is true or false, fair or not, clear, simple or complicated.",
      items: [
        { id: "it-u48l1-vero", type: "vocab", front: "vero", reading: "vero", meaning: "true", example: { jp: "Non è vero: ieri non sono uscito di casa.", en: "That's not true: I didn't leave the house yesterday." }, drill: { jp: "Questo racconto è vero", en: "This story is true" }, accept: ["real", "right", "correct", "genuine"], hint: "\"VEH-roh\" — tagged on the end, vero? = isn't it? / right?: sei italiano, vero? Davvero (u44) is da + vero." },
        { id: "it-u48l1-falso", type: "vocab", front: "falso", reading: "falso", meaning: "false", example: { jp: "Questa notizia è falsa: non è successo niente.", en: "This news is false: nothing happened." }, drill: { jp: "Il passaporto è falso", en: "The passport is fake" }, accept: ["fake", "untrue", "wrong", "forged"], hint: "\"FAHL-soh\" — fake as well as untrue: un falso = a forgery. Vero o falso? = true or false?" },
        { id: "it-u48l1-giusto", type: "vocab", front: "giusto", reading: "giusto", meaning: "fair", example: { jp: "Non è giusto: io pulisco sempre e tu non fai niente!", en: "It's not fair: I always clean and you do nothing!" }, drill: { jp: "Il prezzo mi sembra giusto", en: "The price seems fair to me" }, accept: ["right", "correct", "just", "proper"], hint: "\"JOO-stoh\" — fair AND right: la risposta giusta = the right answer. Giusto! = exactly! Usually not \"just\" meaning only — that is solo." },
        { id: "it-u48l1-chiaro", type: "vocab", front: "chiaro", reading: "chiaro", meaning: "clear", example: { jp: "Il cielo è chiaro, senza nuvole.", en: "The sky is clear, without clouds." }, drill: { jp: "Il messaggio non è chiaro", en: "The message isn't clear" }, accept: ["obvious", "plain", "light", "evident"], hint: "\"KYAH-roh\" — ch is k. Clear AND light in colour: blu chiaro = light blue. Chiaro! = got it / of course." },
        { id: "it-u48l1-semplice", type: "vocab", front: "semplice", reading: "semplice", meaning: "simple", example: { jp: "La ricetta è semplice: pane, olio e pomodoro.", en: "The recipe is simple: bread, oil and tomato." }, drill: { jp: "Il problema è semplice", en: "The problem is simple" }, accept: ["easy", "plain", "straightforward", "basic"], hint: "\"SEM-plee-cheh\" — stress on the first syllable; one form for masculine and feminine. Semplicemente = simply." },
        { id: "it-u48l1-complicato", type: "vocab", front: "complicato", reading: "complicato", meaning: "complicated", example: { jp: "Il modulo è complicato e non capisco cosa scrivere.", en: "The form is complicated and I don't understand what to write." }, drill: { jp: "Il contratto è molto complicato", en: "The contract is very complicated" }, accept: ["complex", "difficult", "tricky", "involved"], hint: "\"kom-plee-KAH-toh\" — stress on KAH. Che complicato! = how complicated! Opposite: semplice." },
      ],
    },
    {
      id: "it-u48l2",
      unit: 48,
      lesson: 2,
      title: "Ricco e povero",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Use everyday opposites — short and brief, rich and poor, free and busy.",
      items: [
        { id: "it-u48l2-corto", type: "vocab", front: "corto", reading: "corto", meaning: "short", example: { jp: "Ho i capelli corti, ma mia sorella li ha lunghi.", en: "I have short hair, but my sister has long hair." }, drill: { jp: "Il vestito è troppo corto", en: "The dress is too short" }, accept: ["not long", "cropped", "skimpy", "short in length"], hint: "\"KOR-toh\" — short in LENGTH. Short in height is basso (u10); short in time is breve. Opposite: lungo." },
        { id: "it-u48l2-breve", type: "vocab", front: "breve", reading: "breve", meaning: "brief", example: { jp: "La riunione è stata breve: solo dieci minuti.", en: "The meeting was brief: only ten minutes." }, drill: { jp: "Il viaggio è stato breve", en: "The trip was short" }, accept: ["short", "quick", "concise", "short-lived"], hint: "\"BREH-veh\" — short in TIME, not size: una breve vacanza. One form for both genders. In breve = in short." },
        { id: "it-u48l2-ricco", type: "vocab", front: "ricco", reading: "ricco", meaning: "rich", example: { jp: "Suo zio è molto ricco, ma vive in una casa piccola.", en: "His uncle is very rich, but he lives in a small house." }, drill: { jp: "Il proprietario è molto ricco", en: "The owner is very rich" }, accept: ["wealthy", "well-off", "loaded", "affluent"], hint: "\"REEK-koh\" — held kk. The plural ricchi adds an h to keep it hard. Rich food too: un piatto ricco." },
        { id: "it-u48l2-povero", type: "vocab", front: "povero", reading: "povero", meaning: "poor", example: { jp: "Povero Luca! Ha perso di nuovo il treno.", en: "Poor Luca! He's missed the train again." }, drill: { jp: "Il quartiere è molto povero", en: "The neighbourhood is very poor" }, accept: ["needy", "hard up", "badly off", "unlucky"], hint: "\"POH-veh-roh\" — stress on the FIRST syllable. Before a noun it means pitiable: povero Luca! La povertà (u32) = poverty." },
        { id: "it-u48l2-libero", type: "vocab", front: "libero", reading: "libero", meaning: "free (not busy)", example: { jp: "Sei libero sabato sera? C'è una festa da Giulia.", en: "Are you free on Saturday evening? There's a party at Giulia's." }, drill: { jp: "Questo posto è libero", en: "This seat is free" }, accept: ["free", "available", "not busy", "vacant", "unoccupied"], hint: "\"LEE-beh-roh\" — stress on the first syllable. Free as in not taken or not busy; free of charge is gratis (u27). È libero? = is this seat taken?" },
        { id: "it-u48l2-impegnato", type: "vocab", front: "impegnato", reading: "impegnato", meaning: "busy", example: { jp: "Questa settimana sono molto impegnata con il lavoro.", en: "This week I'm very busy with work." }, drill: { jp: "Mio fratello è sempre impegnato", en: "My brother is always busy" }, accept: ["occupied", "tied up", "engaged", "committed"], hint: "\"eem-peh-NYAH-toh\" — gn is ny. Busy with commitments (un impegno = an engagement, a commitment); also committed to a cause." },
      ],
    },
    {
      id: "it-u48l3",
      unit: 48,
      lesson: 3,
      title: "Dolce e salato",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say how food tastes — sweet, salty, bitter — and whether it's fresh, raw or cooked.",
      items: [
        { id: "it-u48l3-dolce", type: "vocab", front: "dolce", reading: "dolce", meaning: "sweet", example: { jp: "Le pere sono dolci, ma il limone no.", en: "Pears are sweet, but lemons aren't." }, drill: { jp: "Il caffè è troppo dolce", en: "The coffee is too sweet" }, accept: ["sugary", "gentle", "soft", "mild"], hint: "\"DOHL-cheh\" — one form for both genders. Also gentle: una persona dolce. As a noun, il dolce = dessert (u43)." },
        { id: "it-u48l3-salato", type: "vocab", front: "salato", reading: "salato", meaning: "salty", example: { jp: "Questa carne è troppo salata: ho messo troppo sale.", en: "This meat is too salty: I put too much salt in." }, drill: { jp: "Il formaggio è molto salato", en: "The cheese is very salty" }, accept: ["salted", "savoury", "pricey", "steep", "savory"], hint: "\"sah-LAH-toh\" — from il sale (u40). Slang for expensive too: un conto salato = a steep bill." },
        { id: "it-u48l3-amaro", type: "vocab", front: "amaro", reading: "amaro", meaning: "bitter", example: { jp: "Bevo il caffè amaro, senza zucchero.", en: "I drink my coffee unsweetened, without sugar." }, drill: { jp: "Questo vino è amaro", en: "This wine is bitter" }, accept: ["unsweetened", "harsh", "acrid", "sharp"], hint: "\"ah-MAH-roh\" — caffè amaro = coffee with no sugar. Un amaro is a bitter herbal liqueur drunk after dinner." },
        { id: "it-u48l3-fresco", type: "vocab", front: "fresco", reading: "fresco", meaning: "fresh", example: { jp: "Al mercato compro sempre pesce fresco.", en: "At the market I always buy fresh fish." }, drill: { jp: "Il pane è fresco", en: "The bread is fresh" }, accept: ["cool", "new", "chilly", "crisp"], hint: "\"FREH-skoh\" — fresh AND cool: fa fresco = it's cool out. The plural freschi adds an h to keep the k." },
        { id: "it-u48l3-crudo", type: "vocab", front: "crudo", reading: "crudo", meaning: "raw", example: { jp: "Non mangio la carne cruda, solo cotta.", en: "I don't eat raw meat, only cooked." }, drill: { jp: "Il pollo è ancora crudo", en: "The chicken is still raw" }, accept: ["uncooked", "rare", "underdone", "unprocessed"], hint: "\"KROO-doh\" — same root as crude. Prosciutto crudo = cured raw ham; prosciutto cotto = cooked ham." },
        { id: "it-u48l3-cotto", type: "vocab", front: "cotto", reading: "cotto", meaning: "cooked", example: { jp: "Le patate sono cotte? — Sì, puoi spegnere il fuoco.", en: "Are the potatoes cooked? — Yes, you can turn off the heat." }, drill: { jp: "Il riso non è ancora cotto", en: "The rice isn't cooked yet" }, accept: ["done", "baked", "boiled", "ready"], hint: "\"KOT-toh\" — held tt; the past participle of cuocere, to cook. Ben cotto = well done; al dente = cooked but still firm." },
      ],
    },
    {
      id: "it-u48l4",
      unit: 48,
      lesson: 4,
      title: "Utile o pericoloso?",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say whether something is necessary, useful, dangerous, comfortable or noisy — and tell someone to be careful.",
      items: [
        { id: "it-u48l4-necessario", type: "vocab", front: "necessario", reading: "necessario", meaning: "necessary", example: { jp: "Il passaporto è necessario per questo viaggio.", en: "A passport is necessary for this trip." }, drill: { jp: "Questo documento non è necessario", en: "This document isn't necessary" }, accept: ["needed", "essential", "required", "indispensable"], hint: "\"neh-cheh-SAH-ryoh\" — one c, held ss. Non è necessario = there's no need — a gentle \"no thanks\"." },
        { id: "it-u48l4-utile", type: "vocab", front: "utile", reading: "utile", meaning: "useful", example: { jp: "Questa mappa è molto utile per i turisti.", en: "This map is very useful for tourists." }, drill: { jp: "Il cellulare è molto utile", en: "The mobile phone is very useful" }, accept: ["handy", "helpful", "of use", "practical"], hint: "\"OO-tee-leh\" — stress on the FIRST syllable; one form for both genders. Opposite: inutile = useless." },
        { id: "it-u48l4-pericoloso", type: "vocab", front: "pericoloso", reading: "pericoloso", meaning: "dangerous", example: { jp: "Questa strada è pericolosa di notte: prendi un taxi.", en: "This road is dangerous at night: take a taxi." }, drill: { jp: "Il lupo è pericoloso", en: "The wolf is dangerous" }, accept: ["risky", "unsafe", "hazardous", "perilous"], hint: "\"peh-ree-koh-LOH-zoh\" — il pericolo = danger (English peril). The s between vowels is z." },
        { id: "it-u48l4-comodo", type: "vocab", front: "comodo", reading: "comodo", meaning: "comfortable", example: { jp: "Le scarpe nuove sono comode: posso camminare tutto il giorno.", en: "The new shoes are comfortable: I can walk all day." }, drill: { jp: "Il letto è molto comodo", en: "The bed is very comfortable" }, accept: ["comfy", "convenient", "handy", "cosy", "cozy"], hint: "\"KOH-moh-doh\" — stress on the FIRST syllable. Also convenient: è comodo = it's handy. Si metta comodo = make yourself at home." },
        { id: "it-u48l4-attento", type: "vocab", front: "attento", reading: "attento", meaning: "careful", example: { jp: "Stai attento quando attraversi la strada.", en: "Be careful when you cross the road." }, drill: { jp: "Marco è sempre molto attento", en: "Marco is always very careful" }, accept: ["attentive", "alert", "watchful", "cautious"], hint: "\"aht-TEN-toh\" — held tt. Attento! / Attenta! = watch out! Also attentive: attento in classe." },
        { id: "it-u48l4-rumoroso", type: "vocab", front: "rumoroso", reading: "rumoroso", meaning: "noisy", example: { jp: "Il nostro vicino è molto rumoroso: ascolta musica fino a tardi.", en: "Our neighbour is very noisy: he plays music till late." }, drill: { jp: "Il ristorante è troppo rumoroso", en: "The restaurant is too noisy" }, accept: ["loud", "rowdy", "boisterous", "clamorous"], hint: "\"roo-moh-ROH-zoh\" — from il rumore, noise. The s between vowels is z. Opposite: tranquillo (u22)." },
      ],
    },
  ],
};

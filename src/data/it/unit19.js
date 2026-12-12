// IT Unit 19 — La giornata (slot: coverage-5) — A1
// The daily routine (svegliarsi, alzarsi, vestirsi), the parts of the day, the
// high-frequency verbs no theme unit carries (dare, dire, pensare, aiutare…)
// and free-time verbs. Relies on: u3 mi piace/volere, u10 facile/difficile,
// u13 potere/dovere/sapere, u14 passato prossimo, u17 presto/tardi/di solito.
// -si fronts sit in the impersonal frame "È bello/difficile/importante + -si
// infinitive" in drills: after a modal the clitic changes (devo alzarmi).
// Deferred: the reflexive past (mi sono alzato) — examples stay in the present.
export const IT_UNIT19 = {
  id: "it-u19",
  lang: "it",
  title: "La giornata",
  order: 19,
  stage: "a1",
  lessons: [
    {
      id: "it-u19l1",
      unit: 19,
      lesson: 1,
      title: "La mattina",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Describe how your day starts — waking up, getting up, getting dressed — and say morning, afternoon or evening.",
      items: [
        { id: "it-u19l1-svegliarsi", type: "vocab", front: "svegliarsi", reading: "svegliarsi", meaning: "to wake up", example: { jp: "Di solito mi sveglio alle sette.", en: "I usually wake up at seven." }, drill: { jp: "È bello svegliarsi tardi la domenica", en: "It's nice to wake up late on Sundays" }, accept: ["wake", "awaken", "come awake"], hint: "\"zveh-LYAR-see\" — gli is lly. Mi sveglio = I wake up; without -si, svegliare is to wake someone else." },
        { id: "it-u19l1-alzarsi", type: "vocab", front: "alzarsi", reading: "alzarsi", meaning: "to get up", example: { jp: "La domenica mi alzo tardi.", en: "On Sundays I get up late." }, drill: { jp: "È difficile alzarsi presto in inverno", en: "It's hard to get up early in winter" }, accept: ["rise", "get out of bed", "stand up"], hint: "\"al-TSAR-see\" — z is ts. Waking and getting out of bed are two verbs: mi sveglio, e mi alzo." },
        { id: "it-u19l1-vestirsi", type: "vocab", front: "vestirsi", reading: "vestirsi", meaning: "to get dressed", example: { jp: "Mi vesto e vado al lavoro.", en: "I get dressed and go to work." }, drill: { jp: "È importante vestirsi bene", en: "It's important to dress well" }, accept: ["dress oneself", "put clothes on", "dress up"], hint: "\"veh-STEER-see\" — the verb behind il vestito: mi vesto, ti vesti." },
        { id: "it-u19l1-lamattina", type: "vocab", front: "la mattina", reading: "lamattina", meaning: "morning", example: { jp: "La mattina bevo un caffè.", en: "In the morning I drink a coffee." }, drill: { jp: "Studio sempre la mattina", en: "I always study in the morning" }, accept: ["mornings", "in the morning", "forenoon"], hint: "\"mat-TEE-na\" — held tt. With the article it means \"in the mornings\": la mattina lavoro. The greeting is buongiorno." },
        { id: "it-u19l1-ilpomeriggio", type: "vocab", front: "il pomeriggio", reading: "ilpomeriggio", meaning: "afternoon", example: { jp: "Oggi pomeriggio ho una riunione.", en: "This afternoon I have a meeting." }, drill: { jp: "Il pomeriggio vado al parco", en: "In the afternoon I go to the park" }, accept: ["afternoons", "in the afternoon", "after lunch"], hint: "\"poh-meh-REED-joh\" — post meridiem, after midday. Oggi pomeriggio = this afternoon." },
        { id: "it-u19l1-lasera", type: "vocab", front: "la sera", reading: "lasera", meaning: "evening", example: { jp: "La sera mangio con la famiglia.", en: "In the evening I eat with the family." }, drill: { jp: "La sera esco con gli amici", en: "In the evening I go out with friends" }, accept: ["evenings", "in the evening", "evening time"], hint: "\"SEH-ra\" — la sera = in the evening; buonasera is its greeting. Stasera = this evening." },
      ],
    },
    {
      id: "it-u19l2",
      unit: 19,
      lesson: 2,
      title: "Dare e dire",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Use the core verbs of giving, saying, calling, thinking, believing and playing.",
      items: [
        { id: "it-u19l2-dare", type: "vocab", front: "dare", reading: "dare", meaning: "to give", example: { jp: "Mi dai il libro, per favore?", en: "Can you give me the book, please?" }, drill: { jp: "Devo dare il libro a Luca", en: "I have to give the book to Luca" }, accept: ["hand", "hand over", "give away"], hint: "\"DAH-reh\" — irregular: do, dai, dà, diamo, danno. Lui dà takes an accent so it is not da (from)." },
        { id: "it-u19l2-dire", type: "vocab", front: "dire", reading: "dire", meaning: "to say", example: { jp: "Cosa dice il medico?", en: "What does the doctor say?" }, drill: { jp: "Non so cosa dire", en: "I don't know what to say" }, accept: ["tell", "state", "mention"], hint: "\"DEE-reh\" — irregular: dico, dici, dice; past ho detto. Come si dice…? = How do you say…?" },
        { id: "it-u19l2-chiamare", type: "vocab", front: "chiamare", reading: "chiamare", meaning: "to call", example: { jp: "Domani chiamo il medico.", en: "Tomorrow I'll call the doctor." }, drill: { jp: "Devo chiamare la nonna", en: "I have to call grandma" }, accept: ["phone", "ring", "call up"], hint: "\"kyah-MAH-reh\" — to phone, or to call out. With -si it is chiamarsi: mi chiamo = I'm called." },
        { id: "it-u19l2-pensare", type: "vocab", front: "pensare", reading: "pensare", meaning: "to think", example: { jp: "Penso spesso a Giulia.", en: "I often think about Giulia." }, drill: { jp: "Devo pensare al viaggio", en: "I have to think about the trip" }, accept: ["think about", "reckon", "suppose"], hint: "\"pen-SAH-reh\" — think ABOUT is pensare A: penso a te. Penso di sì = I think so." },
        { id: "it-u19l2-credere", type: "vocab", front: "credere", reading: "credere", meaning: "to believe", example: { jp: "Non credo, ma è possibile.", en: "I don't think so, but it's possible." }, drill: { jp: "Voglio credere a Paolo", en: "I want to believe Paolo" }, accept: ["trust", "think so", "have faith"], hint: "\"KREH-deh-reh\" — stress on the FIRST syllable. You believe A someone: credo a Giulia." },
        { id: "it-u19l2-giocare", type: "vocab", front: "giocare", reading: "giocare", meaning: "to play", example: { jp: "I bambini giocano nel parco.", en: "The children are playing in the park." }, drill: { jp: "Mi piace giocare a carte", en: "I like playing cards" }, accept: ["play a game", "play sports", "to play games"], hint: "\"joh-KAH-reh\" — games and sports: giocare a carte. An instrument is suonare, never giocare." },
      ],
    },
    {
      id: "it-u19l3",
      unit: 19,
      lesson: 3,
      title: "Ricordare",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Help, use, look for, leave, remember and forget things — and say you forgot your keys.",
      items: [
        { id: "it-u19l3-aiutare", type: "vocab", front: "aiutare", reading: "aiutare", meaning: "to help", example: { jp: "Aiuto la nonna in cucina.", en: "I help grandma in the kitchen." }, drill: { jp: "Posso aiutare la signora", en: "I can help the lady" }, accept: ["assist", "give a hand", "lend a hand"], hint: "\"ah-yoo-TAH-reh\" — Aiuto! = Help! Help someone DO something: aiuto Marco a studiare." },
        { id: "it-u19l3-usare", type: "vocab", front: "usare", reading: "usare", meaning: "to use", example: { jp: "Uso la bicicletta per andare al lavoro.", en: "I use the bike to get to work." }, drill: { jp: "Posso usare il telefono", en: "May I use the phone" }, accept: ["make use of", "utilize", "employ"], hint: "\"oo-ZAH-reh\" — a single s between vowels is a z. Usato = used, second-hand." },
        { id: "it-u19l3-cercare", type: "vocab", front: "cercare", reading: "cercare", meaning: "to look for", example: { jp: "Cerco la chiave della macchina.", en: "I'm looking for the car key." }, drill: { jp: "Devo cercare un lavoro", en: "I have to look for a job" }, accept: ["search for", "seek", "hunt for"], hint: "\"cher-KAH-reh\" — no word for \"for\": cerco Marco = I'm looking for Marco. Tu cerchi gains an h." },
        { id: "it-u19l3-lasciare", type: "vocab", front: "lasciare", reading: "lasciare", meaning: "to leave", example: { jp: "Lascio la macchina alla stazione.", en: "I leave the car at the station." }, drill: { jp: "Non posso lasciare il cane", en: "I can't leave the dog" }, accept: ["leave behind", "let", "drop off"], hint: "\"lah-SHAH-reh\" — sci is sh. To leave something behind; leaving a PLACE is partire or uscire." },
        { id: "it-u19l3-ricordare", type: "vocab", front: "ricordare", reading: "ricordare", meaning: "to remember", example: { jp: "Non ricordo il nome del ristorante.", en: "I don't remember the name of the restaurant." }, drill: { jp: "È difficile ricordare le parole", en: "It's hard to remember the words" }, accept: ["recall", "remind", "recollect"], hint: "\"ree-kor-DAH-reh\" — also to remind. Il ricordo = a memory, or a souvenir." },
        { id: "it-u19l3-dimenticare", type: "vocab", front: "dimenticare", reading: "dimenticare", meaning: "to forget", example: { jp: "Ho dimenticato la chiave a casa.", en: "I left my key at home." }, drill: { jp: "Non voglio dimenticare l'italiano", en: "I don't want to forget Italian" }, accept: ["fail to remember", "overlook", "leave behind by mistake"], hint: "\"dee-men-tee-KAH-reh\" — stress on KA. Ho dimenticato = I forgot." },
        { id: "it-u19l3-laiuto", type: "vocab", front: "l'aiuto", reading: "laiuto", meaning: "aid", example: { jp: "Marco chiede aiuto alla mamma in cucina.", en: "Marco asks his mum for help in the kitchen." }, drill: { jp: "Grazie mille per l'aiuto", en: "Thanks a lot for the help" }, accept: ["help","a hand","assistance"], hint: "\"a-YOO-toh\" — the noun of aiutare. Shouted with no article, Aiuto! = Help!" },
      ],
    },
    {
      id: "it-u19l4",
      unit: 19,
      lesson: 4,
      title: "Il tempo libero",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Talk about free time — running, walking, swimming, dancing, singing and music.",
      items: [
        { id: "it-u19l4-correre", type: "vocab", front: "correre", reading: "correre", meaning: "to run", example: { jp: "La mattina corro nel parco.", en: "In the morning I run in the park." }, drill: { jp: "Mi piace correre al mare", en: "I like running by the sea" }, accept: ["jog", "race", "go running"], hint: "\"KOR-reh-reh\" — a rolled, held rr; stress on the first syllable. Past: ho corso." },
        { id: "it-u19l4-camminare", type: "vocab", front: "camminare", reading: "camminare", meaning: "to walk", example: { jp: "Cammino molto in città.", en: "I walk a lot in the city." }, drill: { jp: "È bello camminare in montagna", en: "It's nice to walk in the mountains" }, accept: ["go on foot", "stroll", "hike"], hint: "\"kam-mee-NAH-reh\" — held mm. Walking as movement; going on foot is andare a piedi." },
        { id: "it-u19l4-nuotare", type: "vocab", front: "nuotare", reading: "nuotare", meaning: "to swim", example: { jp: "In estate nuoto nel lago.", en: "In summer I swim in the lake." }, drill: { jp: "Voglio nuotare in mare", en: "I want to swim in the sea" }, accept: ["go swimming", "bathe", "take a swim"], hint: "\"nwoh-TAH-reh\" — the uo glides into nwo. Il nuoto = swimming, the sport." },
        { id: "it-u19l4-ballare", type: "vocab", front: "ballare", reading: "ballare", meaning: "to dance", example: { jp: "Il sabato balliamo con gli amici.", en: "On Saturdays we dance with our friends." }, drill: { jp: "Non so ballare bene", en: "I can't dance well" }, accept: ["go dancing", "boogie", "move to music"], hint: "\"bal-LAH-reh\" — held ll. Il ballo = the dance. Non so ballare = I can't dance (I don't know how)." },
        { id: "it-u19l4-cantare", type: "vocab", front: "cantare", reading: "cantare", meaning: "to sing", example: { jp: "Giulia canta molto bene.", en: "Giulia sings very well." }, drill: { jp: "Mi piace cantare in macchina", en: "I like singing in the car" }, accept: ["sing a song", "chant", "croon"], hint: "\"kan-TAH-reh\" — il cantante = the singer, la canzone = the song." },
        { id: "it-u19l4-lamusica", type: "vocab", front: "la musica", reading: "lamusica", meaning: "music", example: { jp: "Ascolto la musica italiana.", en: "I listen to Italian music." }, drill: { jp: "La musica è molto bella", en: "The music is very beautiful" }, accept: ["tunes", "songs", "melody"], hint: "\"MOO-zee-ka\" — stress on the FIRST syllable, and the single s is a z." },
      ],
    },
  ],
};

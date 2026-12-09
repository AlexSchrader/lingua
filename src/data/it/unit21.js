// IT Unit 21 — La routine quotidiana (slot: activities) — A2
// Deepens u19 (svegliarsi, alzarsi, vestirsi, la mattina/la sera): grooming
// reflexives, the alarm-to-bed shape of a day, hobbies, and plans with friends.
// Relies on the u11 body words (la faccia, le mani, il dente) for "mi lavo la
// faccia" — Italian uses the article, not "my", with a body part. Reflexive drills
// keep the -si front whole through impersonal frames (è importante lavarsi) or a
// 3rd-person modal (Luca deve prepararsi). i capelli waits for u25 (il capello).
export const IT_UNIT21 = {
  id: "it-u21",
  lang: "it",
  title: "La routine quotidiana",
  order: 21,
  stage: "a2",
  lessons: [
    {
      id: "it-u21l1",
      unit: 21,
      lesson: 1,
      title: "Mi preparo",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say how you get ready in the morning — wash, comb your hair, shave or put on make-up — with the reflexive verbs.",
      items: [
        { id: "it-u21l1-lavarsi", type: "vocab", front: "lavarsi", reading: "lavarsi", meaning: "to have a wash", example: { jp: "La mattina mi lavo la faccia con l'acqua fredda.", en: "In the morning I wash my face with cold water." }, drill: { jp: "È importante lavarsi le mani.", en: "It's important to wash your hands." }, accept: ["to wash oneself", "to get washed", "to wash up", "to wash yourself"], hint: "\"la-VAR-see\" — mi lavo, ti lavi, si lava. With a body part Italian says the, not my: mi lavo le mani. Without -si it is washing something else: lavo la macchina." },
        { id: "it-u21l1-pettinarsi", type: "vocab", front: "pettinarsi", reading: "pettinarsi", meaning: "to comb one's hair", example: { jp: "Giulia si pettina in bagno prima di uscire.", en: "Giulia combs her hair in the bathroom before going out." }, drill: { jp: "Il bambino non vuole pettinarsi.", en: "The child doesn't want to comb his hair." }, accept: ["to comb your hair", "to comb", "to brush one's hair", "to do one's hair"], hint: "\"pet-tee-NAR-see\" — hold the tt. From il pettine, the comb: mi pettino already means \"I comb my hair\", no word for hair needed." },
        { id: "it-u21l1-farsilabarba", type: "vocab", front: "farsi la barba", reading: "farsilabarba", meaning: "to shave", example: { jp: "Paolo si fa la barba ogni mattina dopo la doccia.", en: "Paolo shaves every morning after his shower." }, drill: { jp: "Oggi Marco non vuole farsi la barba.", en: "Today Marco doesn't want to shave." }, accept: ["to have a shave", "to shave one's beard", "to get a shave"], hint: "\"FAR-see la BAR-ba\" — literally \"to do oneself the beard\". It conjugates like fare: mi faccio la barba, si fa la barba." },
        { id: "it-u21l1-truccarsi", type: "vocab", front: "truccarsi", reading: "truccarsi", meaning: "to put on make-up", example: { jp: "Sara si trucca in cinque minuti.", en: "Sara does her make-up in five minutes." }, drill: { jp: "Chiara deve truccarsi per la festa.", en: "Chiara has to do her make-up for the party." }, accept: ["to do one's make-up", "to wear make-up", "to make oneself up"], hint: "\"truk-KAR-see\" — cc is a held k. Il trucco = make-up (and also a trick)." },
        { id: "it-u21l1-prepararsi", type: "vocab", front: "prepararsi", reading: "prepararsi", meaning: "to get ready", example: { jp: "Mi preparo in dieci minuti e poi esco.", en: "I get ready in ten minutes and then I go out." }, drill: { jp: "Luca deve prepararsi per l'esame.", en: "Luca has to get ready for the exam." }, accept: ["to prepare oneself", "to get oneself ready", "to prepare"], hint: "\"preh-pa-RAR-see\" — prepararsi per = to get ready for. Without -si it is preparing something: preparo la cena." },
        { id: "it-u21l1-lospazzolino", type: "vocab", front: "lo spazzolino", reading: "lospazzolino", meaning: "toothbrush", example: { jp: "Ho dimenticato lo spazzolino a casa!", en: "I've left my toothbrush at home!" }, drill: { jp: "Lo spazzolino è in bagno.", en: "The toothbrush is in the bathroom." }, accept: ["tooth brush", "toothbrushes", "brush for your teeth"], hint: "\"spat-tso-LEE-no\" — it takes lo (s + consonant). A little spazzola, a brush: -ino makes things small. Masculine." },
      ],
    },
    {
      id: "it-u21l2",
      unit: 21,
      lesson: 2,
      title: "Sveglia e sonno",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Walk through the shape of your day from the alarm to bed — breakfast, feeling sleepy, a nap, falling asleep.",
      items: [
        { id: "it-u21l2-lasveglia", type: "vocab", front: "la sveglia", reading: "lasveglia", meaning: "alarm clock", example: { jp: "La sveglia suona alle sei e mezza.", en: "The alarm goes off at half past six." }, drill: { jp: "Metto la sveglia alle sette.", en: "I set the alarm for seven." }, accept: ["alarm", "wake-up call", "morning alarm"], hint: "\"ZVEL-lya\" — s before v is a z sound, gli is lly. From svegliarsi, to wake up. Sveglia! on its own = Wake up! Feminine." },
        { id: "it-u21l2-farecolazione", type: "vocab", front: "fare colazione", reading: "farecolazione", meaning: "to have breakfast", example: { jp: "Di solito faccio colazione al bar con un caffè.", en: "I usually have breakfast at the café with a coffee." }, drill: { jp: "Domenica voglio fare colazione a letto.", en: "On Sunday I want to have breakfast in bed." }, accept: ["to eat breakfast", "to get breakfast", "to have some breakfast"], hint: "\"FA-reh ko-lat-TSYO-neh\" — Italian DOES breakfast, it doesn't have it: faccio colazione, never ho colazione. No article." },
        { id: "it-u21l2-hosonno", type: "vocab", front: "ho sonno", reading: "hosonno", meaning: "I'm sleepy", example: { jp: "Sono le dieci e ho già sonno.", en: "It's ten o'clock and I'm already sleepy." }, drill: { jp: "Dopo pranzo ho sonno.", en: "After lunch I feel sleepy." }, accept: ["I am sleepy", "I feel sleepy", "I'm drowsy"], hint: "\"oh SON-no\" — like ho fame and ho sete, Italian HAS sleep: hai sonno?, abbiamo sonno. Il sonno = sleep." },
        { id: "it-u21l2-addormentarsi", type: "vocab", front: "addormentarsi", reading: "addormentarsi", meaning: "to fall asleep", example: { jp: "Ieri sera mi sono addormentato sul divano.", en: "Last night I fell asleep on the sofa." }, drill: { jp: "È difficile addormentarsi con il caldo.", en: "It's hard to fall asleep in the heat." }, accept: ["to go to sleep", "to drop off", "to get to sleep"], hint: "\"ad-dor-men-TAR-see\" — dormire is to sleep; addormentarsi is the moment you drop off. Past with essere: mi sono addormentato/a." },
        { id: "it-u21l2-andarealetto", type: "vocab", front: "andare a letto", reading: "andarealetto", meaning: "to go to bed", example: { jp: "I bambini vanno a letto alle nove.", en: "The children go to bed at nine." }, drill: { jp: "Oggi voglio andare a letto presto.", en: "Today I want to go to bed early." }, accept: ["to get into bed", "to turn in", "to head to bed"], hint: "\"an-DA-reh a LET-to\" — no article: a letto, like a casa and a scuola. Vado a letto = I'm off to bed." },
        { id: "it-u21l2-ilpisolino", type: "vocab", front: "il pisolino", reading: "ilpisolino", meaning: "nap", example: { jp: "Dopo pranzo il nonno fa sempre un pisolino.", en: "After lunch Grandpa always has a nap." }, drill: { jp: "Il pisolino del pomeriggio è importante.", en: "The afternoon nap is important." }, accept: ["snooze", "siesta", "short sleep"], hint: "\"pee-zo-LEE-no\" — single s between vowels is a z. You DO a nap: fare un pisolino. Masculine." },
      ],
    },
    {
      id: "it-u21l3",
      unit: 21,
      lesson: 3,
      title: "I passatempi",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about your hobbies — strolling, drawing, painting, playing the guitar — and ask someone what theirs is.",
      items: [
        { id: "it-u21l3-passeggiare", type: "vocab", front: "passeggiare", reading: "passeggiare", meaning: "to stroll", example: { jp: "La domenica passeggiamo nel parco con il cane.", en: "On Sundays we stroll in the park with the dog." }, drill: { jp: "Mi piace passeggiare sulla spiaggia.", en: "I like strolling on the beach." }, accept: ["to go for a walk", "to take a walk", "to wander"], hint: "\"pas-sed-JA-reh\" — a slow, social walk for its own sake; getting somewhere on foot is camminare. La passeggiata = the evening stroll." },
        { id: "it-u21l3-disegnare", type: "vocab", front: "disegnare", reading: "disegnare", meaning: "to draw", example: { jp: "Mia figlia disegna sempre la nostra casa.", en: "My daughter always draws our house." }, drill: { jp: "Luca vuole imparare a disegnare.", en: "Luca wants to learn to draw." }, accept: ["to sketch", "to do drawings", "to design"], hint: "\"dee-zen-NYA-reh\" — gn is ny. Il disegno = a drawing. It also means to design." },
        { id: "it-u21l3-dipingere", type: "vocab", front: "dipingere", reading: "dipingere", meaning: "to paint", example: { jp: "Il nonno dipinge il mare ogni estate.", en: "Grandpa paints the sea every summer." }, drill: { jp: "Mi piace dipingere in giardino.", en: "I like painting in the garden." }, accept: ["to paint pictures", "to do painting", "to make paintings"], hint: "\"dee-PEEN-jeh-reh\" — stress on PIN. Irregular past: ho dipinto. Un dipinto = a painting." },
        { id: "it-u21l3-suonare", type: "vocab", front: "suonare", reading: "suonare", meaning: "to play an instrument", example: { jp: "Mio fratello suona la chitarra e canta.", en: "My brother plays the guitar and sings." }, drill: { jp: "Sara sa suonare la chitarra.", en: "Sara can play the guitar." }, accept: ["to play music", "to ring", "to sound"], hint: "\"swo-NA-reh\" — instruments are played with suonare, games with giocare: suono la chitarra, gioco a carte. A bell or a phone suona too — it rings." },
        { id: "it-u21l3-lachitarra", type: "vocab", front: "la chitarra", reading: "lachitarra", meaning: "guitar", example: { jp: "La chitarra di Paolo è vecchia ma suona bene.", en: "Paolo's guitar is old but it sounds good." }, drill: { jp: "La chitarra è in camera.", en: "The guitar is in the bedroom." }, accept: ["guitars", "acoustic guitar", "electric guitar"], hint: "\"kee-TAR-ra\" — ch is a hard k, and roll the rr. Feminine." },
        { id: "it-u21l3-ilpassatempo", type: "vocab", front: "il passatempo", reading: "ilpassatempo", meaning: "pastime", example: { jp: "Cucinare è il mio passatempo.", en: "Cooking is my pastime." }, drill: { jp: "Il passatempo di Marco è la musica.", en: "Marco's pastime is music." }, accept: ["hobby", "leisure activity", "pursuit"], hint: "\"pas-sa-TEM-po\" — literally \"pass-time\". Italians also say l'hobby. Qual è — no apostrophe, ever. Masculine." },
      ],
    },
    {
      id: "it-u21l4",
      unit: 21,
      lesson: 4,
      title: "Con gli amici",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Make weekend plans with friends — invite someone to a party, meet up, relax and have fun.",
      items: [
        { id: "it-u21l4-divertirsi", type: "vocab", front: "divertirsi", reading: "divertirsi", meaning: "to have fun", example: { jp: "Alla festa di Giulia ci siamo divertiti molto.", en: "We had a lot of fun at Giulia's party." }, drill: { jp: "I bambini vogliono solo divertirsi.", en: "The children just want to have fun." }, accept: ["to enjoy oneself", "to have a good time", "to have a laugh"], hint: "\"dee-ver-TEER-see\" — Divertiti! = Have fun! Past with essere: mi sono divertito/a, ci siamo divertiti." },
        { id: "it-u21l4-rilassarsi", type: "vocab", front: "rilassarsi", reading: "rilassarsi", meaning: "to relax", example: { jp: "Il fine settimana mi rilasso a casa e leggo un libro.", en: "At the weekend I relax at home and read a book." }, drill: { jp: "È bello rilassarsi in vacanza.", en: "It's nice to relax on holiday." }, accept: ["to unwind", "to chill out", "to take it easy"], hint: "\"ree-las-SAR-see\" — hold both doubles, ll and ss. Rilassati! = Relax! Riposarsi rests a tired body; rilassarsi lets go of stress." },
        { id: "it-u21l4-invitare", type: "vocab", front: "invitare", reading: "invitare", meaning: "to invite", example: { jp: "Sabato invito gli amici a cena.", en: "On Saturday I'm inviting my friends to dinner." }, drill: { jp: "Voglio invitare Marco alla festa.", en: "I want to invite Marco to the party." }, accept: ["to ask over", "to ask out", "to invite over"], hint: "\"een-vee-TA-reh\" — invitare qualcuno a: a cena, a una festa. Ti invito often means \"it's my treat\"." },
        { id: "it-u21l4-lafesta", type: "vocab", front: "la festa", reading: "lafesta", meaning: "party", example: { jp: "Venerdì c'è una festa a casa di Sara.", en: "On Friday there's a party at Sara's house." }, drill: { jp: "La festa comincia alle nove.", en: "The party starts at nine." }, accept: ["celebration", "public holiday", "festival"], hint: "\"FES-ta\" — a party AND a public holiday: domani è festa = tomorrow is a holiday. Fare una festa = to throw a party. Feminine." },
        { id: "it-u21l4-incontrare", type: "vocab", front: "incontrare", reading: "incontrare", meaning: "to meet", example: { jp: "Ieri ho incontrato Chiara al supermercato.", en: "Yesterday I ran into Chiara at the supermarket." }, drill: { jp: "Domani devo incontrare il capo.", en: "Tomorrow I have to meet the boss." }, accept: ["to run into", "to bump into", "to meet up with"], hint: "\"een-kon-TRA-reh\" — by chance or by plan. Meeting someone for the FIRST time is conoscere." },
        { id: "it-u21l4-ilfinesettimana", type: "vocab", front: "il fine settimana", reading: "ilfinesettimana", meaning: "weekend", example: { jp: "Cosa fai il fine settimana?", en: "What are you doing at the weekend?" }, drill: { jp: "Il fine settimana vado in montagna.", en: "At the weekend I go to the mountains." }, accept: ["weekends", "end of the week", "Saturday and Sunday"], hint: "\"FEE-neh set-tee-MA-na\" — literally \"end of the week\", and masculine even though settimana is feminine. Many Italians just say il weekend." },
        { id: "it-u21l4-vostro", type: "vocab", front: "vostro", reading: "vostro", meaning: "belonging to you all", example: { jp: "Ragazzi, la vostra casa è molto bella.", en: "Guys, your house is really lovely." }, drill: { jp: "Il vostro amico è italiano", en: "Your friend is Italian" }, accept: ["your", "yours", "your plural"], hint: "\"VOS-troh\" — your, when you talk to two or more people (voi): il vostro, la vostra, i vostri, le vostre. To one person, tuo." },
      ],
    },
    // Lesson 5 (added by the crew lead): the unstressed object pronouns. A1 met
    // mi/ti/si only inside formulas (mi piace, come ti chiami); from here on the
    // examples use them freely, so they get cards before the rest of A2 leans on them.
    {
      id: "it-u21l5",
      unit: 21,
      lesson: 5,
      title: "I pronomi: mi, ti, lo, la, gli, ci",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Replace a name with a pronoun and put it before the verb — Sì, la conosco; gli do il libro; ti chiamo domani.",
      items: [
        { id: "it-u21l5-mi", type: "vocab", front: "mi", reading: "mi", meaning: "me/to me (unstressed)", example: { jp: "Marco mi chiama ogni sera.", en: "Marco calls me every evening." }, drill: { jp: "Giulia mi aiuta sempre", en: "Giulia always helps me" }, accept: ["me", "to me", "myself", "for me"], hint: "\"mee\" — goes BEFORE the verb: mi chiama = he calls me. The same word is the reflexive myself: mi alzo, mi chiamo." },
        { id: "it-u21l5-ti", type: "vocab", front: "ti", reading: "ti", meaning: "you/to you (unstressed)", example: { jp: "Ti aspetto alla stazione alle otto.", en: "I'll wait for you at the station at eight." }, drill: { jp: "Domani ti chiamo", en: "I'll call you tomorrow" }, accept: ["you", "to you", "yourself", "for you"], hint: "\"tee\" — the tu form, before the verb: ti chiamo. Also yourself: come ti chiami? = what do you call yourself?" },
        { id: "it-u21l5-lo", type: "vocab", front: "lo", reading: "lo", meaning: "him/it (object)", example: { jp: "Il libro è bello: lo leggo ogni sera.", en: "The book is good: I read it every evening." }, drill: { jp: "Non lo conosco bene", en: "I don't know him well" }, accept: ["him", "it", "that"], hint: "\"loh\" — same spelling as the article lo, different job: here it replaces a masculine noun and sits before the verb. Before a vowel it becomes l': l'ho visto." },
        { id: "it-u21l5-la", type: "vocab", front: "la", reading: "la", meaning: "her/it (object)", example: { jp: "Conosci Giulia? Sì, la conosco bene.", en: "Do you know Giulia? Yes, I know her well." }, drill: { jp: "Marco la chiama spesso", en: "Marco calls her often" }, accept: ["her", "it", "her as object"], hint: "\"lah\" — the feminine of lo: it replaces a feminine noun. In letters, capital La means you (formal): La ringrazio. Not là, there, which has an accent." },
        { id: "it-u21l5-gli", type: "vocab", front: "gli", reading: "gli", meaning: "to him", example: { jp: "Vedo Luca domani e gli porto un regalo.", en: "I'm seeing Luca tomorrow and I'm bringing him a present." }, drill: { jp: "Gli do il libro domani", en: "I'll give him the book tomorrow" }, accept: ["for him", "to them", "to it"], hint: "\"lyee\" — TO him: gli scrivo = I write to him. In speech it often means to them too. Same spelling as the plural article gli." },
        { id: "it-u21l5-ci", type: "vocab", front: "ci", reading: "ci", meaning: "us/to us", example: { jp: "Il nonno ci aspetta alla stazione alle sei.", en: "Grandpa is waiting for us at the station at six." }, drill: { jp: "La nonna ci aspetta", en: "Grandma is waiting for us" }, accept: ["us", "to us", "ourselves", "for us"], hint: "\"chee\" — before the verb: ci chiama = he calls us. The same ci is the there of c'è and ci sono." },
      ],
    },
  ],
};

// IT Unit 38 — L'imperfetto: com'era (slot: drill) — A2
// Conjugation drill 1: the IMPERFETTO, first used in u36. 24 new verbs, and EVERY
// example and drill is in the imperfetto — childhood habits, how things were, the
// weather, the people around you. A drill must keep the infinitive front whole, so
// drills put the imperfetto on a frame verb: mi piaceva / volevo / dovevo / non
// potevo + infinitive, cominciava a / non smetteva di (u36) + infinitive.
// The imperfetto is regular almost everywhere: -avo / -evo / -ivo; essere → ero.
export const IT_UNIT38 = {
  id: "it-u38",
  lang: "it",
  title: "L'imperfetto: com'era",
  order: 38,
  stage: "a2",
  lessons: [
    // Lesson 1: what you did as a child.
    {
      id: "it-u38l1",
      unit: 38,
      lesson: 1,
      title: "Da piccolo",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe what you used to do as a child — where you grew up, what you dreamed of, the games you played — in the imperfetto.",
      items: [
        { id: "it-u38l1-crescere", type: "vocab", front: "crescere", reading: "crescere", meaning: "to grow up", example: { jp: "Mentre crescevo, abitavamo in un piccolo paese vicino al mare.", en: "While I was growing up, we lived in a small village near the sea." }, drill: { jp: "Il bambino voleva crescere presto.", en: "The child wanted to grow up quickly." }, accept: ["to grow", "to be raised", "to get bigger"], hint: "\"KREH-sheh-reh\" — sce is sh. Imperfetto crescevo. Past participle cresciuto, with essere: sono cresciuto a Roma. Of things too: i prezzi crescono = prices go up." },
        { id: "it-u38l1-sognare", type: "vocab", front: "sognare", reading: "sognare", meaning: "to dream", example: { jp: "Da piccola Giulia sognava di fare il medico.", en: "As a little girl Giulia dreamed of being a doctor." }, drill: { jp: "Mi piaceva sognare a occhi aperti.", en: "I liked to daydream." }, accept: ["to daydream", "to imagine", "to wish for"], hint: "\"so-NYAH-reh\" — gn is ny. Imperfetto sognavo. sognare DI + infinitive: sognavo di volare. Il sogno = the dream; sognare a occhi aperti = to daydream." },
        { id: "it-u38l1-raccontare", type: "vocab", front: "raccontare", reading: "raccontare", meaning: "to tell", example: { jp: "La sera la nonna ci raccontava una storia prima di dormire.", en: "In the evening Grandma would tell us a story before we went to sleep." }, drill: { jp: "Mio nonno amava raccontare storie.", en: "My grandfather loved telling stories." }, accept: ["to narrate", "to recount", "to tell a story"], hint: "\"rak-kon-TAH-reh\" — hold the cc. Tell as in a story or what happened: raccontare una storia. Saying a short thing is dire. Il racconto = the short story." },
        { id: "it-u38l1-nascondere", type: "vocab", front: "nascondere", reading: "nascondere", meaning: "to hide", example: { jp: "Quando giocavamo, mio fratello si nascondeva sempre sotto il letto.", en: "When we played, my brother always hid under the bed." }, drill: { jp: "Mi piaceva nascondere i regali.", en: "I liked hiding the presents." }, accept: ["to conceal", "to keep hidden", "to hide away"], hint: "\"nas-KON-deh-reh\" — stress on KON. Imperfetto nascondevo; past participle nascosto. Nascondersi = to hide yourself; nascondino = hide-and-seek." },
        { id: "it-u38l1-saltare", type: "vocab", front: "saltare", reading: "saltare", meaning: "to jump", example: { jp: "I bambini saltavano sul letto mentre la mamma cucinava.", en: "The kids were jumping on the bed while Mum was cooking." }, drill: { jp: "Il cane non poteva saltare.", en: "The dog couldn't jump." }, accept: ["to leap", "to skip", "to hop"], hint: "\"sal-TAH-reh\" — imperfetto saltavo. Also to skip: saltare la colazione = to skip breakfast. Il salto = a jump." },
        { id: "it-u38l1-arrampicarsi", type: "vocab", front: "arrampicarsi", reading: "arrampicarsi", meaning: "to climb", example: { jp: "D'estate ci arrampicavamo sugli alberi del giardino.", en: "In summer we used to climb the trees in the garden." }, drill: { jp: "Era facile arrampicarsi sugli alberi.", en: "It was easy to climb the trees." }, accept: ["to clamber", "to climb up", "to scramble up"], hint: "\"ar-ram-pee-KAR-see\" — reflexive: mi arrampicavo, ci arrampicavamo. arrampicarsi SU: sugli alberi. Climbing stairs is salire." },
      ],
    },
    // Lesson 2: describing how things were, and the weather.
    {
      id: "it-u38l2",
      unit: 38,
      lesson: 2,
      title: "Com'era",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe how things were — how they seemed, where people lived, what was missing or enough, the rain and the snow — in the imperfetto.",
      items: [
        { id: "it-u38l2-sembrare", type: "vocab", front: "sembrare", reading: "sembrare", meaning: "to seem", example: { jp: "La casa sembrava enorme quando ero piccolo.", en: "The house seemed enormous when I was little." }, drill: { jp: "Non voleva sembrare stanco.", en: "He didn't want to seem tired." }, accept: ["to look like", "to appear", "to look"], hint: "\"sem-BRAH-reh\" — imperfetto sembrava. Mi sembra = it seems to me, I think. Essere in the past: è sembrato facile." },
        { id: "it-u38l2-vivere", type: "vocab", front: "vivere", reading: "vivere", meaning: "to live", example: { jp: "I miei nonni vivevano in campagna e avevano un cane.", en: "My grandparents lived in the country and had a dog." }, drill: { jp: "Volevo vivere vicino al mare.", en: "I wanted to live near the sea." }, accept: ["to be alive", "to dwell", "to exist"], hint: "\"VEE-veh-reh\" — stress on the FIRST syllable. Vivere = to live, and to be alive; abitare is only where you live. Past participle vissuto." },
        { id: "it-u38l2-mancare", type: "vocab", front: "mancare", reading: "mancare", meaning: "to be lacking", example: { jp: "Quando vivevo a Londra, mi mancava molto il sole.", en: "When I lived in London, I really missed the sun." }, drill: { jp: "Non poteva mancare la pizza.", en: "There had to be pizza." }, accept: ["to miss", "to be missing", "to lack"], hint: "\"man-KAH-reh\" — backwards from English: mi manca Roma = I miss Rome (Rome is lacking to me). Imperfetto mancava. Mancano due minuti = two minutes to go." },
        { id: "it-u38l2-bastare", type: "vocab", front: "bastare", reading: "bastare", meaning: "to be enough", example: { jp: "Lo stipendio non bastava mai, ma eravamo felici.", en: "The salary was never enough, but we were happy." }, drill: { jp: "Doveva bastare per tutti.", en: "It had to be enough for everyone." }, accept: ["to suffice", "to be sufficient", "to be adequate"], hint: "\"bas-TAH-reh\" — the thing that suffices is the subject: basta un minuto. Basta! = enough! / stop it! Essere in the past: è bastato." },
        { id: "it-u38l2-piovere", type: "vocab", front: "piovere", reading: "piovere", meaning: "it rains", example: { jp: "Quel giorno pioveva e non potevamo uscire.", en: "That day it was raining and we couldn't go out." }, drill: { jp: "Cominciava a piovere forte.", en: "It was starting to rain hard." }, accept: ["to rain", "raining", "it's raining", "it was raining"], hint: "\"PYOH-veh-reh\" — no subject, like English \"it\": piove, pioveva. Past participle piovuto (è piovuto or ha piovuto). La pioggia = the rain." },
        { id: "it-u38l2-nevicare", type: "vocab", front: "nevicare", reading: "nevicare", meaning: "it snows", example: { jp: "D'inverno nevicava spesso e andavamo a scuola a piedi.", en: "In winter it often snowed and we walked to school." }, drill: { jp: "Non smetteva di nevicare.", en: "It wouldn't stop snowing." }, accept: ["to snow", "snowing", "it's snowing", "it was snowing"], hint: "\"neh-vee-KAH-reh\" — stress on KAH: nevica, nevicava. From la neve. Like piovere, no subject." },
      ],
    },
    // Lesson 3: what you used to do regularly.
    {
      id: "it-u38l3",
      unit: 38,
      lesson: 3,
      title: "Le abitudini",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say what you used to do regularly — the course you attended, how you spent your summers, who took you to school — in the imperfetto.",
      items: [
        { id: "it-u38l3-frequentare", type: "vocab", front: "frequentare", reading: "frequentare", meaning: "to attend", example: { jp: "Quando frequentavo l'università, uscivo spesso con gli amici.", en: "When I was at university, I often went out with friends." }, drill: { jp: "Dovevo frequentare un corso.", en: "I had to attend a course." }, accept: ["to go to regularly", "to frequent", "to hang out with"], hint: "\"freh-kwen-TAH-reh\" — a school, a course, a place or people, REGULARLY: frequentavo il liceo. Imperfetto frequentavo." },
        { id: "it-u38l3-fumare", type: "vocab", front: "fumare", reading: "fumare", meaning: "to smoke", example: { jp: "Mio padre fumava sempre in macchina, e la mamma era arrabbiata.", en: "My dad always smoked in the car, and Mum was angry." }, drill: { jp: "Non potevo fumare in casa.", en: "I couldn't smoke in the house." }, accept: ["to have a cigarette", "to puff", "smoking"], hint: "\"foo-MAH-reh\" — imperfetto fumavo. Vietato fumare = no smoking. Il fumo = smoke." },
        { id: "it-u38l3-passare", type: "vocab", front: "passare", reading: "passare", meaning: "to spend time", example: { jp: "Passavamo l'estate dai nonni, in montagna.", en: "We used to spend the summer at our grandparents', in the mountains." }, drill: { jp: "Mi piaceva passare la domenica insieme.", en: "I liked spending Sundays together." }, accept: ["to spend", "to pass", "to go by", "to drop by"], hint: "\"pas-SAH-reh\" — passare l'estate = to spend the summer. Also to pass by: passo da te = I'll drop by. Essere for the motion sense: è passato." },
        { id: "it-u38l3-visitare", type: "vocab", front: "visitare", reading: "visitare", meaning: "to visit", example: { jp: "Ogni anno visitavamo una città diversa.", en: "Every year we visited a different city." }, drill: { jp: "Volevo visitare il museo.", en: "I wanted to visit the museum." }, accept: ["to tour", "to go and see", "to examine"], hint: "\"vee-zee-TAH-reh\" — single s = z. A place (visitare Roma) or a patient (il medico visita). A person you go to see: andare a trovare." },
        { id: "it-u38l3-accompagnare", type: "vocab", front: "accompagnare", reading: "accompagnare", meaning: "to accompany", example: { jp: "La mattina mio padre mi accompagnava a scuola in macchina.", en: "In the mornings my dad used to drive me to school." }, drill: { jp: "Dovevo accompagnare mia sorella.", en: "I had to take my sister." }, accept: ["to go with", "to take (someone)", "to escort", "to walk (someone) somewhere"], hint: "\"ak-kom-pa-NYAH-reh\" — gn is ny. A direct object: ti accompagno = I'll go with you; ti accompagno a casa = I'll see you home." },
        { id: "it-u38l3-seguire", type: "vocab", front: "seguire", reading: "seguire", meaning: "to follow", example: { jp: "Il cane ci seguiva ovunque, anche a scuola.", en: "The dog used to follow us everywhere, even to school." }, drill: { jp: "Non riuscivo a seguire la lezione.", en: "I couldn't follow the lesson." }, accept: ["to go after", "to keep up with", "to take (a course)"], hint: "\"seh-GWEE-reh\" — seguo, segui, segue; imperfetto seguivo. Also to take a class (seguire un corso) and to keep up: non ti seguo = I'm not following you." },
      ],
    },
    // Lesson 4: the people of back then.
    {
      id: "it-u38l4",
      unit: 38,
      lesson: 4,
      title: "Le persone di allora",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about the people you grew up with — who argued, who hugged you, what you wished for — in the imperfetto.",
      items: [
        { id: "it-u38l4-litigare", type: "vocab", front: "litigare", reading: "litigare", meaning: "to quarrel", example: { jp: "Io e mia sorella litigavamo sempre per il bagno.", en: "My sister and I always fought over the bathroom." }, drill: { jp: "Non volevo litigare con lui.", en: "I didn't want to argue with him." }, accept: ["to argue", "to fight", "to squabble"], hint: "\"lee-tee-GAH-reh\" — litigare CON qualcuno. A row, not a lawsuit. Il litigio = the quarrel." },
        { id: "it-u38l4-abbracciare", type: "vocab", front: "abbracciare", reading: "abbracciare", meaning: "to hug", example: { jp: "Quando tornavo da scuola, la nonna mi abbracciava sempre.", en: "When I came home from school, Grandma always hugged me." }, drill: { jp: "Volevo abbracciare la mamma.", en: "I wanted to hug Mum." }, accept: ["to embrace", "to cuddle", "to give a hug"], hint: "\"ab-brat-CHAH-reh\" — hold the bb and the cc. Un abbraccio = a hug; at the end of a message, Un abbraccio = hugs." },
        { id: "it-u38l4-baciare", type: "vocab", front: "baciare", reading: "baciare", meaning: "to kiss", example: { jp: "Mio nonno baciava la nonna ogni mattina prima di uscire.", en: "My grandfather kissed Grandma every morning before going out." }, drill: { jp: "Non voleva baciare la zia.", en: "He didn't want to kiss his aunt." }, accept: ["to give a kiss", "to peck", "to smooch"], hint: "\"ba-CHAH-reh\" — ci before a is ch: bacio, baci. Un bacio = a kiss; Baci! = love (signing off)." },
        { id: "it-u38l4-discutere", type: "vocab", front: "discutere", reading: "discutere", meaning: "to discuss", example: { jp: "A cena i miei genitori discutevano sempre di politica.", en: "At dinner my parents always discussed politics." }, drill: { jp: "Mi piaceva discutere con mio padre.", en: "I liked arguing things out with my father." }, accept: ["to debate", "to talk over", "to talk about"], hint: "\"dees-KOO-teh-reh\" — stress on KOO. discutere DI qualcosa. It can be heated, but it is a discussion, not a fight (that is litigare). Past participle discusso." },
        { id: "it-u38l4-tenere", type: "vocab", front: "tenere", reading: "tenere", meaning: "to hold", example: { jp: "Il nonno mi teneva la mano quando attraversavamo la strada.", en: "Grandpa held my hand when we crossed the road." }, drill: { jp: "Dovevo tenere il cane.", en: "I had to hold the dog." }, accept: ["to keep", "to hold on to", "to have"], hint: "\"teh-NEH-reh\" — irregular in the present: tengo, tieni, tiene, tengono; the imperfetto is regular: tenevo. Tieni! = here, take this." },
        { id: "it-u38l4-desiderare", type: "vocab", front: "desiderare", reading: "desiderare", meaning: "to wish", example: { jp: "Da bambino desideravo tanto un cane, ma vivevamo in un appartamento piccolo.", en: "As a child I really wanted a dog, but we lived in a small flat." }, drill: { jp: "Non potevo desiderare di meglio.", en: "I couldn't have wished for anything better." }, accept: ["to desire", "to long for", "to want"], hint: "\"deh-zee-deh-RAH-reh\" — single s = z. A step above volere. In shops: Desidera? = what would you like? Il desiderio = the wish." },
      ],
    },
  ],
};

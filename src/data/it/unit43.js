// IT Unit 43 — Uscire (slot: coverage-a2-4) — A2
// Coverage: the bar, eating out and going out. A1 gave il ristorante, il
// cameriere, il conto, il caffè, il vino; u21 la festa and invitare; u27
// ordinare. This unit adds the bar counter, the courses and charges of an
// Italian bill (coperto vs mancia), a night out, and the formulas for making
// plans (che ne dici, ci vediamo, d'accordo, non vedo l'ora) — each a fixed
// chunk carded whole (constitution §7), its front verbatim in the drill.
export const IT_UNIT43 = {
  id: "it-u43",
  lang: "it",
  title: "Uscire",
  order: 43,
  stage: "a2",
  lessons: [
    {
      id: "it-u43l1",
      unit: 43,
      lesson: 1,
      title: "Al bar",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Order at an Italian bar — a croissant, a snack, a beer or a juice — and offer to pay for a friend.",
      items: [
        { id: "it-u43l1-ilcornetto", type: "vocab", front: "il cornetto", reading: "ilcornetto", meaning: "croissant", example: { jp: "Al bar prendo sempre un caffè e un cornetto.", en: "At the bar I always have a coffee and a croissant." }, drill: { jp: "Il cornetto è ancora caldo.", en: "The croissant is still warm." }, accept: ["pastry", "breakfast pastry", "croissants", "brioche"], hint: "\"kor-NET-toh\" — the little horn; held tt. In the north it is often la brioche. Cappuccino e cornetto is the classic breakfast." },
        { id: "it-u43l1-lospuntino", type: "vocab", front: "lo spuntino", reading: "lospuntino", meaning: "snack", example: { jp: "Alle cinque faccio uno spuntino con la frutta.", en: "At five I have a snack of fruit." }, drill: { jp: "Lo spuntino è pronto.", en: "The snack is ready." }, accept: ["snacks", "bite to eat", "light meal", "nibble"], hint: "\"spoon-TEE-no\" — lo before s + consonant, uno for the indefinite. Fare uno spuntino = to have a snack." },
        { id: "it-u43l1-labirra", type: "vocab", front: "la birra", reading: "labirra", meaning: "beer", example: { jp: "D'estate una birra fredda è perfetta.", en: "In summer a cold beer is perfect." }, drill: { jp: "La birra è troppo calda.", en: "The beer is too warm." }, accept: ["beers", "lager", "ale", "pint"], hint: "\"BEER-ra\" — roll and hold the rr. At the bar: una birra piccola o media?" },
        { id: "it-u43l1-ilsucco", type: "vocab", front: "il succo", reading: "ilsucco", meaning: "juice", example: { jp: "Il bambino beve un succo di mela.", en: "The child is drinking an apple juice." }, drill: { jp: "Il succo è nel frigorifero.", en: "The juice is in the fridge." }, accept: ["fruit juice", "juices", "orange juice"], hint: "\"SOOK-ko\" — held kk. Un succo di frutta comes from a bottle; una spremuta is freshly squeezed." },
        { id: "it-u43l1-laperitivo", type: "vocab", front: "l'aperitivo", reading: "laperitivo", meaning: "aperitif", example: { jp: "Il venerdì sera facciamo l'aperitivo con i colleghi.", en: "On Friday evenings we have an aperitivo with colleagues." }, drill: { jp: "L'aperitivo comincia alle sette.", en: "The aperitivo starts at seven." }, accept: ["pre-dinner drink", "happy hour", "drinks before dinner", "evening drink"], hint: "\"ah-peh-ree-TEE-vo\" — masculine: un aperitivo. A drink with snacks before dinner, around seven — a ritual, not just a drink." },
        { id: "it-u43l1-offrire", type: "vocab", front: "offrire", reading: "offrire", meaning: "to offer", example: { jp: "Oggi offro io: cosa prendete?", en: "It's on me today: what are you having?" }, drill: { jp: "Posso offrire un caffè a tutti.", en: "I can buy everyone a coffee." }, accept: ["to treat", "to buy a drink for", "to pay for someone", "to give"], hint: "\"of-FREE-reh\" — Offro io! = It's on me! Irregular past: ho offerto. At the bar it means to pay for someone." },
      ],
    },
    {
      id: "it-u43l2",
      unit: 43,
      lesson: 2,
      title: "Al ristorante",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Get through a restaurant meal — starter, side dish, dessert, the size of the portion — and read the cover charge and the tip on the bill.",
      items: [
        { id: "it-u43l2-ildolce", type: "vocab", front: "il dolce", reading: "ildolce", meaning: "dessert", example: { jp: "Non ho più fame, quindi niente dolce.", en: "I'm not hungry any more, so no dessert." }, drill: { jp: "Il dolce è delizioso.", en: "The dessert is delicious." }, accept: ["sweet", "pudding", "cake", "desserts"], hint: "\"DOL-cheh\" — as an adjective, sweet; il dolce is the sweet course. Masculine." },
        { id: "it-u43l2-lamancia", type: "vocab", front: "la mancia", reading: "lamancia", meaning: "tip", example: { jp: "Il cameriere era gentile, quindi lasciamo la mancia.", en: "The waiter was kind, so we'll leave a tip." }, drill: { jp: "La mancia è sul tavolo.", en: "The tip is on the table." }, accept: ["gratuity", "tips", "service tip"], hint: "\"MAN-cha\" — feminine. In Italy a tip is a kindness, not an obligation: lasciare la mancia = to leave a tip." },
        { id: "it-u43l2-ilcontorno", type: "vocab", front: "il contorno", reading: "ilcontorno", meaning: "side dish", example: { jp: "Come contorno prendo patate e insalata.", en: "As a side I'll have potatoes and salad." }, drill: { jp: "Il contorno costa quattro euro.", en: "The side dish costs four euros." }, accept: ["side", "side order", "vegetables on the side", "outline"], hint: "\"kon-TOR-no\" — literally the outline: what goes around the main dish. In Italy it is ordered separately." },
        { id: "it-u43l2-lantipasto", type: "vocab", front: "l'antipasto", reading: "lantipasto", meaning: "starter", example: { jp: "Come antipasto ci sono pomodori e formaggio.", en: "For a starter there are tomatoes and cheese." }, drill: { jp: "L'antipasto è per due persone.", en: "The starter is for two people." }, accept: ["appetizer", "hors d'oeuvre", "starters", "appetiser"], hint: "\"an-tee-PAS-toh\" — masculine: un antipasto. Anti = before, pasto = meal: it comes before the pasta course." },
        { id: "it-u43l2-ilcoperto", type: "vocab", front: "il coperto", reading: "ilcoperto", meaning: "cover charge", example: { jp: "Sul conto ci sono due euro di coperto.", en: "There are two euros of cover charge on the bill." }, drill: { jp: "Questo ristorante non fa pagare il coperto.", en: "This restaurant doesn't charge for cover." }, accept: ["cover", "service charge", "table charge", "bread and cover"], hint: "\"ko-PER-toh\" — a fixed charge per person for bread and the table. It is on the bill, it is legal, and it is not the tip." },
        { id: "it-u43l2-laporzione", type: "vocab", front: "la porzione", reading: "laporzione", meaning: "portion", example: { jp: "Le porzioni sono enormi, quindi prendiamo un piatto in due.", en: "The portions are huge, so we'll share one dish between two." }, drill: { jp: "La porzione è troppo piccola.", en: "The portion is too small." }, accept: ["helping", "serving", "portions", "plateful"], hint: "\"por-TSYO-neh\" — feminine, like every -zione noun. Una mezza porzione = a half portion, often for children." },
      ],
    },
    {
      id: "it-u43l3",
      unit: 43,
      lesson: 3,
      title: "Si esce!",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about going out — a club, a bar, a birthday, a toast — or a day trip at the weekend.",
      items: [
        { id: "it-u43l3-ladiscoteca", type: "vocab", front: "la discoteca", reading: "ladiscoteca", meaning: "nightclub", example: { jp: "Il sabato sera andiamo in discoteca e balliamo fino alle tre.", en: "On Saturday nights we go clubbing and dance until three." }, drill: { jp: "La discoteca chiude alle quattro.", en: "The club closes at four." }, accept: ["club", "disco", "nightclubs", "dance club"], hint: "\"dees-ko-TEH-ka\" — stress on the third syllable. Andare in discoteca = to go clubbing." },
        { id: "it-u43l3-illocale", type: "vocab", front: "il locale", reading: "illocale", meaning: "venue", example: { jp: "In questo quartiere ci sono molti locali per i giovani.", en: "In this neighbourhood there are lots of places for young people." }, drill: { jp: "Il locale è sempre pieno.", en: "The place is always packed." }, accept: ["bar", "place", "nightspot", "joint"], hint: "\"lo-KAH-leh\" — any bar, pub or club: un locale nuovo. As an adjective it means local." },
        { id: "it-u43l3-laserata", type: "vocab", front: "la serata", reading: "laserata", meaning: "evening out", example: { jp: "È stata una serata fantastica con gli amici.", en: "It was a fantastic evening with friends." }, drill: { jp: "La serata finisce tardi.", en: "The evening ends late." }, accept: ["evening", "night out", "evening event", "soiree"], hint: "\"seh-RAH-ta\" — the evening as a stretch of time you spend: Buona serata! = Have a nice evening. La sera is just the time of day." },
        { id: "it-u43l3-ilcompleanno", type: "vocab", front: "il compleanno", reading: "ilcompleanno", meaning: "birthday", example: { jp: "Sabato festeggio il mio compleanno con una festa a casa.", en: "On Saturday I'm celebrating my birthday with a party at home." }, drill: { jp: "Il compleanno di Sara è domani.", en: "Sara's birthday is tomorrow." }, accept: ["birthdays", "bday", "birthday party", "day of birth"], hint: "\"kom-pleh-AN-no\" — compiere + anno, completing a year. Quando è il tuo compleanno?" },
        { id: "it-u43l3-ilbrindisi", type: "vocab", front: "il brindisi", reading: "ilbrindisi", meaning: "toast (drink)", example: { jp: "Dopo cena facciamo un brindisi per Marco.", en: "After dinner we drink a toast to Marco." }, drill: { jp: "Il brindisi è per la nonna.", en: "The toast is for Grandma." }, accept: ["toast", "cheers", "drinking toast", "toast to someone"], hint: "\"BREEN-dee-see\" — stress on the FIRST syllable, and it never changes in the plural. Facciamo un brindisi! — then everyone says Cin cin!" },
        { id: "it-u43l3-lagita", type: "vocab", front: "la gita", reading: "lagita", meaning: "day trip", example: { jp: "Domenica facciamo una gita al lago con i bambini.", en: "On Sunday we're going on a day trip to the lake with the children." }, drill: { jp: "La gita in montagna è sabato.", en: "The trip to the mountains is on Saturday." }, accept: ["outing", "excursion", "trip", "school trip"], hint: "\"JEE-ta\" — soft g. Fare una gita = to go on an outing; la gita scolastica is the school trip." },
      ],
    },
    {
      id: "it-u43l4",
      unit: 43,
      lesson: 4,
      title: "Che ne dici?",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Make a plan with a friend — suggest something, agree, say yes warmly, say you can't wait, and fix when you'll meet.",
      items: [
        { id: "it-u43l4-chenedici", type: "vocab", front: "che ne dici", reading: "chenedici", meaning: "how about it", example: { jp: "Che ne dici di una pizza stasera?", en: "How about a pizza tonight?" }, drill: { jp: "Che ne dici di uscire domani.", en: "How about going out tomorrow." }, accept: ["what do you say", "what do you think", "how about", "what about it"], hint: "\"keh neh DEE-chee\" — literally what do you say of it? Add di + a noun or an infinitive: Che ne dici di uscire? Formal: Che ne dice?" },
        { id: "it-u43l4-civediamo", type: "vocab", front: "ci vediamo", reading: "civediamo", meaning: "see you", example: { jp: "Allora ci vediamo sabato al bar.", en: "So see you on Saturday at the bar." }, drill: { jp: "Ci vediamo alle otto in piazza.", en: "See you at eight in the square." }, accept: ["see you later", "we'll see each other", "see ya", "we'll meet"], hint: "\"chee veh-DYAH-mo\" — literally we see each other. Add a time or a place: ci vediamo domani, ci vediamo lì." },
        { id: "it-u43l4-daccordo", type: "vocab", front: "d'accordo", reading: "daccordo", meaning: "agreed", example: { jp: "Sono d'accordo con Luca: il film era noioso.", en: "I agree with Luca: the film was boring." }, drill: { jp: "Allora d'accordo per sabato.", en: "So it's agreed for Saturday." }, accept: ["okay", "fine by me", "deal", "all right then"], hint: "\"dak-KOR-do\" — essere d'accordo = to agree: sono d'accordo. On its own it means OK, deal." },
        { id: "it-u43l4-volentieri", type: "vocab", front: "volentieri", reading: "volentieri", meaning: "gladly", example: { jp: "Un caffè? Volentieri, grazie!", en: "A coffee? I'd love one, thanks!" }, drill: { jp: "Vengo volentieri alla festa.", en: "I'll gladly come to the party." }, accept: ["with pleasure", "willingly", "happily", "I'd love to"], hint: "\"vo-len-TYEH-ree\" — the warm yes to an offer or an invitation. From volere." },
        { id: "it-u43l4-percheno", type: "vocab", front: "perché no", reading: "percheno", meaning: "why not", example: { jp: "Una gita al mare domenica? Perché no!", en: "A trip to the seaside on Sunday? Why not!" }, drill: { jp: "Allora ho pensato perché no.", en: "So I thought, why not." }, accept: ["sure", "sounds good", "why ever not", "I don't see why not"], hint: "\"per-KEH NO\" — the same perché as why and because. An easy yes to a suggestion." },
        { id: "it-u43l4-nonvedolora", type: "vocab", front: "non vedo l'ora", reading: "nonvedolora", meaning: "I can't wait", example: { jp: "Non vedo l'ora di vedere il mare!", en: "I can't wait to see the sea!" }, drill: { jp: "Non vedo l'ora di partire.", en: "I can't wait to leave." }, accept: ["I'm looking forward to it", "I can hardly wait", "can't wait", "I'm so looking forward to it"], hint: "\"non VEH-do LOH-ra\" — literally I don't see the hour. Add di + infinitive: non vedo l'ora di partire." },
      ],
    },
  ],
};

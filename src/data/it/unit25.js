// IT Unit 25 — Il corpo e la salute (slot: health) — A2
// Deepens u11 (il corpo, la testa, il medico, la febbre, il dolore): more body
// parts with their irregular plurals (le ginocchia, le dita), common illnesses
// and the doctor's visit, injuries with mi fa male, and keeping fit.
// il capello is ONE hair: the hair on your head is i capelli, always plural — the
// card's example uses the plural, the drill the singular strand.
export const IT_UNIT25 = {
  id: "it-u25",
  lang: "it",
  title: "Il corpo e la salute",
  order: 25,
  stage: "a2",
  lessons: [
    {
      id: "it-u25l1",
      unit: 25,
      lesson: 1,
      title: "Spalle e ginocchia",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name more of the body — shoulder, knee, finger, stomach, belly, hair — including the plurals that break the rules.",
      items: [
        { id: "it-u25l1-laspalla", type: "vocab", front: "la spalla", reading: "laspalla", meaning: "shoulder", example: { jp: "Porto sempre la borsa sulla spalla destra.", en: "I always carry my bag on my right shoulder." }, drill: { jp: "La spalla adesso sta bene.", en: "The shoulder is fine now." }, accept: ["shoulders", "shoulder joint", "upper back"], hint: "\"SPAL-la\" — hold the ll. Plural le spalle. Alle spalle = behind someone's back." },
        { id: "it-u25l1-ilginocchio", type: "vocab", front: "il ginocchio", reading: "ilginocchio", meaning: "knee", example: { jp: "Quando corro mi fanno male le ginocchia.", en: "When I run my knees hurt." }, drill: { jp: "Il ginocchio sinistro mi fa ancora male.", en: "My left knee still hurts." }, accept: ["knees", "kneecap", "knee joint"], hint: "\"jee-NOK-kyo\" — masculine in the singular, but the plural is feminine: le ginocchia." },
        { id: "it-u25l1-ildito", type: "vocab", front: "il dito", reading: "ildito", meaning: "finger", example: { jp: "Il bambino conta con le dita.", en: "The child counts on his fingers." }, drill: { jp: "Il dito di Marco è rotto.", en: "Marco's finger is broken." }, accept: ["toe", "fingers", "digit"], hint: "\"DEE-to\" — irregular feminine plural: le dita. A toe is il dito del piede." },
        { id: "it-u25l1-lostomaco", type: "vocab", front: "lo stomaco", reading: "lostomaco", meaning: "stomach", example: { jp: "Non bevo caffè a stomaco vuoto.", en: "I don't drink coffee on an empty stomach." }, drill: { jp: "Ho lo stomaco pieno.", en: "My stomach is full." }, accept: ["stomachs", "gut", "insides"], hint: "\"STO-ma-ko\" — stress on the FIRST syllable, and it takes lo (st-). Plural gli stomaci." },
        { id: "it-u25l1-lapancia", type: "vocab", front: "la pancia", reading: "lapancia", meaning: "belly", example: { jp: "Il bambino ha mal di pancia e non va a scuola.", en: "The child has a tummy ache and isn't going to school." }, drill: { jp: "Mi fa male la pancia.", en: "My tummy hurts." }, accept: ["tummy", "abdomen", "paunch"], hint: "\"PAN-cha\" — the everyday word, the belly from the outside. Mal di pancia = tummy ache (male shortens to mal). Feminine." },
        { id: "it-u25l1-ilcapello", type: "vocab", front: "il capello", reading: "ilcapello", meaning: "hair", example: { jp: "Sara ha i capelli lunghi e neri.", en: "Sara has long black hair." }, drill: { jp: "Il capello sulla giacca è di Sara.", en: "The hair on the jacket is Sara's." }, accept: ["a single hair", "strand of hair", "hairs"], hint: "\"ka-PEL-lo\" — ONE hair. The hair on your head is plural: i capelli. One p — il cappello, with pp, is a hat." },
      ],
    },
    {
      id: "it-u25l2",
      unit: 25,
      lesson: 2,
      title: "Dal dottore",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Tell a doctor what you've got — a cough, a cold, the flu — and deal with the check-up, the prescription and the medicine.",
      items: [
        { id: "it-u25l2-lamedicina", type: "vocab", front: "la medicina", reading: "lamedicina", meaning: "medicine", example: { jp: "Prendi la medicina dopo cena.", en: "Take the medicine after dinner." }, drill: { jp: "La medicina costa venti euro.", en: "The medicine costs twenty euros." }, accept: ["medication", "drug", "pills"], hint: "\"meh-dee-CHEE-na\" — the thing you take AND the subject: studia medicina. You prendere a medicine. Feminine." },
        { id: "it-u25l2-laricetta", type: "vocab", front: "la ricetta", reading: "laricetta", meaning: "prescription", example: { jp: "Per questa medicina ho bisogno della ricetta.", en: "I need a prescription for this medicine." }, drill: { jp: "La ricetta è sul tavolo.", en: "The prescription is on the table." }, accept: ["recipe", "doctor's prescription", "script"], hint: "\"ree-CHET-ta\" — a prescription AND a recipe: la ricetta della nonna. Feminine." },
        { id: "it-u25l2-latosse", type: "vocab", front: "la tosse", reading: "latosse", meaning: "cough", example: { jp: "Ho la tosse da una settimana.", en: "I've had a cough for a week." }, drill: { jp: "La tosse del bambino è forte.", en: "The child's cough is bad." }, accept: ["coughing", "chesty cough", "dry cough"], hint: "\"TOS-seh\" — hold the ss. You HAVE the cough: ho la tosse. Feminine, despite the -e." },
        { id: "it-u25l2-ilraffreddore", type: "vocab", front: "il raffreddore", reading: "ilraffreddore", meaning: "common cold", example: { jp: "In inverno prendo sempre il raffreddore.", en: "In winter I always catch a cold." }, drill: { jp: "Ho il raffreddore e la febbre.", en: "I've got a cold and a temperature." }, accept: ["cold", "head cold", "the sniffles"], hint: "\"raf-fred-DO-reh\" — two held pairs, ff and dd. From freddo: a cold is a chill. Prendere il raffreddore = to catch a cold." },
        { id: "it-u25l2-linfluenza", type: "vocab", front: "l'influenza", reading: "linfluenza", meaning: "flu", example: { jp: "A gennaio mezza classe ha l'influenza.", en: "In January half the class has the flu." }, drill: { jp: "L'influenza è arrivata in città.", en: "The flu has reached the city." }, accept: ["influence", "seasonal flu", "grippe"], hint: "\"een-floo-EN-tsa\" — the flu, and also influence. Feminine: un'influenza." },
        { id: "it-u25l2-lavisita", type: "vocab", front: "la visita", reading: "lavisita", meaning: "check-up", example: { jp: "Domani ho una visita dal medico alle nove.", en: "Tomorrow I have a check-up with the doctor at nine." }, drill: { jp: "La visita è alle dieci.", en: "The appointment is at ten." }, accept: ["medical examination", "visit", "doctor's appointment"], hint: "\"VEE-zee-ta\" — stress on VI. A doctor's examination, and a visit: fare visita a qualcuno. Feminine." },
      ],
    },
    {
      id: "it-u25l3",
      unit: 25,
      lesson: 3,
      title: "Mi fa male",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say where it hurts, describe an accident or an injury, and say you have got better.",
      items: [
        { id: "it-u25l3-mifamale", type: "vocab", front: "mi fa male", reading: "mifamale", meaning: "it hurts", example: { jp: "Mi fa male la testa: ho bisogno di dormire.", en: "My head hurts: I need to sleep." }, drill: { jp: "Mi fa male il braccio sinistro.", en: "My left arm hurts." }, accept: ["it hurts me", "it aches", "it's sore"], hint: "\"mee fa MA-leh\" — literally \"it does me harm\". The body part is the subject: mi fa male la testa; for two or more, mi fanno male i piedi." },
        { id: "it-u25l3-guarire", type: "vocab", front: "guarire", reading: "guarire", meaning: "to heal", example: { jp: "Dopo una settimana sono guarito dall'influenza.", en: "After a week I got over the flu." }, drill: { jp: "Devi guarire prima del viaggio.", en: "You have to get better before the trip." }, accept: ["to get better", "to recover", "to cure"], hint: "\"gwa-REE-reh\" — an -isc- verb like capire: guarisco. Getting better takes essere (sono guarito); curing someone takes avere (il medico l'ha guarito)." },
        { id: "it-u25l3-laferita", type: "vocab", front: "la ferita", reading: "laferita", meaning: "wound", example: { jp: "Ho una ferita sulla mano e c'è molto sangue.", en: "I've got a cut on my hand and there's a lot of blood." }, drill: { jp: "La ferita è piccola.", en: "The wound is small." }, accept: ["cut", "injury", "gash"], hint: "\"feh-REE-ta\" — from ferire, to wound; ferito = injured. Feminine." },
        { id: "it-u25l3-ilsangue", type: "vocab", front: "il sangue", reading: "ilsangue", meaning: "blood", example: { jp: "Ho paura del sangue.", en: "I'm scared of blood." }, drill: { jp: "Il sangue non mi fa paura.", en: "Blood doesn't scare me." }, accept: ["bleeding", "gore", "lifeblood"], hint: "\"SAN-gweh\" — gu is gw. Masculine, despite the -e. Fare paura = to scare: mi fa paura." },
        { id: "it-u25l3-lincidente", type: "vocab", front: "l'incidente", reading: "lincidente", meaning: "accident", example: { jp: "Ieri c'è stato un incidente sulla strada per Milano.", en: "Yesterday there was an accident on the road to Milan." }, drill: { jp: "Ho visto l'incidente dalla finestra.", en: "I saw the accident from the window." }, accept: ["crash", "incident", "collision"], hint: "\"een-chee-DEN-teh\" — usually a road accident. Masculine: un incidente." },
        { id: "it-u25l3-rompere", type: "vocab", front: "rompere", reading: "rompere", meaning: "to break", example: { jp: "Luca è caduto e si è rotto il braccio.", en: "Luca fell and broke his arm." }, drill: { jp: "Non devi rompere la bottiglia.", en: "You mustn't break the bottle." }, accept: ["to smash", "to crack", "to snap"], hint: "\"ROM-peh-reh\" — stress on ROM. Irregular past: ho rotto. Your own arm is reflexive, with the article: mi sono rotto la gamba." },
      ],
    },
    {
      id: "it-u25l4",
      unit: 25,
      lesson: 4,
      title: "In forma",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about keeping fit — diet, weight, the gym, breathing, losing weight, being healthy.",
      items: [
        { id: "it-u25l4-ladieta", type: "vocab", front: "la dieta", reading: "ladieta", meaning: "diet", example: { jp: "Da lunedì sono a dieta: niente pane e niente vino.", en: "From Monday I'm on a diet: no bread and no wine." }, drill: { jp: "La dieta comincia domani.", en: "The diet starts tomorrow." }, accept: ["eating plan", "diets", "slimming diet"], hint: "\"DYEH-ta\" — essere a dieta = to be on a diet. La dieta mediterranea is the famous one. Feminine." },
        { id: "it-u25l4-ilpeso", type: "vocab", front: "il peso", reading: "ilpeso", meaning: "weight", example: { jp: "Il mio peso è normale per la mia età.", en: "My weight is normal for my age." }, drill: { jp: "Il peso non è importante.", en: "Weight isn't important." }, accept: ["heaviness", "load", "burden"], hint: "\"PEH-zo\" — single s = z. Prendere peso = to put on weight. Masculine." },
        { id: "it-u25l4-sano", type: "vocab", front: "sano", reading: "sano", meaning: "healthy", example: { jp: "Mangio frutta e verdura per stare sano.", en: "I eat fruit and vegetables to stay healthy." }, drill: { jp: "Il nonno è sano e forte.", en: "Grandpa is healthy and strong." }, accept: ["fit", "wholesome", "in good health"], hint: "\"SA-no\" — for people AND food. It agrees: sana, sani. Sano e salvo = safe and sound." },
        { id: "it-u25l4-respirare", type: "vocab", front: "respirare", reading: "respirare", meaning: "to breathe", example: { jp: "Con il raffreddore respiro male.", en: "With a cold I can't breathe properly." }, drill: { jp: "Devi respirare con il naso.", en: "You have to breathe through your nose." }, accept: ["to inhale", "to take a breath", "to breathe in"], hint: "\"res-pee-RA-reh\" — il respiro = a breath. Respira! = Breathe!" },
        { id: "it-u25l4-lapalestra", type: "vocab", front: "la palestra", reading: "lapalestra", meaning: "gym", example: { jp: "Il lunedì e il giovedì vado in palestra.", en: "On Mondays and Thursdays I go to the gym." }, drill: { jp: "La palestra apre alle sei.", en: "The gym opens at six." }, accept: ["fitness centre", "gymnasium", "health club", "fitness center"], hint: "\"pa-LES-tra\" — no article after in: vado in palestra. Feminine." },
        { id: "it-u25l4-dimagrire", type: "vocab", front: "dimagrire", reading: "dimagrire", meaning: "to lose weight", example: { jp: "Marco è dimagrito molto con la dieta.", en: "Marco has lost a lot of weight on the diet." }, drill: { jp: "Voglio dimagrire prima dell'estate.", en: "I want to lose weight before the summer." }, accept: ["to slim down", "to get thinner", "to slim"], hint: "\"dee-ma-GREE-reh\" — from magro, thin. An -isc- verb (dimagrisco), past with essere: sono dimagrito/a." },
      ],
    },
  ],
};

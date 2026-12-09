// IT Unit 42 — In macchina (slot: coverage-a2-3) — A2
// Coverage: the car and the road. A1 gave la macchina, guidare, la strada,
// girare, dritto, a destra/a sinistra; u23 attraversare and la moto. This unit
// adds the road itself, the car's parts and fuel, the driving verbs, and what
// goes wrong (fines, breakdowns, speed). Relies on u26 la terra (una gomma a
// terra = a flat tyre), u34 la nebbia, u39 futuro. Infinitive fronts survive
// after dovere/potere or the impersonal "si può". il freno (the brake) is
// deferred — named in the frenare hint only.
export const IT_UNIT42 = {
  id: "it-u42",
  lang: "it",
  title: "In macchina",
  order: 42,
  stage: "a2",
  lessons: [
    {
      id: "it-u42l1",
      unit: 42,
      lesson: 1,
      title: "La strada",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Give and follow directions by road — the lights, the crossroads, the roundabout, the motorway — and say where to park.",
      items: [
        { id: "it-u42l1-ilsemaforo", type: "vocab", front: "il semaforo", reading: "ilsemaforo", meaning: "traffic lights", example: { jp: "Al semaforo gira a sinistra e poi vai dritto.", en: "At the traffic lights turn left and then go straight on." }, drill: { jp: "Il semaforo è rosso.", en: "The light is red." }, accept: ["traffic light", "stoplight", "lights", "traffic signal"], hint: "\"seh-MAH-fo-ro\" — stress on the second syllable. Singular in Italian where English says lights: al semaforo = at the lights." },
        { id: "it-u42l1-lincrocio", type: "vocab", front: "l'incrocio", reading: "lincrocio", meaning: "crossroads", example: { jp: "All'incrocio c'è sempre molto traffico.", en: "There's always a lot of traffic at the crossroads." }, drill: { jp: "L'incrocio è vicino alla stazione.", en: "The crossroads is near the station." }, accept: ["junction", "intersection", "crossing", "road junction"], hint: "\"een-KRO-cho\" — masculine: un incrocio. From incrociare, to cross over: two roads in a cross." },
        { id: "it-u42l1-lautostrada", type: "vocab", front: "l'autostrada", reading: "lautostrada", meaning: "motorway", example: { jp: "Per andare a Milano prendiamo l'autostrada.", en: "To get to Milan we take the motorway." }, drill: { jp: "L'autostrada è piena di macchine.", en: "The motorway is full of cars." }, accept: ["highway", "freeway", "expressway", "motorways"], hint: "\"ow-toh-STRAH-da\" — feminine: un'autostrada (it is a kind of strada). Italian motorways charge a toll, il pedaggio." },
        { id: "it-u42l1-larotonda", type: "vocab", front: "la rotonda", reading: "larotonda", meaning: "roundabout", example: { jp: "Alla rotonda gira a destra e la banca è lì.", en: "At the roundabout turn right and the bank is there." }, drill: { jp: "Dopo la rotonda c'è il ponte.", en: "After the roundabout there's the bridge." }, accept: ["traffic circle", "rotary", "roundabouts", "traffic island"], hint: "\"ro-TON-da\" — literally the round one. Feminine." },
        { id: "it-u42l1-ilmarciapiede", type: "vocab", front: "il marciapiede", reading: "ilmarciapiede", meaning: "pavement", example: { jp: "I bambini camminano sul marciapiede, non sulla strada.", en: "The children walk on the pavement, not in the road." }, drill: { jp: "Il marciapiede è pieno di gente.", en: "The pavement is full of people." }, accept: ["sidewalk", "footpath", "pavements", "walkway"], hint: "\"mar-cha-PYEH-deh\" — marcia (march) + piede (foot): the place your feet walk. Masculine." },
        { id: "it-u42l1-ilparcheggio", type: "vocab", front: "il parcheggio", reading: "ilparcheggio", meaning: "car park", example: { jp: "Il parcheggio della stazione è gratis la domenica.", en: "The station car park is free on Sundays." }, drill: { jp: "Cerco il parcheggio vicino al museo.", en: "I'm looking for the car park near the museum." }, accept: ["parking lot", "parking", "parking space", "parking garage"], hint: "\"par-KED-jo\" — ch is k, ggi a held j. Both the car park and a single space: trovare parcheggio in centro is an Italian sport." },
      ],
    },
    {
      id: "it-u42l2",
      unit: 42,
      lesson: 2,
      title: "La macchina",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about your car — the licence, the engine, the wheels and tyres — and where to get petrol.",
      items: [
        { id: "it-u42l2-lapatente", type: "vocab", front: "la patente", reading: "lapatente", meaning: "driving licence", example: { jp: "Mia sorella ha preso la patente l'anno scorso.", en: "My sister got her driving licence last year." }, drill: { jp: "Ho dimenticato la patente a casa.", en: "I've left my driving licence at home." }, accept: ["driver's license", "driving license", "licence", "driver's licence", "license"], hint: "\"pa-TEN-teh\" — feminine, and a false friend: not a patent. Prendere la patente = to pass your driving test." },
        { id: "it-u42l2-ilmotore", type: "vocab", front: "il motore", reading: "ilmotore", meaning: "engine", example: { jp: "Il motore non parte quando fa freddo.", en: "The engine won't start when it's cold." }, drill: { jp: "Il motore è nuovo.", en: "The engine is new." }, accept: ["motor", "engines", "car engine"], hint: "\"mo-TOH-reh\" — masculine. Accendere il motore = to start the engine; spegnere il motore = to switch it off." },
        { id: "it-u42l2-laruota", type: "vocab", front: "la ruota", reading: "laruota", meaning: "wheel", example: { jp: "La bicicletta ha una ruota rotta.", en: "The bicycle has a broken wheel." }, drill: { jp: "Cambio la ruota della macchina.", en: "I'm changing the car's wheel." }, accept: ["wheels", "car wheel", "bike wheel"], hint: "\"RWOH-ta\" — feminine. La ruota di scorta = the spare wheel." },
        { id: "it-u42l2-labenzina", type: "vocab", front: "la benzina", reading: "labenzina", meaning: "petrol", example: { jp: "La benzina in Italia costa molto.", en: "Petrol is expensive in Italy." }, drill: { jp: "La benzina è finita.", en: "The petrol has run out." }, accept: ["gas", "gasoline", "fuel", "petrol fuel"], hint: "\"ben-DZEE-na\" — z is a voiced dz here. False friend: petrol, not benzene. Diesel is il gasolio." },
        { id: "it-u42l2-ildistributore", type: "vocab", front: "il distributore", reading: "ildistributore", meaning: "petrol station", example: { jp: "Il distributore sull'autostrada è aperto anche di notte.", en: "The petrol station on the motorway is open at night too." }, drill: { jp: "Il distributore è dopo l'incrocio.", en: "The petrol station is after the crossroads." }, accept: ["gas station", "filling station", "service station", "petrol pump"], hint: "\"dees-tree-boo-TOH-reh\" — literally the dispenser. Many people just say il benzinaio, which is also the attendant." },
        { id: "it-u42l2-lagomma", type: "vocab", front: "la gomma", reading: "lagomma", meaning: "tyre", example: { jp: "Ho una gomma a terra e non posso partire.", en: "I've got a flat tyre and I can't set off." }, drill: { jp: "Il meccanico cambia la gomma.", en: "The mechanic is changing the tyre." }, accept: ["tire", "tyres", "rubber", "eraser", "tires"], hint: "\"GOM-ma\" — held mm. Also rubber, an eraser and chewing gum. Una gomma a terra = a flat tyre." },
      ],
    },
    {
      id: "it-u42l3",
      unit: 42,
      lesson: 3,
      title: "Guidare",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about driving — park, brake, overtake, slow down, fill up — and complain about the traffic.",
      items: [
        { id: "it-u42l3-parcheggiare", type: "vocab", front: "parcheggiare", reading: "parcheggiare", meaning: "to park the car", example: { jp: "Ho parcheggiato vicino al ponte.", en: "I parked near the bridge." }, drill: { jp: "Qui non si può parcheggiare.", en: "You can't park here." }, accept: ["to park", "to find parking", "to park up"], hint: "\"par-ked-JAH-reh\" — the verb of il parcheggio. Parcheggio can be I park or the car park: the article tells you which." },
        { id: "it-u42l3-frenare", type: "vocab", front: "frenare", reading: "frenare", meaning: "to brake", example: { jp: "Il gatto ha attraversato la strada e ho frenato subito.", en: "The cat crossed the road and I braked at once." }, drill: { jp: "Devi frenare prima della rotonda.", en: "You have to brake before the roundabout." }, accept: ["to hit the brakes", "to put the brakes on", "to stop the car"], hint: "\"freh-NAH-reh\" — il freno is the brake. Frena! = Brake!" },
        { id: "it-u42l3-sorpassare", type: "vocab", front: "sorpassare", reading: "sorpassare", meaning: "to overtake", example: { jp: "Sull'autostrada si sorpassa solo a sinistra.", en: "On the motorway you only overtake on the left." }, drill: { jp: "Non devi sorpassare sul ponte.", en: "You mustn't overtake on the bridge." }, accept: ["to pass", "to get past", "to overtake a car"], hint: "\"sor-pas-SAH-reh\" — sopra + passare, to pass over. Il sorpasso = the overtaking move." },
        { id: "it-u42l3-rallentare", type: "vocab", front: "rallentare", reading: "rallentare", meaning: "to slow down", example: { jp: "Vicino alla scuola rallento sempre per i bambini.", en: "Near the school I always slow down for the children." }, drill: { jp: "Devi rallentare al semaforo.", en: "You have to slow down at the lights." }, accept: ["to slow", "to reduce speed", "to go slower", "to decelerate"], hint: "\"ral-len-TAH-reh\" — from lento, slow; hold the ll. The road sign just says RALLENTARE." },
        { id: "it-u42l3-farebenzina", type: "vocab", front: "fare benzina", reading: "farebenzina", meaning: "to fill up", example: { jp: "Prima del viaggio facciamo benzina al distributore.", en: "Before the journey we fill up at the petrol station." }, drill: { jp: "Devo fare benzina stasera.", en: "I have to get petrol tonight." }, accept: ["to get petrol", "to fill up the car", "to get gas", "to refuel"], hint: "\"FAH-reh ben-DZEE-na\" — no article: faccio benzina = I'm getting petrol. Fare il pieno = to fill the tank." },
        { id: "it-u42l3-iltraffico", type: "vocab", front: "il traffico", reading: "iltraffico", meaning: "traffic", example: { jp: "La mattina c'è troppo traffico per andare in macchina.", en: "In the morning there's too much traffic to go by car." }, drill: { jp: "Il traffico in città è lento.", en: "The traffic in town is slow." }, accept: ["traffic jam", "congestion", "rush-hour traffic"], hint: "\"TRAF-fee-ko\" — stress on the FIRST syllable, held ff. C'è traffico = the roads are busy." },
      ],
    },
    {
      id: "it-u42l4",
      unit: 42,
      lesson: 4,
      title: "Problemi per strada",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Deal with trouble on the road — a fine, a breakdown, the mechanic — and talk about speed and safety.",
      items: [
        { id: "it-u42l4-lamulta", type: "vocab", front: "la multa", reading: "lamulta", meaning: "fine (penalty)", example: { jp: "Ho preso una multa perché ho parcheggiato male.", en: "I got a fine because I parked badly." }, drill: { jp: "La multa costa cento euro.", en: "The fine costs a hundred euros." }, accept: ["fine", "penalty", "ticket", "parking ticket"], hint: "\"MOOL-ta\" — feminine. Prendere una multa = to get a fine." },
        { id: "it-u42l4-ilguasto", type: "vocab", front: "il guasto", reading: "ilguasto", meaning: "breakdown", example: { jp: "La macchina ha un guasto al motore e non parte.", en: "The car has an engine fault and won't start." }, drill: { jp: "Il meccanico ha trovato il guasto.", en: "The mechanic found the fault." }, accept: ["fault", "failure", "malfunction", "breakdowns"], hint: "\"GWAS-toh\" — as an adjective it means broken: la macchina è guasta. Un guasto al motore = an engine fault." },
        { id: "it-u42l4-ilmeccanico", type: "vocab", front: "il meccanico", reading: "ilmeccanico", meaning: "mechanic", example: { jp: "Il meccanico dice che la macchina sarà pronta domani.", en: "The mechanic says the car will be ready tomorrow." }, drill: { jp: "Il meccanico lavora anche il sabato.", en: "The mechanic works on Saturdays too." }, accept: ["car mechanic", "garage", "repairman", "mechanics"], hint: "\"mek-KAH-nee-ko\" — stress on the second syllable. Also the garage itself: porto la macchina dal meccanico." },
        { id: "it-u42l4-ilcasco", type: "vocab", front: "il casco", reading: "ilcasco", meaning: "helmet", example: { jp: "In moto devi sempre mettere il casco.", en: "On a motorbike you must always wear a helmet." }, drill: { jp: "Mio figlio porta il casco in bicicletta.", en: "My son wears a helmet on his bike." }, accept: ["crash helmet", "helmets", "hard hat"], hint: "\"KAS-ko\" — plural i caschi: the h keeps the k hard. Required by law on a moto or scooter." },
        { id: "it-u42l4-lavelocita", type: "vocab", front: "la velocità", reading: "lavelocita", meaning: "speed", example: { jp: "Con questa nebbia la velocità deve essere bassa.", en: "In this fog your speed has to be low." }, drill: { jp: "La velocità è troppo alta.", en: "The speed is too high." }, accept: ["velocity", "pace", "speeds", "rate of speed"], hint: "\"veh-lo-chee-TAH\" — stress on the final à. Like every -tà noun it is feminine and never changes in the plural. From veloce, fast." },
        { id: "it-u42l4-ilpedone", type: "vocab", front: "il pedone", reading: "ilpedone", meaning: "pedestrian", example: { jp: "Al semaforo i pedoni attraversano e le macchine aspettano.", en: "At the lights the pedestrians cross and the cars wait." }, drill: { jp: "Il pedone attraversa la strada.", en: "The pedestrian crosses the road." }, accept: ["walker", "pedestrians", "person on foot"], hint: "\"peh-DOH-neh\" — from piede, foot. Also the pawn in chess. Masculine." },
      ],
    },
  ],
};

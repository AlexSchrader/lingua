// IT Unit 30 — La casa e le faccende (slot: home) — A2
// Deepens A1 u15 (le stanze, i mobili, cucinare, lavare): cleaning and tidying,
// bathroom and bedroom things, the parts of a building, and renting.
// Relies on: u15 house, u21 grooming reflexives (lavarsi, pettinarsi), u28 entro /
// fino a, u29 quindi / perciò / però. il lenzuolo carries the irregular feminine
// plural le lenzuola (like l'uovo → le uova); ordinals (terzo piano) are deferred.
export const IT_UNIT30 = {
  id: "it-u30",
  lang: "it",
  title: "La casa e le faccende",
  order: 30,
  stage: "a2",
  lessons: [
    {
      id: "it-u30l1",
      unit: 30,
      lesson: 1,
      title: "Le pulizie",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about housework — cleaning, ironing, the washing machine, the vacuum, tidying up, the rubbish.",
      items: [
        { id: "it-u30l1-pulire", type: "vocab", front: "pulire", reading: "pulire", meaning: "to do the cleaning", example: { jp: "Il sabato puliamo la casa insieme e poi andiamo al parco.", en: "On Saturdays we clean the house together and then go to the park." }, drill: { jp: "Devo pulire il bagno oggi", en: "I have to clean the bathroom today" }, accept: ["clean", "clean up", "wipe"], hint: "\"poo-LEE-reh\" — an -isc- verb: pulisco, pulisci. Its participle is the adjective you know: pulito, clean." },
        { id: "it-u30l1-stirare", type: "vocab", front: "stirare", reading: "stirare", meaning: "to do the ironing", example: { jp: "Odio stirare, perciò porto sempre le magliette.", en: "I hate ironing, so I always wear T-shirts." }, drill: { jp: "Devo stirare la camicia", en: "I have to iron the shirt" }, accept: ["iron", "press", "iron clothes"], hint: "\"stee-RAH-reh\" — stress on RA. The iron itself is il ferro da stiro." },
        { id: "it-u30l1-lalavatrice", type: "vocab", front: "la lavatrice", reading: "lalavatrice", meaning: "washing machine", example: { jp: "La lavatrice è rotta, quindi lavo tutto a mano.", en: "The washing machine is broken, so I'm washing everything by hand." }, drill: { jp: "La lavatrice è in bagno", en: "The washing machine is in the bathroom" }, accept: ["washer", "laundry machine", "clothes washer"], hint: "\"lah-vah-TREE-cheh\" — from lavare, to wash. Fare la lavatrice = to do a load of washing." },
        { id: "it-u30l1-laspirapolvere", type: "vocab", front: "l'aspirapolvere", reading: "laspirapolvere", meaning: "vacuum cleaner", example: { jp: "Il gatto ha paura dell'aspirapolvere.", en: "The cat is afraid of the vacuum cleaner." }, drill: { jp: "Uso l'aspirapolvere ogni sabato", en: "I use the vacuum cleaner every Saturday" }, accept: ["vacuum", "hoover", "vac"], hint: "\"ahs-pee-rah-POL-veh-reh\" — aspira (sucks up) + polvere (dust). Masculine and the same in the plural: un aspirapolvere." },
        { id: "it-u30l1-riordinare", type: "vocab", front: "riordinare", reading: "riordinare", meaning: "to tidy up", example: { jp: "Prima di uscire devi riordinare la tua camera.", en: "Before you go out you have to tidy your room." }, drill: { jp: "Voglio riordinare la cucina", en: "I want to tidy up the kitchen" }, accept: ["tidy", "straighten up", "put in order"], hint: "\"ree-or-dee-NAH-reh\" — ri- (again) + ordinare: to put things back in order." },
        { id: "it-u30l1-laspazzatura", type: "vocab", front: "la spazzatura", reading: "laspazzatura", meaning: "rubbish", example: { jp: "Ogni sera mio figlio porta la spazzatura in strada.", en: "Every evening my son takes the rubbish out to the street." }, drill: { jp: "Lascio la spazzatura vicino alla porta", en: "I leave the rubbish by the door" }, accept: ["garbage", "trash", "refuse"], hint: "\"spaht-tsah-TOO-ra\" — zz is ts. From spazzare, to sweep. Feminine." },
      ],
    },
    {
      id: "it-u30l2",
      unit: 30,
      lesson: 2,
      title: "Bagno e camera",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name the things in a bathroom and bedroom — sink, mirror, towel, pillow, blanket, sheet.",
      items: [
        { id: "it-u30l2-illavandino", type: "vocab", front: "il lavandino", reading: "illavandino", meaning: "sink", example: { jp: "Mi lavo le mani nel lavandino della cucina.", en: "I wash my hands in the kitchen sink." }, drill: { jp: "Il lavandino è pieno d'acqua", en: "The sink is full of water" }, accept: ["washbasin", "basin", "kitchen sink"], hint: "\"lah-vahn-DEE-noh\" — from lavare. The same word for the bathroom basin and the kitchen sink." },
        { id: "it-u30l2-lospecchio", type: "vocab", front: "lo specchio", reading: "lospecchio", meaning: "mirror", example: { jp: "Ogni mattina mi guardo allo specchio e mi pettino.", en: "Every morning I look in the mirror and comb my hair." }, drill: { jp: "Lo specchio del bagno è rotto", en: "The bathroom mirror is broken" }, accept: ["mirrors", "looking glass", "bathroom mirror"], hint: "\"SPEK-kyoh\" — lo, not il, before s + consonant; chi is a hard k. Plural gli specchi." },
        { id: "it-u30l2-lasciugamano", type: "vocab", front: "l'asciugamano", reading: "lasciugamano", meaning: "towel", example: { jp: "Dopo la doccia prendo un asciugamano pulito.", en: "After the shower I take a clean towel." }, drill: { jp: "L'asciugamano è sulla sedia", en: "The towel is on the chair" }, accept: ["towels", "bath towel", "hand towel"], hint: "\"ah-shoo-gah-MAH-noh\" — asciuga (dries) + mano (hand). Masculine: un asciugamano, gli asciugamani." },
        { id: "it-u30l2-ilcuscino", type: "vocab", front: "il cuscino", reading: "ilcuscino", meaning: "pillow", example: { jp: "Non dormo bene con un cuscino troppo alto.", en: "I don't sleep well with a pillow that's too high." }, drill: { jp: "Il cuscino è sul letto", en: "The pillow is on the bed" }, accept: ["pillows", "cushion", "sofa cushion"], hint: "\"koo-SHEE-noh\" — sci is sh. Both the pillow on the bed and the cushion on the sofa." },
        { id: "it-u30l2-lacoperta", type: "vocab", front: "la coperta", reading: "lacoperta", meaning: "blanket", example: { jp: "In inverno metto un'altra coperta sul letto.", en: "In winter I put another blanket on the bed." }, drill: { jp: "La coperta è nell'armadio", en: "The blanket is in the wardrobe" }, accept: ["blankets", "cover", "bedcover"], hint: "\"koh-PEHR-ta\" — from coprire, to cover. Feminine. A duvet is il piumone." },
        { id: "it-u30l2-illenzuolo", type: "vocab", front: "il lenzuolo", reading: "illenzuolo", meaning: "sheet", example: { jp: "Cambio le lenzuola ogni settimana.", en: "I change the sheets every week." }, drill: { jp: "Il lenzuolo è bianco e pulito", en: "The sheet is white and clean" }, accept: ["sheets", "bedsheet", "bed linen"], hint: "\"len-TSWOH-loh\" — masculine in the singular, but the plural turns feminine: le lenzuola. Like l'uovo → le uova." },
      ],
    },
    {
      id: "it-u30l3",
      unit: 30,
      lesson: 3,
      title: "Dentro e fuori",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Describe the parts of a building — roof, floors, balcony, hallway, cellar, gate.",
      items: [
        { id: "it-u30l3-iltetto", type: "vocab", front: "il tetto", reading: "iltetto", meaning: "roof", example: { jp: "Il gatto dorme sul tetto quando c'è il sole.", en: "The cat sleeps on the roof when the sun is out." }, drill: { jp: "Il tetto della casa è rosso", en: "The roof of the house is red" }, accept: ["roofs", "rooftop", "housetop"], hint: "\"TET-toh\" — hold the tt, and don't mix it up with il letto. Sotto lo stesso tetto = under the same roof." },
        { id: "it-u30l3-ilpiano", type: "vocab", front: "il piano", reading: "ilpiano", meaning: "storey", example: { jp: "La casa ha due piani e un piccolo giardino.", en: "The house has two floors and a small garden." }, drill: { jp: "Il piano di sotto è vuoto", en: "The floor below is empty" }, accept: ["floor", "level", "story"], hint: "\"PYAH-noh\" — al primo piano = on the first floor; the ground floor is il piano terra. Piano also means slowly — and the piano." },
        { id: "it-u30l3-ilbalcone", type: "vocab", front: "il balcone", reading: "ilbalcone", meaning: "balcony", example: { jp: "D'estate mangiamo sul balcone perché in cucina fa caldo.", en: "In summer we eat on the balcony because it's hot in the kitchen." }, drill: { jp: "Il balcone è pieno di fiori", en: "The balcony is full of flowers" }, accept: ["balconies", "terrace", "veranda"], hint: "\"bahl-KOH-neh\" — stress on KO. Masculine despite the -e: i balconi." },
        { id: "it-u30l3-ilcorridoio", type: "vocab", front: "il corridoio", reading: "ilcorridoio", meaning: "hallway", example: { jp: "Le scarpe restano nel corridoio, non in camera.", en: "Shoes stay in the hallway, not in the bedroom." }, drill: { jp: "Il corridoio è molto lungo", en: "The hallway is very long" }, accept: ["corridor", "hall", "passage"], hint: "\"kor-ree-DOY-oh\" — roll the rr; the oi glides: DOY-oh. Masculine; plural i corridoi." },
        { id: "it-u30l3-lacantina", type: "vocab", front: "la cantina", reading: "lacantina", meaning: "cellar", example: { jp: "Mettiamo le biciclette in cantina perché in casa non c'è posto.", en: "We keep the bikes in the cellar because there's no room in the flat." }, drill: { jp: "La cantina è piena di vino", en: "The cellar is full of wine" }, accept: ["basement", "wine cellar", "storeroom"], hint: "\"kahn-TEE-na\" — FALSE FRIEND: not a canteen or a bar. It can also be a winery." },
        { id: "it-u30l3-ilcancello", type: "vocab", front: "il cancello", reading: "ilcancello", meaning: "gate", example: { jp: "Chiudi il cancello quando esci, così il cane resta in giardino.", en: "Shut the gate when you go out, so the dog stays in the garden." }, drill: { jp: "Il cancello del giardino è aperto", en: "The garden gate is open" }, accept: ["gates", "garden gate", "iron gate"], hint: "\"kahn-CHEL-loh\" — ce is cheh; hold the ll. The outdoor gate — a building's front door is il portone." },
      ],
    },
    {
      id: "it-u30l4",
      unit: 30,
      lesson: 4,
      title: "In affitto",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Rent a flat and live in a building — the rent, the landlord, the neighbours, moving house, the area, the bills.",
      items: [
        { id: "it-u30l4-laffitto", type: "vocab", front: "l'affitto", reading: "laffitto", meaning: "rent", example: { jp: "L'affitto è caro, però la casa è vicina al lavoro.", en: "The rent is expensive, but the house is close to work." }, drill: { jp: "Pago l'affitto ogni mese", en: "I pay the rent every month" }, accept: ["rental", "renting", "monthly rent"], hint: "\"ahf-FEET-toh\" — hold the ff and the tt. Masculine: un affitto. In affitto = rented, for rent." },
        { id: "it-u30l4-ilproprietario", type: "vocab", front: "il proprietario", reading: "ilproprietario", meaning: "owner", example: { jp: "Il proprietario abita al piano di sotto ed è molto gentile.", en: "The landlord lives on the floor below and is very kind." }, drill: { jp: "Chiamo il proprietario domani", en: "I'll call the landlord tomorrow" }, accept: ["landlord", "proprietor", "landlady"], hint: "\"proh-pryeh-TAH-ryoh\" — stress on TA. A woman is la proprietaria. From proprio, one's own." },
        { id: "it-u30l4-ilvicino", type: "vocab", front: "il vicino", reading: "ilvicino", meaning: "neighbour", example: { jp: "Il mio vicino suona la chitarra fino alle due di notte.", en: "My neighbour plays the guitar until two in the morning." }, drill: { jp: "Il vicino è molto simpatico", en: "The neighbour is very nice" }, accept: ["neighbor", "next-door neighbour", "neighbours", "next-door neighbor", "neighbors"], hint: "\"vee-CHEE-noh\" — the same word as vicino (near): il vicino is the one who lives near you. A woman is la vicina." },
        { id: "it-u30l4-trasferirsi", type: "vocab", front: "trasferirsi", reading: "trasferirsi", meaning: "to move house", example: { jp: "Mi sono trasferito a Torino due anni fa per lavoro.", en: "I moved to Turin two years ago for work." }, drill: { jp: "È difficile trasferirsi in un'altra città", en: "It's hard to move to another city" }, accept: ["move", "relocate", "move away"], hint: "\"trahs-feh-REER-see\" — an -isc- verb: mi trasferisco. The past takes essere: mi sono trasferito / trasferita." },
        { id: "it-u30l4-ilquartiere", type: "vocab", front: "il quartiere", reading: "ilquartiere", meaning: "neighbourhood", example: { jp: "Il nostro quartiere è tranquillo e ci sono molti negozi.", en: "Our neighbourhood is quiet and there are lots of shops." }, drill: { jp: "Il quartiere ha un bel parco", en: "The neighbourhood has a lovely park" }, accept: ["district", "area", "quarter", "neighborhood"], hint: "\"kwar-TYEH-reh\" — masculine despite the -e. Literally a quarter of the city." },
        { id: "it-u30l4-labolletta", type: "vocab", front: "la bolletta", reading: "labolletta", meaning: "utility bill", example: { jp: "La bolletta della luce è arrivata ieri ed è altissima.", en: "The electricity bill came yesterday and it's sky-high." }, drill: { jp: "Pago la bolletta entro venerdì", en: "I'll pay the bill by Friday" }, accept: ["bill", "electricity bill", "gas bill"], hint: "\"bol-LET-ta\" — utilities only: la bolletta del gas, della luce. A restaurant bill is il conto." },
      ],
    },
  ],
};

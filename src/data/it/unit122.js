// IT Unit 122 — Oggetti e attrezzi (slot: coverage) — B2
// Coverage: everyday objects and tools A1–B1 never needed — the toolbox (il
// martello, la vite, il cacciavite), cleaning and repairs (la scopa, la presa,
// il rubinetto), desk supplies (la graffetta, il nastro adesivo, il righello) and
// fastening and reaching (la corda, la catena, il lucchetto, la scala a pioli).
// le pinze and le forbici are plural-only: their front and drill keep the plural.
// Relies on B2 u112 svitare / incollare, u15 la scala, la lampada, u40 cutlery.
export const IT_UNIT122 = {
  id: "it-u122",
  lang: "it",
  title: "Oggetti e attrezzi",
  order: 122,
  stage: "b2",
  lessons: [
    {
      id: "it-u122l1",
      unit: 122,
      lesson: 1,
      title: "La cassetta degli attrezzi",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Ask for the right tool for a job at home and explain step by step how you would hang a picture or put together a piece of furniture.",
      items: [
        { id: "it-u122l1-ilmartello", type: "vocab", front: "il martello", reading: "ilmartello", meaning: "hammer", example: { jp: "Passami il martello, per favore, perché devo appendere questo quadro prima che arrivi la nonna.", en: "Pass me the hammer, please, because I have to hang this picture before Grandma arrives." }, drill: { jp: "Dove hai messo il martello", en: "Where did you put the hammer" }, accept: ["mallet", "sledgehammer", "claw hammer", "gavel"], hint: "\"mar-TEL-loh\" — double l. Masculine. Martellare = to hammer, also to pester." },
        { id: "it-u122l1-ilchiodo", type: "vocab", front: "il chiodo", reading: "ilchiodo", meaning: "nail (metal)", example: { jp: "Il chiodo non entra, perché il muro di questa stanza è troppo duro.", en: "The nail won't go in, because the wall in this room is too hard." }, drill: { jp: "Il chiodo si è piegato", en: "The nail has bent" }, accept: ["nail", "tack", "spike", "stud"], hint: "\"KYO-doh\" — chi is 'kee'. Masculine. A fingernail is l'unghia; un chiodo fisso = an obsession." },
        { id: "it-u122l1-lavite", type: "vocab", front: "la vite", reading: "lavite", meaning: "screw", example: { jp: "Se manca anche una sola vite, la sedia potrebbe rompersi sotto il peso di qualcuno.", en: "If even a single screw is missing, the chair could break under someone's weight." }, drill: { jp: "La vite è troppo corta", en: "The screw is too short" }, accept: ["screws", "bolt", "screw thread", "grapevine"], hint: "\"VEE-teh\" — feminine. Also the grapevine: la vite is both screw and vine. Svitare (u112) = to unscrew." },
        { id: "it-u122l1-ilcacciavite", type: "vocab", front: "il cacciavite", reading: "ilcacciavite", meaning: "screwdriver", example: { jp: "Per aprire la batteria ti serve un cacciavite piccolo, perché le viti sono piccolissime.", en: "To open the battery you need a small screwdriver, because the screws are tiny." }, drill: { jp: "Mi presti il cacciavite", en: "Can you lend me the screwdriver" }, accept: ["screw driver", "phillips screwdriver", "flathead", "driver"], hint: "\"kat-cha-VEE-teh\" — masculine and invariable: i cacciavite. Literally 'drive-screw': caccia + vite." },
        { id: "it-u122l1-lepinze", type: "vocab", front: "le pinze", reading: "lepinze", meaning: "pliers", example: { jp: "Ho usato le pinze per togliere il chiodo, ma era così piegato che si è rotto.", en: "I used the pliers to pull out the nail, but it was so bent that it snapped." }, drill: { jp: "Le pinze servono per il filo", en: "Pliers are for the wire" }, accept: ["pincers", "tongs", "pair of pliers", "tweezers"], hint: "\"PEEN-tseh\" — plural, like the English: un paio di pinze = a pair of pliers. Feminine." },
        { id: "it-u122l1-iltrapano", type: "vocab", front: "il trapano", reading: "iltrapano", meaning: "drill", example: { jp: "Il vicino usa il trapano ogni domenica mattina, anche se il regolamento lo vieta.", en: "The neighbour uses his drill every Sunday morning, even though the rules forbid it." }, drill: { jp: "Il trapano fa troppo rumore", en: "The drill makes too much noise" }, accept: ["power drill", "electric drill", "drill press", "borer"], hint: "\"TRA-pa-noh\" — stress on the FIRST syllable. Masculine. The dentist's drill is il trapano too." },
      ],
    },
    {
      id: "it-u122l2",
      unit: 122,
      lesson: 2,
      title: "Pulire e aggiustare",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Sort out small problems around the house — a dripping tap, a dead bulb, a socket that doesn't work — and tell someone how to clean up after a mess.",
      items: [
        { id: "it-u122l2-lascopa", type: "vocab", front: "la scopa", reading: "lascopa", meaning: "broom", example: { jp: "Prendi la scopa e pulisci il pavimento, mentre io lavo i piatti.", en: "Get the broom and clean the floor, while I wash the dishes." }, drill: { jp: "La scopa è dietro la porta", en: "The broom is behind the door" }, accept: ["brush", "sweeping brush", "besom", "broomstick"], hint: "\"SKO-pa\" — feminine. Also a classic card game. Careful: the verb scopare is crude slang, so to sweep, say spazzare." },
        { id: "it-u122l2-ilsecchio", type: "vocab", front: "il secchio", reading: "ilsecchio", meaning: "bucket", example: { jp: "Riempi il secchio d'acqua calda, così puliamo le scale prima che tornino gli altri.", en: "Fill the bucket with hot water, so we can clean the stairs before the others get back." }, drill: { jp: "Il secchio è pieno d'acqua", en: "The bucket is full of water" }, accept: ["pail", "bin", "buckets", "rubbish bin"], hint: "\"SEK-kyoh\" — chi is 'kee'. Masculine. Il secchio della spazzatura = the rubbish bin." },
        { id: "it-u122l2-lostraccio", type: "vocab", front: "lo straccio", reading: "lostraccio", meaning: "rag", example: { jp: "Passa uno straccio bagnato sul tavolo, perché è ancora sporco di vino.", en: "Wipe the table with a wet cloth, because it's still dirty with wine." }, drill: { jp: "Lo straccio è sotto il lavandino", en: "The rag is under the sink" }, accept: ["cloth", "duster", "cleaning cloth", "dishcloth"], hint: "\"STRAT-choh\" — lo, not il: s + consonant. Also a worn-out person: sono uno straccio = I'm wrecked." },
        { id: "it-u122l2-lapresa", type: "vocab", front: "la presa", reading: "lapresa", meaning: "socket", example: { jp: "Non c'è nessuna presa vicino al letto, quindi devo caricare il telefono in cucina.", en: "There's no socket near the bed, so I have to charge my phone in the kitchen." }, drill: { jp: "La presa non funziona più", en: "The socket doesn't work any more" }, accept: ["plug socket", "outlet", "power point", "grip"], hint: "\"PREH-za\" — z in the north, s in Tuscany and Rome. From prendere: anything you take hold of. The plug is la spina; the socket is la presa. Also a grip." },
        { id: "it-u122l2-lalampadina", type: "vocab", front: "la lampadina", reading: "lalampadina", meaning: "light bulb", example: { jp: "La lampadina del bagno si è bruciata, ma non riesco a cambiarla perché è troppo in alto.", en: "The bathroom light bulb has blown, but I can't change it because it's too high up." }, drill: { jp: "Devo cambiare la lampadina", en: "I have to change the light bulb" }, accept: ["bulb", "lightbulb", "electric bulb", "torch"], hint: "\"lam-pa-DEE-na\" — the -ina diminutive of la lampada (u15): 'little lamp'. Also a pocket torch (lampadina tascabile)." },
        { id: "it-u122l2-ilrubinetto", type: "vocab", front: "il rubinetto", reading: "ilrubinetto", meaning: "tap", example: { jp: "Il rubinetto della cucina perde da giorni, quindi ho chiamato qualcuno per ripararlo.", en: "The kitchen tap has been dripping for days, so I've called someone to fix it." }, drill: { jp: "Chiudi il rubinetto mentre ti lavi i denti", en: "Turn off the tap while you brush your teeth" }, accept: ["faucet", "spigot", "water tap", "valve"], hint: "\"roo-bee-NET-toh\" — double t. Masculine. Aprire / chiudere il rubinetto = to turn the tap on / off." },
      ],
    },
    {
      id: "it-u122l3",
      unit: 122,
      lesson: 3,
      title: "Sulla scrivania",
      cefr: "B2",
      dominantMode: "recall",
      canDo: "Ask a colleague for the office supplies you need and explain how to put together a document or a parcel properly.",
      items: [
        { id: "it-u122l3-lagraffetta", type: "vocab", front: "la graffetta", reading: "lagraffetta", meaning: "paper clip", example: { jp: "Tengo insieme i documenti con una graffetta, così non si perdono nella borsa.", en: "I keep the documents together with a paper clip, so they don't get lost in my bag." }, drill: { jp: "La graffetta è caduta per terra", en: "The paper clip fell on the floor" }, accept: ["paperclip", "clip", "staple", "fastener"], hint: "\"graf-FET-ta\" — double f, double t. Feminine. In some regions it also means a staple." },
        { id: "it-u122l3-lacucitrice", type: "vocab", front: "la cucitrice", reading: "lacucitrice", meaning: "stapler", example: { jp: "La cucitrice non funziona perché sono finiti i punti, quindi usa una graffetta.", en: "The stapler doesn't work because the staples have run out, so use a paper clip." }, drill: { jp: "Mi passi la cucitrice", en: "Can you pass me the stapler" }, accept: ["staple gun", "stapling machine", "desk stapler", "seamstress"], hint: "\"koo-chee-TREE-cheh\" — two soft c's. From cucire, to sew: it stitches paper. The staples are i punti. Also a seamstress." },
        { id: "it-u122l3-ilnastroadesivo", type: "vocab", front: "il nastro adesivo", reading: "ilnastroadesivo", meaning: "sticky tape", example: { jp: "Ho chiuso il pacco con il nastro adesivo, ma allo sportello mi hanno detto che non bastava.", en: "I sealed the parcel with sticky tape, but at the counter they told me it wasn't enough." }, drill: { jp: "Il nastro adesivo è finito", en: "The sticky tape has run out" }, accept: ["tape", "adhesive tape", "scotch tape", "sellotape"], hint: "\"NA-stroh a-deh-ZEE-voh\" — il nastro alone is a ribbon or tape; adesivo = sticky. Colloquially lo scotch." },
        { id: "it-u122l3-leforbici", type: "vocab", front: "le forbici", reading: "leforbici", meaning: "scissors", example: { jp: "Non correre con le forbici in mano, perché potresti farti male.", en: "Don't run with scissors in your hand, because you could hurt yourself." }, drill: { jp: "Le forbici non tagliano bene", en: "The scissors don't cut well" }, accept: ["pair of scissors", "shears", "clippers", "snips"], hint: "\"FOR-bee-chee\" — stress on FOR. Plural and feminine: un paio di forbici." },
        { id: "it-u122l3-lacolla", type: "vocab", front: "la colla", reading: "lacolla", meaning: "glue", example: { jp: "La colla non ha tenuto, quindi il piatto si è rotto di nuovo.", en: "The glue didn't hold, so the plate broke again." }, drill: { jp: "La colla è sulla scrivania", en: "The glue is on the desk" }, accept: ["adhesive", "paste", "gum", "superglue"], hint: "\"KOL-la\" — double l. Feminine. Incollare (u112) = to glue." },
        { id: "it-u122l3-ilrighello", type: "vocab", front: "il righello", reading: "ilrighello", meaning: "ruler", example: { jp: "Usa il righello quando disegni le linee, altrimenti non vengono dritte.", en: "Use the ruler when you draw the lines, otherwise they won't come out straight." }, drill: { jp: "Il righello serve per misurare", en: "The ruler is for measuring" }, accept: ["rule", "measuring stick", "straightedge", "school ruler"], hint: "\"ree-GEL-loh\" — ghe is a hard g. Masculine. From la riga, a line." },
      ],
    },
    {
      id: "it-u122l4",
      unit: 122,
      lesson: 4,
      title: "Corde e catene",
      cefr: "B2",
      dominantMode: "recognize",
      canDo: "Explain how to secure, tie up or reach something — with rope, wire, a chain, a padlock or a ladder — and warn about doing it safely.",
      items: [
        { id: "it-u122l4-lattrezzo", type: "vocab", front: "l'attrezzo", reading: "lattrezzo", meaning: "tool", example: { jp: "Mio nonno teneva ogni attrezzo al suo posto, perciò trovava sempre quello che gli serviva.", en: "My grandfather kept every tool in its place, so he always found what he needed." }, drill: { jp: "L'attrezzo giusto rende tutto più facile", en: "The right tool makes everything easier" }, accept: ["implement", "instrument", "piece of equipment", "gear"], hint: "\"at-TRET-tsoh\" — Masculine: un attrezzo. Gli attrezzi = tools; at the gym, the equipment." },
        { id: "it-u122l4-lacorda", type: "vocab", front: "la corda", reading: "lacorda", meaning: "rope", example: { jp: "Abbiamo legato la bicicletta all'albero con una corda, perché avevamo perso il lucchetto.", en: "We tied the bike to the tree with a rope, because we had lost the padlock." }, drill: { jp: "La corda si è rotta", en: "The rope has broken" }, accept: ["cord", "string", "line", "cable"], hint: "\"KOR-da\" — feminine. Also a string on an instrument. Tagliare la corda = to slip away." },
        { id: "it-u122l4-ilfilo", type: "vocab", front: "il filo", reading: "ilfilo", meaning: "wire", example: { jp: "Non toccare quel filo, perché potrebbe esserci ancora la corrente.", en: "Don't touch that wire, because it might still be live." }, drill: { jp: "Il filo del telefono è troppo corto", en: "The phone cord is too short" }, accept: ["thread", "cable", "yarn", "strand"], hint: "\"FEE-loh\" — masculine. Wire, thread, a strand of hair — and il filo del discorso, the thread of an argument." },
        { id: "it-u122l4-lacatena", type: "vocab", front: "la catena", reading: "lacatena", meaning: "chain", example: { jp: "La catena della bicicletta si è rotta mentre andavo al lavoro, così ho dovuto spingerla per mezz'ora.", en: "My bike chain broke on the way to work, so I had to push it for half an hour." }, drill: { jp: "La catena chiude il cancello", en: "The chain locks the gate" }, accept: ["chains", "bike chain", "mountain range", "chain store"], hint: "\"ka-TEH-na\" — feminine. Also a mountain range (la catena delle Alpi) and a chain of shops (una catena di negozi)." },
        { id: "it-u122l4-illucchetto", type: "vocab", front: "il lucchetto", reading: "illucchetto", meaning: "padlock", example: { jp: "Ho comprato un lucchetto nuovo, perché quello vecchio non chiudeva più bene.", en: "I bought a new padlock, because the old one didn't lock properly any more." }, drill: { jp: "Il lucchetto è rotto", en: "The padlock is broken" }, accept: ["lock", "bike lock", "love lock", "combination lock"], hint: "\"look-KET-toh\" — double k sound, double t. Masculine. Couples hang lucchetti on Rome's Ponte Milvio." },
        { id: "it-u122l4-lascalaapioli", type: "vocab", front: "la scala a pioli", reading: "lascalaapioli", meaning: "ladder", example: { jp: "Per pulire le finestre in alto mi serve la scala a pioli, ma l'ho prestata al vicino.", en: "To clean the high windows I need the ladder, but I've lent it to the neighbour." }, drill: { jp: "La scala a pioli è in cantina", en: "The ladder is in the cellar" }, accept: ["rung ladder", "wooden ladder", "extension ladder"], hint: "\"SKA-la a PYOH-lee\" — il piolo is a rung. La scala alone (u15) is a staircase; a pioli makes it a ladder you lean against a wall." },
      ],
    },
  ],
};

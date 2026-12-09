// NL Unit 30 — Het huishouden ("The household") — A2
// Slot u30, theme: chores, the machines and rooms around them, renting, and
// the heating and lights. A1 already owns verhuizen, afwassen, schoonmaken (u21)
// and the rooms; `de afwas` is the noun (the pile of dishes, de afwas doen) —
// a different lexeme from A1's afwassen, glossed apart.
// Allocated words all carded: de afwas, stofzuigen, de wasmachine, strijken,
// opruimen, de vuilnisbak, de huur, het huishouden, de buren, de tuin,
// de verwarming. Refill within the theme.
// `de buren` is carded in the plural, as allocated: it is how the word is used;
// the singular buurman / buurvrouw is in its hint.
// Conventions are declared in nl/unit1.js. lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT30 = {
  id: "nl-u30",
  lang: "nl",
  title: "Het huishouden",
  order: 30,
  stage: "a2",
  lessons: [
    {
      id: "nl-u30l1",
      unit: 30,
      lesson: 1,
      title: "Chores",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Share out the housework: who does the washing-up, the vacuuming, the ironing and the laundry.",
      items: [
        { id: "nl-u30l1-afwas", type: "vocab", front: "de afwas", reading: "deafwas", meaning: "washing-up (the dishes)", example: { jp: "Wie doet vanavond de afwas?", en: "Who's doing the washing-up tonight?" }, accept: ["dishes", "dirty dishes", "dishwashing"], drill: { jp: "De afwas staat nog op tafel", en: "The dishes are still on the table" }, hint: "AF-was. De afwas doen = afwassen. It is also the pile itself: de afwas staat in de keuken. No plural. Many kitchens have a vaatwasser (dishwasher)." },
        { id: "nl-u30l1-stofzuigen", type: "vocab", front: "stofzuigen", reading: "stofzuigen", meaning: "to vacuum", example: { jp: "Ik stofzuig elke zaterdag het hele huis.", en: "I vacuum the whole house every Saturday." }, accept: ["hoover", "vacuum-clean", "do the vacuuming"], drill: { jp: "Ik moet vandaag nog stofzuigen", en: "I still have to vacuum today" }, hint: "STOF-zuy-khen: het stof (dust) + zuigen (suck). NOT separable: ik stofzuig, perfect heb gestofzuigd. The machine is de stofzuiger." },
        { id: "nl-u30l1-strijken", type: "vocab", front: "strijken", reading: "strijken", meaning: "to iron", example: { jp: "Ik strijk mijn overhemd voor de vergadering.", en: "I'm ironing my shirt for the meeting." }, accept: ["iron", "press (clothes)", "do the ironing"], drill: { jp: "Ik wil mijn broek strijken", en: "I want to iron my trousers" }, hint: "STRAY-ken (ij). Strong verb: streek/streken, perfect heeft gestreken. Het strijkijzer = the iron." },
        { id: "nl-u30l1-opruimen", type: "vocab", front: "opruimen", reading: "opruimen", meaning: "to tidy up", example: { jp: "Ruim je kamer op, want oma komt vanavond!", en: "Tidy your room, because Grandma is coming tonight!" }, accept: ["tidy", "clear up", "put away"], drill: { jp: "Jullie moeten de keuken opruimen", en: "You have to tidy the kitchen" }, hint: "OP-ruy-men (ui). Separable: ik ruim op — perfect heb opgeruimd. Opruiming in a shop window = clearance sale." },
        { id: "nl-u30l1-was", type: "vocab", front: "de was", reading: "dewas", meaning: "laundry", example: { jp: "Ik doe de was op maandag.", en: "I do the laundry on Mondays." }, accept: ["the washing", "washing (laundry)", "clothes to wash"], drill: { jp: "De was is nog nat", en: "The laundry is still wet" }, hint: "WAS, short a. De was doen = do the laundry; de was ophangen = hang it out. Same root as wassen. Not to be confused with was, the past of zijn — the de tells you." },
        { id: "nl-u30l1-huishouden", type: "vocab", front: "het huishouden", reading: "hethuishouden", meaning: "housework (household)", example: { jp: "Daan en ik doen het huishouden samen.", en: "Daan and I do the housework together." }, accept: ["household", "housekeeping", "the chores"], drill: { jp: "Het huishouden kost veel tijd", en: "Housework takes a lot of time" }, hint: "HUYS-how-den: huis + houden (to keep). A het-word. Both the chores and the household itself: een huishouden van vier personen = a household of four." },
      ],
    },
    {
      id: "nl-u30l2",
      unit: 30,
      lesson: 2,
      title: "Machines, rubbish and the stairs",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Find your way round a Dutch house — the fridge, the washing machine up in the attic, the bin and the steep stairs.",
      items: [
        { id: "nl-u30l2-wasmachine", type: "vocab", front: "de wasmachine", reading: "dewasmachine", meaning: "washing machine", example: { jp: "De wasmachine staat in de badkamer.", en: "The washing machine is in the bathroom." }, accept: ["washer", "laundry machine", "clothes washer"], drill: { jp: "Is de wasmachine al klaar", en: "Is the washing machine done yet" }, hint: "WAS-ma-shee-nuh: the ch is sh, as in French. Plural: wasmachines. Usually in the bathroom or the attic, rarely in the kitchen. A machine 'stands': de wasmachine staat…" },
        { id: "nl-u30l2-koelkast", type: "vocab", front: "de koelkast", reading: "dekoelkast", meaning: "fridge", example: { jp: "De melk staat in de koelkast.", en: "The milk is in the fridge." }, accept: ["refrigerator", "icebox", "cooler (fridge)"], drill: { jp: "De koelkast is leeg", en: "The fridge is empty" }, hint: "KOOL-kast: koel (cool) + de kast (cupboard). Plural: koelkasten. Things in it staan (upright) or liggen (flat): de melk staat, de kaas ligt in de koelkast." },
        { id: "nl-u30l2-vuilnisbak", type: "vocab", front: "de vuilnisbak", reading: "devuilnisbak", meaning: "rubbish bin", example: { jp: "De vuilnisbak is vol, en morgen komen ze het afval ophalen.", en: "The bin is full, and tomorrow they come to collect the rubbish." }, accept: ["trash can", "garbage can", "dustbin"], drill: { jp: "Waar is de vuilnisbak", en: "Where is the bin" }, hint: "VUYL-nis-bak: vuil = dirt. Plural: vuilnisbakken. Indoors also de prullenbak; the wheelie bin outside is de container, or kliko." },
        { id: "nl-u30l2-afval", type: "vocab", front: "het afval", reading: "hetafval", meaning: "waste (rubbish)", example: { jp: "Op dinsdag halen ze het afval op.", en: "They collect the rubbish on Tuesdays." }, accept: ["garbage", "trash", "refuse"], drill: { jp: "Het afval ligt op straat", en: "The rubbish is lying in the street" }, hint: "AF-val: af + vallen — what falls off. A het-word, no plural. Towns sort it: GFT (food and garden waste), papier, plastic, glas. Afval scheiden = sort your rubbish." },
        { id: "nl-u30l2-zolder", type: "vocab", front: "de zolder", reading: "dezolder", meaning: "attic", example: { jp: "Onze oude kleding ligt op zolder in een kast.", en: "Our old clothes are in a cupboard in the attic." }, accept: ["loft", "garret", "attic room"], drill: { jp: "De zolder is heel groot", en: "The attic is very big" }, hint: "ZOL-der. Plural: zolders. Op zolder (no de) = in the attic. In many Dutch row houses a steep stair leads up to it, and the washing machine lives there." },
        { id: "nl-u30l2-trap", type: "vocab", front: "de trap", reading: "detrap", meaning: "stairs (staircase)", example: { jp: "Ik neem altijd de trap, want dat is gezond.", en: "I always take the stairs, because it's healthy." }, accept: ["staircase", "steps", "stairway"], drill: { jp: "De trap is oud", en: "The staircase is old" }, hint: "TRAP. One trap is a whole flight of stairs. Old Dutch houses are narrow, so their stairs are famously steep. Also a kick: een trap tegen de bal." },
      ],
    },
    {
      id: "nl-u30l3",
      unit: 30,
      lesson: 3,
      title: "Renting, locks and neighbours",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Talk about your rented home: the rent, the landlord, the lock, the neighbours and the garden.",
      items: [
        { id: "nl-u30l3-huur", type: "vocab", front: "de huur", reading: "dehuur", meaning: "rent", example: { jp: "De huur is hier veel te hoog.", en: "The rent here is much too high." }, accept: ["rental", "rent money", "monthly rent"], drill: { jp: "Ik betaal de huur elke maand", en: "I pay the rent every month" }, hint: "HUUR, the Dutch uu. De huur betalen = pay the rent. The verb is huren (to rent); te huur on a sign = to let. No plural." },
        { id: "nl-u30l3-huurder", type: "vocab", front: "de huurder", reading: "dehuurder", meaning: "tenant", example: { jp: "Als huurder moet je de huur op tijd betalen.", en: "As a tenant you have to pay the rent on time." }, accept: ["renter", "lodger", "occupant (renter)"], drill: { jp: "De huurder woont hier al lang", en: "The tenant has lived here for a long time" }, hint: "HUUR-der: huren + -er, the one who rents. Plural: huurders. The owner who rents out is de verhuurder — ver- turns the direction round." },
        { id: "nl-u30l3-verhuurder", type: "vocab", front: "de verhuurder", reading: "deverhuurder", meaning: "landlord", example: { jp: "Ik bel de verhuurder op, want de wasmachine doet het niet.", en: "I'm calling the landlord, because the washing machine isn't working." }, accept: ["landlady", "lessor", "property owner"], drill: { jp: "De verhuurder woont naast ons", en: "The landlord lives next door to us" }, hint: "ver-HUUR-der: verhuren (to rent out) + -er. Plural: verhuurders. Het doet het niet = it isn't working — the everyday way to report a broken machine." },
        { id: "nl-u30l3-slot", type: "vocab", front: "het slot", reading: "hetslot", meaning: "lock", example: { jp: "Doe de deur op slot, want er is niemand thuis.", en: "Lock the door, because there's nobody home." }, accept: ["door lock", "padlock", "castle (slot)"], drill: { jp: "Het slot werkt niet goed", en: "The lock doesn't work properly" }, hint: "SLOT. A het-word; plural: sloten. Op slot = locked: doe de deur op slot = lock the door. It also means a castle, and the end: tot slot = to finish. The key that opens it is de sleutel." },
        { id: "nl-u30l3-buren", type: "vocab", front: "de buren", reading: "deburen", meaning: "neighbours", example: { jp: "De buren hebben een grote hond.", en: "The neighbours have a big dog." }, accept: ["neighbors", "the people next door", "next-door neighbours", "next-door neighbors"], drill: { jp: "De buren zijn heel aardig", en: "The neighbours are very nice" }, hint: "BUU-ren. A plural: one neighbour is de buurman (man) or de buurvrouw (woman). Dutch neighbours often keep a spare key for each other." },
        { id: "nl-u30l3-tuin", type: "vocab", front: "de tuin", reading: "detuin", meaning: "garden", example: { jp: "In de zomer eten we vaak in de tuin.", en: "In summer we often eat in the garden." }, accept: ["yard", "backyard", "back garden"], drill: { jp: "De tuin is groot", en: "The garden is big" }, hint: "TUYN (ui). Plural: tuinen. Most terraced houses have a small voortuin (front) and achtertuin (back). In de tuin = in the garden." },
      ],
    },
    {
      id: "nl-u30l4",
      unit: 30,
      lesson: 4,
      title: "Heating, gas, light, shower and bath",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Turn the heating and the lights on and off, talk about gas, the shower and the bath, and say what isn't working: Het licht doet het niet.",
      items: [
        { id: "nl-u30l4-verwarming", type: "vocab", front: "de verwarming", reading: "deverwarming", meaning: "heating", example: { jp: "Het is koud, zet jij de verwarming aan?", en: "It's cold, will you turn the heating on?" }, accept: ["heater", "central heating", "radiator"], drill: { jp: "De verwarming staat te hoog", en: "The heating is turned up too high" }, hint: "ver-WAR-ming, from warm. No plural in the sense 'heating'. De verwarming staat hoog/laag = it's turned up/down. Most homes heat with gas: de cv-ketel is the boiler." },
        { id: "nl-u30l4-aanzetten", type: "vocab", front: "aanzetten", reading: "aanzetten", meaning: "to switch on", example: { jp: "Zet jij de televisie aan? Ik wil het nieuws kijken.", en: "Will you switch on the television? I want to watch the news." }, accept: ["turn on", "put on (a device)", "start (a machine)"], drill: { jp: "Kun jij het licht aanzetten", en: "Can you switch the light on" }, hint: "AAN-zet-ten. Separable: ik zet de tv aan — perfect heb aangezet. Opposite: uitzetten. For lights people also say aandoen." },
        { id: "nl-u30l4-uitzetten", type: "vocab", front: "uitzetten", reading: "uitzetten", meaning: "to switch off", example: { jp: "Ik zet de verwarming uit, want het is warm.", en: "I'm switching the heating off, because it's warm." }, accept: ["turn off", "shut off", "power down"], drill: { jp: "Je moet de computer uitzetten", en: "You have to switch the computer off" }, hint: "UYT-zet-ten. Separable: ik zet het licht uit — perfect heb uitgezet. Same shape as aanzetten; for lights people also say uitdoen." },
        { id: "nl-u30l4-licht", type: "vocab", front: "het licht", reading: "hetlicht", meaning: "light", example: { jp: "Het licht in de badkamer doet het niet.", en: "The light in the bathroom isn't working." }, accept: ["lighting", "daylight", "brightness"], drill: { jp: "Het licht is aan", en: "The light is on" }, hint: "LIKHT, ch in the throat. A het-word; plural: lichten. Het licht is aan/uit = the light is on/off. As an adjective licht also means light (not heavy) and light (bright): een lichte kamer." },
        { id: "nl-u30l4-douche", type: "vocab", front: "de douche", reading: "dedouche", meaning: "shower", example: { jp: "Ik sta elke ochtend tien minuten onder de douche.", en: "I spend ten minutes in the shower every morning." }, accept: ["shower stall", "shower cubicle", "a shower (wash)"], drill: { jp: "De douche is koud", en: "The shower is cold" }, hint: "DOOSH — French spelling: ou = oo, ch = sh. Plural: douches. Onder de douche staan = to be in the shower; the verb is douchen." },
        { id: "nl-u30l4-muur", type: "vocab", front: "de muur", reading: "demuur", meaning: "wall", example: { jp: "De muren van mijn kamer zijn wit.", en: "The walls of my room are white." }, accept: ["partition", "brick wall", "inner wall"], drill: { jp: "De muur is heel oud", en: "The wall is very old" }, hint: "MUUR, the Dutch uu. Plural: muren. The wall of a room or a building; things hang aan de muur." },
        { id: "nl-u30l4-bad", type: "vocab", front: "het bad", reading: "hetbad", meaning: "bath (tub)", example: { jp: "Ik ben moe, dus ik neem een bad.", en: "I'm tired, so I'm having a bath." }, accept: ["bathtub", "tub", "baths"], drill: { jp: "Het bad is te heet", en: "The bath is too hot" }, hint: "BAT — final d said t. A het-word; plural baden. In bad gaan = to have a bath (no article). De badkamer is named after it." },
        { id: "nl-u30l4-gas", type: "vocab", front: "het gas", reading: "hetgas", meaning: "gas", example: { jp: "Wij koken op gas.", en: "We cook on gas." }, accept: ["gas", "natural gas", "cooking gas"], drill: { jp: "Het gas is heel duur", en: "Gas is very expensive" }, hint: "Throaty g: khas. A het-word. Koken op gas = cook with gas; most Dutch homes are heated with it too. Gas geven = to step on it (speed up). Petrol is benzine, not gas." },
      ],
    },
  ],
};

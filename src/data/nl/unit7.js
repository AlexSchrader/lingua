// NL Unit 7 — In de stad ("In town") — A1
// Slot: town. Places in town, shops and the station, where things are, and
// directions. Conventions: nl/unit1.js header — binding.
//
// gaan and lopen arrive here, so movement is "naar": ik ga naar de markt. In the
// Netherlands lopen is WALK (Flemish: run) — said in its hint.
// V2 keeps being modelled: "Hier woon ik", "Daar werkt mijn vader", "Nu ga ik
// naar huis". Imperatives (Ga rechtdoor) are the bare verb stem, shown not carded.
// Boundaries (allocation): u7 owns de fiets only — every other vehicle is u19's;
// de bank is u16's sofa, so the money bank is not carded here.
// Two fronts beyond the allocation fill the slot: `ver` (far) and `dichtbij`
// (nearby) — the answer to every "is het ver?".
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT7 = {
  id: "nl-u7",
  lang: "nl",
  title: "In de stad",
  order: 7,
  stage: "a1",
  lessons: [
    {
      id: "nl-u7l1",
      unit: 7,
      lesson: 1,
      title: "Places in town",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the main places in a Dutch town and say which part of town they are in.",
      items: [
        { id: "nl-u7l1-stad", type: "vocab", front: "de stad", reading: "destad", meaning: "city (town)", accept: ["town", "big town", "urban area"], example: { jp: "Utrecht is een oude stad.", en: "Utrecht is an old city." }, drill: { jp: "Ik woon in de stad", en: "I live in the city" }, hint: "STAT (final d = t). Plural: steden. In de stad = in town. Note oude: the -e appears before a de-word, even after een." },
        { id: "nl-u7l1-centrum", type: "vocab", front: "het centrum", reading: "hetcentrum", meaning: "centre (of town)", accept: ["center", "city centre", "town centre", "downtown", "center (of town)", "city center", "town center"], example: { jp: "Is het station in het centrum?", en: "Is the station in the centre?" }, drill: { jp: "Wij gaan naar het centrum", en: "We are going to the centre" }, hint: "SEN-trum — c before e is an s. A het-word; plural centra. Road signs just say Centrum." },
        { id: "nl-u7l1-straat", type: "vocab", front: "de straat", reading: "destraat", meaning: "street", accept: ["road", "lane", "avenue"], example: { jp: "Ik woon in een oude straat.", en: "I live in an old street." }, drill: { jp: "De straat heet Kerkstraat", en: "The street is called Kerkstraat" }, hint: "STRAAT — a plain s-t, not the German \"sht\". Plural: straten. Op straat = out in the street." },
        { id: "nl-u7l1-plein", type: "vocab", front: "het plein", reading: "hetplein", meaning: "square (in a town)", accept: ["town square", "plaza", "market square"], example: { jp: "Het plein is in het centrum.", en: "The square is in the centre." }, drill: { jp: "Wij lopen naar het plein", en: "We walk to the square" }, hint: "PLAYN (ei). A het-word; plural pleinen. Het Museumplein, het Rembrandtplein — every town has a few." },
        { id: "nl-u7l1-kerk", type: "vocab", front: "de kerk", reading: "dekerk", meaning: "church", accept: ["chapel", "place of worship", "kirk"], example: { jp: "De oude kerk is in het centrum.", en: "The old church is in the centre." }, drill: { jp: "De kerk is oud", en: "The church is old" }, hint: "KERK — compare Scottish kirk. Plural: kerken. Many Dutch churches are now museums, shops or flats." },
        { id: "nl-u7l1-museum", type: "vocab", front: "het museum", reading: "hetmuseum", meaning: "museum", accept: ["gallery", "art museum", "exhibition hall"], example: { jp: "Het museum is in Amsterdam.", en: "The museum is in Amsterdam." }, drill: { jp: "Waar is het museum", en: "Where is the museum" }, hint: "muu-ZAY-um. A het-word; plural musea or museums. Het Rijksmuseum, het Van Gogh Museum." },
        { id: "nl-u7l1-gebouw", type: "vocab", front: "het gebouw", reading: "hetgebouw", meaning: "building", accept: ["building", "edifice", "structure", "block (building)"], example: { jp: "Het museum is een oud gebouw.", en: "The museum is an old building." }, drill: { jp: "Waar is het gebouw", en: "Where is the building" }, hint: "khuh-BOW — ou as in 'how', g throaty. A het-word; plural gebouwen. From bouwen, to build." },
      ],
    },
    {
      id: "nl-u7l2",
      unit: 7,
      lesson: 2,
      title: "Shops, the market and the station",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say where you're going — the shop, the market, the station — and how: by bike; and say you're going away or coming back.",
      items: [
        { id: "nl-u7l2-winkel", type: "vocab", front: "de winkel", reading: "dewinkel", meaning: "shop", accept: ["store", "boutique", "retailer"], example: { jp: "Waar is een winkel? — Daar, links.", en: "Where is a shop? — Over there, on the left." }, drill: { jp: "De winkel is links", en: "The shop is on the left" }, hint: "WIN-kul. Plural: winkels. Winkelen = to go shopping. Many shops close at six." },
        { id: "nl-u7l2-supermarkt", type: "vocab", front: "de supermarkt", reading: "desupermarkt", meaning: "supermarket", accept: ["grocery store", "grocer's", "food shop"], example: { jp: "Ik ga naar de supermarkt.", en: "I'm going to the supermarket." }, drill: { jp: "De supermarkt is daar", en: "The supermarket is over there" }, hint: "SUU-per-markt. Albert Heijn (\"de Appie\") and Jumbo are the big chains. Plural: supermarkten." },
        { id: "nl-u7l2-markt", type: "vocab", front: "de markt", reading: "demarkt", meaning: "market", accept: ["marketplace", "street market", "bazaar"], example: { jp: "Wij gaan naar de markt.", en: "We're going to the market." }, drill: { jp: "De markt is in het centrum", en: "The market is in the centre" }, hint: "MARKT, every consonant said. Plural: markten. Most towns have a weekly market on the square — cheese, fish, stroopwafels." },
        { id: "nl-u7l2-station", type: "vocab", front: "het station", reading: "hetstation", meaning: "station", accept: ["train station", "railway station", "depot"], example: { jp: "Pardon, waar is het station?", en: "Excuse me, where is the station?" }, drill: { jp: "Het station is in het centrum", en: "The station is in the centre" }, hint: "sta-SHON — -tion is said \"shon\", not \"shun\". A het-word; plural stations. Centraal Station = the main station." },
        { id: "nl-u7l2-fiets", type: "vocab", front: "de fiets", reading: "defiets", meaning: "bike (bicycle)", accept: ["bicycle", "cycle", "push bike"], example: { jp: "Ik ga met de fiets naar het station.", en: "I'm going to the station by bike." }, drill: { jp: "De fiets is oud", en: "The bike is old" }, hint: "FEETS (ie = ee). Plural: fietsen. Met de fiets = by bike — the Netherlands has more bikes than people. To cycle is fietsen." },
        { id: "nl-u7l2-gaan", type: "vocab", front: "gaan", reading: "gaan", meaning: "to go", accept: ["go", "head", "be going"], example: { jp: "Nu ga ik naar huis.", en: "Now I'm going home." }, drill: { jp: "Wij gaan naar de markt", en: "We are going to the market" }, hint: "KHAAN, throat g. Irregular: ik ga, jij gaat, hij gaat, wij gaan — past ging/gingen, perfect is gegaan. Hoe gaat het? = how are you (how goes it)." },
        { id: "nl-u7l2-terug", type: "vocab", front: "terug", reading: "terug", meaning: "back (returning)", accept: ["back", "back again", "in return", "returning"], example: { jp: "Ik ga terug naar huis.", en: "I'm going back home." }, drill: { jp: "Wij lopen terug naar het station", en: "We walk back to the station" }, hint: "tuh-RUKH — short u, throaty g at the end. An adverb that glues onto its verb as one word: teruggaan, teruglopen = go back, walk back (ik ga terug, ik loop terug). It also sits inside terugkomen, to come back (coming in unit 13)." },
        { id: "nl-u74l2-weg", type: "vocab", front: "weg", reading: "weg", meaning: "away (gone)", example: { jp: "Mijn fiets is weg! Waar is hij?", en: "My bike is gone! Where is it?" }, accept: ["away", "gone", "off"], drill: { jp: "Ik ga weg", en: "I'm leaving" }, hint: "WEKH — the g at the end is the throat sound. No article: weg zijn = be gone, weggaan = leave (one word). Not de weg, the road (coming in unit 23)." },
      ],
    },
    {
      id: "nl-u7l3",
      unit: 7,
      lesson: 3,
      title: "Where is it? Here, there, far, near",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Ask where something is and understand here, there, far and nearby in the answer — and how far: dertig kilometer.",
      items: [
        { id: "nl-u7l3-waar", type: "vocab", front: "waar", reading: "waar", meaning: "where", accept: ["in which place", "what place", "at what place"], example: { jp: "Waar woon jij? — In Utrecht.", en: "Where do you live? — In Utrecht." }, drill: { jp: "Waar is de kerk", en: "Where is the church" }, hint: "WAAR, long aa. Waar is het station? As an adjective it means \"true\": dat is waar = that's true." },
        { id: "nl-u7l3-hier", type: "vocab", front: "hier", reading: "hier", meaning: "here", accept: ["in this place", "over here", "at this spot"], example: { jp: "Hier woon ik.", en: "This is where I live." }, drill: { jp: "Het museum is hier", en: "The museum is here" }, hint: "HEER (ie = ee). Watch V2: Hier woon ik — hier first, verb second. Hier is het! = here it is!" },
        { id: "nl-u7l3-daar", type: "vocab", front: "daar", reading: "daar", meaning: "there", accept: ["over there", "in that place", "yonder"], example: { jp: "Daar werkt mijn vader.", en: "My father works there." }, drill: { jp: "Daar is de kerk", en: "There is the church" }, hint: "DAAR, long aa. V2 again: Daar werkt mijn vader. Daar is… = there's… when you point." },
        { id: "nl-u7l3-ver", type: "vocab", front: "ver", reading: "ver", meaning: "far", accept: ["far away", "a long way", "distant"], example: { jp: "Is het ver? — Nee, het is dichtbij.", en: "Is it far? — No, it's close by." }, drill: { jp: "Het station is ver", en: "The station is far" }, hint: "VER, short e. Is het ver? is the question you'll ask most. Ver weg = far away. Opposite: dichtbij." },
        { id: "nl-u7l3-dichtbij", type: "vocab", front: "dichtbij", reading: "dichtbij", meaning: "nearby (close by)", accept: ["near", "close by", "close"], example: { jp: "De supermarkt is dichtbij.", en: "The supermarket is close by." }, drill: { jp: "Is het station dichtbij", en: "Is the station nearby" }, hint: "DIKHT-bay: dicht (close) + bij (near), written as one word. Opposite: ver." },
        { id: "nl-u7l3-naar", type: "vocab", front: "naar", reading: "naar", meaning: "to (towards)", accept: ["towards", "toward", "in the direction of"], example: { jp: "Gaan jullie naar Amsterdam?", en: "Are you going to Amsterdam?" }, drill: { jp: "Hij gaat naar de supermarkt", en: "He is going to the supermarket" }, hint: "NAAR, long aa. Movement to a place: naar Amsterdam, naar de markt. Naar huis = home. Giving something TO a person is aan, not naar." },
        { id: "nl-u7l3-kilometer", type: "vocab", front: "de kilometer", reading: "dekilometer", meaning: "kilometre", accept: ["km", "kilometres", "kilometer", "kilometers"], example: { jp: "Het is twintig kilometer naar Utrecht.", en: "It's twenty kilometres to Utrecht." }, drill: { jp: "Ik loop de kilometer naar het station", en: "I walk the kilometre to the station" }, hint: "KEE-lo-may-ter, stress on the first syllable. A de-word; plural kilometers, but after a number it stays singular: vijf kilometer. Written km." },
        { id: "nl-u87l1-dertig", type: "vocab", front: "dertig", reading: "dertig", meaning: "thirty", example: { jp: "Is het ver? — Dertig kilometer.", en: "Is it far? — Thirty kilometres." }, accept: ["30", "number thirty", "thirty of them"], drill: { jp: "Het station is dertig minuten lopen", en: "The station is a thirty-minute walk" }, hint: "DER-tukh, -tig said -tukh as in twintig. Like dertien: der-, not drie-. The unit comes first, glued on with en: eenendertig (een-en-dertig) = 31, vijfendertig = 35." },
      ],
    },
    {
      id: "nl-u7l4",
      unit: 7,
      lesson: 4,
      title: "Left, right, straight on — on foot",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Follow and give simple directions — left, right, straight on, over the bridge — on foot.",
      items: [
        { id: "nl-u7l4-links", type: "vocab", front: "links", reading: "links", meaning: "left (on the left)", accept: ["to the left", "left-hand", "leftward"], example: { jp: "De kerk is links.", en: "The church is on the left." }, drill: { jp: "Het museum is links", en: "The museum is on the left" }, hint: "LINKS. Linksaf = turn left. No article and no \"on the\": het is links = it's on the left." },
        { id: "nl-u7l4-rechts", type: "vocab", front: "rechts", reading: "rechts", meaning: "right (on the right)", accept: ["to the right", "right-hand", "rightward"], example: { jp: "Het station is rechts.", en: "The station is on the right." }, drill: { jp: "De winkel is daar rechts", en: "The shop is over there on the right" }, hint: "REKHTS, throat ch. Rechtsaf = turn right. Only a direction — \"right, correct\" is goed." },
        { id: "nl-u7l4-rechtdoor", type: "vocab", front: "rechtdoor", reading: "rechtdoor", meaning: "straight on (ahead)", accept: ["straight ahead", "go straight", "straight forward"], example: { jp: "Ga hier rechtdoor, en daar links.", en: "Go straight on here, and left there." }, drill: { jp: "Het station is rechtdoor", en: "The station is straight ahead" }, hint: "REKHT-dohr — recht (straight) + door (through). Ga rechtdoor = go straight on. Ga is the command form of gaan." },
        { id: "nl-u7l4-brug", type: "vocab", front: "de brug", reading: "debrug", meaning: "bridge", accept: ["footbridge", "drawbridge", "canal bridge"], example: { jp: "Ga over de brug, en het museum is links.", en: "Go over the bridge, and the museum is on the left." }, drill: { jp: "Wij lopen over de brug", en: "We walk over the bridge" }, hint: "BRUKH — short u, throat g at the end. Plural: bruggen. Amsterdam alone has well over a thousand." },
        { id: "nl-u7l4-gracht", type: "vocab", front: "de gracht", reading: "degracht", meaning: "canal (in a city)", accept: ["canal", "city canal", "waterway"], example: { jp: "In Amsterdam zie ik de grachten en de bruggen.", en: "In Amsterdam I see the canals and the bridges." }, drill: { jp: "De gracht is hier links", en: "The canal is here on the left" }, hint: "KHRAKHT — g and ch are the same throat rasp. A canal INSIDE a city: de Herengracht, de Prinsengracht. Long canals in the countryside are kanalen. Plural: grachten." },
        { id: "nl-u7l4-lopen", type: "vocab", front: "lopen", reading: "lopen", meaning: "to walk", accept: ["walk", "go on foot", "stroll"], example: { jp: "Ik loop naar het station.", en: "I walk to the station." }, drill: { jp: "Wij lopen naar huis", en: "We walk home" }, hint: "LOH-puh. In the Netherlands lopen means WALK; in Flanders it means run. Running is rennen. Past liep/liepen, perfect heeft gelopen." },
        { id: "nl-u7l4-verder", type: "vocab", front: "verder", reading: "verder", meaning: "further (on)", accept: ["further", "farther", "onwards", "further on"], example: { jp: "Loop verder, het station is daar.", en: "Keep walking, the station is over there." }, drill: { jp: "Wij lopen verder naar de gracht", en: "We walk on to the canal" }, hint: "VER-der — ver (far) + -er. Verder lopen / verder gaan = keep going, carry on. In a shop: Verder nog iets? = Anything else?" },
      ],
    },
  ],
};

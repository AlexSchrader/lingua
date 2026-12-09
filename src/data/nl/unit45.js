// NL Unit 45 — Waar is het? Zetten, leggen en voorzetsels ("Where is it? Putting things and prepositions") — A2
// Slot u45, coverage strand. Re-scoped after A1 (allocation "RECONCILED AFTER A1"):
// A1 already carded op/onder/naast/achter and the POSTURE verbs zitten/liggen/staan,
// so this unit teaches the PLACING verbs that pair with them —
//   zetten → het staat · leggen → het ligt · hangen → het hangt · stoppen → het zit (in)
// — plus the prepositions and place words A1 never carded.
// `voor` is u5's (to, before the hour): its "in front of" sense lives in hints; the
// card here is vooraan. `over` (u5) likewise keeps its spatial sense in examples only.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT45 = {
  id: "nl-u45",
  lang: "nl",
  title: "Waar is het? Zetten, leggen en voorzetsels",
  order: 45,
  stage: "a2",
  lessons: [
    {
      id: "nl-u45l1",
      unit: 45,
      lesson: 1,
      title: "Putting things somewhere: zetten, leggen, hangen, stoppen",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Tell someone where to put something, choosing the Dutch verb that matches how it will end up: Zet de stoel daar, leg het boek op tafel.",
      items: [
        { id: "nl-u45l1-zetten", type: "vocab", front: "zetten", reading: "zetten", meaning: "to put (upright)", example: { jp: "Zet de stoel maar naast de deur.", en: "Just put the chair next to the door." }, accept: ["put", "set", "stand (something) up", "place upright"], drill: { jp: "Waar moet ik de lamp zetten", en: "Where should I put the lamp" }, hint: "ZET-ten. zette, heeft gezet. Use zetten for anything that will then STAND (staan, u16): a chair, a cup, a bottle. Koffie zetten = to make coffee." },
        { id: "nl-u45l1-leggen", type: "vocab", front: "leggen", reading: "leggen", meaning: "to lay (put down flat)", example: { jp: "Leg het boek maar op de tafel.", en: "Just put the book on the table." }, accept: ["lay", "lay down", "put down", "place flat"], drill: { jp: "Je mag je jas op het bed leggen", en: "You can put your coat on the bed" }, hint: "LEKH-khen, the g in the throat. legde, heeft gelegd. For anything that will then LIE (liggen, u16): a book, a phone, keys, a coat on a bed. English just says 'put' — Dutch makes you pick." },
        { id: "nl-u45l1-hangen", type: "vocab", front: "hangen", reading: "hangen", meaning: "to hang", example: { jp: "Mijn jas hangt achter de deur.", en: "My coat is hanging behind the door." }, accept: ["hang up", "be hanging", "suspend"], drill: { jp: "Ik wil de lamp hier hangen", en: "I want to hang the lamp here" }, hint: "HANG-en, the ng of 'sing'. Strong: hangen – hing – gehangen. The same verb is both the action (ik hang de jas op) and the state (de jas hangt). Ophangen = to hang up." },
        { id: "nl-u45l1-stoppen", type: "vocab", front: "stoppen", reading: "stoppen", meaning: "to put (into); to stop", example: { jp: "Ik stop mijn pinpas in mijn tas.", en: "I put my debit card in my bag." }, accept: ["put in", "stick in", "stop", "pop in"], drill: { jp: "Je moet het geld in de tas stoppen", en: "You have to put the money in the bag" }, hint: "STOP-pen. stopte, heeft gestopt. Two senses: put something INTO a pocket, bag or box (it then zit there), and plain 'to stop': de bus stopt hier, stoppen met roken." },
        { id: "nl-u45l1-pakken", type: "vocab", front: "pakken", reading: "pakken", meaning: "to grab (take hold of)", example: { jp: "Pak je jas, we gaan!", en: "Grab your coat, we're going!" }, accept: ["grab", "seize", "grab hold of"], drill: { jp: "Ik ga de trein pakken", en: "I'm going to catch the train" }, hint: "PAK-ken, short a. pakte, heeft gepakt. Three everyday senses: grab (pak een stoel), take transport (de trein pakken), and pack (de koffer pakken)." },
        { id: "nl-u45l1-plek", type: "vocab", front: "de plek", reading: "deplek", meaning: "spot (place)", example: { jp: "Ik zoek een plek voor mijn fiets.", en: "I'm looking for a spot for my bike." }, accept: ["place", "location", "seat", "position"], drill: { jp: "De plek naast het raam is vrij", en: "The seat by the window is free" }, hint: "PLEK. Plural: plekken. A spot, a place, a seat: Is deze plek vrij? = Is this seat free? De plaats means the same and is a little more formal." },
      ],
    },
    {
      id: "nl-u45l2",
      unit: 45,
      lesson: 2,
      title: "Above, between, opposite — square and round",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Describe where something is in a room or a street — above the table, between the church and the station, on the corner — and what shape it is.",
      items: [
        { id: "nl-u45l2-boven", type: "vocab", front: "boven", reading: "boven", meaning: "above (upstairs)", example: { jp: "De lamp hangt boven de tafel.", en: "The lamp hangs above the table." }, accept: ["above", "upstairs", "over", "overhead"], drill: { jp: "Mijn slaapkamer is boven", en: "My bedroom is upstairs" }, hint: "BOH-ven. Two jobs: above (boven de tafel) and upstairs (ik ben boven). Naar boven = up(stairs). Its opposite downstairs is beneden (coming in lesson 4)." },
        { id: "nl-u45l2-tussen", type: "vocab", front: "tussen", reading: "tussen", meaning: "between", example: { jp: "De supermarkt ligt tussen de kerk en het station.", en: "The supermarket is between the church and the station." }, accept: ["in between", "among", "amid"], drill: { jp: "Ik zit tussen Sanne en Daan", en: "I'm sitting between Sanne and Daan" }, hint: "TUS-sen, the short Dutch u of 'fur'. Places and times: tussen twee en drie uur = between two and three. Tussendoor = in between (meals, jobs)." },
        { id: "nl-u45l2-tegenover", type: "vocab", front: "tegenover", reading: "tegenover", meaning: "opposite (across from)", example: { jp: "Wij wonen tegenover de school.", en: "We live opposite the school." }, accept: ["across from", "facing", "across the street from"], drill: { jp: "De apotheek is tegenover het station", en: "The pharmacy is opposite the station" }, hint: "TAY-khen-oh-ver, the g in the throat. tegen + over: facing you across a street or a table. Hier tegenover = right across from here." },
        { id: "nl-u45l2-tegen", type: "vocab", front: "tegen", reading: "tegen", meaning: "against", example: { jp: "Zet je fiets maar tegen de boom.", en: "Just lean your bike against the tree." }, accept: ["leaning on", "versus", "to (zeggen tegen)", "touching"], drill: { jp: "Wat zeg je tegen de klant", en: "What do you say to the customer" }, hint: "TAY-khen. Against a wall or tree, against a team or a plan — and also 'to' after zeggen: zeg het tegen Daan = tell Daan. Ik ben tegen = I'm against it." },
        { id: "nl-u45l2-hoek", type: "vocab", front: "de hoek", reading: "dehoek", meaning: "corner", example: { jp: "De winkel is op de hoek van de straat.", en: "The shop is on the corner of the street." }, accept: ["street corner", "nook", "angle"], drill: { jp: "De lamp staat in de hoek", en: "The lamp is in the corner" }, hint: "HOOK — oe is 'oo'. Plural: hoeken. Outside it is OP de hoek (a street corner), inside a room IN de hoek. Om de hoek = round the corner." },
        { id: "nl-u45l2-midden", type: "vocab", front: "het midden", reading: "hetmidden", meaning: "middle", example: { jp: "De tafel staat in het midden van de kamer.", en: "The table is in the middle of the room." }, accept: ["centre (midpoint)", "midpoint", "midst", "center (midpoint)"], drill: { jp: "Ik zit in het midden", en: "I'm sitting in the middle" }, hint: "MID-den. A het-word. In het midden = in the middle; midden in de nacht = in the middle of the night. Middag (u17) is literally mid-day." },
        { id: "nl-u45l2-vierkant", type: "vocab", front: "vierkant", reading: "vierkant", meaning: "square (shape)", example: { jp: "De tafel in de hoek is vierkant.", en: "The table in the corner is square." }, accept: ["square", "square-shaped", "four-sided"], drill: { jp: "Het plein is vierkant", en: "The town square is square" }, hint: "VEER-kant. vier (four) + de kant (side). -e form: een vierkante tafel. Also a noun: het vierkant. Een vierkante meter = a square metre." },
        { id: "nl-u45l2-cirkel", type: "vocab", front: "de cirkel", reading: "decirkel", meaning: "circle", example: { jp: "De kinderen zitten in een cirkel rond de leraar.", en: "The children are sitting in a circle around the teacher." }, accept: ["ring (circle)", "round shape", "circular shape"], drill: { jp: "De cirkel is rond", en: "The circle is round" }, hint: "SIR-kul — c before i is an s. A de-word; plural cirkels. In een cirkel = in a circle." },
      ],
    },
    {
      id: "nl-u45l3",
      unit: 45,
      lesson: 3,
      title: "Inside, outside, through and along",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say whether you are inside or outside and describe a route: through the town, along the canal, around the church.",
      items: [
        { id: "nl-u45l3-binnen", type: "vocab", front: "binnen", reading: "binnen", meaning: "inside (indoors)", example: { jp: "Het regent, dus we blijven binnen.", en: "It's raining, so we're staying inside." }, accept: ["indoors", "within", "in (indoors)", "inward"], drill: { jp: "De kinderen spelen binnen", en: "The children are playing indoors" }, hint: "BIN-nen. Indoors (binnen blijven), and with time: binnen een uur = within an hour. Kom binnen! = Come in! Its opposite is buiten." },
        { id: "nl-u45l3-buiten", type: "vocab", front: "buiten", reading: "buiten", meaning: "outside (outdoors)", example: { jp: "Bij mooi weer eten we buiten.", en: "When the weather is nice we eat outside." }, accept: ["outdoors", "out", "outside of"], drill: { jp: "De fiets staat buiten", en: "The bike is outside" }, hint: "BUY-ten — the ui of huis. Outdoors, and also outside of: buiten de stad. Het buitenland = abroad (literally 'the outside-land')." },
        { id: "nl-u45l3-door", type: "vocab", front: "door", reading: "door", meaning: "through", example: { jp: "We fietsen door de stad naar huis.", en: "We cycle home through the town." }, accept: ["across (through)", "via", "by (passive)", "throughout"], drill: { jp: "De trein rijdt door het centrum", en: "The train goes through the centre" }, hint: "DOHR — not the English 'door' (that is de deur, u16). Through a town or a door; later also 'by' in passive sentences: gemaakt door Bram = made by Bram." },
        { id: "nl-u45l3-langs", type: "vocab", front: "langs", reading: "langs", meaning: "along (past)", example: { jp: "We wandelen langs de gracht.", en: "We walk along the canal." }, accept: ["past", "alongside", "by (passing)"], drill: { jp: "De bus rijdt langs het station", en: "The bus goes past the station" }, hint: "LANGS, the ng of 'sing' then s. Along a canal or road, or past a place. Langskomen (coming in unit 48) = to drop by." },
        { id: "nl-u45l3-rond", type: "vocab", front: "rond", reading: "rond", meaning: "around (round)", example: { jp: "Ik ben rond acht uur thuis.", en: "I'll be home around eight." }, accept: ["round", "about (roughly)", "round about"], drill: { jp: "Wij wandelen rond de kerk", en: "We walk around the church" }, hint: "RONT, final d = t. Around a place (rond de kerk) or a time (rond acht uur). Also the adjective 'round': een ronde tafel. Rondom = all around." },
        { id: "nl-u45l3-overal", type: "vocab", front: "overal", reading: "overal", meaning: "everywhere", example: { jp: "Ik heb overal gezocht, maar ik vind mijn bril niet.", en: "I've looked everywhere, but I can't find my glasses." }, accept: ["all over", "all around", "in every place"], drill: { jp: "In Amsterdam zijn overal fietsen", en: "In Amsterdam there are bikes everywhere" }, hint: "oh-ver-AL, stress at the end. over + al. Its family: ergens = somewhere, nergens = nowhere." },
      ],
    },
    {
      id: "nl-u45l4",
      unit: 45,
      lesson: 4,
      title: "Front, back, upstairs and downstairs",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say where you sit or live in a building: at the front, at the back, downstairs, on the first floor.",
      items: [
        { id: "nl-u45l4-vooraan", type: "vocab", front: "vooraan", reading: "vooraan", meaning: "at the front", example: { jp: "In de bus zit ik graag vooraan.", en: "On the bus I like to sit at the front." }, accept: ["in front", "up front", "in the front row"], drill: { jp: "Wij staan helemaal vooraan", en: "We are standing right at the front" }, hint: "vohr-AAN, stress on aan. voor + aan. 'In front of' something is just voor (voor het huis); vooraan is 'at the front' of a bus, queue or room." },
        { id: "nl-u45l4-achteraan", type: "vocab", front: "achteraan", reading: "achteraan", meaning: "at the back", example: { jp: "De kassa is achteraan in de winkel.", en: "The checkout is at the back of the shop." }, accept: ["in the back", "at the rear", "at the end of the queue"], drill: { jp: "Ik zit achteraan in de klas", en: "I sit at the back of the class" }, hint: "akh-ter-AAN, the ch in the throat. achter (u16) + aan. Achteraan sluiten = join the back of the queue." },
        { id: "nl-u45l4-beneden", type: "vocab", front: "beneden", reading: "beneden", meaning: "downstairs (below)", example: { jp: "De keuken is beneden en de slaapkamers zijn boven.", en: "The kitchen is downstairs and the bedrooms are upstairs." }, accept: ["below", "down", "on the ground floor"], drill: { jp: "Mijn broer slaapt beneden", en: "My brother sleeps downstairs" }, hint: "be-NAY-den. The partner of boven: boven = upstairs, beneden = downstairs. Naar beneden = down(wards)." },
        { id: "nl-u45l4-onderaan", type: "vocab", front: "onderaan", reading: "onderaan", meaning: "at the bottom", example: { jp: "Je naam staat onderaan de brief.", en: "Your name goes at the bottom of the letter." }, accept: ["at the foot", "down at the bottom", "underneath (at the bottom)"], drill: { jp: "De fiets staat onderaan de trap", en: "The bike is at the bottom of the stairs" }, hint: "ON-der-aan: onder (u16) + aan. Its partner is bovenaan = at the top: bovenaan de lijst = at the top of the list." },
        { id: "nl-u45l4-verdieping", type: "vocab", front: "de verdieping", reading: "deverdieping", meaning: "floor (storey)", example: { jp: "Ons huis heeft twee verdiepingen en een tuin.", en: "Our house has two floors and a garden." }, accept: ["storey", "story", "level", "floor (story)"], drill: { jp: "Wij huren de verdieping boven de winkel", en: "We rent the floor above the shop" }, hint: "ver-DEE-ping. Plural: verdiepingen. Every -ing noun is a de-word. Counted like British floors: de begane grond = ground floor, de eerste verdieping = one floor up." },
        { id: "nl-u45l4-kant", type: "vocab", front: "de kant", reading: "dekant", meaning: "side", example: { jp: "De supermarkt is aan de andere kant van de straat.", en: "The supermarket is on the other side of the street." }, accept: ["edge", "way (direction)", "side", "direction"], drill: { jp: "Ik zit aan de kant van het raam", en: "I sit on the window side" }, hint: "KANT. Plural: kanten. Aan deze kant = on this side; welke kant op? = which way? Aan de andere kant also means 'on the other hand'." },
      ],
    },
  ],
};

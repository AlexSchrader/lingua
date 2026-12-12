// NL Unit 49 — Nederland: water en land ("The Netherlands: water and land") — A2
// Slot u49, coverage strand. The landscape a learner sees from the train: sea and
// dunes, dikes and polders, rivers and lakes, and the flat countryside. A1 owns
// het water (u6) and het land (u3, country): used freely. `de berg` stays in the
// slot because the learner needs it precisely to say Nederland has none.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT49 = {
  id: "nl-u49",
  lang: "nl",
  title: "Nederland: water en land",
  order: 49,
  stage: "a2",
  lessons: [
    {
      id: "nl-u49l1",
      unit: 49,
      lesson: 1,
      title: "The sea and the coast",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Talk about a day at the Dutch seaside: the sea, the beach, the waves and the dunes — and how deep the water is.",
      items: [
        { id: "nl-u49l1-zee", type: "vocab", front: "de zee", reading: "dezee", meaning: "sea", example: { jp: "In de zomer gaan we vaak naar zee.", en: "In summer we often go to the seaside." }, accept: ["seaside", "high seas", "sea"], drill: { jp: "De zee is vandaag heel rustig", en: "The sea is very calm today" }, hint: "ZAY, a long ee. Plural: zeeën — with the trema of u1. Naar zee (no article) = to the seaside. De Noordzee = the North Sea." },
        { id: "nl-u49l1-strand", type: "vocab", front: "het strand", reading: "hetstrand", meaning: "beach", example: { jp: "Bij mooi weer liggen we de hele dag op het strand.", en: "When the weather is nice we lie on the beach all day." }, accept: ["shore", "seashore", "sandy beach"], drill: { jp: "Het strand is heel druk", en: "The beach is very busy" }, hint: "STRANT, final d = t. A het-word; plural stranden. OP het strand (on, not in). Het strandpaviljoen is the beach café." },
        { id: "nl-u49l1-kust", type: "vocab", front: "de kust", reading: "dekust", meaning: "coast", example: { jp: "Scheveningen ligt aan de kust.", en: "Scheveningen is on the coast." }, accept: ["coastline", "seaboard", "shoreline"], drill: { jp: "We fietsen langs de kust", en: "We cycle along the coast" }, hint: "KUST, the short Dutch u of 'fur'. Plural: kusten. AAN de kust = on the coast. The Dutch coast is almost all sand and dunes." },
        { id: "nl-u49l1-golf", type: "vocab", front: "de golf", reading: "degolf", meaning: "wave (sea)", example: { jp: "Vandaag zijn de golven hoog.", en: "The waves are high today." }, accept: ["wave", "breaker", "gulf"], drill: { jp: "De golf is te hoog", en: "The wave is too high" }, hint: "KHOLF, throat g. Plural: golven (f → v). Also a gulf: de Golf van Mexico. The sport golf is a het-word: het golf." },
        { id: "nl-u49l1-zand", type: "vocab", front: "het zand", reading: "hetzand", meaning: "sand", example: { jp: "Er zit zand in mijn schoenen.", en: "There's sand in my shoes." }, accept: ["sandy soil", "grit", "grains of sand"], drill: { jp: "Het zand is warm", en: "The sand is warm" }, hint: "ZANT, buzzing z, final d = t. A het-word with no everyday plural. Een zandkasteel = a sandcastle." },
        { id: "nl-u49l1-duin", type: "vocab", front: "het duin", reading: "hetduin", meaning: "dune", example: { jp: "Achter de duinen ligt het strand.", en: "The beach is behind the dunes." }, accept: ["sand dune", "dunes", "sand hill"], drill: { jp: "Wij wandelen door het duin", en: "We walk through the dunes" }, hint: "DUYN, ui as in huis. Plural: duinen. Both het duin and de duin are correct Dutch. The dunes are the coast's natural sea wall." },
        { id: "nl-u49l1-diep", type: "vocab", front: "diep", reading: "diep", meaning: "deep", example: { jp: "Zwem niet te ver: de zee is hier diep.", en: "Don't swim too far: the sea is deep here." }, accept: ["profound", "deeply", "far down"], drill: { jp: "Het water is diep", en: "The water is deep" }, hint: "DEEP — ie = ee. -e form: een diepe zee. Comparative dieper. Figurative too: diep nadenken = to think hard." },
      ],
    },
    {
      id: "nl-u49l2",
      unit: 49,
      lesson: 2,
      title: "Keeping the water out",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Explain how the Dutch live below sea level: dikes, polders, ditches and locks.",
      items: [
        { id: "nl-u49l2-dijk", type: "vocab", front: "de dijk", reading: "dedijk", meaning: "dike (dyke)", example: { jp: "Het land achter de dijk is lager dan de zee.", en: "The land behind the dike is lower than the sea." }, accept: ["dyke", "levee", "embankment"], drill: { jp: "We fietsen over de dijk", en: "We cycle along the top of the dike" }, hint: "DAYK, ij = 'ay'. Plural: dijken. Cognate with English 'dike'. De Afsluitdijk closes off the IJsselmeer from the sea." },
        { id: "nl-u49l2-polder", type: "vocab", front: "de polder", reading: "depolder", meaning: "polder (reclaimed land)", example: { jp: "Deze polder was vroeger een meer.", en: "This polder used to be a lake." }, accept: ["reclaimed land", "drained land", "lowland"], drill: { jp: "De polder is heel groot", en: "The polder is very big" }, hint: "POL-der. Plural: polders. Land won from a lake or the sea, ringed by a dike and kept dry by pumping. Het poldermodel = the Dutch habit of deciding by consensus." },
        { id: "nl-u49l2-sluis", type: "vocab", front: "de sluis", reading: "desluis", meaning: "lock (canal)", example: { jp: "De boot wacht voor de sluis.", en: "The boat is waiting in front of the lock." }, accept: ["sluice", "lock gate", "floodgate"], drill: { jp: "Wij varen door de sluis", en: "We sail through the lock" }, hint: "SLUYS, ui as in huis. Plural: sluizen (s → z). The gate that lets boats pass between two water levels; English 'sluice' shares its root." },
        { id: "nl-u49l2-kanaal", type: "vocab", front: "het kanaal", reading: "hetkanaal", meaning: "canal (waterway)", example: { jp: "Het kanaal loopt van Amsterdam naar de zee.", en: "The canal runs from Amsterdam to the sea." }, accept: ["channel", "waterway", "TV channel"], drill: { jp: "Het kanaal is heel lang", en: "The canal is very long" }, hint: "ka-NAAL. A het-word; plural kanalen. A big canal for ships; a canal in a city centre is de gracht (u7). Also a TV channel, and het Kanaal is the English Channel." },
        { id: "nl-u49l2-sloot", type: "vocab", front: "de sloot", reading: "desloot", meaning: "ditch", example: { jp: "Mijn fiets ligt in de sloot!", en: "My bike is in the ditch!" }, accept: ["drainage ditch", "trench", "gully"], drill: { jp: "Er zit water in de sloot", en: "There's water in the ditch" }, hint: "SLOHT. Plural: sloten. The narrow water channels between fields that drain every polder. Slootje springen = jumping over ditches, a country pastime." },
        { id: "nl-u49l2-overstroming", type: "vocab", front: "de overstroming", reading: "deoverstroming", meaning: "flood", example: { jp: "In 1953 was er een grote overstroming in Zeeland.", en: "In 1953 there was a big flood in Zeeland." }, accept: ["flooding", "inundation", "deluge"], drill: { jp: "De overstroming kwam in de nacht", en: "The flood came in the night" }, hint: "oh-ver-STROH-ming. Plural: overstromingen. From overstromen (to flood). The 1953 flood, de Watersnoodramp, led to the Deltawerken, the great sea barriers." },
      ],
    },
    {
      id: "nl-u49l3",
      unit: 49,
      lesson: 3,
      title: "On the water",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Talk about rivers, lakes and islands and going somewhere by boat.",
      items: [
        { id: "nl-u49l3-rivier", type: "vocab", front: "de rivier", reading: "derivier", meaning: "river", example: { jp: "Rotterdam ligt aan de rivier de Maas.", en: "Rotterdam lies on the river Maas." }, accept: ["stream", "big river", "riverside"], drill: { jp: "Wij wandelen langs de rivier", en: "We walk along the river" }, hint: "ree-VEER. Plural: rivieren. AAN de rivier = on the river. The big three: de Rijn, de Maas and de Waal." },
        { id: "nl-u49l3-meer", type: "vocab", front: "het meer", reading: "hetmeer", meaning: "lake", example: { jp: "In de zomer zwemmen we in het meer.", en: "In summer we swim in the lake." }, accept: ["pond", "loch", "inland water"], drill: { jp: "Het meer is vandaag koud", en: "The lake is cold today" }, hint: "MAYR. A het-word; plural meren. Spelled like meer = more (u37): het meer is the lake, and the article tells them apart. Het IJsselmeer is the biggest." },
        { id: "nl-u49l3-eiland", type: "vocab", front: "het eiland", reading: "heteiland", meaning: "island", example: { jp: "Texel is een groot eiland in de zee.", en: "Texel is a big island in the sea." }, accept: ["isle", "islet", "atoll"], drill: { jp: "Wij gaan met de boot naar het eiland", en: "We're taking the boat to the island" }, hint: "AY-lant, ei = 'ay'. A het-word; plural eilanden. OP een eiland (on, not in). The Wadden islands run along the north: Texel, Vlieland, Terschelling, Ameland, Schiermonnikoog." },
        { id: "nl-u49l3-haven", type: "vocab", front: "de haven", reading: "dehaven", meaning: "harbour (port)", example: { jp: "Rotterdam heeft een heel grote haven.", en: "Rotterdam has a very big port." }, accept: ["port", "harbor", "dock", "harbor (port)"], drill: { jp: "De boot ligt in de haven", en: "The boat is in the harbour" }, hint: "HAA-ven. Plural: havens. English 'haven' is the same word. Rotterdam's haven is the biggest port in Europe." },
        { id: "nl-u49l3-schip", type: "vocab", front: "het schip", reading: "hetschip", meaning: "ship", example: { jp: "Grote schepen varen naar de haven van Rotterdam.", en: "Big ships sail to the port of Rotterdam." }, accept: ["vessel", "liner", "cargo ship"], drill: { jp: "Het schip vertrekt morgen naar Engeland", en: "The ship leaves for England tomorrow" }, hint: "SKHIP — sch is s + throat sound. A het-word with an irregular plural: schepen (short i becomes long ee). A small boat is de boot (u23)." },
        { id: "nl-u49l3-zeilen", type: "vocab", front: "zeilen", reading: "zeilen", meaning: "to sail (with sails)", example: { jp: "Op het IJsselmeer kun je goed zeilen.", en: "The IJsselmeer is a good place to go sailing." }, accept: ["go sailing", "sail a boat", "sail (a sailboat)"], drill: { jp: "Mijn broer wil leren zeilen", en: "My brother wants to learn to sail" }, hint: "ZAY-len, ei = 'ay'. zeilde, heeft gezeild. Het zeil = the sail, de zeilboot = sailing boat. Any boat trip is varen (u39); zeilen is with sails." },
      ],
    },
    {
      id: "nl-u49l4",
      unit: 49,
      lesson: 4,
      title: "The countryside",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Describe the Dutch countryside: flat land, farmers, villages and windmills — and no mountains.",
      items: [
        { id: "nl-u49l4-platteland", type: "vocab", front: "het platteland", reading: "hetplatteland", meaning: "countryside", example: { jp: "Mijn ouders wonen op het platteland.", en: "My parents live in the countryside." }, accept: ["rural area", "the sticks", "rural life"], drill: { jp: "Het platteland is heel rustig", en: "The countryside is very quiet" }, hint: "PLAT-te-lant: plat (flat) + land. A het-word. OP het platteland = in the countryside — Dutch says 'on' it." },
        { id: "nl-u49l4-boer", type: "vocab", front: "de boer", reading: "deboer", meaning: "farmer", example: { jp: "De boer heeft honderd koeien.", en: "The farmer has a hundred cows." }, accept: ["peasant", "dairy farmer", "grower"], drill: { jp: "De boer werkt de hele dag", en: "The farmer works all day" }, hint: "BOOR, oe = 'oo'. Plural: boeren; a woman farmer is de boerin. The farm itself is de boerderij. Boerenkool ('farmer's cabbage') is kale; the winter dish is boerenkool met worst, a stamppot." },
        { id: "nl-u49l4-molen", type: "vocab", front: "de molen", reading: "demolen", meaning: "windmill (mill)", example: { jp: "Bij Kinderdijk staan veel oude molens.", en: "There are lots of old windmills at Kinderdijk." }, accept: ["mill", "watermill", "flour mill"], drill: { jp: "De molen is heel oud", en: "The windmill is very old" }, hint: "MOH-len. Plural: molens. Windmills once pumped the polders dry; today most are monuments. De windmolen is also used for modern wind turbines." },
        { id: "nl-u49l4-berg", type: "vocab", front: "de berg", reading: "deberg", meaning: "mountain", example: { jp: "Nederland heeft geen echte bergen.", en: "The Netherlands has no real mountains." }, accept: ["mount", "peak", "mountains"], drill: { jp: "De berg is heel hoog", en: "The mountain is very high" }, hint: "BERKH, the g at the end in the throat. Plural: bergen. The Dutch 'mountain' de Vaalserberg in Limburg is really a hill — a hill is de heuvel." },
        { id: "nl-u49l4-dorp", type: "vocab", front: "het dorp", reading: "hetdorp", meaning: "village", example: { jp: "Mijn oma woont in een klein dorp.", en: "My grandma lives in a small village." }, accept: ["hamlet", "small town", "rural village"], drill: { jp: "Het dorp heeft één supermarkt", en: "The village has one supermarket" }, hint: "DORP. A het-word; plural dorpen. Het dorp vs de stad (u7). English '-thorpe' in place names is the same word." },
        { id: "nl-u49l4-vlak", type: "vocab", front: "vlak", reading: "vlak", meaning: "flat (level)", example: { jp: "Nederland is een heel vlak land.", en: "The Netherlands is a very flat country." }, accept: ["level", "even", "smooth"], drill: { jp: "Het land is hier helemaal vlak", en: "The land here is completely flat" }, hint: "VLAK, the v nearly an f. -e form: een vlakke weg (the k doubles). Also an adverb: vlak bij = right next to, vlak voor = just before." },
      ],
    },
  ],
};

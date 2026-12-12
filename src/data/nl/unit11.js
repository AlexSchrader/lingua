// NL Unit 11 — Lichaam en gezondheid ("Body and health") — A1
// Slot: body-health (block 2). The face, the body, what hurts, and where to go.
// Conventions: nl/unit1.js header (binding).
// Dutch uses a POSSESSIVE for your own body (mijn hoofd doet pijn), so the
// examples do too; the drills use the definite article the way a doctor or a
// description does (het oog is rood), because a drill must contain the front.
// pijn doen = to hurt is the workhorse: Mijn voet doet pijn.
// `het haar` (hair) and the u4 card `haar` (her) are two words; the article
// tells them apart. Fillers beyond the allocation: het gezicht, de rug, het haar,
// de buik, de tand, de keel, de koorts, het ziekenhuis, de apotheek.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT11 = {
  id: "nl-u11",
  lang: "nl",
  title: "Lichaam en gezondheid",
  order: 11,
  stage: "a1",
  lessons: [
    {
      id: "nl-u11l1",
      unit: 11,
      lesson: 1,
      title: "Head and face — and hearing",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the parts of your head and face, say what you hear, and say one of them hurts: Mijn hoofd doet pijn.",
      items: [
        { id: "nl-u11l1-hoofd", type: "vocab", front: "het hoofd", reading: "hethoofd", meaning: "head", example: { jp: "Mijn hoofd doet pijn.", en: "My head hurts." }, accept: ["heads", "skull", "noggin"], drill: { jp: "Het hoofd is heel warm", en: "The head is very warm" }, hint: "Long oo, final d = t: hohft. Plural hoofden. Also 'main' in compounds: het hoofdstation. A headache is hoofdpijn." },
        { id: "nl-u11l1-gezicht", type: "vocab", front: "het gezicht", reading: "hetgezicht", meaning: "face", example: { jp: "Zij heeft een mooi gezicht.", en: "She has a beautiful face." }, accept: ["faces", "features", "the face"], drill: { jp: "Het gezicht is wit", en: "The face is pale" }, hint: "Two throaty sounds: khuh-ZIKHT. Plural gezichten. Built on zien (to see) — what is seen of you." },
        { id: "nl-u11l1-oog", type: "vocab", front: "het oog", reading: "hetoog", meaning: "eye", example: { jp: "Zij heeft blauwe ogen.", en: "She has blue eyes." }, accept: ["eyes", "eyeball", "the eye"], drill: { jp: "Het oog is rood", en: "The eye is red" }, hint: "Long oo, final g = ch: ohkh. Plural ogen (one o — open syllable). A black eye is een blauw oog." },
        { id: "nl-u11l1-oor", type: "vocab", front: "het oor", reading: "hetoor", meaning: "ear", example: { jp: "Ik heb koude oren.", en: "I have cold ears." }, accept: ["ears", "earlobe", "the ear"], drill: { jp: "Het oor doet pijn", en: "The ear hurts" }, hint: "Long oo + r: ohr. Plural oren. Ik ben een en al oor = I'm all ears." },
        { id: "nl-u11l1-neus", type: "vocab", front: "de neus", reading: "deneus", meaning: "nose", example: { jp: "Mijn neus is rood en koud.", en: "My nose is red and cold." }, accept: ["noses", "snout", "the nose"], drill: { jp: "De neus is klein", en: "The nose is small" }, hint: "eu = rounded 'ay': nurs, no r. Plural neuzen (s becomes z)." },
        { id: "nl-u11l1-mond", type: "vocab", front: "de mond", reading: "demond", meaning: "mouth", example: { jp: "Mijn mond is droog.", en: "My mouth is dry." }, accept: ["mouths", "gob", "the mouth"], drill: { jp: "De mond is groot", en: "The mouth is big" }, hint: "Short o, final d = t: mont. Plural monden. Hou je mond! = shut up (rude)." },
        { id: "nl-u74l1-horen", type: "vocab", front: "horen", reading: "horen", meaning: "to hear", example: { jp: "Hoor jij de wind?", en: "Do you hear the wind?" }, accept: ["hear", "hear about", "hear of"], drill: { jp: "Wij horen de regen", en: "We hear the rain" }, hint: "HOH-ruh, final n often dropped. Regular: hoorde, heeft gehoord. You hear with het oor. Hearing is horen; listening on purpose is luisteren (coming in unit 38). Dat hoort zo = that's how it should be." },
        { id: "nl-u11l1-tong", type: "vocab", front: "de tong", reading: "detong", meaning: "tongue", example: { jp: "Au, de soep is heet en nu doet mijn tong pijn.", en: "Ow, the soup is hot and now my tongue hurts." }, accept: ["tongues", "taste organ", "tongue (mouth)"], drill: { jp: "De tong is rood", en: "The tongue is red" }, hint: "TONG, ng as in song. A de-word; plural tongen. Also the fish sole: een gebakken tong. Het ligt op het puntje van mijn tong = it's on the tip of my tongue." },
      ],
    },
    {
      id: "nl-u11l2",
      unit: 11,
      lesson: 2,
      title: "Arms, hands, fingers, legs, knees, feet, back",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Name the main parts of the body and say which one is tired, cold or hurting: Mijn knie doet pijn.",
      items: [
        { id: "nl-u11l2-lichaam", type: "vocab", front: "het lichaam", reading: "hetlichaam", meaning: "body", example: { jp: "Water is goed voor het lichaam.", en: "Water is good for the body." }, accept: ["bodies", "physique", "the human body"], drill: { jp: "Het lichaam is moe", en: "The body is tired" }, hint: "Throaty ch: LIKH-aam. Plural lichamen. Cousin of old English lich (a body — as in lychgate)." },
        { id: "nl-u11l2-arm", type: "vocab", front: "de arm", reading: "dearm", meaning: "arm", example: { jp: "Hij heeft lange armen.", en: "He has long arms." }, accept: ["arms", "limb", "the arm"], drill: { jp: "De arm doet pijn", en: "The arm hurts" }, hint: "Like English with a Dutch r. Plural armen. Without de, arm is an adjective: poor — a different word." },
        { id: "nl-u11l2-hand", type: "vocab", front: "de hand", reading: "dehand", meaning: "hand", example: { jp: "Zij heeft koude handen.", en: "She has cold hands." }, accept: ["hands", "the hand", "palm of the hand"], drill: { jp: "De hand is klein", en: "The hand is small" }, hint: "Final d = t: hant. Plural handen. Een hand geven = to shake hands — the Dutch do it a lot." },
        { id: "nl-u11l2-been", type: "vocab", front: "het been", reading: "hetbeen", meaning: "leg", example: { jp: "Mijn benen zijn moe.", en: "My legs are tired." }, accept: ["legs", "lower limb", "the leg"], drill: { jp: "Het been is rood en warm", en: "The leg is red and warm" }, hint: "Long ee: bayn. Plural benen. Nothing to do with English 'been' — and not ik ben (I am)." },
        { id: "nl-u11l2-voet", type: "vocab", front: "de voet", reading: "devoet", meaning: "foot", example: { jp: "Mijn voeten zijn koud.", en: "My feet are cold." }, accept: ["feet", "sole", "the foot"], drill: { jp: "De voet is groot", en: "The foot is big" }, hint: "oe = oo, v close to f: foot — the same word. Plural voeten. te voet = on foot." },
        { id: "nl-u11l2-rug", type: "vocab", front: "de rug", reading: "derug", meaning: "back (body)", example: { jp: "Mijn rug doet pijn.", en: "My back hurts." }, accept: ["spine", "lower back", "the back"], drill: { jp: "Opa heeft pijn in de rug", en: "Grandpa has back pain" }, hint: "Short u, final g = ch: rukh. Plural ruggen. de rugzak = backpack (back-sack)." },
        { id: "nl-u11l2-vinger", type: "vocab", front: "de vinger", reading: "devinger", meaning: "finger", example: { jp: "Een hand heeft vijf vingers.", en: "A hand has five fingers." }, accept: ["fingers", "digit", "finger (hand)"], drill: { jp: "De vinger doet pijn", en: "The finger hurts" }, hint: "VING-er, ng as in singer. A de-word; plural vingers. de duim = thumb. Iets door de vingers zien = to turn a blind eye." },
        { id: "nl-u11l2-knie", type: "vocab", front: "de knie", reading: "deknie", meaning: "knee", example: { jp: "Mijn opa is oud en zijn knie doet pijn.", en: "My grandpa is old and his knee hurts." }, accept: ["knees", "knee joint", "kneecap area"], drill: { jp: "Opa heeft pijn in de knie", en: "Grandpa has a pain in his knee" }, hint: "k-NEE — the k IS said, unlike English. A de-word; plural knieën, with a trema. Op je knieën = on your knees." },
      ],
    },
    {
      id: "nl-u11l3",
      unit: 11,
      lesson: 3,
      title: "Hair, neck, chest, stomach, teeth — and pain",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say where it hurts and that you have a fever or a sore throat: Ik heb pijn in mijn buik.",
      items: [
        { id: "nl-u11l3-haar", type: "vocab", front: "het haar", reading: "hethaar", meaning: "hair", example: { jp: "Zij heeft lang, bruin haar.", en: "She has long brown hair." }, accept: ["hairs", "a hair", "head of hair"], drill: { jp: "Het haar is nat", en: "The hair is wet" }, hint: "Long aa + r: haar — spelled like haar (her, unit 4). The article tells them apart: het haar = the hair. Usually singular: lang haar." },
        { id: "nl-u11l3-buik", type: "vocab", front: "de buik", reading: "debuik", meaning: "belly", example: { jp: "Ik heb pijn in mijn buik.", en: "I have a pain in my stomach." }, accept: ["stomach", "tummy", "abdomen"], drill: { jp: "De buik is vol", en: "The belly is full" }, hint: "ui again — 'ow' with tight rounded lips: BUYK. Plural buiken. Stomach ache is buikpijn." },
        { id: "nl-u11l3-tand", type: "vocab", front: "de tand", reading: "detand", meaning: "tooth", example: { jp: "Mijn tand doet pijn.", en: "My tooth hurts." }, accept: ["teeth", "molar", "the tooth"], drill: { jp: "De tand is wit", en: "The tooth is white" }, hint: "Final d = t: tant. Plural tanden. de tandarts = dentist (tooth-doctor)." },
        { id: "nl-u11l3-keel", type: "vocab", front: "de keel", reading: "dekeel", meaning: "throat", example: { jp: "Ik heb een droge keel.", en: "I have a dry throat." }, accept: ["gullet", "pharynx", "the throat"], drill: { jp: "De keel is rood", en: "The throat is red" }, hint: "Long ee: kayl. Plural kelen. A sore throat is keelpijn." },
        { id: "nl-u11l3-pijn", type: "vocab", front: "de pijn", reading: "depijn", meaning: "pain", example: { jp: "Waar heb je pijn?", en: "Where does it hurt?" }, accept: ["ache", "hurt", "soreness"], drill: { jp: "Hoe is de pijn nu", en: "How is the pain now" }, hint: "ij = 'ay': payn — the same word as pain. pijn doen = to hurt: Mijn voet doet pijn. Compounds: hoofdpijn, buikpijn, keelpijn." },
        { id: "nl-u11l3-koorts", type: "vocab", front: "de koorts", reading: "dekoorts", meaning: "fever", example: { jp: "Het kind heeft koorts.", en: "The child has a fever." }, accept: ["temperature (fever)", "high temperature", "pyrexia"], drill: { jp: "De koorts is hoog", en: "The fever is high" }, hint: "Long oo: kohrts. No plural. Ik heb koorts = I have a fever — no een: 38 graden or more." },
        { id: "nl-u11l3-nek", type: "vocab", front: "de nek", reading: "denek", meaning: "neck", example: { jp: "Mijn hoofd en mijn nek doen pijn.", en: "My head and my neck hurt." }, accept: ["nape", "back of the neck", "necks"], drill: { jp: "Ik heb pijn in de nek", en: "I have a pain in my neck" }, hint: "NEK, short e. A de-word; plural nekken. The outside of the neck, especially the back; the inside, the throat, is de keel (this lesson). Je nek uitsteken = to stick your neck out." },
        { id: "nl-u11l3-borst", type: "vocab", front: "de borst", reading: "deborst", meaning: "chest (breast)", example: { jp: "Mijn borst doet pijn — ik ga naar de dokter.", en: "My chest hurts — I'm going to the doctor." }, accept: ["chest", "breast", "bosom"], drill: { jp: "Hij heeft pijn in de borst", en: "He has a pain in his chest" }, hint: "BORST, short o. A de-word; plural borsten. The chest, and also a woman's breast. Chest pain is usually pijn op de borst." },
      ],
    },
    {
      id: "nl-u11l4",
      unit: 11,
      lesson: 4,
      title: "Ill, tired, healthy — and where to go",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say you are ill or tired, say how old someone is, and find help: Ik ga naar de dokter. Waar is de apotheek?",
      items: [
        { id: "nl-u11l4-ziek", type: "vocab", front: "ziek", reading: "ziek", meaning: "ill", example: { jp: "Daan is vandaag ziek.", en: "Daan is ill today." }, accept: ["sick", "unwell", "poorly"], drill: { jp: "Mijn kind is ziek", en: "My child is ill" }, hint: "ie = ee: zeek. een zieke vrouw. Calling in sick: Ik ben ziek. The noun is de ziekte." },
        { id: "nl-u11l4-moe", type: "vocab", front: "moe", reading: "moe", meaning: "tired", example: { jp: "Ik ben heel moe vandaag.", en: "I am very tired today." }, accept: ["sleepy", "weary", "tired"], drill: { jp: "Zijn jullie moe", en: "Are you tired" }, hint: "oe = oo: moo. Almost always after the verb: Ik ben moe. Before a noun Dutch prefers vermoeid: een vermoeide man." },
        { id: "nl-u11l4-gezond", type: "vocab", front: "gezond", reading: "gezond", meaning: "healthy", example: { jp: "Soep is gezond en lekker.", en: "Soup is healthy and tasty." }, accept: ["well (healthy)", "fit", "in good health"], drill: { jp: "Mijn opa is gezond", en: "My grandpa is healthy" }, hint: "khuh-ZONT. een gezonde lunch. After a sneeze: Gezondheid! (bless you)." },
        { id: "nl-u11l4-dokter", type: "vocab", front: "de dokter", reading: "dedokter", meaning: "doctor", example: { jp: "Ik ga morgen naar de dokter.", en: "I am going to the doctor tomorrow." }, accept: ["physician", "GP", "the doctor"], drill: { jp: "De dokter is aardig", en: "The doctor is kind" }, hint: "DOK-ter. Plural dokters. In NL you first see de huisarts (GP, 'house doctor'); arts is the formal word for doctor." },
        { id: "nl-u11l4-ziekenhuis", type: "vocab", front: "het ziekenhuis", reading: "hetziekenhuis", meaning: "hospital", example: { jp: "Mijn opa is in het ziekenhuis.", en: "My grandpa is in hospital." }, accept: ["infirmary", "clinic", "medical centre", "medical center"], drill: { jp: "Het ziekenhuis is groot", en: "The hospital is big" }, hint: "zieken + huis = house of the sick: ZEE-ke-huys. A het-word, like huis. Plural ziekenhuizen." },
        { id: "nl-u11l4-apotheek", type: "vocab", front: "de apotheek", reading: "deapotheek", meaning: "pharmacy", example: { jp: "Waar is de apotheek?", en: "Where is the pharmacy?" }, accept: ["chemist's", "chemist", "pharmacy"], drill: { jp: "De apotheek is rechts", en: "The pharmacy is on the right" }, hint: "a-po-TAYK — th is just t. Plural apotheken. Prescriptions go here; painkillers and plasters are also at de drogist." },
        { id: "nl-u11l4-zwak", type: "vocab", front: "zwak", reading: "zwak", meaning: "weak", example: { jp: "Ik ben ziek en een beetje zwak.", en: "I am ill and a bit weak." }, accept: ["weak", "feeble", "frail", "not strong"], drill: { jp: "Mijn rug is zwak", en: "My back is weak" }, hint: "w close to v: zvak. -e form doubles the k: een zwakke hand. Opposite: sterk (coming in unit 43)." },
        { id: "nl-u11l4-negentig", type: "vocab", front: "negentig", reading: "negentig", meaning: "ninety", example: { jp: "Mijn oma is negentig en heel gezond.", en: "My grandma is ninety and very healthy." }, accept: ["90", "number ninety", "ninety of them"], drill: { jp: "Negentig is heel oud", en: "Ninety is very old" }, hint: "NAY-khun-tukh — the throat g twice over. From 50 the tens are the unit + -tig: vijftig, zestig, zeventig, negentig; only tachtig (80) is odd. 99 = negenennegentig." },
      ],
    },
  ],
};

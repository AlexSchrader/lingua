// NL Unit 22 — Gevoelens ("Feelings") — A2
// Slot u22. Theme fixed by the A2 allocation: feelings and states of mind.
// Conventions: nl/unit1.js.
//
// The feelings are mostly ADJECTIVES (rule 3: base form, -e form in the hint)
// and take a fixed preposition a learner must store with the word: boos OP,
// bang VOOR, trots OP, jaloers OP, verliefd OP, tevreden OVER/MET. Each hint
// names it, and each example uses it.
// REFLEXIVES first appear here: zich vervelen is carded with zich (the
// dictionary form), and voelen's hint teaches ik voel me / hij voelt zich.
// houden van is carded as the phrase — plain houden (to keep) is a different use.
// Fill beyond the allocation: gelukkig, glimlachen, slecht, schrikken, de angst,
// missen, teleurgesteld, verbaasd, eenzaam, tevreden, bezorgd, houden van.
// lang/unit/lesson are stamped in src/data/index.js.
export const NL_UNIT22 = {
  id: "nl-u22",
  lang: "nl",
  title: "Gevoelens",
  order: 22,
  stage: "a2",
  lessons: [
    {
      id: "nl-u22l1",
      unit: 22,
      lesson: 1,
      title: "Happy and sad",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Say whether you feel happy or sad and why: Fijn dat je er bent! Sanne is verdrietig, want haar oma is ziek.",
      items: [
        { id: "nl-u22l1-blij", type: "vocab", front: "blij", reading: "blij", meaning: "glad (pleased)", example: { jp: "Ik ben blij dat je er bent.", en: "I'm glad you're here." }, accept: ["happy", "pleased", "cheerful", "delighted"], drill: { jp: "De kinderen zijn heel blij", en: "The children are very happy" }, hint: "BLAY, ij ≈ ay. Blij met = pleased with; blij dat… = glad that… -e form: een blij kind, de blije kinderen. Lighter and more of the moment than gelukkig." },
        { id: "nl-u22l1-verdrietig", type: "vocab", front: "verdrietig", reading: "verdrietig", meaning: "sad", example: { jp: "Sanne is verdrietig, want haar oma is ziek.", en: "Sanne is sad, because her grandma is ill." }, accept: ["unhappy", "upset (sad)", "sorrowful", "down"], drill: { jp: "Waarom is Bram verdrietig", en: "Why is Bram sad" }, hint: "ver-DREE-tukh, stress on DREE; the final g is a throat sound. From het verdriet (sorrow). -e form: verdrietige. Triest means the same, a little more literary." },
        { id: "nl-u22l1-gelukkig", type: "vocab", front: "gelukkig", reading: "gelukkig", meaning: "happy (content with life)", example: { jp: "Mijn ouders zijn al twintig jaar gelukkig getrouwd.", en: "My parents have been happily married for twenty years." }, accept: ["lucky", "luckily", "fortunately", "content"], drill: { jp: "Ik ben hier heel gelukkig", en: "I am very happy here" }, hint: "khuh-LUK-kukh, throat g at both ends. Deeper than blij: happy with your life. Also 'lucky' and, at the start of a sentence, 'luckily': Gelukkig regent het niet. -e form: gelukkige. From het geluk (happiness, luck)." },
        { id: "nl-u22l1-huilen", type: "vocab", front: "huilen", reading: "huilen", meaning: "to cry (weep)", example: { jp: "Het kind huilt, want het heeft pijn in de buik.", en: "The child is crying, because it has a pain in its tummy." }, accept: ["weep", "sob", "shed tears", "be in tears"], drill: { jp: "Waarom moet je huilen", en: "What are you crying for" }, hint: "HUY-len — the ui of het huis (u1). Weak: huilde, heeft gehuild. Only tears; to cry out or shout is roepen. Opposite: lachen (u1)." },
        { id: "nl-u22l1-glimlachen", type: "vocab", front: "glimlachen", reading: "glimlachen", meaning: "to smile", example: { jp: "Ze glimlacht als ze haar zoon ziet.", en: "She smiles when she sees her son." }, accept: ["smile", "give a smile", "beam", "grin (gently)"], drill: { jp: "Ze kan heel mooi glimlachen", en: "She has a lovely smile" }, hint: "KHLIM-lakh-en: glim (gleam) + lachen (u1, to laugh). Ik glimlach, perfect heeft geglimlacht. De glimlach = the smile." },
        { id: "nl-u22l1-slecht", type: "vocab", front: "slecht", reading: "slecht", meaning: "bad", example: { jp: "Ik heb slecht geslapen en ik voel me niet goed.", en: "I slept badly and I don't feel well." }, accept: ["poor (quality)", "awful", "not good", "badly"], drill: { jp: "Het weer is vandaag slecht", en: "The weather is bad today" }, hint: "SLEKHT: s + throat ch + t. Both 'bad' and 'badly': slecht slapen. -e form: een slechte dag. Opposite: goed (u1). Ik voel me slecht = I feel bad or unwell." },
        { id: "nl-u22l1-fijn", type: "vocab", front: "fijn", reading: "fijn", meaning: "nice (pleasant)", example: { jp: "Fijn dat je er bent!", en: "Nice that you're here!" }, accept: ["pleasant", "lovely", "agreeable"], drill: { jp: "Het weekend was fijn", en: "The weekend was nice" }, hint: "FAYN, ij = 'ay'. Pleasant, nice to have: fijn weekend! = have a nice weekend; fijn dat je er bent = glad you're here. Also 'fine' as in thin: fijn zand. -e form: fijne." },
      ],
    },
    {
      id: "nl-u22l2",
      unit: 22,
      lesson: 2,
      title: "Angry, afraid and nervous",
      cefr: "A2",
      dominantMode: "recognize",
      canDo: "Recognise anger and fear, and the preposition each one takes: boos op, bang voor, jaloers op.",
      items: [
        { id: "nl-u22l2-boos", type: "vocab", front: "boos", reading: "boos", meaning: "angry", example: { jp: "Mijn vader is boos, omdat ik te laat ben.", en: "My father is angry because I'm too late." }, accept: ["cross", "mad (angry)", "annoyed", "upset (angry)"], drill: { jp: "Ben je nog boos", en: "Are you still angry" }, hint: "BOOS, long oo, and the s stays sharp. Boos op iemand = angry with someone. -e form: boze (s → z: een boze man). Kwaad means the same, a bit stronger." },
        { id: "nl-u22l2-bang", type: "vocab", front: "bang", reading: "bang", meaning: "afraid", example: { jp: "Ik ben bang dat het morgen gaat regenen.", en: "I'm afraid it's going to rain tomorrow." }, accept: ["scared", "frightened", "fearful", "anxious (afraid)"], drill: { jp: "Het kind is bang", en: "The child is scared" }, hint: "BANG, ng as in 'sing'. Bang voor = afraid of (bang voor honden). Bang dat… = afraid that…, also the polite 'I'm afraid'. -e form: bange. Nothing to do with English 'bang'." },
        { id: "nl-u22l2-zenuwachtig", type: "vocab", front: "zenuwachtig", reading: "zenuwachtig", meaning: "nervous", example: { jp: "Ik ben altijd zenuwachtig voor een toets.", en: "I'm always nervous before a test." }, accept: ["jittery", "on edge", "anxious (nervous)"], drill: { jp: "Daan is vandaag heel zenuwachtig", en: "Daan is very nervous today" }, hint: "ZAY-nuw-akh-tukh: de zenuw (nerve) + -achtig. Zenuwachtig voor = nervous about or before. -e form: zenuwachtige. Spannend is the matching 'tense, exciting' for the situation." },
        { id: "nl-u22l2-jaloers", type: "vocab", front: "jaloers", reading: "jaloers", meaning: "jealous", example: { jp: "Bram is jaloers op de nieuwe fiets van zijn broer.", en: "Bram is jealous of his brother's new bike." }, accept: ["envious", "green with envy", "covetous"], drill: { jp: "Ik ben niet jaloers", en: "I'm not jealous" }, hint: "yah-LOORS, stress on loers; j says y, oe says oo. Jaloers op = jealous of (op, not van). -e form: jaloerse." },
        { id: "nl-u22l2-schrikken", type: "vocab", front: "schrikken", reading: "schrikken", meaning: "to get a fright", example: { jp: "Ik schrik, want er staat een man achter de deur.", en: "I get a fright, because there's a man behind the door." }, accept: ["be startled", "be frightened", "get a scare", "jump (in fright)"], drill: { jp: "De kinderen schrikken van de wind", en: "The children are startled by the wind" }, hint: "SKHRIK-ken. Strong: schrok/schrokken, perfect is geschrokken (with zijn). Schrikken van = be startled by. De schrik = the fright. Ik schrok me dood! = I nearly died of fright." },
        { id: "nl-u22l2-angst", type: "vocab", front: "de angst", reading: "deangst", meaning: "fear", example: { jp: "Zijn angst voor water is heel groot.", en: "His fear of water is very big." }, accept: ["anxiety", "dread", "fright (fear)"], drill: { jp: "Ik begrijp de angst van Sanne", en: "I understand Sanne's fear" }, hint: "ANGST — English borrowed it, but here it is simply the everyday word for fear. Plural: angsten. Angst voor = fear of. The adjective is bang." },
      ],
    },
    {
      id: "nl-u22l3",
      unit: 22,
      lesson: 3,
      title: "Feeling, love and pride",
      cefr: "A2",
      dominantMode: "produce",
      canDo: "Say how you feel and whom you love or miss: Ik voel me goed. Ik hou van mijn kinderen. Ik mis mijn familie.",
      items: [
        { id: "nl-u22l3-gevoel", type: "vocab", front: "het gevoel", reading: "hetgevoel", meaning: "feeling", example: { jp: "Ik heb een goed gevoel over de nieuwe baan.", en: "I have a good feeling about the new job." }, accept: ["sense", "feelings", "feeling"], drill: { jp: "Ik ken het gevoel", en: "I know the feeling" }, hint: "khuh-VOOL, throat g, oe says oo. A het-word; plural gevoelens. From voelen. Ik heb het gevoel dat… = I have a feeling that…; gevoel voor humor = sense of humour." },
        { id: "nl-u22l3-voelen", type: "vocab", front: "voelen", reading: "voelen", meaning: "to feel", example: { jp: "Hoe voel je je vandaag? Ik voel me goed.", en: "How are you feeling today? I feel fine." }, accept: ["sense", "experience (feel)", "notice (feel)", "touch (feel)"], drill: { jp: "Wij voelen ons hier thuis", en: "We feel at home here" }, hint: "VOO-len. Weak: voelde, heeft gevoeld. For how YOU feel it is reflexive: ik voel me, jij voelt je, hij voelt zich, wij voelen ons. Without the pronoun it is touching: voel maar." },
        { id: "nl-u22l3-verliefd", type: "vocab", front: "verliefd", reading: "verliefd", meaning: "in love", example: { jp: "Daan is verliefd op Fleur, maar zij weet het niet.", en: "Daan is in love with Fleur, but she doesn't know." }, accept: ["enamoured", "smitten", "in love with someone"], drill: { jp: "Bram is weer verliefd", en: "Bram is in love again" }, hint: "ver-LIEFT, stress on lief; final d says t. Verliefd op = in love with (op, not met). Verliefd worden = to fall in love. From lief (sweet, dear)." },
        { id: "nl-u22l3-houdenvan", type: "vocab", front: "houden van", reading: "houdenvan", meaning: "to love (someone, something)", example: { jp: "Ik hou van mijn kinderen en van lekker eten.", en: "I love my children and good food." }, accept: ["love", "be fond of", "really like", "adore"], drill: { jp: "Wij houden van Nederland", en: "We love the Netherlands" }, hint: "HOW-den van. Ik hou (also written houd) van, jij houdt van — past hield, perfect heeft gehouden. Always with van: Ik hou van jou. Plain houden = to keep or hold. For something you merely like, say leuk vinden." },
        { id: "nl-u22l3-missen", type: "vocab", front: "missen", reading: "missen", meaning: "to miss (someone)", example: { jp: "Ik mis mijn familie, want ze wonen in België.", en: "I miss my family, because they live in Belgium." }, accept: ["miss", "long for", "miss out on"], drill: { jp: "Wij gaan jullie missen", en: "We are going to miss you" }, hint: "MIS-sen. Weak: miste, heeft gemist. Both English senses: missing a person (ik mis je) and missing a train (ik heb de trein gemist)." },
        { id: "nl-u22l3-trots", type: "vocab", front: "trots", reading: "trots", meaning: "proud", example: { jp: "De ouders zijn heel trots op hun dochter.", en: "The parents are very proud of their daughter." }, accept: ["full of pride", "proudly", "pleased (proud)"], drill: { jp: "Ik ben trots op Sanne", en: "I'm proud of Sanne" }, hint: "TROTS, short o. Trots op = proud of (op again). De trots = pride. -e form: trotse." },
      ],
    },
    {
      id: "nl-u22l4",
      unit: 22,
      lesson: 4,
      title: "Bored, disappointed, surprised",
      cefr: "A2",
      dominantMode: "recall",
      canDo: "Name the in-between feelings: Ik verveel me. Ik ben teleurgesteld. Oma is vaak eenzaam.",
      items: [
        { id: "nl-u22l4-zichvervelen", type: "vocab", front: "zich vervelen", reading: "zichvervelen", meaning: "to be bored", example: { jp: "Op zondag verveel ik me, want ik heb niets te doen.", en: "On Sundays I get bored, because I have nothing to do." }, accept: ["get bored", "feel bored", "be fed up (bored)"], drill: { jp: "In de vakantie gaat Bram zich vervelen", en: "In the holidays Bram is going to get bored" }, hint: "zikh ver-VAY-len. Reflexive: ik verveel me, jij verveelt je, hij verveelt zich, wij vervelen ons. Saai = boring (the thing); zich vervelen = being bored (the person). Vervelend = annoying." },
        { id: "nl-u22l4-teleurgesteld", type: "vocab", front: "teleurgesteld", reading: "teleurgesteld", meaning: "disappointed", example: { jp: "Ik ben teleurgesteld, want ik heb de toets niet goed gemaakt.", en: "I'm disappointed, because I didn't do well in the test." }, accept: ["let down", "disheartened", "disappointed"], drill: { jp: "Fleur is heel teleurgesteld", en: "Fleur is very disappointed" }, hint: "te-LEUR-khe-stelt: eu as in leuk, final d says t. A past participle used as an adjective. Teleurgesteld in = disappointed in. De teleurstelling = the disappointment." },
        { id: "nl-u22l4-verbaasd", type: "vocab", front: "verbaasd", reading: "verbaasd", meaning: "surprised", example: { jp: "Bram is verbaasd, want de les is al klaar.", en: "Bram is surprised, because the lesson is already over." }, accept: ["amazed", "astonished", "taken aback"], drill: { jp: "Mijn moeder was heel verbaasd", en: "My mother was very surprised" }, hint: "ver-BAAST, stress on baa; final d says t. Verbaasd over = surprised at. Verrast is pleasantly surprised (by a gift); verbaasd is plain astonishment." },
        { id: "nl-u22l4-eenzaam", type: "vocab", front: "eenzaam", reading: "eenzaam", meaning: "lonely", example: { jp: "In een grote stad kun je heel eenzaam zijn.", en: "In a big city you can be very lonely." }, accept: ["alone (lonely)", "isolated", "solitary"], drill: { jp: "Oma voelt zich vaak eenzaam", en: "Grandma often feels lonely" }, hint: "AYN-zaam: één (one) + -zaam. Alleen is simply alone; eenzaam is the painful feeling. -e form: eenzame." },
        { id: "nl-u22l4-tevreden", type: "vocab", front: "tevreden", reading: "tevreden", meaning: "satisfied", example: { jp: "De klant is tevreden over de nieuwe jas.", en: "The customer is satisfied with the new coat." }, accept: ["content (satisfied)", "pleased (satisfied)", "happy with"], drill: { jp: "Ben je tevreden met het huis", en: "Are you happy with the house" }, hint: "te-VRAY-den, stress on vree. Tevreden over/met = satisfied with. It ends in -en, so it never takes an -e: een tevreden klant." },
        { id: "nl-u22l4-bezorgd", type: "vocab", front: "bezorgd", reading: "bezorgd", meaning: "worried", example: { jp: "Mijn moeder is bezorgd, omdat ik ziek ben.", en: "My mother is worried because I'm ill." }, accept: ["concerned", "uneasy", "anxious (worried)"], drill: { jp: "De dokter is niet bezorgd", en: "The doctor isn't worried" }, hint: "be-ZORKHT, stress on zorg; the final -gd says 'kht'. Bezorgd om/over = worried about. Zich zorgen maken = to worry. De zorg = the worry, the care." },
      ],
    },
  ],
};

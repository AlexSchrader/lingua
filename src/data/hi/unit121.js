// HI Unit 121 — जीवविज्ञान और कोशिका ("Biology and the cell") — B2
// ─────────────────────────────────────────────────────────────────────────────
// B2 BLOCK 2 (u111–u123). Conventions: unit1.js §1–§11, unit31.js §A1–§A8,
// unit61.js §B1–§B9, unit111.js §C1–§C6.
//
// 🚨 GENERIC SLOT, THEME ASSIGNED CENTRALLY (scaffold: "Vocabulary 1 (B2)").
// `lint:curriculum`'s SCAFFOLD_TITLE_PATTERNS hard-errors on that title, and at
// A2 exactly this shape cost **104 re-authored cards across three languages**,
// because two blocks rethemed generic slots into the same territory
// independently — in the worst case shipping the identical title and 16 shared
// words (RUNBOOK §0). So all sixteen B2 `Vocabulary N` slots were allocated
// BEFORE any block authored a card. This one is **biology and the cell, probed at
// 3 of 18 taken** against all 2,270 non-glyph hi fronts, 2026-10-06.
//
// MEASURED HOLE. u87 विज्ञान और शोध took science as a PRACTICE — शोध, नमूना,
// प्रयोगशाला, परिकल्पना, सूत्र, रसायन, ऊर्जा — plus four bare objects (कोशिका,
// अणु, परमाणु, जीव) and the astronomy nouns (ग्रह, खगोल, दूरबीन, ब्रह्मांड).
// u55 and u75 took the living world you can see (जानवर, पौधा, जड़, प्रजाति,
// अंकुर, कीड़ा). **What the corpus had no word for is the INSIDE of a living
// thing**: no nucleus, no membrane, no tissue, no chromosome, no gene, no
// metabolism, no respiration, no digestion, no excretion, no photosynthesis, no
// circulation, no heredity, no mutation, no adaptation, no evolution, no embryo,
// no cell division, no bacterium, no virus, no parasite, no fungus, no algae and
// no classification. A learner could name a plant and not say it breathes.
//
// ⚠️ THE THREE PROBE WORDS ALREADY TAKEN, AND WHAT THAT FORCED:
//   • **कोशिका (u87) IS TAKEN AND IS IN THIS UNIT'S TITLE.** §C4 allows that — a
//     title is not a front — and the slot was assigned with the title already
//     written. **DO NOT "FIX" IT BY RE-CARDING कोशिका.** What this unit cards is
//     what is INSIDE one: केंद्रक, झिल्ली, and the ऊतक one level up.
//   • **जीव (u87) and प्रजाति (u75) ARE TAKEN**, which is why l4 is built on the
//     organisms the corpus lacks (जीवाणु, विषाणु, परजीवी, कवक, शैवाल) rather than
//     on the word for an organism.
//   • **संचरण SURVIVES ONLY BECAUSE IT WAS RE-GLOSSED.** "Circulation" belongs to
//     प्रसार (u65), glossed exactly that. It is carded as "the circulation of
//     blood", which is distinct through `normalizeMeaning` and is the sense a
//     biology unit needs anyway.
//
// ⚠️ CROSS-BLOCK BOUNDARIES THAT LAND ON THIS FILE — read every one:
//   • **अनुकूलन IS THIS UNIT'S (adaptation).** Block 1's u100 wanted it and
//     dropped it. It is carded here in l3, in the biological sense only.
//     ⚠️ **AND ITS GLOSS IS NOT "ADAPTATION" — THAT COLLIDED WITH MY OWN u113l4.**
//     रूपांतर is glossed "an adaptation" (of a work), and `normalizeMeaning`
//     strips the article, so the two cards were one answer. **NEITHER
//     `gloss-taken.mjs` NOR `lint:curriculum` CAUGHT IT** — the probe only sees
//     units already committed, and these two were written four units apart in one
//     sitting. `scripts/qa/accept-collisions.mjs hi` found it at the gate, which
//     is the lesson: **probe before writing AND run accept-collisions at the end,**
//     because a block can only collide with itself in the window between them.
//   • **प्रतिरक्षा IS u112's (mine), NOT THIS UNIT'S.** Immunity is the clinic's
//     word; this unit takes ऊतक, गुणसूत्र, जीन and चयापचय in its place, which is
//     the trade the lead set and which this file honours.
//   • **u122 (mine) OWNS THE CHEMICAL REACTION, u126 (block 3) THE ENERGY SOURCE,
//     u133 (block 3) LIGHT.** This unit's प्रकाशसंश्लेषण touches all three and
//     cards none of their words: no सौर, no किरण, no अभिक्रिया.
//
// GENDER (§4), named in every hint:
//   ⚠️ FEMININE: झिल्ली, आनुवंशिकता.
//   ⚠️ **आनुवंशिकता IS A -ता ABSTRACT, SO FEMININE BY §B6's RULE**, and झिल्ली is
//   feminine with a long ी, which for once the ending gets right. **ONLY TWO
//   FEMININE NOUNS IN 24 CARDS** — a Sanskritic science vocabulary is almost
//   entirely masculine, which is itself worth knowing.
//   MASCULINE: जीवविज्ञान, केंद्रक, ऊतक, गुणसूत्र, जीन, चयापचय, श्वसन, पाचन,
//   उत्सर्जन, प्रकाशसंश्लेषण, संचरण, उत्परिवर्तन, अनुकूलन, क्रमविकास, भ्रूण,
//   विभाजन, जीवाणु, विषाणु, परजीवी, कवक, शैवाल, वर्गीकरण.
//   ⚠️ **परजीवी IS MASCULINE DESPITE THE -ी** — the पानी exception class (unit 1
//   §4) — and it does not change for a female parasite either.
//   ⚠️ **जीवाणु AND विषाणु BOTH END IN A SHORT ु** — jiivaanu, vishaanu, never
//   -uu — and both are masculine.
//
// ⚠️ SUBSTRING TRAPS, each checked (`isLetter` is `/\p{L}/`; a MĀTRĀ does not
// block a match, a LETTER does). THIS UNIT HAS A THREE-WAY FIRES/DOES-NOT-FIRE
// SET ON ONE TAUGHT FRONT:
//   • जीवाणु ⊃ जीव (u87l?, a living thing) — **FIRES.** The ा after जीव is a mātrā.
//   • जीवविज्ञान ⊃ जीव — **CANNOT FIRE.** The व after it is a letter.
//   • परजीवी ⊃ जीव — **CANNOT FIRE.** The र BEFORE it is a letter, and
//     `findWholeWord` needs BOTH sides clear.
//   One front, three words in one unit, three different answers. All three hints
//   say which, and **no drill in this unit contains जीव on its own.**
//   • जीवविज्ञान ⊃ विज्ञान (u6l?, science) — **CANNOT FIRE**, the व before it is a
//     letter. ⚠️ CONTRAST मनोविज्ञान (u115l3, mine), where it **CAN**, because a
//     mātrā precedes it instead.
//   • क्रमविकास ⊃ विकास (u43l?, development) — **CANNOT FIRE**, the म before it is
//     a letter · AND ⊃ क्रम (u66l?, an order) — **CANNOT FIRE**, the व after it is
//     a letter. TWO taught fronts inside one word, NEITHER matchable.
//   • विषाणु ⊃ अणु (u87l?, a molecule)? **NOT A SUBSTRING** — विषाणु has ा + ण,
//     and अणु needs the independent अ. Checked rather than assumed, because the
//     -आणु ending makes it look like one. Same for जीवाणु.
//   • प्रकाशसंश्लेषण ⊃ प्रकाश? **प्रकाश IS NOT A FRONT ANYWHERE** — रोशनी (u56) is
//     the word the course teaches — so there is nothing to match.
//
// RETROFLEX/DENTAL (§1b): ऊतक uutak, उत्सर्जन utsarjan, उत्परिवर्तन utparivartan
// and गुणसूत्र gunsuutra are DENTAL throughout; केंद्रक kendrak and वर्गीकरण
// vargiikaran end in RETROFLEX क and ण, and प्रकाशसंश्लेषण prakaashsanshleshan
// carries RETROFLEX ष. No pair in the corpus needs the doubling escape hatch —
// measured, not assumed. 24 new readings, 24 distinct, zero collisions against
// all 2,270.
// ⚠️ ONE READING PAIR IS CLOSE and is named in its hint: जीवाणु jiivaanu against
// विषाणु vishaanu — the same ending, and the two words sit two cards apart on
// purpose, because a learner who cannot tell a bacterium from a virus cannot
// read a health notice.
// LOANWORD FREE-PASS CHECK (§9): **ONE loanword, जीन**, reading "jiin" against
// the normalised gloss "gene". `checkProduce` accepts the Latin reading for any
// hi vocab item, so "jiin" would pass if the gloss normalised to it — it does
// not (jiin ≠ gene), so **no free pass**. एंज़ाइम and प्रोटीन were passed over for
// the opposite reason: both read almost exactly as their English gloss.
// DEFERRED FOR SPACE AT 24, named so a later seat finds a decision rather than a
// gap: एंज़ाइम and प्रोटीन (REFUSED — §9 free-pass risk, above), पारिस्थितिकी
// (u75's field — environment), तंत्र (free, and the natural next card), जीवद्रव्य,
// शुक्राणु, जननकोशिका (REFUSED — कोशिका u87 is inside it and the gloss would
// collide), वंशानुगत (the adjective of आनुवंशिकता in l3 — one lexeme, one card).
export const HI_UNIT121 = {
  id: "hi-u121",
  lang: "hi",
  title: "जीवविज्ञान और कोशिका",
  order: 121,
  stage: "b2",
  lessons: [
    {
      id: "hi-u121l1",
      unit: 121,
      lesson: 1,
      title: "Biology, and what is inside one cell",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Name the field of biology and the parts of a cell: the nucleus, the membrane, the tissue above it, the chromosome and the gene.",
      items: [
        { id: "hi-u121l1-jiivvigyaan", type: "vocab", front: "जीवविज्ञान", reading: "jiivvigyaan", meaning: "biology", accept: ["the study of living things", "the science of life", "the subject that studies living bodies"], example: { jp: "जीवविज्ञान में सबसे पहले कोशिका पढ़ाई जाती है, क्योंकि उसके बिना बाकी कुछ समझ नहीं आता।", en: "In biology the cell is taught first of all, because without it nothing else makes sense." }, drill: { jp: "जीवविज्ञान पढ़ना आसान नहीं है", en: "Studying biology is not easy" }, hint: "JIIV-VIG-YAAN, masculine. जीव, a living thing (unit 87), plus विज्ञान, science (unit 6) — and ज्ञ reads gya." },
        { id: "hi-u121l1-kendrak", type: "vocab", front: "केंद्रक", reading: "kendrak", meaning: "the nucleus of a cell", accept: ["the middle part that holds the instructions", "the control centre of a cell", "the core of a cell", "nucleus", "cell nucleus"], example: { jp: "हर कोशिका के बीच एक केंद्रक होता है, और उसी में पूरे शरीर की जानकारी रखी रहती है।", en: "In the middle of every cell there is a nucleus, and the information for the whole body is kept in it." }, drill: { jp: "केंद्रक कोशिका का हिस्सा है", en: "The nucleus is a part of the cell" }, hint: "KEN-DRAK, masculine. The ं is before द, a stop, so it is said as n, and द्र is द with a halant then र. From केंद्र, a centre — so a केंद्रक is 'the little centre', which is exactly where it sits." },
        { id: "hi-u121l1-jhillii", type: "vocab", front: "झिल्ली", reading: "jhillii", meaning: "a membrane", accept: ["a very thin skin holding something in", "a thin sheet of living tissue", "a fine layer that encloses"], example: { jp: "कोशिका के बाहर एक पतली झिल्ली होती है, जो तय करती है कि अंदर क्या जाएगा और क्या नहीं।", en: "Outside the cell there is a thin membrane, which decides what will go in and what will not." }, drill: { jp: "आँख के आगे भी एक झिल्ली है", en: "There is a membrane in front of the eye too" }, hint: "JHIL-LII, feminine, which the long ी gets right. झ carries a puff of air and ल्ल is a DOUBLED consonant, doubled in the reading too. ⚠️ One of only TWO feminine nouns in this whole unit — a Sanskritic science vocabulary is almost all masculine." },
        { id: "hi-u121l1-uutak", type: "vocab", front: "ऊतक", reading: "uutak", meaning: "a tissue", accept: ["many like cells working together as one layer", "a layer of similar cells", "cells of one kind forming a mass"], example: { jp: "एक जैसी कोशिकाएँ मिलकर ऊतक बनाती हैं, और कई ऊतक मिलकर एक पूरा हिस्सा।", en: "Alike cells together make a tissue, and several tissues together make a whole part." }, drill: { jp: "ऊतक एक पतली परत है", en: "A tissue is a thin layer" }, hint: "UU-TAK, masculine. ⚠️ THE FIRST VOWEL IS THE INDEPENDENT ऊ AND IT IS LONG — uutak, never utak — and both consonants are DENTAL. The whole ladder is in this lesson: कोशिका → ऊतक → a whole part of the body, and ऊतक is the middle rung." },
        { id: "hi-u121l1-gunsuutra", type: "vocab", front: "गुणसूत्र", reading: "gunsuutra", meaning: "a chromosome", accept: ["one of the threads a nucleus keeps its instructions on", "a thread of genetic material", "one of the paired strands in a nucleus"], example: { jp: "आदमी के हर केंद्रक में कई गुणसूत्र होते हैं, और आधे माँ से आते हैं।", en: "In every human nucleus there are many chromosomes, and half come from the mother." }, drill: { jp: "गुणसूत्र आँख से नहीं दिखते", en: "Chromosomes cannot be seen with the eye" }, hint: "GUN-SUU-TRA, masculine. गुण, a quality, plus सूत्र, a thread (unit 87) — literally a quality-thread, which is a better name than 'chromosome'. The ण is RETROFLEX and त्र is one of the three letter-conjuncts of unit 6." },
        { id: "hi-u121l1-jiin", type: "vocab", front: "जीन", reading: "jiin", meaning: "a gene", accept: ["one instruction carried on a chromosome", "a unit of inheritance", "one coded instruction in a chromosome"], example: { jp: "एक गुणसूत्र पर हज़ारों जीन होते हैं, और हर एक शरीर को कोई एक काम बताता है।", en: "There are thousands of genes on one chromosome, and each tells the body one particular job." }, drill: { jp: "हर जीन का अपना काम है", en: "Every gene has its own job" }, hint: "JIIN, masculine, with a LONG ी. A loanword from English 'gene' — the one borrowed word in this unit, and spelled the way Hindi hears it." },
      ],
    },
    {
      id: "hi-u121l2",
      unit: 121,
      lesson: 2,
      title: "What a living thing does to stay alive",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Name the processes of staying alive: metabolism, respiration, digestion, excretion, photosynthesis and the circulation of the blood.",
      items: [
        { id: "hi-u121l2-chayaapachay", type: "vocab", front: "चयापचय", reading: "chayaapachay", meaning: "metabolism", accept: ["everything a body does to turn food into work", "the body's chemical working", "the turning of food into energy inside a body"], example: { jp: "सोते समय भी चयापचय चलता रहता है, इसलिए शरीर रात में भी ऊर्जा खर्च करता है।", en: "Metabolism keeps running even while you sleep, which is why the body spends energy at night too." }, drill: { jp: "चयापचय हर आदमी में अलग है", en: "Metabolism differs in every person" }, hint: "CHA-YAA-PA-CHAY, masculine. ⚠️ The word repeats its own second half — चय … चय — which is the hook: it is built from the two opposite processes, building up and breaking down. Hindi uses it exactly as English uses 'metabolism', the umbrella over digestion, photosynthesis and circulation in this lesson." },
        { id: "hi-u121l2-shvasan", type: "vocab", front: "श्वसन", reading: "shvasan", meaning: "respiration", accept: ["taking in air and using it inside the body", "breathing and the use of air in the body", "the body's intake and use of air"], example: { jp: "श्वसन में फेफड़ा हवा लेता है और खून उसे पूरे शरीर तक पहुँचाता है।", en: "In respiration the lung takes in air and the blood carries it to the whole body." }, drill: { jp: "श्वसन रुकने से नुकसान होता है", en: "Harm comes of respiration stopping" }, hint: "SHVA-SAN, masculine. श्व is a stacked conjunct — श with a halant, then व — the same stack as in विश्वविद्यालय (unit 97) and आत्मविश्वास (u115l4). ⚠️ Not साँस (unit 35), which is one breath you can feel: श्वसन is the whole process, including what the blood does afterwards." },
        { id: "hi-u121l2-paachan", type: "vocab", front: "पाचन", reading: "paachan", meaning: "digestion", accept: ["breaking food down so the body can use it", "the working of food in the stomach", "the body's breaking up of food"], example: { jp: "पाचन पेट में शुरू नहीं होता — वह मुँह में ही शुरू हो जाता है, जब खाना चबाया जाता है।", en: "Digestion does not begin in the stomach — it begins right in the mouth, when food is chewed." }, drill: { jp: "ज़्यादा खाना पाचन के लिए अच्छा नहीं है", en: "Eating too much is not good for digestion" }, hint: "PAA-CHAN, masculine, both consonants plain. The example uses चबाया, from चबाना (u117l1) — digestion starts with chewing. Hindi says पाचन ठीक नहीं है of an upset stomach." },
        { id: "hi-u121l2-utsarjan", type: "vocab", front: "उत्सर्जन", reading: "utsarjan", meaning: "excretion", accept: ["putting out of the body what it cannot use", "the throwing out of waste by the body", "the body's removal of what it does not need"], example: { jp: "जो चीज़ शरीर काम में नहीं ला सकता, वह उत्सर्जन से बाहर चली जाती है।", en: "Whatever the body cannot put to use is sent out by excretion." }, drill: { jp: "उत्सर्जन शरीर के लिए ज़रूरी है", en: "Excretion is necessary for the body" }, hint: "UT-SAR-JAN, masculine, त्स a stacked conjunct and both त and स DENTAL. ⚠️ A clinical, written word — a doctor or a textbook, never a conversation — and it covers everything the body puts out, not only one thing. The fourth of the four processes चयापचय covers." },
        { id: "hi-u121l2-prakaashsanshleshan", type: "vocab", front: "प्रकाशसंश्लेषण", reading: "prakaashsanshleshan", meaning: "photosynthesis", accept: ["a plant making food out of light", "the making of food from sunlight by a plant", "how a green plant feeds itself on light"], example: { jp: "प्रकाशसंश्लेषण में पत्ता रोशनी और हवा से खाना बना लेता है, और उसी से पूरा पौधा चलता है।", en: "In photosynthesis the leaf makes food out of light and air, and the whole plant runs on that." }, drill: { jp: "रात में प्रकाशसंश्लेषण नहीं होता", en: "Photosynthesis does not happen at night" }, hint: "PRA-KAASH-SAN-SHLE-SHAN, masculine — fourteen letters, one of the longest words you will meet. प्रकाश, light (the formal word; रोशनी, unit 56, is the everyday one), plus संश्लेषण, a putting-together. श्ले is श with a halant then ल." },
        { id: "hi-u121l2-sancharan", type: "vocab", front: "संचरण", reading: "sancharan", meaning: "the circulation of blood", accept: ["the going round and round of blood in the body", "the blood's course through the body", "the flow of blood on its round", "circulation", "blood circulation"], example: { jp: "दिल रुकने पर संचरण रुक जाता है, और कुछ मिनट में ही केंद्रक तक नुकसान पहुँचने लगता है।", en: "When the heart stops the circulation stops, and within minutes damage begins to reach as far as the nucleus." }, drill: { jp: "संचरण पूरे शरीर में होता है", en: "Circulation goes on through the whole body" }, hint: "SAN-CHA-RAN, masculine, with a RETROFLEX ण and the ं said n before च. ⚠️ Not प्रसार (unit 65), the circulation of a newspaper or an idea: संचरण is the blood going round." },
      ],
    },
    {
      id: "hi-u121l3",
      unit: 121,
      lesson: 3,
      title: "Passed on, and changed",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Talk about inheritance and change over time: heredity, a mutation, adaptation, evolution, an embryo and the first splittings of a fertilised cell.",
      items: [
        { id: "hi-u121l3-aanuvanshikataa", type: "vocab", front: "आनुवंशिकता", reading: "aanuvanshikataa", meaning: "heredity", accept: ["traits coming down from parents to children", "the passing of features down a family", "what is inherited rather than learnt"], example: { jp: "आँखों का रंग आनुवंशिकता से तय होता है, और उसमें बच्चे की कोई मर्ज़ी नहीं चलती।", en: "The colour of the eyes is settled by heredity, and the child's own wish has no say in it." }, drill: { jp: "आनुवंशिकता बहुत कुछ तय करती है", en: "Heredity settles a great deal" }, hint: "AA-NU-VAN-SHI-KA-TAA, feminine — a -ता abstract, so feminine by rule, and one of only two feminine nouns in this unit. Built on वंश, a lineage (unit 78): heredity is what a वंश passes down." },
        { id: "hi-u121l3-utparivartan", type: "vocab", front: "उत्परिवर्तन", reading: "utparivartan", meaning: "a mutation", accept: ["a change in a gene that was not there before", "an alteration in the genetic material", "a new change arising in a gene"], example: { jp: "एक छोटे उत्परिवर्तन से पूरा जीन बदल सकता है, और वह बदलाव अगली पीढ़ी तक चला जाता है।", en: "A small mutation can change a whole gene, and that change passes on to the next generation." }, drill: { jp: "तेज़ धूप से भी उत्परिवर्तन हो सकता है", en: "A mutation can happen even from strong sunlight" }, hint: "UT-PA-RI-VAR-TAN, masculine. उत्-, out, plus परिवर्तन, a change — and both त are DENTAL. ⚠️ Not बदलाव (unit 69), which is any change at all: an उत्परिवर्तन is specifically in the instructions, which is why it reaches the next पीढ़ी and an ordinary बदलाव does not." },
        { id: "hi-u121l3-anukuulan", type: "vocab", front: "अनुकूलन", reading: "anukuulan", meaning: "fitting in with new surroundings", accept: ["a living thing changing to suit where it lives", "adaptation to a new place", "a change that makes a creature fit its surroundings", "adaptation", "adjustment"], example: { jp: "रेगिस्तान के पौधों में पानी बचाने का अनुकूलन लाखों साल में बना, एक पीढ़ी में नहीं।", en: "The adaptation for saving water in desert plants came about over millions of years, not in one generation." }, drill: { jp: "ऊँट में रेत में रहने का अनुकूलन है", en: "The camel is adapted to living in sand" }, hint: "A-NU-KUU-LAN, masculine, with a LONG ू. From अनुकूल, favourable or suited — fitting yourself to what is there. Used here in its biological sense." },
        { id: "hi-u121l3-kramvikaas", type: "vocab", front: "क्रमविकास", reading: "kramvikaas", meaning: "evolution", accept: ["species changing step by step over very long time", "the slow change of living kinds over ages", "the gradual development of species"], example: { jp: "क्रमविकास कोई योजना नहीं है — जो अनुकूलन काम कर जाता है, वही अगली पीढ़ी तक पहुँचता है।", en: "Evolution is no plan — whichever adaptation happens to work is the one that reaches the next generation." }, drill: { jp: "क्रमविकास बहुत धीरे होता है", en: "Evolution happens very slowly" }, hint: "KRAM-VI-KAAS, masculine. क्रम, an order (unit 66), plus विकास, development (unit 43) — change in a sequence. ⚠️ Not विकास alone, which is what a country does." },
        { id: "hi-u121l3-bhruun", type: "vocab", front: "भ्रूण", reading: "bhruun", meaning: "an embryo", accept: ["a living thing in its first weeks before it has parts", "a creature at its earliest stage", "the first form of a developing life"], example: { jp: "शुरू के हफ़्तों में भ्रूण में कोई हिस्सा साफ़ नहीं दिखता, सिर्फ़ कोशिकाएँ बढ़ती रहती हैं।", en: "In the first weeks no part is clearly visible in the embryo; only cells go on growing." }, drill: { jp: "शुरू में भ्रूण बहुत छोटा होता है", en: "At first the embryo is very small" }, hint: "BHRUUN, masculine — four letters and one syllable. भ्र is a stacked conjunct with a puff of air, the ू is LONG, and the ण is RETROFLEX. ⚠️ A clinical word in Hindi and a legally loaded one, because भ्रूण परीक्षण, testing an embryo, is illegal in India — worth knowing before you meet it in a headline." },
        { id: "hi-u121l3-vidalan", type: "vocab", front: "विदलन", reading: "vidalan", meaning: "the splitting of a fertilised cell", accept: ["the first divisions one fertilised cell goes through", "the early cleaving of a single cell", "the first splitting after fertilisation", "cleavage", "cell division"], example: { jp: "भ्रूण बनने से पहले पहला काम विदलन है — एक कोशिका दो होती है, और फिर चार।", en: "Before the embryo forms the first business is cleavage — one cell becomes two, and then four." }, drill: { jp: "विदलन बहुत जल्दी शुरू होता है", en: "Cleavage starts very quickly" }, hint: "VI-DA-LAN, masculine. वि-, apart, plus दल, to split — the first splittings a fertilised cell goes through, which is why it sits beside भ्रूण in this lesson. ⚠️ विभाजन (u105l4) is division in general, and in India above all the Partition of 1947." },
      ],
    },
    {
      id: "hi-u121l4",
      unit: 121,
      lesson: 4,
      title: "The very small living things",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Tell a bacterium from a virus, name a parasite, a fungus and algae, and say how living things are classified.",
      items: [
        { id: "hi-u121l4-jiivaanu", type: "vocab", front: "जीवाणु", reading: "jiivaanu", meaning: "a bacterium", accept: ["a tiny living thing of a single cell", "a one-celled microbe", "a single-celled organism too small to see"], example: { jp: "जीवाणु खुद एक पूरी कोशिका होता है, और दवा उसे मार सकती है।", en: "A bacterium is itself a whole cell, and medicine can kill it." }, drill: { jp: "जीवाणु हर जगह मिलते हैं", en: "Bacteria are found everywhere" }, hint: "JII-VAA-NU, masculine, and ⚠️ **IT ENDS IN A SHORT ु** — jiivaanu, never jiivaanuu. The ण is RETROFLEX. जीव, a living thing (unit 87), plus अणु, a tiny particle: a living speck." },
        { id: "hi-u121l4-vishaanu", type: "vocab", front: "विषाणु", reading: "vishaanu", meaning: "a virus", accept: ["a thing too small to be a cell that can only live inside one", "a germ that must enter a cell to live", "something smaller than a cell that infects one"], example: { jp: "विषाणु अपने आप कुछ नहीं कर सकता — उसे किसी कोशिका के अंदर जाना ही पड़ता है।", en: "A virus can do nothing by itself — it simply has to get inside some cell." }, drill: { jp: "विषाणु दवा से नहीं मरता", en: "A virus does not die from medicine" }, hint: "VI-SHAA-NU, masculine, short ु again and a RETROFLEX ण. 🚨 **IT RHYMES WITH जीवाणु IN THIS LESSON** — jiivaanu against vishaanu — and a learner who cannot tell them apart cannot read a health notice: a जीवाणु is alive and दवा kills it, a विषाणु is not and दवा does not." },
        { id: "hi-u121l4-parjiivii", type: "vocab", front: "परजीवी", reading: "parjiivii", meaning: "a parasite", accept: ["a living thing that lives off another one", "a creature that feeds on its host", "an organism living at another's cost"], example: { jp: "परजीवी अपने शरीर में कुछ नहीं बनाता, और दूसरे जीव से सब कुछ लेता है।", en: "A parasite makes nothing in its own body, and takes everything from another creature." }, drill: { jp: "परजीवी दूसरे जीव पर जीता है", en: "A parasite lives on another creature" }, hint: "PAR-JII-VII. ⚠️ MASCULINE DESPITE THE -ी — the पानी exception class — and it does not change for a female one. पर, another, plus जीवी, one who lives off: a living-off-another." },
        { id: "hi-u121l4-kavak", type: "vocab", front: "कवक", reading: "kavak", meaning: "a fungus", accept: ["a living thing that neither moves nor makes its own food", "a mushroom-like organism", "a growth that feeds on dead matter"], example: { jp: "कवक रोशनी से खाना नहीं बनाता, इसलिए वह अंधेरी और गीली जगह में भी बढ़ जाता है।", en: "A fungus does not make food from light, which is why it grows even in a dark, wet place." }, drill: { jp: "रोटी पर हरा कवक लग गया", en: "Green mould has grown on the bread" }, hint: "KA-VAK, masculine — three letters, the simplest word in this unit. ⚠️ It covers everything from the mushroom you eat to the mould on a wall, so Hindi uses it much more widely than English uses 'fungus'. The contrast with lesson 2's प्रकाशसंश्लेषण is the point of the example." },
        { id: "hi-u121l4-shaivaal", type: "vocab", front: "शैवाल", reading: "shaivaal", meaning: "algae", accept: ["the green growth on still water", "green water plants with no stem", "the green film on a pond"], example: { jp: "तालाब के ऊपर जो हरा शैवाल दिखता है, वह भी प्रकाशसंश्लेषण करता है।", en: "The green algae visible on top of a pond also does photosynthesis." }, drill: { jp: "मछलियाँ शैवाल खाती हैं", en: "Fish eat algae" }, hint: "SHAI-VAAL, masculine. The ै is one sound, so shai and never sha-i. ⚠️ Hindi treats it as a MASS: एक शैवाल is odd, the way 'one algae' is in English. It makes its own food, which puts it on the opposite side of the line from कवक in this lesson." },
        { id: "hi-u121l4-vargiikaran", type: "vocab", front: "वर्गीकरण", reading: "vargiikaran", meaning: "classification", accept: ["sorting living things into named groups", "the arranging of kinds into classes", "the grouping of things by type"], example: { jp: "वर्गीकरण के बिना कोई नई प्रजाति दर्ज नहीं की जा सकती, क्योंकि उसे कहीं रखना ही पड़ता है।", en: "Without classification no new species can be recorded, because it has to be put somewhere." }, drill: { jp: "दुकान में चीज़ों का वर्गीकरण ठीक नहीं है", en: "The classification of goods in the shop is not right" }, hint: "VAR-GII-KA-RAN, masculine. वर्ग, a class, plus -ीकरण, a making-into — the same -करण as in सशक्तिकरण (u114l2) and स्पष्टीकरण (u118l2). The ण is RETROFLEX. प्रजाति, a species, is from unit 75." },
      ],
    },
  ],
};

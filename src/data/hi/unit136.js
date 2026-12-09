// HI Unit 136 — हस्तशिल्प और बुनाई ("Handicraft and weaving") — B2
// ─────────────────────────────────────────────────────────────────────────────
// B2 BLOCK 3 (u124–u136) — **THE LAST UNIT OF THE BLOCK, OF THE B2 BAND AND OF
// HINDI AS SCAFFOLDED.** Conventions: unit1.js §1–§11, unit31.js §A1–§A8,
// unit61.js §B1–§B9, then unit124.js §C1–§C11 — this block's own record.
//
// 🚨 RETHEMED SLOT (scaffold: "Vocabulary 16 (B2)"). Theme ASSIGNED CENTRALLY and
// probed at **6 of 18 taken** against the real 2,328-card corpus, 2026-10-06
// (committed evidence: `scripts/qa/theme-holes.mjs` + `theme-holes-hi.txt`).
//
// MEASURED HOLE: u40 is a CLOTH unit — धागा, सिलाई, ऊन, रेशम, चमड़ा — and u60 a
// TOOLS-AND-MATERIALS unit (लोहा, लकड़ी, हथौड़ा, आरी, कील, ईंट); u34 gave
// कारीगर, u32 हुनर, u80 बुनना, u44 छपाई, u81 सजावट, u51 मूर्ति, u91 मूर्तिकला,
// u54 मिट्टी, u15 बर्तन, u35 सुई. So the corpus had thread, a tailor's stitching
// and a craftsman and **no loom, no spinning wheel, no spindle, no weave, no
// cotton plant, no jute, no khadi, no dyeing, no printing block, no embroidery,
// no zari, no carving, no chisel, no potter's wheel and no mould.**
//
// 🚨🚨 FOUR REFUSALS, AND THREE OF THEM ARE THE MOST MECHANICALLY INTERESTING IN
// THE WHOLE BLOCK — every one passed `front-taken.mjs`:
//   • **सूत ("yarn") WAS REFUSED** — सूट@u40 (a suit) reads `suut` and §1b merges
//     the RETROFLEX ट with the DENTAL त in every word reading. §1b's escape hatch
//     says the RETROFLEX member doubles, but सूट is an A2 file this block may not
//     touch, so the candidate was dropped. **सूती (l2) is carded instead**, and it
//     reads `suutii`, which collides with nothing.
//   • **कातना ("to spin") WAS REFUSED** — काटना@u26 reads `kaatnaa`, the same
//     shape, and the same reasoning applies. **बुनावट (l2) took the slot.**
//   • **बुनकर ("a weaver") WAS REFUSED, AND NO PROBE IN THE REPO WOULD HAVE SEEN
//     IT.** बुनकर is also the CONJUNCTIVE PARTICIPLE of बुनना, to weave
//     (unit 80) — "having woven" — so it is already a generated form of a taught
//     verb, the same class as छापा / छापना that cost u130 a card. `scope-hi`
//     dates a generated form to its VERB's unit, so carding बुनकर at u136 would
//     have re-dated the string and could have put earlier sentences out of
//     scope. **जुलाहा (l1) is carded instead** — the traditional word, and no
//     verb's form. ⚠️ The sweep that finds this class is
//     `node scripts/tmp/b3-inflcheck.mjs`; run it on any -कर, -ता, -ा or -ी
//     candidate before writing the card.
//   • **हथकरघा ("a handloom") WAS REFUSED** — करघा is carded in the same lesson,
//     and हथकरघा is हथ + करघा with a **mātrā** before it, so `findWholeWord`
//     matches the shorter card inside the longer one: the स्नातक /
//     स्नातकोत्तर shape u97 refused. Say हथकरघा anyway; it just cannot be a card.
//   • **दस्तकारी and शिल्प WERE REFUSED** on glosses: दस्तकारी would gloss to
//     handicraft, which हस्तशिल्प (l1) owns, and शिल्प is a STRING INSIDE both
//     हस्तशिल्प and शिल्पकार.
//
// ⚠️ THREE OF THIS UNIT'S FRONTS ARE -आई ACTION NOUNS AND NONE IS AN INFLECTION:
// बुनाई, रंगाई and कढ़ाई — the same sanctioned pattern as जुताई and मड़ाई
// (u124), उतराई (u127), भरपाई (u135) and the course's own कटाई@u81, सिलाई@u40
// and सिंचाई@u75. A noun built from a verb is a second lexeme; a FORM of that
// verb is not. That is the line, and it is why बुनाई ships and बुनकर does not.
//
// ⚠️ GENDER: FEMININE — तकली, बुनावट (consonant-final and unmarked), रुई, खादी,
// रंगाई, कढ़ाई, ज़री, नक्काशी, छेनी, बुनाई, कपास (consonant-final and unmarked).
// MASCULINE — हस्तशिल्प, शिल्पकार, जुलाहा (-आ), कुम्हार, करघा, चरखा, जूट, ठप्पा,
// चाक, साँचा. सूती, हुनरमंद and परंपरागत are ADJECTIVES; सूती does NOT change
// for gender although it ends in -ी.
// FREE: गाँधी
export const HI_UNIT136 = {
  id: "hi-u136",
  lang: "hi",
  title: "हस्तशिल्प और बुनाई",
  order: 136,
  stage: "b2",
  lessons: [
    {
      id: "hi-u136l1",
      unit: 136,
      lesson: 1,
      title: "The craft and the craftsman",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Name handicraft and the people who live by it — a craft master, a weaver, a potter — and say that a skill is handed down by tradition.",
      items: [
        { id: "hi-u136l1-hastashilp", type: "vocab", front: "हस्तशिल्प", reading: "hastashilp", meaning: "handicraft", accept: ["things made by hand rather than by machine", "craft work done by hand", "hand-made ware"], example: { jp: "इस राज्य का हस्तशिल्प विदेश तक जाता है।", en: "This state's handicraft goes as far as abroad." }, drill: { jp: "मेले में हस्तशिल्प की कई दुकानें थीं", en: "There were many handicraft stalls at the fair" }, hint: "HAS-TA-SHILP, masculine, consonant-final: दो तरह का हस्तशिल्प. स्त is a stacked conjunct with a DENTAL त (unit 6) and ल्प closes the word on two consonants. हस्त, a hand, plus शिल्प, craft — and शिल्प also opens शिल्पकार, the next word." },
        { id: "hi-u136l1-shilpkaar", type: "vocab", front: "शिल्पकार", reading: "shilpkaar", meaning: "a master of a hand craft", accept: ["one who makes craft objects by hand as a trade", "a master of handwork", "a maker of handmade things", "craftsman", "artisan"], example: { jp: "गाँव के शिल्पकार अब मशीन से हार जाते हैं।", en: "The village's craft masters now lose out to the machine." }, drill: { jp: "शिल्पकार ने पत्थर से सुंदर मूर्ति बनाई", en: "The craftsman made a beautiful statue out of stone" }, hint: "SHILP-KAAR, masculine and FIXED for a woman. शिल्प, craft, plus -कार, a doer — the same -कार as लेखाकार (unit 96). ⚠️ Not कारीगर (unit 34), a craftsman who may work for a factory: a शिल्पकार makes the object himself." },
        { id: "hi-u136l1-julaahaa", type: "vocab", front: "जुलाहा", reading: "julaahaa", meaning: "a weaver", accept: ["one whose trade is weaving cloth on a loom", "a cloth weaver", "the man who works a handloom"], example: { jp: "पहले हर गाँव में एक जुलाहा ज़रूर रहता था।", en: "Earlier every village had at least one weaver." }, drill: { jp: "वह जुलाहा दिन भर करघा चलाता है", en: "That weaver works the loom all day" }, hint: "JU-LAA-HAA, masculine and regular -ा, so the oblique and plural are जुलाहे — दो जुलाहे — and the ह is HEARD. You will also hear बुनकर for a weaver, spelled exactly like बुनकर, 'having woven', from बुनना (unit 80)." },
        { id: "hi-u136l1-kumhaar", type: "vocab", front: "कुम्हार", reading: "kumhaar", meaning: "a potter", accept: ["one who makes clay vessels for a living", "a maker of earthen pots", "the man who works clay on a wheel"], example: { jp: "कुम्हार मिट्टी से एक घंटे में दस बर्तन बना लेता है।", en: "A potter makes ten pots from clay in an hour." }, drill: { jp: "कुम्हार के बर्तन मेले में बिकते हैं", en: "The potter's pots are sold at the fair" }, hint: "KUM-HAAR, masculine and fixed for a woman. म्ह is म stacked under a halant with ह (unit 6) — you hear the m and then the breath: kum-haar. ⚠️ His two tools are both in l4: the चाक and the साँचा, and his material is मिट्टी (unit 54)." },
        { id: "hi-u136l1-hunarmand", type: "vocab", front: "हुनरमंद", reading: "hunarmand", meaning: "skilled with the hands", accept: ["having a real craft in the fingers", "deft with the hands", "skilled at handwork", "skilled", "skilful", "skillful"], example: { jp: "हुनरमंद आदमी को काम कहीं भी मिल जाता है।", en: "A man skilled with his hands finds work anywhere." }, drill: { jp: "मेरी माँ सिलाई में बहुत हुनरमंद हैं", en: "My mother is very skilled at sewing" }, hint: "HU-NAR-MAND — an ADJECTIVE, so no gender change: हुनरमंद आदमी, हुनरमंद औरत. Built on हुनर, a skill (unit 32), plus the Persian -मंद, having. ⚠️ Not कुशल (unit 125), which a job notice uses: हुनरमंद is said with admiration." },
        { id: "hi-u136l1-paramparaagat", type: "vocab", front: "परंपरागत", reading: "paramparaagat", meaning: "handed down by tradition", accept: ["done the way it has always been done", "traditional", "following the old way"], example: { jp: "यह परंपरागत काम पिता से बेटे तक आता है।", en: "This traditional work comes down from father to son." }, drill: { jp: "त्योहार पर सब परंपरागत कपड़े पहनते हैं", en: "Everyone wears traditional clothes at the festival" }, hint: "PA-RAM-PA-RAA-GAT — an ADJECTIVE, five syllables, no gender change. Built on परंपरा, a tradition (unit 38), plus -गत. The -गत ending means 'gone into', and it makes an adjective of any noun." },
      ],
    },
    {
      id: "hi-u136l2",
      unit: 136,
      lesson: 2,
      title: "Spinning and weaving",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Describe weaving on a loom, name the spinning wheel and the spindle, and say that a cloth is cotton and describe its weave.",
      items: [
        { id: "hi-u136l2-bunaaii", type: "vocab", front: "बुनाई", reading: "bunaaii", meaning: "weaving", accept: ["the making of cloth by crossing threads", "the weaving of cloth", "the work of a weaver"], example: { jp: "एक साड़ी की बुनाई में बीस दिन लग जाते हैं।", en: "The weaving of one sari takes twenty days." }, drill: { jp: "सर्दी में दादी ऊन की बुनाई करती हैं", en: "In winter Grandmother knits with wool" }, hint: "BU-NAA-II — ⚠️ FEMININE, and the double ii is TWO syllables: bu-naa-ii. From बुनना, to weave (unit 80): the -आई noun for the work itself, like सिलाई (unit 40) from सीना." },
        { id: "hi-u136l2-karghaa", type: "vocab", front: "करघा", reading: "karghaa", meaning: "a loom", accept: ["the frame cloth is woven on", "a weaving frame", "the machine a weaver works at"], example: { jp: "घर के अंदर रखा करघा अब भी चलता है।", en: "The loom kept inside the house still works." }, drill: { jp: "जुलाहा सुबह से करघा चला रहा है", en: "The weaver has been working the loom since morning" }, hint: "KAR-GHAA, masculine and regular -ा, so the oblique is करघे, and घ carries a puff of air. A handloom is हथकरघा, 'hand-loom'." },
        { id: "hi-u136l2-charkhaa", type: "vocab", front: "चरखा", reading: "charkhaa", meaning: "a spinning wheel", accept: ["the wheel that turns raw fibre into thread", "a spinning machine worked by hand", "the wheel used for spinning thread"], example: { jp: "चरखा गाँधी के बाद एक निशानी भी बन गया।", en: "After Gandhi the spinning wheel also became a symbol." }, drill: { jp: "गाँधी जी रोज़ चरखा चलाते थे", en: "Gandhi ji spun on the wheel every day" }, hint: "CHAR-KHAA, masculine and regular -ा, so the oblique is चरखे, and ख carries a puff of air. ⚠️ **IT IS IN THE INDIAN FLAG'S HISTORY AND IN EVERY SCHOOLBOOK**: you will meet the word about Gandhi before you meet it about cloth. Its output is खादी (l3)." },
        { id: "hi-u136l2-taklii", type: "vocab", front: "तकली", reading: "taklii", meaning: "a hand spindle", accept: ["the small stick a thread is twisted onto by hand", "a spindle", "the hand tool thread is spun on"], example: { jp: "तकली से काम धीरे होता है पर कहीं भी हो सकता है।", en: "Work with a hand spindle is slow but can be done anywhere." }, drill: { jp: "तकली बहुत पुरानी चीज़ है", en: "A hand spindle is a very old thing" }, hint: "TAK-LII — ⚠️ FEMININE, with a DENTAL त and ⚠️ **THE FINAL ी LONG**: tak-lii. ⚠️ The simplest machine in the unit, and worth holding against the चरखा: a तकली is one stick in the hand, a चरखा has a wheel — and both make the same thread." },
        { id: "hi-u136l2-suutii", type: "vocab", front: "सूती", reading: "suutii", meaning: "made of cotton", accept: ["woven from cotton thread", "of cotton", "made out of cotton"], example: { jp: "गरमी में सूती कपड़ा ही पहना जाता है।", en: "In the heat only cotton cloth is worn." }, drill: { jp: "सूती कपड़ा सस्ता होता है", en: "Cotton cloth is cheap" }, hint: "SUU-TII — an ADJECTIVE, and ⚠️ **IT DOES NOT CHANGE FOR GENDER ALTHOUGH IT ENDS IN -ी**: सूती कपड़ा, सूती साड़ी. Built on सूत, cotton yarn — with a DENTAL त, so not सूट, a suit (unit 40)." },
        { id: "hi-u136l2-bunaavat", type: "vocab", front: "बुनावट", reading: "bunaavat", meaning: "the weave of a cloth", accept: ["how tightly and in what pattern a cloth is woven", "the texture of a woven cloth", "the way the threads are set in a cloth", "weave", "texture"], example: { jp: "दोनों साड़ियों का रंग एक है पर बुनावट अलग।", en: "Both saris are the same colour but the weave is different." }, drill: { jp: "इस कपड़े की बुनावट बहुत घनी है", en: "The weave of this cloth is very dense" }, hint: "BU-NAA-VAT — ⚠️ FEMININE and consonant-final, so nothing in the shape says so: अच्छी बुनावट. The ट is RETROFLEX, written t. ⚠️ Not बुनाई: बुनाई is the WORK, बुनावट is the RESULT you can feel." },
      ],
    },
    {
      id: "hi-u136l3",
      unit: 136,
      lesson: 3,
      title: "Fibre and dye",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Name cotton wool, the cotton plant, jute and khadi, and talk about dyeing cloth and printing it with a block.",
      items: [
        { id: "hi-u136l3-ruii", type: "vocab", front: "रुई", reading: "ruii", meaning: "cotton wool", accept: ["the soft white fibre before it is spun", "raw cotton", "the cotton fluff before spinning"], example: { jp: "रुई से पहले धागा बनता है, फिर कपड़ा।", en: "From cotton wool thread is made first, then cloth." }, drill: { jp: "रुई बहुत हल्की होती है", en: "Cotton wool is very light" }, hint: "RU-II — ⚠️ FEMININE, and ⚠️ **TWO VOWELS AND ONE CONSONANT IN THREE LETTERS**: ru-ii, with the ु SHORT and the independent ई long. ⚠️ Not कपास, the next word: कपास is the PLANT in the field, रुई is what comes off it, and धागा (unit 40) is what रुई becomes." },
        { id: "hi-u136l3-kapaas", type: "vocab", front: "कपास", reading: "kapaas", meaning: "the cotton plant", accept: ["the crop cotton is picked from", "the cotton plant in the field", "the plant that bears cotton", "cotton"], example: { jp: "इस ज़िले में कपास की खेती सौ साल से होती है।", en: "Cotton has been farmed in this district for a hundred years." }, drill: { jp: "हमारे गाँव में कपास होती है", en: "Cotton grows in our village" }, hint: "KA-PAAS — ⚠️ FEMININE and consonant-final, so nothing in the shape says so: अच्छी कपास. ⚠️ **IT TIES THIS UNIT BACK TO unit 124**: कपास is a फ़सल, it needs बुआई and कटाई, and रुई, सूती and खादी all start in that field. ⚠️ Not रुई, the word before, which is the picked fibre." },
        { id: "hi-u136l3-juut", type: "vocab", front: "जूट", reading: "juut", meaning: "jute", accept: ["the coarse fibre sacks and mats are made from", "a rough plant fibre", "the fibre jute sacking is made of"], example: { jp: "जूट से बनी बोरी भारी वज़न उठा लेती है।", en: "A sack made of jute takes a heavy weight." }, drill: { jp: "हमारे गाँव में जूट की खेती होती है", en: "Jute is grown in our village" }, hint: "JUUT, masculine, ONE syllable, ⚠️ **THE ऊ LONG**, and the ट RETROFLEX, merged to t: juut. ⚠️ Read it against जूता, a shoe (unit 18) — a DENTAL त there and a retroflex ट here, so the two are not the same word with an ending. Its product is the बोरी of u127." },
        { id: "hi-u136l3-khaadii", type: "vocab", front: "खादी", reading: "khaadii", meaning: "hand-spun hand-woven cloth", accept: ["cloth made on a charkha and a handloom", "hand-spun and hand-woven cloth", "cloth spun and woven entirely by hand", "khadi", "khaddar", "homespun"], example: { jp: "खादी मशीन से नहीं बनती, इसलिए महँगी पड़ती है।", en: "Khadi is not made by machine, so it comes out expensive." }, drill: { jp: "नेता लोग अक्सर खादी का कुर्ता पहनते हैं", en: "Politicians often wear a khadi kurta" }, hint: "KHAA-DII — ⚠️ FEMININE, ख with a puff of air and a DENTAL द. ⚠️ Read it against खाद, fertiliser (unit 124) — two unrelated words. The word means the PROCESS: cloth spun and woven entirely by hand, the cloth of the freedom movement." },
        { id: "hi-u136l3-rangaaii", type: "vocab", front: "रंगाई", reading: "rangaaii", meaning: "dyeing", accept: ["putting colour into cloth", "the colouring of thread", "the work of giving cloth its colour"], example: { jp: "रंगाई के बाद कपड़ा दो दिन धूप में रखा जाता है।", en: "After the dyeing the cloth is kept in the sun for two days." }, drill: { jp: "रंगाई के बाद कपड़ा धूप में रखते हैं", en: "After dyeing the cloth is kept in the sun" }, hint: "RAN-GAA-II — ⚠️ FEMININE, the -आई family again, and the ं before ग is the matching velar nasal. From रँगना, to dye, which is built on रंग, colour (unit 16)." },
        { id: "hi-u136l3-thappaa", type: "vocab", front: "ठप्पा", reading: "thappaa", meaning: "a printing block", accept: ["the carved block pressed onto cloth to print a pattern", "a stamp", "a carved block for printing cloth"], example: { jp: "हर ठप्पा लकड़ी से हाथ से काटा जाता है।", en: "Every printing block is cut from wood by hand." }, drill: { jp: "अफ़सर ने कागज़ पर ठप्पा लगाया", en: "The officer stamped the paper" }, hint: "THAP-PAA, masculine and regular -ा, so the oblique is ठप्पे. It opens on the RETROFLEX ठ with a puff of air, and प्प is GEMINATION — you hear both p's. ⚠️ **TWO LIVE SENSES** — the craft block pressed onto cloth, and an office stamp, which is the sense you meet on a form. Related to छपाई (unit 44)." },
      ],
    },
    {
      id: "hi-u136l4",
      unit: 136,
      lesson: 4,
      title: "Needle, chisel and wheel",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Name embroidery, gold thread work and carving, and the chisel, potter's wheel and mould they are done with — the last lesson of the language.",
      items: [
        { id: "hi-u136l4-karhaaii", type: "vocab", front: "कढ़ाई", reading: "karhaaii", meaning: "embroidery", accept: ["pattern worked onto cloth with a needle and thread", "needlework pattern on cloth", "stitched decoration on cloth"], example: { jp: "इस साड़ी की कढ़ाई तीन औरतों ने मिलकर की।", en: "Three women did the embroidery of this sari together." }, drill: { jp: "दादी को कढ़ाई का बहुत शौक है", en: "Grandmother loves embroidery" }, hint: "KA-RHAA-II — ⚠️ FEMININE, the -आई family, and 🚨 **ढ़ IS THE ASPIRATED CURLED-BACK FLAP WRITTEN rh** (unit 4): ka-rhaa-ii, never ka-dhaa-ii. ⚠️ Read it against पढ़ाई, studying (unit 34), which has the same ढ़ — `parhaaii` and `karhaaii`. ⚠️ Not सिलाई (unit 40), which JOINS cloth: कढ़ाई decorates it." },
        { id: "hi-u136l4-zarii", type: "vocab", front: "ज़री", reading: "zarii", meaning: "gold thread work", accept: ["metal thread stitched into cloth", "gold-coloured thread work", "thread of gold worked into a fabric", "zari", "gold thread", "brocade"], example: { jp: "ज़री का काम शादी के कपड़ों पर ही होता है।", en: "Zari work is done only on wedding clothes." }, drill: { jp: "माँ ने ज़री वाली साड़ी पहनी", en: "Mother wore a sari with gold thread work" }, hint: "ZA-RII — ⚠️ FEMININE. ज़ is the z of unit 4, a nukta on ज — za-rii, never ja-rii, and that one dot is the whole word. ⚠️ Read it against ज़रा, a little (unit 30) — a spelling coincidence and nothing more. The frame is ज़री का काम." },
        { id: "hi-u136l4-nakkaashii", type: "vocab", front: "नक्काशी", reading: "nakkaashii", meaning: "carving", accept: ["pattern cut into wood with a tool", "carved decoration", "work cut into stone with a chisel"], example: { jp: "पुराने दरवाज़े की नक्काशी आज कोई नहीं बना सकता।", en: "Nobody today can make the carving of that old door." }, drill: { jp: "पुराने दरवाज़े की नक्काशी बहुत अच्छी है", en: "The carving of the old door is very fine" }, hint: "NAK-KAA-SHII — ⚠️ FEMININE. GEMINATION in क्क — you hear both k's. ⚠️ Not मूर्तिकला (unit 91), which makes a FIGURE: नक्काशी is pattern cut INTO a surface that stays a door or a pillar. Its tool is छेनी, the next word." },
        { id: "hi-u136l4-chhenii", type: "vocab", front: "छेनी", reading: "chhenii", meaning: "a chisel", accept: ["the steel blade struck with a hammer to cut stone", "a cutting tool driven by a hammer", "the tool a carver strikes"], example: { jp: "छेनी और हथौड़े से पत्थर पर नक्काशी होती है।", en: "Carving on stone is done with a chisel and a hammer." }, drill: { jp: "छेनी से पत्थर पर काम होता है", en: "Work on stone is done with a chisel" }, hint: "CHHE-NII — ⚠️ FEMININE. छ is an aspirated ch — a puff of air — so chhe and never che. ⚠️ **ITS PARTNER IS हथौड़ा, a hammer (unit 60)** — a carver strikes the छेनी with it." },
        { id: "hi-u136l4-chaak", type: "vocab", front: "चाक", reading: "chaak", meaning: "a potter's wheel", accept: ["the turning disc a pot is shaped on", "the wheel a potter works at", "the spinning disc clay is thrown on"], example: { jp: "चाक घूमता है और मिट्टी बर्तन बन जाती है।", en: "The wheel turns and the clay becomes a pot." }, drill: { jp: "कुम्हार दिन भर चाक पर काम करता है", en: "The potter works at the wheel all day" }, hint: "CHAAK, masculine, ONE syllable. ⚠️ Read it against चाकू, a knife (unit 36) — the same letters with a ू added, and an unrelated word. The कुम्हार of l1 is who turns it." },
        { id: "hi-u136l4-saanchaa", type: "vocab", front: "साँचा", reading: "saanchaa", meaning: "a mould", accept: ["the hollow form something soft is pressed into to take its shape", "a mould for casting", "the form a soft material is set in"], example: { jp: "एक साँचे से सौ बर्तन एक जैसे बनते हैं।", en: "From one mould a hundred identical pots are made." }, drill: { jp: "एक साँचा सौ बर्तन एक जैसे बनाता है", en: "One mould makes a hundred identical pots" }, hint: "SAAN-CHAA, masculine and regular -ा, so the oblique is साँचे — the form in the example. ⚠️ **THE ँ IS THE CHANDRABINDU ON A LONG आ** (unit 5), written n: saan-chaa. A साँचा is how one pair of hands makes a hundred of a thing." },
      ],
    },
  ],
};

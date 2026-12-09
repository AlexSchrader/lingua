// HI Unit 133 — रोशनी और रंग ("Light and colour") — B2
// ─────────────────────────────────────────────────────────────────────────────
// B2 BLOCK 3 (u124–u136). Conventions: unit1.js §1–§11, unit31.js §A1–§A8,
// unit61.js §B1–§B9, then unit124.js §C1–§C11 — this block's own record.
//
// 🚨 RETHEMED SLOT (scaffold: "Vocabulary 13 (B2)"). Theme ASSIGNED CENTRALLY at
// **2 of 18 taken** — and again the slot number understates it: this unit's own
// probe of 33 light-and-colour candidates found **12 already carded**. u56 is an
// everyday light-and-dark unit (रोशनी, चमक, अंधेरा, रंगीन, धुंधला); u16 is the
// basic colours (रंग, फीका, नारंगी, भूरा, गुलाबी, plus लाल, नीला, हरा, पीला,
// काला, सफ़ेद); u54 छाया; u95 पारदर्शी; u87 दूरबीन; u40 चश्मा; u60 चाँदी.
//
// 🚨 **THIS UNIT OWNS THE OPTICS, u56 OWNS THE EVERYDAY LIGHT, u16 OWNS THE BASIC
// COLOURS.** That is the whole shape of the file, and it is why प्रकाश is glossed
// as physics and उजाला as a place being lit — rather than as "light", which
// लाइट@u9 and जलाना@u31 already own as a string.
//
// ⚠️ CROSS-BLOCK: **u126 owns the SOURCE** (सौर, पवन, विद्युत, भाप, टरबाइन) and
// **block 2's u122 owns the REACTION** (अभिक्रिया, उत्प्रेरक, विलयन). Neither set
// appears here. This unit takes LIGHT, which is why u126's बल्ब is an object.
//
// ⚠️ THREE REFUSALS:
//   • **धुँधला WAS REFUSED** — धुंधला@u56 is the same lexeme with ं for ँ
//     (unit124.js §C3). The fold caught it; `front-taken.mjs` passed it, because
//     it compares strings. मटमैला (l4) carries the dull end of the scale instead.
//   • **पराबैंगनी ("ultraviolet") WAS REFUSED.** बैंगनी is carded in the same
//     lesson, and पराबैंगनी is परा + बैंगनी with a **mātrā** before it, so
//     `findWholeWord` matches the shorter card inside the longer one — the shape
//     u97 refused for स्नातक / स्नातकोत्तर. छटा took the slot.
//   • **धुंध ("mist") WAS REFUSED** on judgement, not mechanics: it and धुंधला@u56
//     are one root, and कोहरा@u54 already carries the weather sense.
//
// ⚠️ GENDER: FEMININE — किरण (consonant-final and unmarked), तीव्रता (-ता, like
// every such abstract), चकाचौंध (consonant-final), आभा, तरंग (consonant-final),
// छटा. MASCULINE — प्रकाश, उजाला, लेंस, दर्पण, अपवर्तन, परावर्तन, प्रतिबिंब,
// प्रिज़्म, वर्णक्रम, इंद्रधनुष, प्रकीर्णन, आवर्धन. सूक्ष्मदर्शी is MASCULINE
// despite the -ी. बैंगनी, चमकीला, स्लेटी, मटमैला and सुनहरा are ADJECTIVES —
// ⚠️ **and बैंगनी and स्लेटी do NOT change for gender although they end in -ी**,
// while चमकीला, मटमैला and सुनहरा DO: चमकीली, मटमैली, सुनहरी.
export const HI_UNIT133 = {
  id: "hi-u133",
  lang: "hi",
  title: "रोशनी और रंग",
  order: 133,
  stage: "b2",
  lessons: [
    {
      id: "hi-u133l1",
      unit: 133,
      lesson: 1,
      title: "Light itself",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Talk about light as a thing that can be measured — a ray, how strongly a place is lit, glare, and the glow around something.",
      items: [
        { id: "hi-u133l1-prakaash", type: "vocab", front: "प्रकाश", reading: "prakaash", meaning: "light as physics studies it", accept: ["light as a thing that travels and can be measured", "light in the physical sense", "the radiation the eye sees by", "light"], example: { jp: "प्रकाश सीधी रेखा में चलता है, यही पहला नियम है।", en: "Light travels in a straight line — that is the first rule." }, drill: { jp: "प्रकाश बहुत तेज़ चलता है", en: "Light travels very fast" }, hint: "PRA-KAASH, masculine. प्र is a stacked conjunct, so the word opens on two consonants together. ⚠️ **THE TEXTBOOK WORD FOR LIGHT**: लाइट (unit 9) is the lamp, रोशनी (unit 56) is brightness, and प्रकाश is light as physics studies it." },
        { id: "hi-u133l1-kiran", type: "vocab", front: "किरण", reading: "kiran", meaning: "a ray", accept: ["one thin line of light", "a beam of light", "a narrow shaft of light"], example: { jp: "सुबह की पहली किरण खिड़की से अंदर आई।", en: "The morning's first ray came in through the window." }, drill: { jp: "बादलों के बीच से एक किरण निकली", en: "A ray broke through the clouds" }, hint: "KI-RAN — ⚠️ FEMININE and consonant-final, so nothing in the shape says so: पहली किरण, किरण आई. ⚠️ THE ि IS SHORT, and the final ण is the RETROFLEX n, merged to n in the reading. ⚠️ Also a common given name, which is why the example makes the sense plain." },
        { id: "hi-u133l1-ujaalaa", type: "vocab", front: "उजाला", reading: "ujaalaa", meaning: "light filling a place", accept: ["a place being lit rather than dark", "brightness in a room", "the lit state of a place", "light", "daylight", "brightness"], example: { jp: "बल्ब जलते ही पूरे कमरे में उजाला हो गया।", en: "The moment the bulb came on there was light all over the room." }, drill: { jp: "सुबह पाँच बजे उजाला हो जाता है", en: "It gets light by five in the morning" }, hint: "U-JAA-LAA, masculine and regular -ा, so the oblique is उजाले. ⚠️ **THE EXACT OPPOSITE OF अंधेरा (unit 56), AND IT WORKS THE SAME WAY** — used as a NOUN where English uses an adjective: उजाला हो गया, 'light happened', for 'it got light'. रोशनी (unit 56) is brightness as a quality; उजाला is light filling a place." },
        { id: "hi-u133l1-tiivrataa", type: "vocab", front: "तीव्रता", reading: "tiivrataa", meaning: "intensity", accept: ["how strong something is measured", "strength of a thing as a quantity", "the measured force of something"], example: { jp: "दूर जाने पर प्रकाश की तीव्रता कम हो जाती है।", en: "On going further away the intensity of the light goes down." }, drill: { jp: "प्रकाश की तीव्रता दूर जाकर कम होती है", en: "The intensity of light falls with distance" }, hint: "TIIV-RA-TAA — ⚠️ FEMININE, like every -ता abstract. व्र is व with र stacked under it (unit 6), so the first syllable closes on two consonants: tiiv-ra. Built on तीव्र, intense. ⚠️ Works for sound and for an earthquake too, not only light." },
        { id: "hi-u133l1-chakaachaundh", type: "vocab", front: "चकाचौंध", reading: "chakaachaundh", meaning: "glare", accept: ["light so strong the eye cannot look at it", "dazzle", "blinding brightness"], example: { jp: "सामने से आती गाड़ी की चकाचौंध में कुछ नहीं दिखा।", en: "In the glare of the oncoming vehicle nothing was visible." }, drill: { jp: "शहर की चकाचौंध ने उसे बदल दिया", en: "The dazzle of the city changed him" }, hint: "CHA-KAA-CHAUNDH — ⚠️ FEMININE and consonant-final. 🚨 **THE DIPHTHONG औ WITH A ं ON IT**, then ध with a puff of air: chaundh. A reduplicating word — चका-चौंध — the same sound-doubling as चकमक. ⚠️ Not चमक (unit 56), which is pleasant: चकाचौंध hurts." },
        { id: "hi-u133l1-aabhaa", type: "vocab", front: "आभा", reading: "aabhaa", meaning: "a halo of light around a thing", accept: ["a soft glow a thing seems to give off", "a radiance about something", "a faint light round a thing", "halo", "glow", "radiance"], example: { jp: "दीये के चारों तरफ़ एक हल्की आभा दिखती थी।", en: "A faint halo could be seen all round the lamp." }, drill: { jp: "बादलों के पीछे चाँद की आभा दिखी", en: "The moon's glow showed behind the clouds" }, hint: "AA-BHAA — ⚠️ FEMININE and -आ, which for once agrees with the rule. It opens on the independent long आ (unit 1) and भ carries a puff of air. ⚠️ Not रोशनी (unit 56): an आभा is the soft halo round a thing. Used figuratively too, of a person's presence." },
      ],
    },
    {
      id: "hi-u133l2",
      unit: 133,
      lesson: 2,
      title: "Bending and bouncing",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Explain what a lens, a mirror and a prism do — refraction, reflection, and the image that comes back.",
      items: [
        { id: "hi-u133l2-lens", type: "vocab", front: "लेंस", reading: "lens", meaning: "a lens", accept: ["a curved piece of glass that bends light", "a shaped glass that focuses light", "a glass worked to bend the light through it"], example: { jp: "मोटे लेंस से प्रकाश का रास्ता ज़्यादा बदलता है।", en: "A thick lens changes the path of light more." }, drill: { jp: "मेरे चश्मे का लेंस टूट गया", en: "The lens of my glasses broke" }, hint: "LENS, masculine, ONE syllable, and it closes on two consonants: न्स, with the ं written as the nasal before स. A loanword from English lens. It is what a चश्मा (unit 40), a दूरबीन (unit 87) and a सूक्ष्मदर्शी (l4) are all built out of." },
        { id: "hi-u133l2-darpan", type: "vocab", front: "दर्पण", reading: "darpan", meaning: "a mirror", accept: ["a polished surface that throws back an image", "a looking-glass", "a glass that shows your own likeness"], example: { jp: "दर्पण में जो दिखता है वह प्रतिबिंब है, चीज़ नहीं।", en: "What is seen in a mirror is an image, not the thing." }, drill: { jp: "दर्पण दीवार पर लगा है", en: "The mirror is fixed on the wall" }, hint: "DAR-PAN, masculine. र्प writes the र as a hook over the प (unit 6), and the final ण is the RETROFLEX n. ⚠️ **THE FORMAL WORD**: in speech a mirror is usually शीशा, which also means glass. दर्पण is the word of a textbook and of a Hindi poem." },
        { id: "hi-u133l2-apavartan", type: "vocab", front: "अपवर्तन", reading: "apavartan", meaning: "refraction", accept: ["the bending of light as it goes from one thing into another", "the bending of a ray at a surface", "the turning of light as it changes medium"], example: { jp: "पानी में डाली लकड़ी टूटी दिखती है, यह अपवर्तन है।", en: "A piece of wood put in water looks broken — this is refraction." }, drill: { jp: "पानी में लकड़ी का अपवर्तन दिखता है", en: "The refraction of the wood shows in the water" }, hint: "A-PA-VAR-TAN, masculine. र्त writes the र as a hook over a DENTAL त (unit 6). अप- (away) plus वर्तन, turning. ⚠️ **READ IT AGAINST परावर्तन, THE NEXT WORD, BECAUSE THE PREFIX IS THE WHOLE DIFFERENCE:** अपवर्तन bends light THROUGH a thing, परावर्तन sends it BACK off one." },
        { id: "hi-u133l2-paraavartan", type: "vocab", front: "परावर्तन", reading: "paraavartan", meaning: "reflection", accept: ["light being thrown back off a surface", "the throwing back of a ray", "the bouncing of light off a surface"], example: { jp: "दर्पण से प्रकाश का परावर्तन होता है और वह वापस आ जाता है।", en: "Light is reflected off a mirror and comes back." }, drill: { jp: "परावर्तन हर चमकीली चीज़ से होता है", en: "Reflection happens off every shiny thing" }, hint: "PA-RAA-VAR-TAN, masculine. परा- (back) plus the same वर्तन as अपवर्तन. ⚠️ **THE PAIR अपवर्तन / परावर्तन IS THE HARDEST THING IN THIS UNIT TO KEEP APART, AND THE SECOND LETTER DOES IT** — अपवर्तन bends, परावर्तन returns." },
        { id: "hi-u133l2-pratibimb", type: "vocab", front: "प्रतिबिंब", reading: "pratibimb", meaning: "an image formed in a mirror", accept: ["what a reflecting surface shows", "a reflected likeness", "the picture a mirror shows", "mirror image", "image"], example: { jp: "पानी में पेड़ का प्रतिबिंब नीचे की तरफ़ दिखता है।", en: "A tree's image in water appears pointing downwards." }, drill: { jp: "झील में पहाड़ों का प्रतिबिंब साफ़ था", en: "The mountains' reflection was clear in the lake" }, hint: "PRA-TI-BIMB, masculine, and ⚠️ THE ि IS SHORT: pra-ti. The ं before ब is the matching labial nasal, so the word closes on -mb. प्रति- (towards) plus बिंब, a disc. ⚠️ Not तस्वीर (unit 38): a प्रतिबिंब only exists while the thing is in front of the mirror." },
        { id: "hi-u133l2-prizm", type: "vocab", front: "प्रिज़्म", reading: "prizm", meaning: "a prism", accept: ["the glass wedge that opens light into its colours", "a triangular block of glass that splits light", "the glass that breaks light into a band"], example: { jp: "प्रिज़्म से गुज़रते ही सफ़ेद प्रकाश के सब रंग अलग हो जाते हैं।", en: "As soon as it passes through a prism, all the colours of white light come apart." }, drill: { jp: "बच्चों ने कक्षा में प्रिज़्म से प्रयोग किया", en: "The children did an experiment with a prism in class" }, hint: "PRIZM, masculine, ONE syllable, and ⚠️ **THREE HARD THINGS IN FIVE LETTERS**: प्र opens it on two consonants, ज़ is the z of unit 4, and ज़्म closes it on two more — pri-zm, with no vowel at the end. ⚠️ It is what makes the वर्णक्रम of the next lesson visible." },
      ],
    },
    {
      id: "hi-u133l3",
      unit: 133,
      lesson: 3,
      title: "The spectrum",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Name the spectrum, the rainbow and a wave, explain why the sky is blue, and name violet and a play of colour.",
      items: [
        { id: "hi-u133l3-varnakram", type: "vocab", front: "वर्णक्रम", reading: "varnakram", meaning: "a spectrum", accept: ["the band of colours light comes apart into", "the colour band of split light", "the range of colours in light"], example: { jp: "प्रिज़्म के पीछे पूरा वर्णक्रम दीवार पर दिखा।", en: "Behind the prism the whole spectrum showed on the wall." }, drill: { jp: "हर रंग वर्णक्रम में अपनी जगह पर है", en: "Every colour has its own place in the spectrum" }, hint: "VAR-NA-KRAM, masculine. वर्ण, a letter or a colour, plus क्रम, an order — and क्र is a stacked conjunct (unit 6). ⚠️ **वर्ण IS THE SAME WORD AS IN वर्णमाला, the alphabet** — one word for a letter and for a colour, and here it is the colours, in order." },
        { id: "hi-u133l3-indradhanush", type: "vocab", front: "इंद्रधनुष", reading: "indradhanush", meaning: "a rainbow", accept: ["the coloured arc after rain", "the bow of colours in the sky", "the arch of colour seen after a shower"], example: { jp: "बारिश रुकने के बाद आसमान में इंद्रधनुष दिखा।", en: "After the rain stopped a rainbow appeared in the sky." }, drill: { jp: "बच्चों ने इंद्रधनुष के सात रंग गिने", en: "The children counted the seven colours of the rainbow" }, hint: "IN-DRA-DHA-NUSH, masculine, four syllables, opening on the independent इ with a ं (unit 5). द्र is a stacked conjunct with a DENTAL द (unit 6). इंद्र, the rain god, plus धनुष, a bow — Indra's bow, which is the picture the word carries." },
        { id: "hi-u133l3-tarang", type: "vocab", front: "तरंग", reading: "tarang", meaning: "a wave in physics", accept: ["a travelling disturbance in physics", "the wave form light travels in", "a ripple carrying energy along", "wave", "waves"], example: { jp: "प्रकाश एक तरंग है और उसकी लंबाई रंग तय करती है।", en: "Light is a wave, and its length decides the colour." }, drill: { jp: "तरंग की लंबाई नापी जाती है", en: "The length of a wave is measured" }, hint: "TA-RANG — ⚠️ FEMININE and consonant-final: एक तरंग, लंबी तरंग. The ं before ग is the matching velar nasal. ⚠️ Not लहर (unit 33): a लहर is water you can see, a तरंग is what light and sound travel as. Also used of a mood." },
        { id: "hi-u133l3-prakiirnan", type: "vocab", front: "प्रकीर्णन", reading: "prakiirnan", meaning: "scattering of light", accept: ["light being thrown off in all directions by small particles", "the breaking up of a beam in all directions", "the spreading of light by fine particles", "scattering", "diffusion"], example: { jp: "आसमान नीला इसलिए है कि हवा में प्रकीर्णन होता है।", en: "The sky is blue because there is scattering in the air." }, drill: { jp: "हवा में प्रकीर्णन से आसमान नीला दिखता है", en: "Scattering in the air makes the sky look blue" }, hint: "PRA-KIIR-NAN, masculine. प्र opens it on two consonants, र्ण writes the र as a hook over the RETROFLEX ण, and the final ण is retroflex too — ⚠️ **TWO RETROFLEX n's IN ONE WORD**, both written n in the reading. It answers the question every child asks: why is the sky blue?" },
        { id: "hi-u133l3-baingnii", type: "vocab", front: "बैंगनी", reading: "baingnii", meaning: "violet", accept: ["the colour at the far end of the spectrum", "a purple-blue colour", "the deepest colour of the rainbow"], example: { jp: "वर्णक्रम के एक सिरे पर लाल है और दूसरे पर बैंगनी।", en: "At one end of the spectrum is red and at the other violet." }, drill: { jp: "उसने बैंगनी रंग का दुपट्टा लिया", en: "She bought a violet scarf" }, hint: "BAING-NII — an ADJECTIVE, and ⚠️ **IT DOES NOT CHANGE FOR GENDER ALTHOUGH IT ENDS IN -ी**: बैंगनी रंग, बैंगनी साड़ी. The ऐ is ONE vowel with a ं on it (unit 5). From बैंगन, the aubergine — the same naming habit as नारंगी from नारंगी the orange (unit 16). Ultraviolet is पराबैंगनी, 'beyond violet'." },
        { id: "hi-u133l3-chhataa", type: "vocab", front: "छटा", reading: "chhataa", meaning: "a play of colour", accept: ["a spread of shades seen together", "a splendour of colour", "a flush of colours together", "splendour", "splendor", "shades"], example: { jp: "शाम के आसमान की छटा हर दिन अलग होती है।", en: "The evening sky's play of colour is different every day." }, drill: { jp: "बारिश के बाद पहाड़ों की छटा देखो", en: "Look at the colours on the hills after the rain" }, hint: "CHHA-TAA — ⚠️ FEMININE and -आ, against the rule. छ is an aspirated ch — a puff of air — and the ट is RETROFLEX, merged to t. ⚠️ **READ IT AGAINST छत, a roof (unit 2), AND छाता, an umbrella** — three words, one छ, and the vowel lengths are what keep them apart: chhat, chhaataa, chhataa." },
      ],
    },
    {
      id: "hi-u133l4",
      unit: 133,
      lesson: 4,
      title: "Seeing more, seeing less",
      cefr: "B2",
      dominantMode: "produce",
      canDo: "Use a microscope and talk about magnification, and describe something as shiny, slate grey, muddy or golden.",
      items: [
        { id: "hi-u133l4-suukshmadarshii", type: "vocab", front: "सूक्ष्मदर्शी", reading: "suukshmadarshii", meaning: "a microscope", accept: ["the instrument that makes very small things visible", "a glass for seeing tiny things", "the instrument that magnifies the very small"], example: { jp: "सूक्ष्मदर्शी के बिना यह कीट दिखता ही नहीं।", en: "Without a microscope this insect is simply not visible." }, drill: { jp: "डॉक्टर ने सूक्ष्मदर्शी से खून की जाँच की", en: "The doctor examined the blood under a microscope" }, hint: "SUUKSH-MA-DAR-SHII — ⚠️ **MASCULINE DESPITE THE -ी**: बड़ा सूक्ष्मदर्शी. सूक्ष्म, very fine, plus दर्शी, seeing. 🚨 **क्ष्म IS A THREE-PIECE STACK** — क्ष (unit 6, read ksha) with म under it — and the ऊ before it is LONG: suuksh-ma. ⚠️ Its partner is दूरबीन (unit 87), which does the opposite end." },
        { id: "hi-u133l4-aavardhan", type: "vocab", front: "आवर्धन", reading: "aavardhan", meaning: "magnification", accept: ["how many times bigger a lens makes a thing look", "the enlarging power of a lens", "how much a lens enlarges"], example: { jp: "इस लेंस का आवर्धन सौ गुना है।", en: "This lens's magnification is a hundred times." }, drill: { jp: "आवर्धन बहुत कम है", en: "The magnification is very low" }, hint: "AA-VAR-DHAN, masculine, opening on the independent long आ. र्ध writes the र as a hook over a DENTAL ध, which carries a puff of air (unit 6). ⚠️ Read it against अपवर्तन and परावर्तन (l2) — three words in one unit built on -वर्/-वर्ध, and only the first letters tell them apart. गुना is unit 45's." },
        { id: "hi-u133l4-chamkiilaa", type: "vocab", front: "चमकीला", reading: "chamkiilaa", meaning: "shiny", accept: ["that throws light back brightly", "bright and glossy", "catching the light"], example: { jp: "चमकीला कागज़ प्रकाश को सीधे आँख में भेज देता है।", en: "Shiny paper sends light straight into the eye." }, drill: { jp: "बच्चे को चमकीला खिलौना बहुत पसंद आया", en: "The child really liked the shiny toy" }, hint: "CHAM-KII-LAA — an ADJECTIVE that DOES change for gender: चमकीला कागज़, चमकीली साड़ी. Built on चमक, a gleam (unit 56), plus -ईला: full of gleam." },
        { id: "hi-u133l4-sletii", type: "vocab", front: "स्लेटी", reading: "sletii", meaning: "slate grey", accept: ["the grey of a writing slate", "a dull grey colour", "grey like stone"], example: { jp: "बारिश से पहले आसमान स्लेटी हो जाता है।", en: "Before rain the sky turns slate grey." }, drill: { jp: "उसकी कमीज़ स्लेटी है", en: "His shirt is slate grey" }, hint: "SLE-TII — an ADJECTIVE, and ⚠️ **IT DOES NOT CHANGE FOR GENDER ALTHOUGH IT ENDS IN -ी**, like बैंगनी (l3): स्लेटी रंग, स्लेटी साड़ी. स्ल is a stacked conjunct, so it opens on two consonants — sle, never sale. From स्लेट, the school slate, and the ट is RETROFLEX." },
        { id: "hi-u133l4-matmailaa", type: "vocab", front: "मटमैला", reading: "matmailaa", meaning: "dull and muddy in colour", accept: ["the colour of dirty water", "greyish brown and unclear", "a dirty dull shade", "muddy", "murky", "dull"], example: { jp: "बाढ़ के बाद नदी का पानी कई दिन मटमैला रहा।", en: "After the flood the river water stayed muddy for several days." }, drill: { jp: "बारिश में सड़क का पानी मटमैला हो गया", en: "In the rain the water on the road turned muddy" }, hint: "MAT-MAI-LAA — an ADJECTIVE that DOES change for gender: मटमैला पानी, मटमैली नदी. The ट is RETROFLEX and the ऐ is ONE vowel (unit 3). From मटमैल, the colour of clay. ⚠️ Not धुंधला (unit 56), which is blurred: मटमैला is muddy in colour." },
        { id: "hi-u133l4-sunahraa", type: "vocab", front: "सुनहरा", reading: "sunahraa", meaning: "golden in colour", accept: ["the colour of gold", "yellow with a shine on it", "gold-coloured"], example: { jp: "शाम की धूप में खेत का गेहूँ सुनहरा दिखता है।", en: "In the evening sun the field's wheat looks golden." }, drill: { jp: "सुबह का आसमान सुनहरा था", en: "The morning sky was golden" }, hint: "SU-NAH-RAA — an ADJECTIVE that DOES change for gender: सुनहरा रंग, सुनहरी किरण. The ह is HEARD. Built on सोना, gold, whose ओ SHORTENS to u when the word grows — su-nah-raa. ⚠️ Not चाँदी (unit 60), the metal: this is the COLOUR, which is why it describes गेहूँ (unit 124)." },
      ],
    },
  ],
};

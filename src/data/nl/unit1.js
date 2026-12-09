// NL Unit 1 — Klanken en letters ("Sounds and letters") — A1
// ─────────────────────────────────────────────────────────────────────────────
// First contact with Dutch. Latin-script languages collapse Strand A to ONE unit
// (BUILD-BRIEF-language-blueprint.md §1). Lessons 1–3 follow the ACCENT STANDARD
// (RUNBOOK §4): the language's special letters and letter-teams as `glyph` cards
// FIRST, then a minimal exemplar word or two. Lesson 4 is ordinary vocabulary that
// carries the sounds.
//
// STANDARD DUTCH AS WRITTEN AND SPOKEN IN THE NETHERLANDS. Belgian (Flemish)
// usage is real and official, but one corpus needs one norm. Where Flanders
// commonly says something different (gsm vs mobiel, goesting, ge/gij), say so in
// the `hint` — never as a second card. ONE exception: the B2 register unit u109
// ("Vlaams en Nederlands") cards Flemish words on purpose, glossed "(Flemish) …",
// so a B2 learner can understand Belgian speakers. Nowhere else.
//
// ─────────────────────────────────────────────────────────────────────────────
// AUTHORING CONVENTIONS FOR DUTCH — binding on ALL nl units, every block, every band.
// Settled by the block-1 seat (crew lead), 2026-12-08. Read this before your first card.
// ─────────────────────────────────────────────────────────────────────────────
//
// 1. NOUN FRONT = DEFINITE ARTICLE + NOUN: `de man`, `het huis`.
//    Dutch gender is learned as de vs het, and the indefinite `een` carries no
//    gender at all — so the definite article is the only marker worth carrying
//    (German-style, not Norwegian-style). The PLURAL goes in the hint, always:
//    "plural: huizen". Mass nouns and plural-only nouns keep their article too
//    (`het water`, `de hersenen`, `de ouders`). Never card the plural or the
//    indefinite form separately — one word, one mastery track.
//    DIMINUTIVES are always het (-je/-tje/-pje/-etje/-kje). A productive
//    diminutive of a taught noun (het huisje) is the SAME lexeme: mention it in a
//    hint, never card it. Only LEXICALISED diminutives are their own words and get
//    a card: het meisje (girl), het broodje (roll), het kopje (cup), het koekje
//    (biscuit), het zakje… The A2 coverage strand teaches the diminutive system.
//
// 2. VERB FRONT = BARE INFINITIVE: `werken`, `zijn`, `hebben`.
//    Dutch has no infinitive marker (te is not a citation form). Present-tense
//    and past forms appear in examples and hints — NEVER as cards (ik werk / jij
//    werkt / wij werken are one lexeme). Irregular forms go in the hint:
//    "ben, bent, is, zijn — past was/waren — perfect is geweest".
//    SEPARABLE VERBS (opstaan, opbellen, meenemen) are headworded as the
//    infinitive, and that has a DRILL consequence: in a main clause the verb splits
//    (ik sta op), so the front `opstaan` only appears as one word after a modal or
//    at the end of a subordinate clause. The drill must use that shape:
//    "Ik wil morgen vroeg opstaan". Do NOT use the te-infinitive (op te staan
//    splits it). The same holds for any verb+particle front.
//
// 3. ADJECTIVES ARE HEADWORDED IN THE BASE FORM: `groot`, `mooi`. The -e form
//    (een grote man, het grote huis) and the bare form before an indefinite het
//    noun (een groot huis) are taught in the hint and the examples, never as a card.
//    ⚠️ A drill must contain the BASE form as a whole word, so a predicative
//    drill is the safe shape: "Het huis is groot". "Een grote man" does NOT
//    contain "groot".
//
// 4. `reading` IS THE ASCII FOLD, [a-z]+, spaces and apostrophes removed:
//    de man → "deman" · het huis → "hethuis" · één → "een" · ruïne → "ruine"
//    · België → "belgie" · 's ochtends → "sochtends". `ij` is two letters and
//    stays "ij". A shared fold (één/een) is the documented fold class and only
//    warns; it is engine-handled.
//
// 5. WORD ORDER IS MODELLED FROM UNIT 2, NOT SAVED FOR A GRAMMAR UNIT.
//    • V2: the finite verb is second in a main clause. Anything fronted pushes the
//      subject behind the verb: "Morgen ga ik naar Utrecht", never "Morgen ik ga".
//    • Questions invert: "Woon jij in Amsterdam?" — and with jij/je the -t drops
//      when the verb comes first ("Werk jij hier?", not "Werkt jij").
//    • Infinitives and participles go to the END: "Ik wil koffie drinken",
//      "Ik heb koffie gedronken".
//    • Subordinate clauses (dat, omdat, als, of, wanneer) send the finite verb to
//      the end: "…omdat ik moe ben". From the unit that teaches the conjunction on.
//    • niet / geen: geen negates een-nouns and bare nouns ("Ik heb geen fiets"),
//      niet negates everything else and sits late in the clause.
//    The grammar units (u12–u14) then TEACH these as cards; the thematic units
//    model them from the start.
//
// 6. YOU: `jij` (informal, stressed), `u` (formal), `jullie` (plural).
//    The unstressed `je` is the same pronoun as jij — taught in the jij hint and
//    used freely in examples, NOT a separate card. Possessive `jouw` gets its own
//    card (unstressed je again in its hint). Every "you"-gloss carries a
//    discriminator: "you (informal)", "you (formal)", "you (plural)".
//    Dutch uses jij far more readily than German uses du: u for strangers who are
//    clearly older, officials, customers; jij with peers, colleagues, children.
//
// 7. GLOSSES ARE PROMPTS AND MUST BE UNIQUE ACROSS THE WHOLE LANGUAGE.
//    type:produce shows `meaning` and accepts one front, so two cards glossed
//    "nice" make one unanswerable. Give every near-synonym a discriminator in
//    parentheses: "nice (pleasant)" vs "nice (kind)". Check before you commit.
//    ⚠️ AND NO GLOSS MAY BE ITS OWN ANSWER. Dutch and English share hundreds of
//    words. A front with NO article that equals its English gloss (warm, blind,
//    in, is, wild, op?) is a FREE PASS: the produce card prompts "blind" and
//    accepts "blind". Dutch is unvoiced until Alex's new ElevenLabs account
//    exists, and the free-pass guard only reroutes when there is a clip, so
//    ship-gate check 1c FAILS on every such card. A parenthetical qualifier fixes
//    it — "warm (weather)", "in (inside)" — verified with produceIsFreePass.
//    Nouns are safe: "de hand" ← "hand" is not a free pass (the article differs).
//
// 8. EVERY VOCAB CARD MEETS TEACH-BAR.md — no exceptions, Dutch is held at 0 debt:
//    • `hint`: pronunciation where Dutch spelling misleads an English reader
//      (g = throat, ij/ei = "ay-ish", ui = no English equivalent, w ≈ v-ish,
//      v ≈ f-ish at the start of a word, final -en often said -e), PLUS one hook:
//      the plural, the de/het, the irregular forms, a cognate, a usage note.
//    • `accept`: at least 3 entries AND at least 3 DISTINCT answers after folding
//      (a/an/the/to are stripped, so "house"/"a house"/"the house" is ONE).
//    • `drill`: a SECOND sentence, 3–8 words, no internal punctuation, contains
//      the front verbatim as a whole word, and is NOT the example nor a clause
//      trimmed off it. Written in the same keystroke as the example.
//    • `example`: teaches; may be longer. Uses only words taught at or before this
//      unit (names and places are free: Sanne, Daan, Lotte, Bram, Emma, Joost,
//      Fleur, Noor, Ahmed, Amsterdam, Utrecht, Rotterdam, Nederland, België).
//    Self-check with the probe the crew lead hands you (nl-probe.mjs) — it runs
//    every one of these rules plus the ship-gate fails, for any unit range.
//
// 9. GLYPH CARDS (this unit, lessons 1–3 only). Dutch's keyboard targets:
//    the trema ë and ï (België, ideeën, ruïne, egoïst) and the letter-teams an
//    English reader mis-says: ij, ei, ui, eu, oe, ie, ou, au, g, ch, sch, aa/ee/oo/uu.
//    ⚠️ ONLY ONE accented e MAY BE A GLYPH. é, è and ë all fold to "e", and a
//    glyph's produce card prompts with its fold, so two of them give one prompt
//    two right answers — ship-gate 6c fails and the allowlist is closed to new
//    groups. ë is the one a Dutch writer actually needs (trema on every
//    vowel-clash plural: zeeën, ideeën, knieën); é lives in the hint of `één`.
//    A multigraph glyph (ij, ui…) has fold == front, so its produce card is a copy
//    task — listed in the hand-back as the runbook asks, not dodged.
//    Glyph ids are new and have NO audio yet; the typing card works today and
//    teach/listen/speak light up after the audio run.
//
// 10. NO COMPANION NAME. Dutch has no companion yet (src/data/companions.js), so
//     no card may address one. Use the names in rule 8.
// ─────────────────────────────────────────────────────────────────────────────
export const NL_UNIT1 = {
  id: "nl-u1",
  lang: "nl",
  title: "Klanken en letters",
  order: 1,
  stage: "a1",
  lessons: [
    {
      id: "nl-u1l1",
      unit: 1,
      lesson: 1,
      title: "ij, ei, ui and eu",
      cefr: "A1",
      dominantMode: "recognize",
      canDo: "Hear, say and type the letter-teams ij, ei, ui and eu, then say zijn and het huis with them.",
      items: [
        { id: "nl-u1l1-ij", type: "glyph", front: "ij", reading: "ij", meaning: null, example: null, hint: "Between the \"ay\" of English \"day\" and the \"eye\" of \"eye\" — start on a wide eh and glide to ee. zijn, mijn, wij. Typed as two letters, i + j, and at the start of a word BOTH are capitals: IJsland." },
        { id: "nl-u1l1-ei", type: "glyph", front: "ei", reading: "ei", meaning: null, example: null, hint: "Exactly the same sound as ij — only the spelling differs, and you learn which one a word takes with the word: het ei, klein, de trein. Dutch children call them \"lange ij\" and \"korte ei\"." },
        { id: "nl-u1l1-ui", type: "glyph", front: "ui", reading: "ui", meaning: null, example: null, hint: "English has no such sound. Say the \"ow\" of \"house\", but with rounded, pushed-out lips and the tongue forward. het huis, uit. Never \"oo-ee\"." },
        { id: "nl-u1l1-eu", type: "glyph", front: "eu", reading: "eu", meaning: null, example: null, hint: "Say a long \"ay\" and round your lips while you hold it — the vowel of French deux. leuk, de deur. Never the \"you\" of English \"Europe\"." },
        { id: "nl-u1l1-zijn", type: "vocab", front: "zijn", reading: "zijn", meaning: "to be (also: his)", example: { jp: "Ik ben Daan en het huis is oud.", en: "I am Daan and the house is old." }, accept: ["be", "am", "is", "are", "his"], drill: { jp: "Fleur en Bram zijn oud", en: "Fleur and Bram are old" }, hint: "ZAYN, with the ij of the glyph card. Irregular: ik ben, jij bent, hij is, wij zijn — past was/waren, perfect is geweest. The same word also means \"his\": zijn huis = his house." },
        { id: "nl-u1l1-huis", type: "vocab", front: "het huis", reading: "hethuis", meaning: "house", accept: ["home", "dwelling", "residence"], example: { jp: "Het huis is oud.", en: "The house is old." }, drill: { jp: "Ik zie het huis", en: "I see the house" }, hint: "HOWS with rounded lips — the ui of the glyph card, and the final s stays an s. A het-word; plural huizen (de huizen). Naar huis = home(wards)." },
      ],
    },
    {
      id: "nl-u1l2",
      unit: 1,
      lesson: 2,
      title: "oe, ie, ou and au",
      cefr: "A1",
      dominantMode: "recognize",
      canDo: "Hear, say and type oe, ie, ou and au without reading them as English, then say doen, zien and oud.",
      items: [
        { id: "nl-u1l2-oe", type: "glyph", front: "oe", reading: "oe", meaning: null, example: null, hint: "The \"oo\" of English \"food\" — never \"oh-ee\", never the oe of \"toe\". doen, goed, de broer." },
        { id: "nl-u1l2-ie", type: "glyph", front: "ie", reading: "ie", meaning: null, example: null, hint: "The \"ee\" of English \"see\" — never the \"eye\" of \"pie\". zien, wie, hier." },
        { id: "nl-u1l2-ou", type: "glyph", front: "ou", reading: "ou", meaning: null, example: null, hint: "The \"ow\" of English \"how\". oud, de vrouw, koud. Exactly the same sound as au." },
        { id: "nl-u1l2-au", type: "glyph", front: "au", reading: "au", meaning: null, example: null, hint: "Same sound as ou, the \"ow\" of \"how\": blauw, de auto. As with ij and ei, which spelling a word takes is learned with the word." },
        { id: "nl-u1l2-doen", type: "vocab", front: "doen", reading: "doen", meaning: "to do", accept: ["do", "perform", "carry out", "put (colloquial)"], example: { jp: "Goed, ik doe het.", en: "Fine, I'll do it." }, drill: { jp: "Sanne en Daan doen het goed", en: "Sanne and Daan are doing well" }, hint: "oe = OO: DOON, final -n often dropped: DOO-uh. Irregular: ik doe, jij doet, hij doet, wij doen — past deed/deden, perfect heeft gedaan. Het goed doen = to do well." },
        { id: "nl-u1l2-zien", type: "vocab", front: "zien", reading: "zien", meaning: "to see", accept: ["see", "notice", "spot", "catch sight of"], example: { jp: "Ik zie een huis.", en: "I see a house." }, drill: { jp: "Bram en Emma zien het huis", en: "Bram and Emma see the house" }, hint: "ie = EE: ZEEN, and the z buzzes. ik zie, jij ziet, hij ziet, wij zien — past zag/zagen, perfect heeft gezien. Tot ziens (goodbye) is built on it." },
        { id: "nl-u1l2-oud", type: "vocab", front: "oud", reading: "oud", meaning: "old", accept: ["aged", "elderly", "ancient"], example: { jp: "Het is een oud huis.", en: "It is an old house." }, drill: { jp: "Daan is oud", en: "Daan is old" }, hint: "OWT — ou = ow, final d = t. Before a de-word or a plural it takes -e: de oude stad, oude huizen; but een oud huis (een + het-word: no -e)." },
      ],
    },
    {
      id: "nl-u1l3",
      unit: 1,
      lesson: 3,
      title: "g, ch, sch and the trema",
      cefr: "A1",
      dominantMode: "recognize",
      canDo: "Make the Dutch throat sound for g and ch, read sch, type ë and ï, and say goed and lachen.",
      items: [
        { id: "nl-u1l3-g", type: "glyph", front: "g", reading: "g", meaning: null, example: null, hint: "Not the g of \"go\": a rasp at the back of the throat, the ch of Scottish \"loch\". goed, gaan, de gracht. In the south and in Flanders it is softer, but it is never a hard English g." },
        { id: "nl-u1l3-ch", type: "glyph", front: "ch", reading: "ch", meaning: null, example: null, hint: "The same throat rasp as g: lachen, acht, de gracht. Never the ch of \"chair\" — only loanwords like chocola say it as sh." },
        { id: "nl-u1l3-sch", type: "glyph", front: "sch", reading: "sch", meaning: null, example: null, hint: "An s followed by the throat rasp: S-KH. de school is S-KHOHL — not \"skool\", not \"shool\". At the END of a word -isch is just \"ees\": praktisch." },
        { id: "nl-u1l3-etrema", type: "glyph", front: "ë", reading: "e", meaning: null, example: null, hint: "The two dots (het trema) say: start a NEW syllable here. België = BEL-khee-uh, de ideeën = ee-DAY-uhn. The e keeps its sound — the dots only split it from the vowel before. On this card type ë itself.\nPhone: hold E, then tap ë\nUS-International keyboard (the usual one in the Netherlands): type \" then e" },
        { id: "nl-u1l3-itrema", type: "glyph", front: "ï", reading: "i", meaning: null, example: null, hint: "The same trema on an i: de ruïne = ruu-EE-nuh, de egoïst. Without the dots, ui would be read as the ui of huis. On this card type ï itself.\nPhone: hold I, then tap ï\nUS-International keyboard: type \" then i" },
        { id: "nl-u1l3-goed", type: "vocab", front: "goed", reading: "goed", meaning: "good", accept: ["well", "fine", "okay", "right"], example: { jp: "Ja, het is goed.", en: "Yes, that's fine." }, drill: { jp: "Het huis is goed", en: "The house is good" }, hint: "KHOOT — throaty g, oe = oo, final d = t. Both good AND well: het gaat goed = it's going well. -e form: een goede vriend." },
        { id: "nl-u1l3-lachen", type: "vocab", front: "lachen", reading: "lachen", meaning: "to laugh", accept: ["laugh", "chuckle", "giggle", "have a laugh"], example: { jp: "Ik lach en Sanne lacht.", en: "I laugh and Sanne laughs." }, drill: { jp: "Daan en Noor lachen", en: "Daan and Noor laugh" }, hint: "LAH-khuh — ch is the throat rasp, and the final -n is usually dropped. ik lach, jij lacht, hij lacht — past lachte, perfect heeft gelachen." },
      ],
    },
    {
      id: "nl-u1l4",
      unit: 1,
      lesson: 4,
      title: "Yes, no, I, and — and the three articles",
      cefr: "A1",
      dominantMode: "recall",
      canDo: "Say yes or no, say who you are, and put de, het or een in front of a noun.",
      items: [
        { id: "nl-u1l4-ja", type: "vocab", front: "ja", reading: "ja", meaning: "yes", accept: ["yeah", "yep", "sure"], example: { jp: "Ja, ik zie het.", en: "Yes, I see it." }, drill: { jp: "Ja ik ben Sanne", en: "Yes I am Sanne" }, hint: "YAH — Dutch j is always the y of \"yes\". Ja hoor = sure, of course; jawel = yes it is (contradicting a no)." },
        { id: "nl-u1l4-nee", type: "vocab", front: "nee", reading: "nee", meaning: "no", accept: ["nope", "nah", "no way"], example: { jp: "Nee, ik ben Fleur.", en: "No, I'm Fleur." }, drill: { jp: "Nee ik doe het", en: "No I'll do it" }, hint: "NAY, a long ee. Nee is an answer; to make a verb negative you need niet, which comes later. Formal and Flemish: neen." },
        { id: "nl-u1l4-ik", type: "vocab", front: "ik", reading: "ik", meaning: "I", accept: ["I (subject)", "I myself", "the speaker"], example: { jp: "Ik ben Noor en ik lach.", en: "I am Noor and I'm laughing." }, drill: { jp: "Ik zie een oud huis", en: "I see an old house" }, hint: "Short i as in \"sick\": IK. Only capitalised at the start of a sentence. Unstressed it can shrink to 'k: 'k zie het. Subject only — \"me\" is mij/me." },
        { id: "nl-u1l4-en", type: "vocab", front: "en", reading: "en", meaning: "and", accept: ["plus", "as well as", "along with"], example: { jp: "Sanne en ik lachen.", en: "Sanne and I are laughing." }, drill: { jp: "Joost en Fleur doen het", en: "Joost and Fleur are doing it" }, hint: "EN, the e of \"pen\". Joins words and whole sentences and changes no word order. En jij? = and you?" },
        { id: "nl-u1l4-de", type: "vocab", front: "de", reading: "de", meaning: "the (de-words)", accept: ["the", "definite article", "article"], example: { jp: "De huizen zijn oud.", en: "The houses are old." }, drill: { jp: "Ik zie de huizen", en: "I see the houses" }, hint: "DUH, a short schwa. The article of about two thirds of nouns AND of every plural: het huis, but de huizen. Which nouns take de is learned with the noun — every noun card shows it." },
        { id: "nl-u1l4-het", type: "vocab", front: "het", reading: "het", meaning: "the (het-words); it", accept: ["it", "the", "neuter article"], example: { jp: "Het is een huis.", en: "It is a house." }, drill: { jp: "Het is goed", en: "It is fine" }, hint: "UT — the h is light and the e is a schwa; often written 't. The article of het-words (about a third of nouns, and every word ending in -je) and also the word for \"it\": het is goed." },
        { id: "nl-u1l4-een", type: "vocab", front: "een", reading: "een", meaning: "a / an", accept: ["a", "an", "indefinite article"], example: { jp: "Sanne ziet een huis.", en: "Sanne sees a house." }, drill: { jp: "Daan ziet een oud huis", en: "Daan sees an old house" }, hint: "Unstressed: UN, a schwa — not \"een\" as spelled. One form for de- AND het-words: een huis, een stad. Said AYN and written één, it means \"one\" (unit 5)." },
      ],
    },
  ],
};

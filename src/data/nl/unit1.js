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
// the `hint` — never as a second card.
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
    { id: "nl-u1l1", title: "Lesson 1", locked: true },
    { id: "nl-u1l2", title: "Lesson 2", locked: true },
    { id: "nl-u1l3", title: "Lesson 3", locked: true },
    { id: "nl-u1l4", title: "Lesson 4", locked: true },
  ],
};

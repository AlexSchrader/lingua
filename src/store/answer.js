// Answer checking + normalization — one tested place so the session runner and
// cards never reinvent it.
import { SPEECH_TARGETS } from "../data/speechTargets.js";
import { speechTargetsFor, matchesSpeechTarget, normalizeSpeech } from "./speechTargets.js";

const MACRON = { "ō": "o", "ū": "u", "ā": "a", "ē": "e", "ī": "i" };

// Fold long-vowel length so macron and typed romaji forms converge:
// ohayō == ohayou == ohayoo, sayōnara == sayounara, sensei == sensē.
//
// This vowel-folding is a JAPANESE rōmaji concern and must NOT run for other
// languages — it would mangle legitimate vowel sequences (Spanish "leer"/"creer",
// French "voeen"). So it's gated by `lang`, and the default is NO language: a caller
// that omits it gets the universal folding only. The default used to be "ja", which
// meant "I forgot to pass the language" and "this is Japanese" were the same call —
// and the content validator, which omits it, was silently folding every language's
// readings by Japanese vowel rules.
//
// Latin-script languages (es/fr) fold the OTHER way: authored readings are plain
// [a-z] (the contract requires it), but learners type the real orthography —
// "Ça va", "s'il vous plaît", "sœur". So diacritics are stripped (NFD), ligatures
// expanded (œ→oe, æ→ae, ß→ss), and apostrophes/hyphens dropped, so the typed French
// converges on the ASCII reading ("cava", "silvousplait", "soeur").
export function normalizeReading(s = "", lang = null) {
  let out = String(s).trim().toLowerCase().replace(/\s+/g, "");
  if (lang === "ja") {
    out = out.replace(/[ōūāēī]/g, (c) => MACRON[c] || c);
    out = out
      .replace(/ou/g, "o")
      .replace(/oo/g, "o")
      .replace(/uu/g, "u")
      .replace(/ei/g, "e")
      .replace(/ee/g, "e")
      .replace(/aa/g, "a")
      .replace(/ii/g, "i");
  } else {
    out = out
      .replace(/œ/g, "oe")
      .replace(/æ/g, "ae")
      // ø is a LETTER, not an o with a diacritic, so NFD never decomposes it and the
      // combining-mark strip below cannot touch it. Without this the typed real word
      // fails while the ASCII misspelling passes: Norwegian readings are authored
      // "brod", so "Et brød" was rejected and "et brod" accepted. Folds to o, matching
      // how those readings are written (å needs nothing — NFD does decompose it).
      .replace(/ø/g, "o")
      // German ß is the same class of problem, found independently: also a letter,
      // also invisible to NFD. German readings are authored with ss ("diestrasse"),
      // so without this a learner typing the correct "Straße" was rejected while
      // "Strasse" passed. Two languages, one bug shape — worth expecting a third.
      .replace(/ß/g, "ss")
      // ⚠️ THE UMLAUTS ARE DELIBERATELY *NOT* FOLDED TO ae/oe/ue. German's standard
      // ASCII substitution is ae/oe/ue, exactly as ss stands in for ß, so doing it
      // here looks obviously right — and breaks the corpus. All 39 German items with
      // an umlaut author their reading with PLAIN a/o/u ("die Tür" → "dietur",
      // "schön" → "schon"), which is what NFD already produces. Folding to ae/oe/ue
      // makes every one of those readings stop matching its own card. Tried
      // 2026-09-13 and reverted; tests/unit/answer.test.mjs:74 pins it.
      // If the ae/oe/ue spelling should be ACCEPTED, it is an extra comparison in
      // the check functions, not a change to the canonical fold — and it must not
      // apply to glyph cards, where typing "ae" instead of finding ä on the keyboard
      // defeats the whole point of the accent standard.
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['’ʼ\-]/g, "");
  }
  return out;
}

// Meanings: lowercase, trim, collapse spaces, strip trailing punctuation. Unify
// apostrophe/quote variants to a straight ASCII ' first — phone keyboards insert a
// curly ’ (U+2019) by default, so "you’re welcome" must match the stored
// "you're welcome" instead of being marked "so close". (normalizeReading already
// drops apostrophes for the reading side; this is the meaning side's version.)
export function normalizeText(s = "") {
  return String(s)
    .trim()
    .toLowerCase()
    .replace(/[‘’ʼʹ′`´]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/[.!?。、！？]+$/u, "");
}

// When the front is a SINGLE character whose only distinguishing feature is its
// diacritic, the fold is not tolerance — it IS the answer, and folding it away
// means the card cannot be failed. Typing "e" was accepted for "é".
//
// That is not a near-miss to be generous about; it is the wrong character. The
// accent lesson exists so the learner finds the key on their own keyboard, and
// `fr/unit27.js` already said so in a comment: "the lesson titled 'The accents'
// cannot currently require one."
//
// DELIBERATELY NARROW. Ordinary words keep their tolerance — "cafe" still passes
// for "café", which is the right call for a learner without an accent keyboard,
// because there the accent is incidental to a word they know. The rule only bites
// when the entire front is one character that the fold would erase. Measured
// against the corpus: 3 items of 13,408 (fr-u6l2-a "à", pt-u1l1-e "é",
// pt-u12l3-a "à") — and all three are contrast cards (é "is" vs e "and";
// à "to" vs a "has") whose whole point the fold was erasing.
export function foldWouldEraseAnswer(item) {
  const front = String(item?.front ?? "");
  if (!front) return false;
  // THE FOLD IS ANOTHER TAUGHT WORD. Stamped by seedItems (src/data/index.js), so
  // it tracks the corpus instead of a list someone has to remember to update.
  // Accent tolerance is for a word there is no mistaking; hätte folding to hatte
  // is not a missing accent, it is the simple past, and the course teaches both.
  if (item?.foldCollides) return true;
  // A LETTER CARD IS ALWAYS STRICT, however many characters it carries. The
  // single-character limit let the two-letter letter cards through: the fold of
  // ão is "ao", so "type ao for ão" was accepted and the nasal - the entire
  // point of the card - went untested, which is the same defect as é/e one
  // character wider. Alex, 2026-09-16: "delete the type e for é ... anything like
  // that should be deleted, it should be wiped from existence."
  // A WORD stays lenient on purpose: there the accent is not the answer, the word
  // is, and typing pickiness is this app's #1 recorded friction.
  if (item?.type !== "glyph" && [...front].length !== 1) return false;
  // ✅ AND THIS IS WHERE "ALWAYS STRICT" ACTUALLY GETS IMPLEMENTED. Everything above
  // only let a glyph PAST the length check; the fold test below then decided it, and
  // for a script whose fold is the identity that test answers "be lenient". Measured
  // 2026-09-27 on the first non-Latin glyphs to ship: 29 of Russian's 33 letter cards
  // accepted the TRANSLITERATION -- typing "m" passed for м, "ih" for ы, and
  // "myagkiyznak" for ь -- while pt's á correctly rejected "a". The comment below
  // predicted this ("it re-opened the type e for é free pass for the first non-Latin
  // script to arrive") and the code still did not stop it, because a prediction in a
  // comment is not a guard. A letter card asks for a CHARACTER; its transliteration is
  // the prompt, so accepting the prompt back is a free mark and the card tests nothing.
  if (item?.type === "glyph") return true;
  // I narrowed this to Latin script on 2026-09-16 and it was wrong twice over.
  // The premise was false: the code-auditor measured the old and new predicates
  // across ALL 994 single-character fronts in the corpus and they agree on every
  // one. It never fired on kana - normalizeReading's `ja` branch does no NFD
  // strip, so は folds to は, not "ha". What actually demanded a Japanese IME
  // was TypeCard's raw `v.trim() === item.front`, fixed separately and standing on
  // its own. And the narrowing only bit in the FUTURE: /[A-Za-zÀ-ɏ]/ is false
  // for Vietnamese ạ, Greek ά, Cyrillic й and Devanagari nukta forms, all of
  // which fold to a bare base letter - so it re-opened the "type e for é" free
  // pass for the first non-Latin script to arrive, and Hindi and Mandarin are both
  // already in languages.js. A grading rule is not the place to guess.
  return normalizeReading(front, item?.lang) !== front.toLowerCase();
}

// A reading answer matches if the romaji folds equal, OR the raw kana (front)
// was typed. (Accept either kana or romaji.)
export function checkReading(input, item) {
  const raw = String(input).trim();
  if (raw && raw === item.front) return true;
  // The accent is the answer here — the fold below would accept the bare letter.
  // Case still folds: "É" is the same character, a capital is not a wrong answer.
  if (foldWouldEraseAnswer(item)) return raw.toLowerCase() === String(item.front).toLowerCase();
  return normalizeReading(input, item?.lang) === normalizeReading(item.reading, item?.lang);
}

// Meaning answers are lenient by design — pickiness here was the #1 typing friction.
// On top of normalizeText we drop a leading article ("a/an/the"), a leading "to "
// (verb glosses), and any parenthetical aside, so "a meal" / "to eat" / "well
// (healthy)" all reduce to their core word.
function normalizeMeaning(s = "") {
  return normalizeText(s)
    .replace(/\(.*?\)/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^(?:a|an|the)\s+/, "")
    .replace(/^to\s+/, "");
}

// Every distinct sense a word accepts — the canonical gloss AND accept[], each SPLIT
// on the separators authors pack multiple senses with ("rice/meal", "well, healthy",
// "come or go"). So a multi-sense word accepts ANY one of its senses without every
// split needing a hand-written accept[] entry. Deduped, first-seen order. Powers both
// the checker and the "also means" note shown after answering.
// The "Also means" line after a meaning answer: the item's other senses, leaving out
// what the learner typed and, unless they got it right, what the card printed as the
// answer. Without the second rule a "Show answer" (nothing typed) read
// "Answer: people · Also means: people, folk" — found by Doodle studying Spanish
// through StudyBot, 2026-11-22.
export function alsoMeans(item, typed, shownAnswer, right) {
  // The printed answer can itself be several senses ("rice; meal"): leave out each of them.
  const shown = right ? new Set() : new Set(meaningVariants({ meaning: shownAnswer }));
  return meaningVariants(item).filter((v) => !checkMeaning(typed ?? "", { meaning: v }) && !shown.has(v));
}

// "or" is the one separator that is usually NOT a list. "sooner or later", "more
// or less", "whether or not", "two or more", "dirty air or water" are each ONE
// answer; splitting them graded "later" correct for いずれ and "water" correct for
// a pollution card (teaching scan, 2026-12-08). So "or" splits only the plain
// "X or Y" shape — one word each side, neither a function word — which is how
// authors write two real senses ("come or go", "brother or sister", "a crash or
// a wreck"). "/", "," and ";" still always split.
const OR_FIXED = new Set([
  "more", "less", "sooner", "later", "whether", "not", "give", "take", "either", "neither",
  "one", "other", "else", "so", "rather", "even", "instead", "something", "somebody",
  "someone", "possibly", "alternatively", "true", "false", "up", "down", "if", "on", "off",
  "in", "out", "here", "there", "now", "then", "this", "that", "all", "nothing", "never",
  "yes", "no", "two", "three", "ten",
]);
const ONE_WORD = /^[\p{L}\p{M}'-]+$/u;

function splitSenses(gloss) {
  // Parentheticals go first: "(formal or plural)" is an aside, never two answers,
  // and splitting inside one left fragments like "plural)" as accepted answers.
  const g = String(gloss).replace(/\(.*?\)/g, " ");
  const out = [];
  g.split(/\s*[/,;]\s*/).forEach((raw, i) => {
    let part = raw.trim();
    // "legal standing, or a legal body": a later part may open with "or".
    const lead = part.match(/^or\s+(.+)$/i);
    if (i > 0 && lead && !OR_FIXED.has(normalizeMeaning(lead[1]))) part = lead[1];
    const words = part.split(/\s+or\s+/i).map(normalizeMeaning);
    if (words.length > 1 && words.every((w) => ONE_WORD.test(w) && !OR_FIXED.has(w))) out.push(...words);
    else out.push(part);
  });
  return out;
}

export function meaningVariants(item) {
  const raw = [item?.meaning, ...(item?.accept || [])].filter(Boolean);
  const out = [];
  const seen = new Set();
  for (const gloss of raw) {
    for (const part of splitSenses(gloss)) {
      const v = normalizeMeaning(part);
      if (v && !seen.has(v)) { seen.add(v); out.push(v); }
    }
  }
  return out;
}

// British vs American spelling, hyphens and apostrophes are not what a meaning card
// tests. "labor" was graded wrong where an author wrote "labour", "traveled" where
// they wrote "travelled", "driving license" against "licence" (teaching scan,
// 2026-12-08). Applied to BOTH sides at comparison time only — never to what is
// displayed — so an odd fold like "promise" → "promize" is invisible and harmless.
const SPELLING_WORDS = new Map([
  ["licence", "license"], ["licences", "licenses"], ["defence", "defense"], ["offence", "offense"],
  ["pretence", "pretense"], ["practise", "practice"], ["practised", "practiced"], ["practising", "practicing"],
  ["programme", "program"], ["programmes", "programs"], ["catalogue", "catalog"], ["dialogue", "dialog"],
  ["analogue", "analog"], ["grey", "gray"], ["aluminium", "aluminum"], ["pyjamas", "pajamas"],
  ["plough", "plow"], ["sceptical", "skeptical"], ["judgement", "judgment"], ["ageing", "aging"],
  ["manoeuvre", "maneuver"], ["enrol", "enroll"], ["fulfil", "fulfill"], ["skilful", "skillful"],
  ["instalment", "installment"], ["mould", "mold"], ["smoulder", "smolder"], ["cosy", "cozy"],
  ["moustache", "mustache"], ["jewellery", "jewelry"], ["fulfilment", "fulfillment"],
  ["enrolment", "enrollment"], ["instalments", "installments"],
]);
// Not folded on purpose: cheque/check and tyre/tire are different English words.
// -re → -er only for the English words that actually have it. A general rule
// turned French "septembre" into "september", letting the front pass as its own
// meaning.
const RE_WORDS = /^(cent|theat|met|lit|kilomet|centimet|millimet|fib|calib|somb|lust|spect|meag|sab|mit|goit|sepulch)re(s|d)?$/u;
function foldWord(w) {
  const m = SPELLING_WORDS.get(w);
  if (m) return m;
  return w
    .replace(/^(\p{L}{3,})our(s|ed|ing|ite|ites|able|ful|less|er|ers|ism)?$/u, "$1or$2")
    .replace(/^(\p{L}{3,})is(e|es|ed|ing|ation|ations|er|ers)$/u, "$1iz$2")
    .replace(/^(\p{L}{3,})ys(e|es|ed|ing)$/u, "$1yz$2")
    .replace(RE_WORDS, (_, stem, suf = "") => `${stem}er${suf === "d" ? "ed" : suf}`)
    // travelled, signalled, dialled, totalled → one l. Only after a or e, so
    // "filled" never becomes "filed".
    .replace(/^(\p{L}{2,}[ae])ll(ed|ing|er|ers)$/u, "$1l$2");
}
export function foldSpelling(s = "") {
  return String(s)
    // driver's licence = drivers licence. Only a possessive 's on a 3+ letter word:
    // dropping every apostrophe merged were/we're and its/it's.
    .replace(/(\p{L}{3,})['’]s\b/gu, "$1s")
    // full-time = full time; a leading "-fold"/"-er" suffix gloss is left alone.
    .replace(/(\p{L})-(?=\p{L})/gu, "$1 ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\p{L}+/gu, foldWord);
}

// A meaning answer matches any single sense (split) OR the whole gloss as written
// ("rice" / "meal" / "rice/meal" all pass). Lenient — see above.
export function checkMeaning(input, item) {
  const a = normalizeMeaning(input);
  if (!a) return false;
  const variants = meaningVariants(item);
  if (variants.includes(a)) return true;
  const full = [item?.meaning, ...(item?.accept || [])].filter(Boolean).map(normalizeMeaning);
  if (full.includes(a)) return true;
  const fa = foldSpelling(a);
  return [...variants, ...full].some((v) => foldSpelling(v) === fa);
}

// Detect a romaji (Latin-letter) answer — used on the PRODUCE card to nudge the
// learner to their Japanese keyboard (only where rōmaji isn't accepted).
export function looksRomaji(input) {
  // Latin-1 + Latin Extended-A as well as plain ASCII, so an accented-only string
  // still counts as Latin script. `/[A-Za-z]/` alone said NO to "é", "ø" and "ß" —
  // which made a speech transcript of literally "é" fall through every branch of
  // gradeSpoken and score `again` on a perfectly pronounced accent. The macron
  // rōmaji this codebase already supports ("ohayō") is the same class of string.
  return /[A-Za-zÀ-ɏ]/.test(String(input));
}

// Stages where the produce card is a beginner ON-RAMP: rōmaji is accepted so no
// Japanese keyboard is required. From A2 up, production means real Japanese script
// — rōmaji stops counting there (the reading card keeps that job).
const PRODUCE_ROMAJI_STAGES = new Set(["pre-a1", "a1"]);

// Whether this item's stage still accepts rōmaji on the produce card. A missing
// stage is treated as strict (kana only) — the safe default. Latin-script
// languages (es/fr) always accept it: typing the word IS production there — the
// kana-keyboard ramp is a Japanese-script concern, not a stage concern.
export function produceAllowsRomaji(item) {
  if (item?.lang && item.lang !== "ja") return true;
  return PRODUCE_ROMAJI_STAGES.has(item?.stage);
}

// Producing the Japanese (the PRODUCE card, English→JP). Actual Japanese script
// always counts — the canonical front (kana, or kanji once the curriculum carries
// kanji-front words), or an optional `kana` spelling so a kanji word can be
// answered in kana before its kanji are learned. Through A1 the learner may ALSO
// answer in rōmaji (on-ramp — no Japanese keyboard needed); from A2 up rōmaji is
// rejected, so production means writing the real script.
export function checkProduce(input, item) {
  const raw = String(input).trim().replace(/[。、！？.!?\s]+$/u, "");
  if (!raw) return false;
  if (raw === item.front || (item.kana && raw === item.kana)) return true;
  // Same rule as checkReading: for a one-character accent front the fold is the
  // answer, so the romaji fallback below must not hand out the bare letter.
  if (foldWouldEraseAnswer(item)) return raw.toLowerCase() === String(item.front).toLowerCase();
  if (produceAllowsRomaji(item) && looksRomaji(raw)) {
    return normalizeReading(raw, item?.lang) === normalizeReading(item.reading, item?.lang);
  }
  return false;
}

// Character-level diff between what the learner typed and the answer, aligned by
// position, for softer "near-miss" feedback (a one-kana slip should read as
// "almost!" not a flat ✗). Returns each string as [{ ch, diff }] plus `close`
// (few differing positions → worth a warmer line). PRESENTATION ONLY — never
// touches grading; the miss still grades `again`.
export function charDiff(typed, answer) {
  const a = [...String(typed ?? "")];
  const b = [...String(answer ?? "")];
  const n = Math.max(a.length, b.length);
  const typedChars = [];
  const answerChars = [];
  let diffs = 0;
  for (let i = 0; i < n; i++) {
    const d = a[i] !== b[i];
    if (d) diffs += 1;
    if (i < a.length) typedChars.push({ ch: a[i], diff: d });
    if (i < b.length) answerChars.push({ ch: b[i], diff: d });
  }
  return { typed: typedChars, answer: answerChars, close: diffs > 0 && diffs <= 2 };
}

// --- Spoken grading (SpeakCard) ---------------------------------------------
// STT hands back what it *heard*, in kana — but its script choice is arbitrary
// (かさ can come back カッサ; homophones can surface as kanji). Fold to a stable
// hiragana form before comparing: katakana→hiragana, drop long-vowel ー, small
// tsu っ, and punctuation/space. This is the same "recognizably the right sounds"
// bar the de-risk (Brief C, C.0) showed is the fair one for isolated words.
export function foldKana(s) {
  return String(s ?? "")
    .replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)) // katakana → hiragana
    .replace(/[ー。、！？!?.\sっッ]/gu, "");
}

// Small edit distance (Levenshtein), capped use — for "one-sound slip" leniency.
function editDistance(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = cur;
  }
  return prev[n];
}

// Grade a spoken attempt against the target word. LENIENT by design — speaking is
// bonus depth, never a punishing gate: a clean match → `good`; a small slip →
// `hard` (benefit of the doubt, holds the rung); otherwise → `again`. Pure +
// deterministic so it unit-tests with no mic/network.
//
// STT is inconsistent about the SCRIPT it returns for a single word: sometimes
// Japanese (おはよう / カッサ), sometimes romaji, sometimes an English homophone
// (おはよう → "Ohio"). So we grade on BOTH forms and take the better result — a
// correctly-said word must not fail just because Scribe spelled it in English.
// How far off a transcript may be and still count as a near miss, by how much
// there is to be near. Nothing at all for one or two characters.
function romajiSlack(target) {
  // Proportional, capped at the old flat 2. Buckets were wrong in both
  // directions: a flat 2 is twice the whole of "e", and my first fix gave
  // "ohayo" only 1 - which failed the documented case this module exists to
  // protect, where a correctly-said word comes back as its English homophone
  // ("Ohio", 2 edits away). One edit per ~2.5 characters keeps that, and leaves
  // a one- or two-character target with no slack at all.
  return Math.min(2, Math.floor(String(target ?? "").length / 2.5));
}

export function gradeSpoken(transcript, item, targets = SPEECH_TARGETS) {
  const t = String(transcript ?? "").trim();
  if (!t) return "again";

  // MEASURED KEY FIRST, for the items that have one — today, letter cards.
  //
  // A letter could not be graded against its SPELLING: this repo's own reference
  // clip for é transcribes as "Et", è as "Euh.", eau as "Oh!". So letters were not
  // graded at all — SpeakCard shadowed them and the learner judged. Alex,
  // 2026-09-23: "i dont like the recording and i click good i want my recording to
  // be graded just like duolingo."
  //
  // The key is therefore measured, not spelled: what the CORRECT SOUND actually
  // transcribes to (scripts/generate-speech-targets.mjs). This runs FIRST and
  // RETURNS, because the paths below grade against the reading and would fail the
  // same correct answers that made shadowing necessary in the first place.
  const spoken = speechTargetsFor(item, targets);
  if (spoken.length) {
    if (matchesSpeechTarget(t, item, targets)) return "good";
    // One edit of grace, and only on a target long enough for an edit to mean
    // something — the same rule romajiSlack learned. A one- or two-character
    // target gets no slack, or "eh" passes for é again.
    const heard = normalizeSpeech(t);
    if (spoken.some((s) => s.length >= 3 && editDistance(heard, s) <= 1)) return "hard";
    return "again";
  }

  // Kana path: Japanese-script transcript vs the folded kana front.
  //
  // GATED ON THE TARGET ACTUALLY BEING JAPANESE SCRIPT. foldKana passes Latin text
  // through unchanged, so this block used to claim every French / Spanish /
  // Portuguese / German / Norwegian card as well — and then graded them by EDIT
  // DISTANCE AGAINST THE SPELLING. A learner who pronounced "café" perfectly, whose
  // transcript came back "cafe", scored `hard` at one edit and never reached the
  // romaji branch below, which folds the accent and returns `good`.
  //
  // Backwards for speech in a way it is not for typing. When you TYPE "e" for "é"
  // you picked the wrong key, and that is wrong (see foldWouldEraseAnswer). When you
  // SAY it, the spelling is the speech model's choice, not yours — marking a learner
  // down for how a transcriber spelled their correct pronunciation is a confidently
  // wrong grade, and a confidently wrong grade is worse than no grade.
  //
  // Tested inline rather than via isJapaneseItem so this module stays dependency-free.
  const rawTarget = foldKana(item?.kana ?? item?.front ?? "");
  const targetKana = /[぀-ヿ一-龯]/.test(rawTarget) ? rawTarget : "";
  if (targetKana) {
    const heardKana = foldKana(t);
    if (heardKana === targetKana) return "good";
    // DISTANCE ONLY WITHIN THE SAME SCRIPT. A rōmaji transcript is one edit from
    // every SINGLE kana - "i" vs い - so this branch returned `hard` for a
    // perfectly said character and returned before the rōmaji path below could
    // grade it `good`. On the first Japanese lesson in the app, a correct answer
    // cost the learner their `clean` run and a shorter first interval. Same
    // principle as the comment above: the spelling is the transcriber's choice,
    // not the learner's, so a cross-script transcript is not a near miss - it is
    // the other grading path, and it must be allowed to run.
    if (/[぀-ヿ一-龿]/.test(heardKana) && editDistance(heardKana, targetKana) <= 1) return "hard";
  }
  // Romaji path: Latin-letter transcript (romaji or English homophone) vs the
  // romanized reading. Lossier, so allow a slightly larger slip before it fails.
  if (looksRomaji(t) && item?.reading) {
    const heardR = normalizeReading(t, item?.lang);
    const targetR = normalizeReading(item.reading, item?.lang);
    if (heardR === targetR) return "good";
    // SLACK SCALES WITH THE TARGET. A flat 2 is a sixth of "konnichiwa" and twice
    // the whole of "e" - so on a one-letter target it accepted "eh", "hey" and
    // most short noises and called them close enough. Alex hit exactly that on
    // the French é card. A near miss has to be near something.
    if (editDistance(heardR, targetR) <= romajiSlack(targetR)) return "hard";
  }
  return "again";
}

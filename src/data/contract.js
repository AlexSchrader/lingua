import { normalizeReading } from "../store/answer.js";
import { KANJIVG } from "./kanjivg.js";
import { conjFormsFor, verbGroupsFor } from "../store/conjugate.js";

// The canonical list of card kinds the session runner actively routes.
// Adding a new card kind means: (1) add it here, (2) wire it in the runner,
// (3) add a fixture item to the coverage smoke test.
export const LIVE_CARD_KINDS = [
  "teach",
  "choice",
  "choice:reverse",
  "listen:choice",
  "listen:type",
  "type:meaning",
  "type:reading",
  "type:produce",
  "cloze:choice",
  "particle:choice",
  "build",
  "sentence:build",
  "conjugate",
  "trace",
  "speak",
];

// --- internal constants -------------------------------------------------------

const CEFR_ORDER = { A1: 0, A2: 1, B1: 2, B2: 3 };
const VALID_CEFR = Object.keys(CEFR_ORDER);
// Coarse CEFR stage a unit belongs to — drives the Ladder's section grouping.
// "pre-a1" is the scripts band (hiragana/katakana) that precedes A1 proper.
// Latin-alphabet languages simply won't have any pre-a1 units.
const VALID_STAGE = ["pre-a1", "a1", "a2", "b1", "b2"];
const VALID_DOMINANT_MODE = ["recall", "recognize", "produce", "speak", "trace"];
// "glyph" is `kana` generalised: one character (or one grapheme cluster like "eau"),
// taught by its SOUND, with no meaning. It is what an accent card is — é does not mean
// anything, it sounds like something — and it is what Korean/Russian/Mandarin/Hindi
// will need. `kana` stays as the Japanese-specific type because it carries obligations
// glyph does not: stroke data, gojuon ordering, and the trace card.
const VALID_ITEM_TYPES = ["kana", "vocab", "kanji", "glyph"];
const LOCKED_STUB_KEYS = new Set(["id", "title", "locked"]);
// `group` (verb class) + `conjForm` (target form) are optional tags on verb items
// that power the conjugate card. group is usually stamped at seed time from
// verb-groups.js, but is allowed here so A2 drill units may author it explicitly.
// `drill` (optional) is a SHORT practice sentence, separate from `example`.
// example teaches — it can be long, subordinate, B2-complex, and it should be.
// drill is the same sentence content cut to something the engine can take apart:
// 3-8 whitespace tokens, no sentence-internal punctuation, and the item's own
// front inside it. That is exactly what canCloze and canSentence require, so a
// drill turns cloze:choice and sentence:build from "36-63% of items, depending on
// how their example happened to be written" into universal cards. Same { jp, en }
// shape as example (the `jp` key is historical — it holds the target language).
const ITEM_KEYS = new Set(["id", "type", "front", "reading", "meaning", "example", "accept", "hint", "group", "conjForm", "drill"]);
const UNIT_ID_RE = /^[a-z]{2}-u\d+$/;
const LESSON_ID_RE = /^[a-z]{2}-u\d+l\d+$/;
const ITEM_ID_RE = /^[a-z]{2}-u\d+l\d+-[a-z0-9]+$/;

// --- validateContent ---------------------------------------------------------

// Validates a full corpus (all units + languages). Returns { errors, warnings }.
// errors[] → hard rule violations; the script / CI step exits non-zero.
// warnings[] → style issues that don't block but should be resolved before the
//   content ships to learners (e.g. too few distractors for choice card).
// A CONJUGATION DRILL IS THE ONE PLACE ONE WORD LEGITIMATELY HAS SEVERAL HOMES.
// "etre @ fut-1s" and "etre @ imperf-1s" are two cards teaching two different things,
// and the learner produces a different answer for each — so the key includes the
// target form when the item carries one. An item with NO conjForm keys exactly as
// before, because that check is what stops three parallel crews teaching one word
// twice, and it has already caught 159 cards of duplication in Spanish B1. Two cards
// with the same front AND the same form are still a hard error — that is a real
// duplicate, not a paradigm.
//
// Japanese never exposed this: ja/unit45's 24 conjForm items have 24 distinct fronts,
// one form per verb. es/fr draw ~22 infinitives across 96 drill cards, so 4 in 9
// collide with a sibling — which is why those units still teach each conjugated form
// as its own vocab chunk, the exact thing the conjugate card was built to replace.
export function frontKey(lang, item) {
  const base = lang + "\u0000" + item.front;
  return item?.conjForm ? base + "\u0000" + item.conjForm : base;
}

export function validateContent(units, languages) {
  const errors = [];
  const warnings = [];
  const e = (msg) => errors.push(msg);
  const w = (msg) => warnings.push(msg);

  // ---- languages ----
  const langIds = new Set();
  for (const lang of languages) {
    if (!lang.id || typeof lang.id !== "string") {
      e("language: missing id");
      continue;
    }
    langIds.add(lang.id);
    if (!VALID_CEFR.includes(lang.target))
      e(`language ${lang.id}: target "${lang.target}" is not a valid CEFR level`);
    // A catalog entry is {id, name, flag, target}. The `unlocked` boolean and the
    // `unlock: {lang, level}` cross-reference that used to be validated here belonged
    // to the retired ja→es→fr cascade; both were read by nothing, and `unlock` was
    // null on every language. Dropping the fields removes these checks with them —
    // this validates a smaller schema, not the same schema more loosely.
    if ("unlock" in lang || "unlocked" in lang)
      e(`language ${lang.id}: unlock/unlocked are retired cascade fields — remove them`);
  }

  // ---- units + lessons + items ----
  const unitIds = new Set();
  const lessonIds = new Set();
  const itemIds = new Set();
  const allItems = []; // { item, lessonCefr } — for cross-cutting checks
  const unitOrdersByLang = {}; // lang → [order]

  for (const unit of units) {
    if (!unit.id) { e("unit: missing id"); continue; }
    if (unitIds.has(unit.id)) e(`unit ${unit.id}: duplicate id`);
    unitIds.add(unit.id);

    if (!UNIT_ID_RE.test(unit.id))
      e(`unit ${unit.id}: id must match ${UNIT_ID_RE}`);
    if (!langIds.has(unit.lang))
      e(`unit ${unit.id}: lang "${unit.lang}" is not a known language`);
    if (!unit.title || typeof unit.title !== "string" || !unit.title.trim())
      e(`unit ${unit.id}: title is empty`);
    if (!Number.isInteger(unit.order) || unit.order < 1)
      e(`unit ${unit.id}: order must be a positive integer`);
    if (!VALID_STAGE.includes(unit.stage))
      e(`unit ${unit.id}: stage "${unit.stage}" is missing or not one of ${VALID_STAGE.join(" | ")}`);
    if (!Array.isArray(unit.lessons) || unit.lessons.length === 0)
      e(`unit ${unit.id}: lessons must be a non-empty array`);

    if (unit.lang) {
      if (!unitOrdersByLang[unit.lang]) unitOrdersByLang[unit.lang] = [];
      unitOrdersByLang[unit.lang].push(unit.order);
    }

    // Extract unit number for cross-checking lesson.unit fields.
    const unitNumMatch = unit.id.match(/u(\d+)$/);
    const unitNum = unitNumMatch ? parseInt(unitNumMatch[1], 10) : null;

    const playableLessonNums = [];
    for (const lesson of unit.lessons ?? []) {
      if (!lesson.id) { e(`unit ${unit.id}: lesson missing id`); continue; }
      if (lessonIds.has(lesson.id)) e(`lesson ${lesson.id}: duplicate id`);
      lessonIds.add(lesson.id);

      if (!LESSON_ID_RE.test(lesson.id))
        e(`lesson ${lesson.id}: id must match ${LESSON_ID_RE}`);

      if (lesson.locked) {
        // Locked stubs must be pure: only id, title, locked allowed.
        const stray = Object.keys(lesson).filter((k) => !LOCKED_STUB_KEYS.has(k));
        if (stray.length)
          e(`lesson ${lesson.id}: locked stub has stray fields: ${stray.join(", ")}`);
        if (!lesson.title || typeof lesson.title !== "string" || !lesson.title.trim())
          e(`lesson ${lesson.id}: title is empty`);
      } else {
        // Playable lesson.
        if (!lesson.title || typeof lesson.title !== "string" || !lesson.title.trim())
          e(`lesson ${lesson.id}: title is empty`);
        if (!VALID_DOMINANT_MODE.includes(lesson.dominantMode))
          e(`lesson ${lesson.id}: dominantMode "${lesson.dominantMode}" is not valid`);
        if (!lesson.canDo || typeof lesson.canDo !== "string" || !lesson.canDo.trim())
          e(`lesson ${lesson.id}: canDo is empty`);
        if (!VALID_CEFR.includes(lesson.cefr))
          e(`lesson ${lesson.id}: cefr "${lesson.cefr}" is missing or not a valid CEFR level`);
        if (!Array.isArray(lesson.items) || lesson.items.length === 0)
          e(`lesson ${lesson.id}: items must be a non-empty array`);
        if (unitNum !== null && lesson.unit !== unitNum)
          e(`lesson ${lesson.id}: unit field ${lesson.unit} does not match parent unit number ${unitNum}`);
        if (typeof lesson.lesson === "number")
          playableLessonNums.push(lesson.lesson);

        for (const item of lesson.items ?? []) {
          if (!item.id) { e(`lesson ${lesson.id}: item missing id`); continue; }
          if (itemIds.has(item.id)) e(`item ${item.id}: duplicate id`);
          itemIds.add(item.id);

          const strayItemKeys = Object.keys(item).filter((k) => !ITEM_KEYS.has(k));
          if (strayItemKeys.length)
            e(`item ${item.id}: unknown field(s): ${strayItemKeys.join(", ")}`);

          if (!ITEM_ID_RE.test(item.id))
            e(`item ${item.id}: id must match ${ITEM_ID_RE}`);
          if (!VALID_ITEM_TYPES.includes(item.type))
            e(`item ${item.id}: type "${item.type}" is not valid (must be kana, vocab, or kanji)`);
          if (!item.front || typeof item.front !== "string" || !item.front.trim())
            e(`item ${item.id}: front is empty`);
          if (!item.reading || typeof item.reading !== "string" || !item.reading.trim())
            e(`item ${item.id}: reading is empty`);
          else {
            const norm = normalizeReading(item.reading, unit.lang);
            if (!/^[a-z]+$/.test(norm))
              e(`item ${item.id}: reading "${item.reading}" normalizes to "${norm}" which contains non-latin characters`);
          }

          if (item.hint !== undefined && (typeof item.hint !== "string" || !item.hint.trim()))
            e(`item ${item.id}: hint must be a non-empty string if present`);

          // drill (optional): the short practice sentence. Shape only here; the
          // token-count and front-presence rules that make it USABLE by cloze and
          // sentence:build are authoring rules, enforced in lint.js where an author
          // gets them as a readable report rather than a build failure.
          if (item.drill !== undefined) {
            if (item.drill === null || typeof item.drill !== "object" || !item.drill.jp || !item.drill.en)
              e(`item ${item.id}: drill must be { jp, en } with both non-empty when present`);
          }

          // Conjugate-card tags (optional). group = verb class; conjForm = the target
          // form to produce. Both vocabularies are PER LANGUAGE: ja drills a form set
          // (te/nai/potential), a Latin language drills tense x person (fut-1s), and a
          // ja form on a French verb is as wrong as a misspelling. See conjugate.js.
          const groups = verbGroupsFor(unit.lang);
          const forms = conjFormsFor(unit.lang);
          if (item.group !== undefined && !groups.includes(item.group))
            e(`item ${item.id}: group "${item.group}" must be one of ${groups.join(", ")} for ${unit.lang}`);
          if (item.conjForm !== undefined && !forms.includes(item.conjForm))
            e(`item ${item.id}: conjForm "${item.conjForm}" is not a valid ${unit.lang} form (${forms.join(", ")})`);

          if (item.type === "glyph") {
            // Same shape as kana, and the null meaning is the POINT: it is what stops
            // the engine asking "what does é mean", which is not a question about the
            // language. No stroke data — a learner already writes Latin letters, so a
            // glyph is never traced.
            if (item.meaning !== null)
              e(`item ${item.id}: glyph item must have meaning: null — a glyph is taught by its sound, not a gloss`);
            if (item.example !== null)
              e(`item ${item.id}: glyph item must have example: null`);
            if ([...item.front].length > 4)
              e(`item ${item.id}: glyph front "${item.front}" is ${[...item.front].length} characters — a glyph is a letter or a short grapheme cluster (é, eau, sch), not a word`);
          } else if (item.type === "kana") {
            if (item.meaning !== null)
              e(`item ${item.id}: kana item must have meaning: null`);
            if (item.example !== null)
              e(`item ${item.id}: kana item must have example: null`);
            // Single-glyph kana need stroke data; yōon digraphs (きょ, しゃ…) are a
            // pair of already-learned kana and carry no single stroke entry.
            if ([...item.front].length === 1 && !KANJIVG[item.front])
              e(`item ${item.id}: kana "${item.front}" has no stroke data in KANJIVG — add it to src/data/kanjivg.js`);
          } else if (item.type === "vocab") {
            if (!item.meaning || typeof item.meaning !== "string" || !item.meaning.trim())
              e(`item ${item.id}: vocab item must have a non-empty meaning`);
            if (
              !item.example ||
              typeof item.example !== "object" ||
              !item.example.jp ||
              !item.example.en
            )
              e(`item ${item.id}: vocab item must have example { jp, en }`);
          } else if (item.type === "kanji") {
            // A kanji is a glyph (like kana: stroke data) that also carries a
            // meaning + example (like vocab). Recognition/recall test the meaning;
            // production is stroke tracing.
            if (!item.meaning || typeof item.meaning !== "string" || !item.meaning.trim())
              e(`item ${item.id}: kanji item must have a non-empty meaning`);
            if (
              !item.example ||
              typeof item.example !== "object" ||
              !item.example.jp ||
              !item.example.en
            )
              e(`item ${item.id}: kanji item must have example { jp, en }`);
            if (!KANJIVG[item.front])
              e(`item ${item.id}: kanji "${item.front}" has no stroke data in KANJIVG — add it to src/data/kanjivg.js`);
          }

          allItems.push({ item, lessonCefr: lesson.cefr ?? null, lang: unit.lang });
        }
      }

      // Lesson number continuity within this unit.
      const sortedNums = [...playableLessonNums].sort((a, b) => a - b);
      sortedNums.forEach((n, i) => {
        if (n !== i + 1)
          e(
            `unit ${unit.id}: lesson numbers are not sequential ` +
              `(expected ${i + 1}, found ${n})`
          );
      });
    }
  }

  // Unit order continuity per language.
  for (const [lang, orders] of Object.entries(unitOrdersByLang)) {
    const sorted = [...orders].sort((a, b) => a - b);
    sorted.forEach((o, i) => {
      if (o !== i + 1)
        e(
          `lang ${lang}: unit orders are not contiguous ` +
            `(expected ${i + 1}, found ${o})`
        );
    });
  }

  // Kana accumulation invariant: each script character introduced at most once
  // within a language (no re-teaching the same hiragana in a later lesson).
  // Scoped per language for the same reason as vocabFronts above — the next
  // own-script language (Hangul, Cyrillic) teaches its alphabet through the same
  // item type, and its glyph inventory is its own.
  const kanaFronts = new Map(); // `${lang} ${character}` → first item id
  for (const { item, lang } of allItems) {
    // Only single-glyph kana are "introduced once"; yōon digraphs (きょ…) reuse
    // already-introduced kana, so they're exempt from the no-repeat invariant.
    if (item.type !== "kana" || [...item.front].length > 1) continue;
    for (const ch of item.front) {
      const key = `${lang} ${ch}`;
      if (kanaFronts.has(key))
        e(
          `item ${item.id}: kana character "${ch}" already introduced in item ${kanaFronts.get(key)}`
        );
      else kanaFronts.set(key, item.id);
    }
  }

  // Word-front uniqueness: a given word (vocab OR kanji front) gets exactly one
  // home — teaching the same word/kanji in two units is a duplicate to dedupe. A
  // word front MAY coincide with a kana item's front (e.g. the number-word に / ご
  // is the same single character as the kana — that kana→word reuse is
  // intentional), so this checks vocab/kanji against vocab/kanji, never kana.
  //
  // SCOPED PER LANGUAGE. "One home per word" is a within-language claim: Spanish
  // "no" and Italian "no" are unrelated words that happen to be spelled alike, and
  // so are most of the Romance function-word and cognate overlap (taxi, hotel,
  // animal…). Keying this map on the bare front made the FIRST two Latin-script
  // languages in the repo a hard CI failure — and one that only appears when the
  // two are validated together, so parallel authoring sessions would each be green
  // alone and red on merge. The rule never fired before only because ja and fr use
  // different scripts. See BUILD-BRIEF-language-blueprint.md §3a.
  //
  // NUL is the separator because it cannot occur in a language code or a front, so
  // no pair of real values can collide on the joined key. It is written as the
  // six-character ESCAPE, never as a literal NUL byte: a raw NUL makes grep and
  // ripgrep classify this file as binary, and their default is to report "binary
  // file matches" while printing NOTHING. Searching the schema for something like
  // LIVE_CARD_KINDS then returns zero hits — a silent false negative in the one
  // file most worth searching. The escape has the same runtime value and keeps the
  // file text. Do not "simplify" it back to a literal.
  const vocabFronts = new Map(); // frontKey() → first item id
  for (const { item, lang } of allItems) {
    if (item.type !== "vocab" && item.type !== "kanji") continue;
    const key = frontKey(lang, item);
    if (vocabFronts.has(key))
      e(
        `item ${item.id}: ${item.type} front "${item.front}"` +
          (item.conjForm ? ` @ ${item.conjForm}` : "") +
          ` is already taught in item ${vocabFronts.get(key)} — ` +
          `a word should have a single home within a language (dedupe the duplicate)`
      );
    else vocabFronts.set(key, item.id);
  }

  // Warning: multi-word vocab with no accept[] synonyms. A typed-meaning check
  // against e.g. "good morning" will reject "morning" without an accept entry.
  for (const { item } of allItems) {
    if (item.type !== "vocab") continue;
    const meaning = item.meaning ?? "";
    if (meaning.trim().includes(" ") && (!item.accept || item.accept.length === 0))
      w(
        `item ${item.id}: multi-word meaning "${meaning}" has no accept[] synonyms — ` +
          `typed answers may reject valid paraphrases`
      );
  }

  // Warning: distractor sparseness. A choice card needs at least 3 same-type
  // peers at/below the item's CEFR level to show 4 options.
  for (const { item, lessonCefr } of allItems) {
    if (!lessonCefr) continue;
    const myIdx = CEFR_ORDER[lessonCefr] ?? 0;
    const peers = allItems.filter(
      ({ item: o, lessonCefr: oc }) =>
        o.id !== item.id &&
        o.type === item.type &&
        (CEFR_ORDER[oc] ?? 0) <= myIdx
    );
    if (peers.length < 3)
      w(
        `item ${item.id}: only ${peers.length} same-type distractor(s) at/below ${lessonCefr} ` +
          `(need 3 for a full 4-option choice card)`
      );
  }

  return { errors, warnings };
}

// --- validateWhyNotes ---------------------------------------------------------
// A "why" note is the rule behind a lesson (src/data/<lang>/why.js), shown after a
// missed answer. It must be SHORT — the learner just got something wrong, and a
// wall of text there is the opposite of help — and it must belong to a real,
// playable lesson, or it can never be shown.
export const WHY_MAX_CHARS = 450;
export const WHY_MAX_SENTENCES = 3;

// Sentences in an English rule: a . ! or ? followed by a space or the end. Target-
// language snippets inside the rule (。) don't count.
export function countSentences(text) {
  return (String(text).trim().match(/[.!?](?=\s|$)/g) ?? []).length;
}

export function validateWhyNotes(notes, units) {
  const errors = [];
  const warnings = [];
  const lessons = new Set();
  for (const u of units) for (const l of u.lessons) if (l.items) lessons.add(l.id);
  for (const [id, note] of Object.entries(notes ?? {})) {
    const at = `why ${id}`;
    if (!lessons.has(id)) errors.push(`${at}: no playable lesson has this id`);
    if (!note || typeof note !== "object") { errors.push(`${at}: must be an object`); continue; }
    const extra = Object.keys(note).filter((k) => k !== "rule" && k !== "example");
    if (extra.length) errors.push(`${at}: unknown field(s) ${extra.join(", ")} — only rule and example`);
    const rule = typeof note.rule === "string" ? note.rule.trim() : "";
    if (!rule) errors.push(`${at}: rule must be a non-empty string`);
    else {
      if (rule.length > WHY_MAX_CHARS) errors.push(`${at}: rule is ${rule.length} characters — keep it to ${WHY_MAX_CHARS}`);
      const n = countSentences(rule);
      if (n > WHY_MAX_SENTENCES) errors.push(`${at}: rule has ${n} sentences — keep it to ${WHY_MAX_SENTENCES}`);
    }
    const ex = note.example;
    if (!ex || typeof ex !== "object") errors.push(`${at}: example must be { text, en }`);
    else {
      if (typeof ex.text !== "string" || !ex.text.trim()) errors.push(`${at}: example.text must be a non-empty string`);
      if (typeof ex.en !== "string" || !ex.en.trim()) errors.push(`${at}: example.en must be a non-empty string`);
      const extraEx = Object.keys(ex).filter((k) => k !== "text" && k !== "en");
      if (extraEx.length) errors.push(`${at}: example has unknown field(s) ${extraEx.join(", ")}`);
    }
  }
  return { errors, warnings };
}

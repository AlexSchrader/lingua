# Content schema reference

**Owner: Curriculum CC.** The authoring reference for units in `src/data/ja/*.js`. Roles and lanes are defined in `CLAUDE.md` → "Roles"; project state is in `BUILD-CHECKLIST.md`.

Run `npm run validate:content` **and** `npm run lint:curriculum` to check your changes before pushing.
Hard-rule violations exit non-zero; warnings are advisory.

---

## Hierarchy

```
LANGUAGES[]           one entry per supported language
UNIT[]
  └─ LESSON[]
       ├─ (locked stub)   — { id, title, locked: true } only
       └─ (playable)      — full object with items[]
            └─ ITEM[]     — kana, vocab, or kanji
```

---

## Language

| field     | type      | required | notes |
|-----------|-----------|----------|-------|
| id        | string    | ✓        | 2-char ISO 639-1 code (`"ja"`, `"es"`) |
| name      | string    | ✓        |       |
| flag      | string    | ✓        | emoji flag |
| target    | CEFR      | ✓        | learner goal level (`"A1"`–`"B2"`) |

**There is no starter language.** The catalog is a flat list the learner picks from —
`unlock` and `unlocked` were removed with the ja→es→fr cascade, so do not author them.
A language is offered the moment it has playable content (`isLive()` / `hasPlayableContent()`,
derived — never stored); everything else in the catalog shows as *planned*. Nothing in a
content file may assume Japanese, or assume any particular language is first.

---

## Unit

| field    | type     | required | notes |
|----------|----------|----------|-------|
| id       | string   | ✓        | pattern `^[a-z]{2}-u\d+$` — e.g. `"ja-u1"` |
| lang     | string   | ✓        | must match a known language id |
| title    | string   | ✓        | shown in the unit list |
| order    | integer  | ✓        | 1-indexed, contiguous per language (no gaps) |
| stage    | string   | ✓        | CEFR section the unit lives under: `"pre-a1"` `"a1"` `"a2"` `"b1"` `"b2"`. Drives the Ladder's stage grouping. `pre-a1` = the scripts band (kana); Latin-alphabet languages won't have any. |
| lessons  | LESSON[] | ✓        | at least one entry |

---

## Lesson (playable)

| field        | type     | required | notes |
|--------------|----------|----------|-------|
| id           | string   | ✓        | pattern `^[a-z]{2}-u\d+l\d+$` — e.g. `"ja-u1l1"` |
| unit         | integer  | ✓        | must match parent unit's number |
| lesson       | integer  | ✓        | 1-indexed within unit; sequential, no gaps |
| title        | string   | ✓        |       |
| cefr         | CEFR     | ✓        | `"A1"` / `"A2"` / `"B1"` / `"B2"` |
| dominantMode | string   | ✓        | `"recall"` / `"recognize"` / `"produce"` / `"speak"` / `"trace"` |
| canDo        | string   | ✓        | one-sentence learner outcome (shown on lesson card) |
| items        | ITEM[]   | ✓        | at least one item |

## "Why" note (per lesson, optional)

The rule behind a lesson, shown to the learner right after they miss an item from it. Lives in `src/data/<lang>/why.js`, keyed by lesson id — **not** in the unit file and not in the UI, so it can be edited on its own. Register a new language's file in `src/data/why.js` (one import, one spread). Checked by `validateWhyNotes` on `npm run validate:content`.

```js
"ja-u20l1": {
  rule: "Japanese puts the verb last, so it needs a tag to show which word the action lands on. を is that tag: ...",
  example: { text: "まどをあけます。", en: "I open the window — まど is what gets opened." },
},
```

| field | rule (hard — exit non-zero) |
|---|---|
| key | a playable lesson id |
| `rule` | plain English, **1–3 sentences, at most 450 characters**. The learner just got something wrong — explain the rule, don't lecture. |
| `example` | `{ text, en }`, both non-empty. ONE line in the target language that shows the rule, and its meaning plus the point it proves. |

- **Explain the rule, not the word.** The item's `hint` already carries the word-level memory hook; the note is what ties the lesson's items together.
- **Vocabulary-theme lessons** (shops, weather, the body) get a note only when the words share a real pattern (`-ería` = a shop). No pattern → no note; filler is worse than nothing.
- **The example obeys the same rule as every example:** only words taught by the end of that lesson. **The validator does not check this** (it checks shape and length) — verify by hand with `npm run taught -- <lang>`. **One exception:** a lesson *about* sounds or spelling (fr-u1l3, *L'écrit et l'oral*) may reuse the example words its own items already use — its cards do the same, since they teach how the language sounds, not words.

---

## Lesson (locked stub)

Only three fields are allowed — any additional field is a validation error.

```js
{ id: "ja-u1l2", title: "か row", locked: true }
```

---

## Item — kana

| field   | type    | required | notes |
|---------|---------|----------|-------|
| id      | string  | ✓        | pattern `^[a-z]{2}-u\d+l\d+-[a-z0-9]+$` |
| type    | `"kana"` | ✓       |       |
| front   | string  | ✓        | the hiragana/katakana character(s) displayed |
| reading | string  | ✓        | romaji; must be `[a-z]+` after `normalizeReading()` |
| meaning | `null`  | ✓        | must be `null` for kana |
| example | `null`  | ✓        | must be `null` for kana |
| hint    | string (opt) |     | visual/sound mnemonic shown on TeachCard; must be non-empty if present |

Each single-glyph kana **character** (not item) may appear in the corpus at most once.

**Yōon digraphs** (combination kana: きょ, しゃ, ぎょ…) are also `type: "kana"`, but the `front` is
**two glyphs**. They're a combination of already-learned kana, so they're exempt from: the
single-character KanjiVG stroke requirement (no own stroke entry), the one-introduction-per-kana
invariant, and the gojūon-order/teach-front-scope checks. In the engine they teach reading-based
(Teach → Choice → Type), never trace; on the Ladder they appear in their own Yōon table (not the
gojūon grid). They count toward a lesson's card-density.

## Item — vocab

| field   | type              | required | notes |
|---------|-------------------|----------|-------|
| id      | string            | ✓        | same id pattern |
| type    | `"vocab"`         | ✓        |       |
| front   | string            | ✓        | Japanese word/phrase |
| reading | string            | ✓        | romaji; `[a-z]+` after normalization |
| meaning | string            | ✓        | English gloss; non-empty. **Must not be shared with another item in the same language** unless both are the same word in two scripts (same `reading`) — the produce card prompts with this string and accepts only this item's front, so two items under one gloss are one prompt with two right answers. Add a discriminator: `es-u14l4-todo` is `"all (masculine)"`, not `"all"`. `lint:curriculum` warns. |
| example | `{ jp, en }`      | ✓        | one sentence in each language |
| accept  | string[]          | ✓        | alternate accepted meanings for typed answers — **at least 3**. Graded by `checkMeaning` alongside `meaning`; a thin list marks correct recall wrong. |
| drill   | `{ jp, en }`      | ✓        | **short practice sentence** — see below. 3–8 tokens, no internal punctuation, must contain the `front`, **and must not be the `example` or a trim of it** |
| hint    | string (opt)      |          | memory hook shown on TeachCard; must be non-empty if present |

### Accent items — unit 1, lessons 1–3 only (the accent standard)

**Alex, 2026-09-12:** accents are taught as **hear → speak → type the character**, never as a meaning. The learner has to find the character on their own keyboard, because a learner who cannot type é cannot write the language.

```js
// ❌ what ships today — teaches a WORD that happens to contain the accent
{ id: "fr-u27l1-eaigu", type: "vocab", front: "le bébé", reading: "lebebe", meaning: "baby", … }

// ✅ intended — the accent IS the card
{ id: "fr-u27l1-eaigu", type: "vocab", front: "é", … }
```

⚠️ **That second line is the INTENT, not a copyable item — it does not validate.** `meaning` is hard-required and non-empty for `vocab`, and `example` must be `{ jp, en }`. What those hold for a bare character is **unresolved**: the obvious fill (`meaning: "the acute accent"`) recreates the meaning card the standard exists to delete.

**The working rule, converged on independently by three crew seats (2026-09-13) — it covers every lesson with no carve-out:**

> **Type the smallest string that cannot be shortened without losing what is being taught.**
> Test: *is every character the learner types load-bearing for the sound?*
> `le bébé` = 7 chars, 1 load-bearing → fails. `é` = 1/1. `eau` = 3/3. `hva` = 3/3.

| the lesson teaches | type | examples |
|---|---|---|
| a single character | the character | `é` `ç` `ü` `ñ` `ø` |
| a digraph / trigraph — **these ARE typeable targets, not exceptions** | the grapheme | `eau` `ai` `oi` `gn` `ill` `ei` `sch` `kj` `ão` `lh` |
| a process (silence, elision, liaison) — no character exists | the minimal word or pair | `petit` `l'homme` `hva` `vous avez` |

**Why the word is right for the process case and wrong for accents — the mechanical reason, not a preference:** the diacritic fold means `bebe` passes for `bébé`, so the accent is optional and the word card teaches nothing. **A silent letter does not fold away** — typing `petit` forces the `t`, `hva` forces the `h`. The word card fails for accents for exactly the reason Alex objected to it, and works for silence for the same reason.

**Lesson shape, settled by Alex 2026-09-13:** every special letter the language has as its own glyph card, **plus a minimal exemplar word** so the lesson is not a bare alphabet (`ø` as a glyph card, then `ei øy`). **A short lesson is fine** — Norwegian has four special letters and does not invent two more, and the exemplar word is what fills it with real content. (The engine does give every item three screens plus spaced review, so the floor is a real lesson — but **that is not the justification**: the 3× applies to every lesson equally and cancels out, so a short lesson is genuinely short. The shape is the reason, not the multiplier.) ⚠️ **Never repeat an id to pad the count** — duplicate ids are a hard validator error. The principle that decides close calls: *unit 1 gets the learner pronouncing the letters before they are handed a word.* Full shape + the per-language inventory in `RUNBOOK-new-language.md` §4.

**Scope is literally unit 1, lessons 1–3.** Every other unit keeps teaching sounds through real vocabulary — that rule is unchanged and still correct.

⚠️ **Three fronts are already taken.** **`é` in pt is `pt-u1l1-e`** (the copula, *inside* the lesson in scope — u1l1 pairs it against `e`/"and" deliberately, and re-using it means an id change, which **wipes that item's mastery**); `à` in fr is `fr-u6l2-a`; `à` in pt is `pt-u12l3-a`. Everything else is free. Check with `npm run taught -- <lang>` before committing to a front.

⚠️ **`fr-u1l3` is the worst case still open and needs replacing, not adjusting.** *(This said `fr-u27l3` until 2026-10-11; that id is now a grammar lesson in a different unit — see the filename note below.)* All seven of its fronts are French grammar **terminology** — `la consonne finale`, `le h muet`, `le e muet`, `l'élision`, `la liaison`, `l'accent aigu`, `l'accent grave` — so the learner types *the name of the character* to learn the character. The last two are now straight duplicates in purpose of l1's `é` and `è` glyph cards, which have shipped.

✅ **French's glyph cards have SHIPPED, and its unit 1 now has FIVE lessons.** *(This said "only THREE lessons" until 2026-10-11.)* `fr-u1` carries `type: "glyph"` cards in l1 (`é è ê ô`), l2 (`û ï ç œ`), l4 (`eau au ai oi`) and l5 (`ui gn ill`), **added in front of the word cards, never replacing them**, exactly as the rule below requires. l3 is the one lesson with no glyph cards, because what it teaches is a process. **Item ids embed the unit and lesson a card was FIRST authored in.** Once a language is on `main`, a card that moves lessons **keeps its old id** — a new id wipes every learner's mastery on it. Nothing reads the unit from an id (the engine never does; `npm run taught` uses the unit's own number since 2026-12-08), so a stale `uN` in an id is harmless. Any reorder belongs in the same pass as the l3 rewrite.

🚨 **ADD the glyph cards IN FRONT OF the existing word cards — never replace them.** Every word in unit 1 lessons 1–3 is taught in exactly one place, that lesson, in all five languages (measured: no 18/18, fr 21/21, es 19/19, pt 19/19, de 18/18). Replacing deletes the word from the course — including Norwegian's `å være`, *to be*. Teach order is authored order, so glyphs placed first still means the learner meets the letters before any word. Full detail + the per-language table in `RUNBOOK-new-language.md` §4.

✅ **THE ENGINE IS READY — `type: "glyph"` merged to `main` 2026-09-13.** The copyable, validated shape is in `RUNBOOK-new-language.md` §4. What remains is **audio for the new ids** (every clip today is of a word, not a letter) and the keyboard hint, which Alex has deferred. Neither blocks authoring: the typing card works now and the listening cards light up when the clips land.

⚠️ **Still true before you author:** Two Feature-lane prerequisites are outstanding and both are Alex's call — `BUILD-BRIEF-language-blueprint.md` §3e has the detail:
1. **Meaning cards cannot be turned off.** `eligibleKinds()` always offers `choice` **and** `type:meaning` **and** `choice:reverse`, and `listen:choice` on a vocab item shows **meaning options** — so even the "hear" card is a meaning card. A flag must gate all of them together. `ITEM_KEYS` is a closed set with no field for it.
2. ~~**"Hear" needs 51 clips that do not exist.**~~ ✅ **CLEARED 2026-09-13** — `main` generated the missing clips (de 480 · no 480 · pt A2 720 · fr 14). Unit 1 lessons 1–3 went from **51 silent to 1**: fr 0/21 · es 0/19 · de 0/18 · no 0/18 · pt **1**/19. The one holdout is **`pt-u1l1-econj`** (front `e`, "and") — a single-letter front, and the only card in scope whose companion still has nothing to say. **`speak` needs the clip too**: SpeakCard plays it *then* arms the mic, so with none it asks the learner to pronounce a character they have never heard.
3. ✅ **A non-folding typed check — DONE, and this item used to say the opposite.** It read that `checkProduce("e", { front: "é" })` is **true** and that "without this the standard is a no-op". **Measured 2026-10-09: it returns `false`.** The bare letter is rejected, `é` is accepted, `ss` is rejected for `ß`. ⚠️ `normalizeReading` DOES still fold é/è/ê to `"e"` — that half was accurate — so do NOT "repair" it; `checkProduce` simply no longer routes this comparison through it, and the reading fold is load-bearing elsewhere.
4. **The keyboard popup** Alex asked for. `item.hint` renders only on TeachCard, never on the typing card — there is no surface for it yet.

**Before a bespoke flag is built, look at `type: "kana"`.** It is already this card: `meaning: null`, front = the glyph, `type:meaning` auto-rewritten to "type the character", `listen:choice` showing glyph options instead of meanings. The meaning card suppresses itself, with no new field. It is blocked only by the type being Japanese-named and by the script policy below — which **already flags generalising `kana` → `glyph`** for Korean/Russian/Mandarin/Hindi. Doing it once serves this and the next four languages.

⚠️ **French's unit 1 is `src/data/fr/unit1.js`, and filename now matches `order` across fr.** *(This said `unit27.js` until 2026-10-11, when `unit27.js` was measured carrying `order: 27` — "Un peu de grammaire". The historical offset is gone.)* Still edit by unit `order` rather than trusting the filename, because nothing enforces that they agree.

---

## Item — kanji

A kanji is a **glyph that carries meaning**: it has stroke data like a kana (single character,
KanjiVG-traced) AND a meaning + example like a vocab. In the engine it teaches like a word —
recognition/recall test the **meaning** (choice + typed), production is **stroke tracing** at high
rungs. Allowed only in `a1`+ stage units. KanjiVG entry required (add the char to
`scripts/fetch-kanjivg.mjs` and regenerate).

| field   | type              | required | notes |
|---------|-------------------|----------|-------|
| id      | string            | ✓        | same id pattern |
| type    | `"kanji"`         | ✓        |       |
| front   | string            | ✓        | a single kanji; must have a KanjiVG stroke entry |
| reading | string            | ✓        | romaji; `[a-z]+` after normalization |
| meaning | string            | ✓        | English gloss; non-empty. **Must not be shared with another item in the same language** unless both are the same word in two scripts (same `reading`) — the produce card prompts with this string and accepts only this item's front, so two items under one gloss are one prompt with two right answers. Add a discriminator: `es-u14l4-todo` is `"all (masculine)"`, not `"all"`. `lint:curriculum` warns. |
| example | `{ jp, en }`      | ✓        | one sentence in each language |
| accept  | string[]          | ✓        | alternate accepted meanings — **at least 3** (see `accept` under the drill rules) |
| drill   | —                 | ✗        | 🚨 **NEVER AUTHOR ONE ON A KANJI.** This row said `{ jp, en }` (opt) until 2026-10-10, and a seat read it and wrote 107 of them. `canCloze`, `canParticleCloze` and `canSentence` each require `type === "vocab"`, so **no card can ever read a kanji's drill** — it is dead weight that reads in the source like a decision. `tests/unit/drill-corpus.test.mjs` → *"only vocab items carry a drill"* fails on it. ⚠️ `src/data/lint.js` still lists `drill` in the kanji `optional` set (Feature lane's file, filed not edited). |
| hint    | string (opt)      |          | memory hook; non-empty if present |

---

## `drill` — the short practice sentence (and why `example` is not enough)

**`example` teaches. `drill` is what the engine can take apart.** They are different jobs
and one sentence cannot do both.

`example` should be as rich as the level deserves — at B1/B2 that means long, subordinate,
idiomatic:

> *"La concertation entre les pays avance lentement, mais elle seule permet d'éviter une crise ouverte."*

That sentence is doing real teaching work and must not be shortened. But two cards need to
manipulate the sentence mechanically, and they both fail on it:

- **`cloze:choice`** blanks the target word out of its sentence — needs the `front` present.
- **`sentence:build`** rebuilds the sentence from tiles — needs **3–8 whitespace tokens and no
  sentence-internal punctuation**, or there are too many tiles to be a question rather than a chore.

Measured against the shipped corpus, that is why those two cards reach only **36–63%** of items:
not a routing bug, just how the examples happened to be written. `drill` fixes it without
touching a single `example`.

⚠️ **MEASURED 2026-10-09, AND THIS IS WHY THE TWO RULES BELOW ARE NOW REQUIRED RATHER THAN SUGGESTED.** Over 28,939 shipped vocab cards, **7,472 (26%) give the learner only one sentence** — and nothing checked it: `drill` was listed OPTIONAL in `src/data/lint.js`’s field spec, `contract.js` validated only its SHAPE when present, and `ship-gate.mjs` checked the token bound and front-verbatim only for drills that already existed.

| lang | one-sentence cards | cause |
|---|---|---|
| ja | **3,602 (88%)** | almost no drills at all — 12% coverage, 3% in pre-A1 |
| pt | **1,659 (55%)** | a drill on every card, and 55% repeat the example |
| hi | 656 (20%) | B1/B2 |
| id | 577 (19%) | — |
| ru | 323 (10%) | — |
| fr · es | 215 · 211 (7%) | — |
| de · no | 123 · 106 (4% · 3%) | the standard, met |

**ja and pt fail the same rule for opposite reasons, which is why the rule names both.** Japanese was authored first, before this standard existed, and graded **D on build and D− on teach** against de/no/ru at A-/A. `tests/unit/teach-quality.test.mjs` now ratchets both properties per language, and **a language with no entry in that table is held to a ceiling of ZERO** — so Italian, Dutch and English are held to this from their first card rather than earning a retrofit.

**The rules (lint reports each one, so you find out while authoring):**

| rule | why |
|---|---|
| 3–8 whitespace tokens | fewer is not a sentence; more is a tile-sorting chore. Not checked for `ja` — Japanese is written without spaces |
| no `, ; : ! ? …` and no mid-sentence `.` | `sentence:build` rejects punctuation-only tiles |
| must contain the item's `front` | or `cloze:choice` has nothing to blank. Matched accent- and case-insensitively, so `"BONJOUR mon ami"` satisfies front `bonjour` |
| same `{ jp, en }` shape as `example` | the `jp` key is historical — it holds the target language, whatever it is |
| ⚠️ **REQUIRED on every vocab card, and it must NOT be the `example` or a clause trimmed off it** | `practice = (item) => item?.drill ?? item?.example` (`cardRouting.js:243`), and **both** `canCloze`/`blankExample` and `sentenceTokens` read `practice(item)` while the teach card shows `example`. With no drill, or a drill that repeats the example, the learner meets that word in **ONE sentence, three times** — teach, cloze, sentence-build. The repetition becomes re-reading instead of transfer. Make it a different **situation**, not a paraphrase. |
| ⚠️ **`accept[]` carries at least 3 entries** | `checkMeaning` grades a typed answer against `meaning` plus every `accept`, so that list is the entire margin for a learner who recalls the word but reaches for another English synonym. A thin list marks correct recall WRONG, which is the punishing feedback `CLAUDE.md` says to design out. |
| 🚨 **A DRILL REPLACES THE EXAMPLE — IT NEVER ADDS TO IT** | `practice` is a `??` chain, so the moment a drill exists, **every routing decision reads the drill and the example is never consulted again.** A drill that routes less than the example *removes* a card. Measured 2026-10-10: **55 pre-A1/A1 ja cards lost `sentence:build`** this way in one pass, each because the shipped example opened with the front and the new drill did not. **A card with a good example and no drill beats a card with a worse drill.** |
| 🚨 **`ja`: the drill must OPEN with `<front><particle>`** | ja `sentenceTokens` is one pattern — `[word][particle][rest]` — and it checks `jp.startsWith(front)` plus a `CORE_PARTICLES` character (`は が を に へ で と も の`) *immediately* after it. `さかなをたべます。` routes; `いぬがさかなをみます。` does not, although the front is present and the sentence is better Japanese. So before you author a ja drill, check whether the example already opens that way — if it does, yours must too. |
| 🚨 **a 1-character ja front cannot cloze AT ALL** | `canCloze` requires `[...front].length >= 2`, so `に` `ご` `じ` `は` can never take the word-cloze. Such a card earns a drill **only** if the drill wins `sentence:build` or `particle:choice`; otherwise the drill routes nothing. |
| **run `node --test tests/unit/drill-corpus.test.mjs` after every unit** | It is the only check in the repo that sees any of the three rules above. `validate:content` and `lint:curriculum` both pass a drill that routes nothing, because their question is *is this well-formed*, not *does the router do anything with it*. |

**NOT optional any more.** This paragraph said *"Optional, and staying optional"* until
2026-10-10 — directly under the two REQUIRED rules above it, which is how a crew ends up
believing the sentence it read first. Every new vocab card carries a `drill` and at least
three `accept[]` entries. Shipped cards that predate the rule are held by the per-language
ceilings in `tests/unit/teach-quality.test.mjs`: the debt may only shrink, so an item with no
drill is a card already counted against its language, not a free choice.

**Use vocab already taught at or before this unit** — the same teach-before-use rule as `example`
(RUNBOOK §4). A drill is a *simplification* of the example's idea, not a new sentence with new
words in it.

---

## Script policy — which languages get a glyph section (and trace)

**The rule: a language gets a glyph section + the `trace` card when its script is NEW to
the learner. A language written in a script the learner already reads does not.**

Decided 2026-07-31 (Alex), when French raised the question. The unit of decision is the
**script**, not the language — so this splits the 20 planned languages into two groups,
not twenty.

### New script → glyph items + trace

Japanese (kana, kanji) today; **Korean** (Hangul), **Russian** (Cyrillic), **Mandarin**
(hanzi), **Hindi** (Devanagari) when they land. These get the full treatment: a Ladder
grid showing glyph coverage, `type: "kana"`-style glyph items, and the `trace` card.

Trace earns its place here because **stroke order is a real, rule-governed system** — it
affects legibility and dictionary lookup, and is taught and enforced natively. Writing
the glyph by hand *is* the production skill.

⚠️ **Two** things block a new non-Latin script today, both real work. *(This said three until
2026-10-11; point 2 had shipped.)*

1. **Stroke data.** `src/data/kanjivg.js` holds **934** entries — every one Japanese, zero
   Latin. *(It said 390 until 2026-10-11; re-derive this number rather than quoting it.)*
   KanjiVG is a *Japanese* dataset; Hangul, Cyrillic and Devanagari each need
   their own source.
2. ~~**Item types.**~~ ✅ **DONE — `VALID_ITEM_TYPES` is `["kana", "vocab", "kanji", "glyph"]`**
   (measured in `src/data/contract.js`, 2026-10-11). *This item read `["kana", "vocab", "kanji"]`
   and called the generic `glyph` type an unbuilt contract change; it shipped, and the five
   Latin-script languages already author glyph cards with it.* What a new non-Latin script
   still needs from this list is nothing — only the stroke data in point 1.
3. **`isTraceable`** (`src/store/cardRouting.js`) hardcodes those two Japanese types.

### Latin script → a sounds & accents section, never trace

French, Spanish, German, Italian, Portuguese, Dutch, Polish, Turkish, Indonesian,
Vietnamese, Norwegian, Swedish, Swahili, Yoruba, Twi.

**Do not build a traceable a–z.** The learner already writes Latin letters, so tracing
them is busywork — and it is the same defect class as two bugs found on 2026-07-31,
where `type:reading` displayed `salut` and asked the learner to type `salut`, and `build`
displayed the word and asked them to assemble its own spelling. Both *routed*; neither
*taught*. **"Does it route?" is not "does it teach?"** — check every card kind against a
new language for a prompt that is its own answer.

What IS new to the learner in a Latin-script language is the **sound-to-spelling map**:
the accented characters (`é è ê ë à â ç î ï ô ù û œ`) and the multi-letter spellings
(`ou`, `eau`, `ai`, `oi`, `on`, `an`, `in`, `gn`, `ill`), plus silent final consonants and
liaison. A learner meeting `août` or `s'il vous plaît` has no idea what sound comes out.
That deserves its own unit and its own Ladder section — built from `teach`,
`listen:choice`, `listen:type` and `choice`, **not** `trace`. See
`BUILD-BRIEF-fr-sounds.md`. It has a hard dependency on generated audio.

### The `pre-a1` stage is the script band, not a difficulty band

`pre-a1` exists so Japanese can teach kana *before* A1 proper. **A Latin-script language
has no `pre-a1` units at all** — and must not be given an empty one as a placeholder.
An empty stage cannot satisfy `complete` (`total > 0 && done === total`), which pinned
French learners to a dead Pre-A1 rung forever and printed "Lessons for Pre-A1 coming
soon." on their own rung from lesson 1 on. A sounds unit belongs at the **start of A1**,
not in a `pre-a1` band.

---

## CEFR levels

Valid values (in order): `"A1"` `"A2"` `"B1"` `"B2"`.

---

## Card kinds (`LIVE_CARD_KINDS`)

The lesson runner routes items to one of these card types based on the item's
mastery rung. `LIVE_CARD_KINDS` in `src/data/contract.js` is the canonical list.
Adding a new card kind requires updating that list; wiring it without updating
the list will throw at runtime and fail CI smoke.

| kind          | rung         | description |
|---------------|--------------|-------------|
| `teach`       | 0 (learn)    | presentation card; no testing |
| `choice`      | 1 (RECOGNIZED) + learn check1 | 4-option multiple choice |
| `type:meaning`| 2 (RECALLED) + vocab learn check2 | type the English meaning |
| `type:produce`| 3+ kana + kana learn check2 | type the rōmaji / kana |
| `build`       | 3+ vocab (PRODUCED) | assemble the reading from tiles |

✅ **Nothing is dormant any more — all fifteen kinds in `LIVE_CARD_KINDS` ship.** *(This section carried a "Dormant (not yet wired)" table listing `trace` and `speak` until 2026-10-11, long after both shipped. CLAUDE.md had already recorded that they were live, so the two docs contradicted each other, and a stale "not yet wired" row reads as an invitation to build it twice.)* The kinds the table above omits are also live: `choice:reverse`, `listen:choice`, `listen:type`, `type:reading`, `cloze:choice`, `particle:choice`, `sentence:build`, `conjugate`, `trace` (KanjiVG touch-to-trace) and `speak`. **Read `LIVE_CARD_KINDS` in `src/data/contract.js` for the canonical list — not this table, which is a summary and has rotted once already.**

---

## Validation rules (hard — exit non-zero)

1. All ids match their respective regex patterns.
2. No duplicate unit, lesson, or item id across the corpus.
3. Unit `order` values are 1-indexed and contiguous per language.
4. Lesson `lesson` numbers are 1-indexed and contiguous per unit.
5. Locked lesson stubs contain only `{ id, title, locked }`.
6. Every playable lesson has a valid `cefr` field.
7. Kana items have `meaning: null` and `example: null`.
8. Vocab items have a non-empty `meaning` and a `{ jp, en }` example.
9. Each `reading` is `[a-z]+` after `normalizeReading()` (no stray kana or spaces).
10. Each kana *character* appears in at most one item across the corpus.
11. Items contain only known fields: `{ id, type, front, reading, meaning, example, accept, hint }`.
    Any unknown key is a hard error. `hint` must be a non-empty string if present.
12. Each **vocab** `front` (word) appears in at most one item — a word gets a single
    home; teaching it twice is a duplicate to dedupe. A vocab front *may* coincide
    with a kana item's front (e.g. the number-word `に`/`ご` is the same character as
    the kana — that kana→word reuse is intentional); only vocab-vs-vocab collisions error.
13. Every unit has a valid `stage` (`pre-a1 | a1 | a2 | b1 | b2`).

## Validation rules (warnings — advisory)

- A choice card needs ≥ 3 same-type distractors at/below the item's CEFR level.
  Fewer options make guessing trivial.
- Multi-word vocab meanings (e.g. `"good morning"`) with an empty or absent `accept[]`
  will reject plausible typed paraphrases (e.g. `"morning"`). Add synonyms to `accept`.

---

## Curriculum lint (`npm run lint:curriculum`)

A second, authoring-focused gate (`src/data/lint.js`, run by `scripts/lint-curriculum.mjs`)
layered on top of `validateContent`. It automates the mechanical rules an author would otherwise
check by hand, so authored units self-certify in CI. Brief: `docs/shipped/BUILD-BRIEF-curriculum-lint.md`.
The CLI runs **both** `validateContent` and `lintCurriculum`, so a green run means every
mechanical rule passed.

**The lint adds (beyond the contract above):**

- **Per-type exact key sets** — a `kana` item may not carry `accept`; a `vocab` item must have
  `accept` (may be empty); required keys per type must be present.
- **Reading style** — lowercase romaji, charset `[a-z]` + macrons `ō ū ā ē ī`; long o/u must be a
  macron (`kōhī`), not `ou`/`oo`/`uu`. Native `ei`/`ii` stay literal (`sensei`, `ōkii`).
- **`を` / `ヲ` must read `"wo"`.**
- **Gojūon order** — within a script (kana) unit, kana appear in dictionary order (rows in order;
  dakuten g/z/d/b/p after the base set).
- **Teach-front scope** — a kana/kanji *teach* front may only use glyphs already introduced (its
  own single new glyph excepted). Vocab and example words are exempt (the reading carries them).
- **Density** — ~5–8 word cards (vocab/kanji) per lesson (warning outside that band; **error at 0**).
- **Kanji rules (live — the `kanji` type shipped)** — stroke data required, fronts globally unique
  (with vocab), allowed only in `a1`+ stages.

**What the lint does NOT check:** language *naturalness* — particle choice, register (です/ます),
idiomatic collocation, whether a sentence is something a native would say. No test can read meaning;
that is the **batched native-speaker review** gate, required before any "professional / certified /
JLPT-aligned" claim or store launch.

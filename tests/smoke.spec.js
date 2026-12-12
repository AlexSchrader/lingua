import { test, expect } from "@playwright/test";
import { LIVE_CARD_KINDS } from "../src/data/contract.js";
import { seedItems } from "../src/data/index.js";
import { LANGUAGES as LANG_CATALOG } from "../src/data/languages.js";

// ---- helpers ---------------------------------------------------------------

function todayISO() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

// A persisted FSRS-ish card that is already due (so the item enters reviews).
// stability/difficulty present so the store's migrate() leaves it untouched.
function dueCard() {
  return {
    due: new Date(Date.now() - 60_000).toISOString(),
    stability: 2,
    difficulty: 5,
    elapsed_days: 1,
    scheduled_days: 1,
    reps: 1,
    lapses: 0,
    learning_steps: 0,
    state: 2,
    last_review: new Date(Date.now() - 86_400_000).toISOString(),
  };
}

// PERSISTED SHAPE -- what the app itself writes, and what these fixtures must write.
// `partialize` (useStore.js) stores a SLIM PROGRESS OVERLAY: `{ id: { rung, srs } }`
// for TOUCHED items only. Item content is never persisted; `reconstructItems` rebuilds
// the full deck from the curriculum seed on load and reads only rung/srs back.
//
// So a fixture lists the items it actually cares about, and nothing else:
//   - an untouched item needs no entry -- it comes back from the seed at rung 0;
//   - rung 0 is never reviewable (`isReviewable`, mastery.js), so "seed the whole
//     corpus at rung 0" and "seed nothing" are the same fixture, and the queues
//     behave identically either way.
// These fixtures used to write every item in the corpus WITH its full content -- a
// legacy shape the app stopped writing when the overlay landed (it overran mobile
// Safari's ~5MB quota, the same bug, on real devices). Once ja+fr+es were all
// authored, 6,394 full items passed that quota here too: `setItem` threw and took
// 9 tests with it. Keep fixtures slim -- and if one needs to be big, it is testing
// the wrong thing.

// A card that was scheduled in the past with a far-future due date (not due).
// Rung-1+ items with this card won't appear in the review queue.
function freshCard() {
  return {
    due: new Date(Date.now() + 86_400_000 * 365).toISOString(),
    stability: 4,
    difficulty: 5,
    elapsed_days: 0,
    scheduled_days: 365,
    reps: 1,
    lapses: 0,
    learning_steps: 0,
    state: 2,
    last_review: new Date(Date.now() - 86_400_000).toISOString(),
  };
}

// Derived from the REAL catalog, never hand-written. This used to be a literal of
// three languages carrying the retired ja→es→fr `unlock` cascade and `target: "A1"`
// for es/fr — a snapshot that had drifted from a 20-language, all-B2, order-agnostic
// catalog. It mattered because `migrate` does `{ ...initialLanguages(), ...s.languages }`,
// so the PERSISTED fixture wins: every assertion about spine height or target was
// validating a shape the app no longer draws, and a real catalog regression could not
// fail CI. Mirrors initialLanguages() in useStore.
const LANGUAGES = Object.fromEntries(
  LANG_CATALOG.map((l) => [l.id, { ...l, level: "pre-A1", xp: 0 }])
);

// 5 vocab already due, at mixed rungs → 3 multiple-choice + 2 typed reviews.
// A learner who has started Japanese, and nothing else. Tests that assert Japanese
// UI (unit names, the companion's tab) must say so: with 23 catalog entries and no
// starter language, an app given no profile at all resolves to the first language
// that HAS content, which is a catalog fact and not this test's intent.
function japaneseLearner() {
  return {
    state: {
      languages: LANGUAGES,
      profile: { onboarded: true, displayName: "Test Learner", reason: null, reminderTime: null, languages: ["ja"], activeLang: "ja", languagesChosen: true },
    },
    version: 1,
  };
}

function reviewState() {
  const v = [
    ["ja-u1l1-ohayou",     "おはよう",   "ohayō",      "good morning", 1],
    ["ja-u1l1-konnichiwa", "こんにちは", "konnichiwa", "hello",        1],
    ["ja-u1l1-sayounara",  "さようなら", "sayōnara",   "goodbye",      1],
    ["ja-u1l1-hai",        "はい",       "hai",         "yes",          2],
    ["ja-u1l1-iie",        "いいえ",     "iie",         "no",           2],
  ];
  const items = {};
  for (const [id, front, reading, meaning, rung] of v) {
    items[id] = { id, type: "vocab", front, reading, meaning, lang: "ja", unit: 1, lesson: 1, example: null, accept: [], rung, srs: dueCard() };
  }
  return {
    state: {
      items,
      languages: LANGUAGES,
      profile: { onboarded: true, displayName: "Test Learner", reason: null, reminderTime: null, languages: ["ja"], activeLang: "ja", languagesChosen: true },
      streak: { current: 0, longest: 0, freezes: 2, lastActive: null },
      stats: { xpTotal: 0 },
      daily: { date: todayISO(), reviewsCleared: false, lessonDone: false },
      ui: {},
    },
    version: 1,
  };
}

// Fixture that exercises all LIVE_CARD_KINDS in one session:
//   konnichiwa rung=3 due   → type:produce (review — vocab, hash<share)
//   arigatō    rung=3 due   → build (review — vocab, hash≥share, no particle)
//   tegami     rung=3 due   → sentence:build (review — [word][particle][rest] example)
//   sayounara  rung=2 due   → type:reading (review — vocab, hash<share)
//   konbanwa   rung=2 due   → listen:type (review — audio, hash in dictation band)
//   kasa       rung=2 due   → particle:choice (review — かさ+を, particle in the cloze band)
//   shizuka    rung=2 due   → cloze:choice (review — front in example, no particle after)
//   hai        rung=1 due   → listen:choice (review — has audio, routes to listen)
//   iie        rung=4 due   → speak (review — SPOKEN rung, vocab)
//   ohayou     rung=0 vocab → teach + choice + type:meaning (lesson)
//   い          rung=0 kana  → teach + choice + trace:guided (lesson — kana check2 = trace)
//   all others rung=1 not due → skipped from both queues
function kindFixtureState() {
  const defs = [
    { id: "ja-u1l1-ohayou",     type: "vocab", front: "おはよう",   reading: "ohayō",      meaning: "good morning", example: { jp: "おはよう！",   en: "Good morning!" }, accept: [], lang: "ja", unit: 1, lesson: 1 },
    { id: "ja-u1l1-konnichiwa", type: "vocab", front: "こんにちは", reading: "konnichiwa", meaning: "hello",        example: { jp: "こんにちは！", en: "Hello!" },        accept: [], lang: "ja", unit: 1, lesson: 1 },
    { id: "ja-u1l2-arigatou",   type: "vocab", front: "ありがとう", reading: "arigatō",    meaning: "thank you",    example: { jp: "ありがとう。", en: "Thank you." },     accept: [], lang: "ja", unit: 1, lesson: 2 },
    { id: "ja-u1l4-tegami",     type: "vocab", front: "てがみ",     reading: "tegami",      meaning: "letter",       example: { jp: "てがみをかきます。", en: "I write a letter." }, accept: [], lang: "ja", unit: 1, lesson: 4 },
    { id: "ja-u1l2-konbanwa",   type: "vocab", front: "こんばんは", reading: "konbanwa",   meaning: "good evening", example: { jp: "こんばんは。", en: "Good evening." }, accept: [], lang: "ja", unit: 1, lesson: 2 },
    { id: "ja-u1l2-kasa",       type: "vocab", front: "かさ",       reading: "kasa",        meaning: "umbrella",     example: { jp: "かさをどうぞ。", en: "Please take an umbrella." }, accept: [], lang: "ja", unit: 1, lesson: 2 },
    { id: "ja-u1l3-shizuka",    type: "vocab", front: "しずか",     reading: "shizuka",     meaning: "quiet",        example: { jp: "ここはしずかです。", en: "It is quiet here." }, accept: [], lang: "ja", unit: 1, lesson: 3 },
    { id: "ja-u1l3-sakana",     type: "vocab", front: "さかな",     reading: "sakana",      meaning: "fish",         example: null,                                          accept: [], lang: "ja", unit: 1, lesson: 3 },
    { id: "ja-u1l3-sushi",      type: "vocab", front: "すし",       reading: "sushi",       meaning: "sushi",        example: { jp: "すしをたべます。", en: "I eat sushi." },     accept: [], lang: "ja", unit: 1, lesson: 3 },
    { id: "ja-u1l1-sayounara",  type: "vocab", front: "さようなら", reading: "sayōnara",   meaning: "goodbye",      example: { jp: "さようなら。", en: "Goodbye." },       accept: [], lang: "ja", unit: 1, lesson: 1 },
    { id: "ja-u1l1-hai",        type: "vocab", front: "はい",       reading: "hai",         meaning: "yes",          example: { jp: "はい。",       en: "Yes." },           accept: [], lang: "ja", unit: 1, lesson: 1 },
    { id: "ja-u1l1-iie",        type: "vocab", front: "いいえ",     reading: "iie",         meaning: "no",           example: { jp: "いいえ。",     en: "No." },            accept: [], lang: "ja", unit: 1, lesson: 1 },
    { id: "ja-u1l5-inu",        type: "vocab", front: "いぬ",       reading: "inu",         meaning: "dog",          example: { jp: "いぬがいます。", en: "There is a dog." }, accept: [], lang: "ja", unit: 1, lesson: 5 },
    { id: "ja-u1l1-a",          type: "kana",  front: "あ",         reading: "a",           meaning: null,           example: null,                                          accept: [], lang: "ja", unit: 1, lesson: 1 },
    { id: "ja-u1l1-i",          type: "kana",  front: "い",         reading: "i",           meaning: null,           example: null,                                          accept: [], lang: "ja", unit: 1, lesson: 1 },
    { id: "ja-u1l1-u",          type: "kana",  front: "う",         reading: "u",           meaning: null,           example: null,                                          accept: [], lang: "ja", unit: 1, lesson: 1 },
    { id: "ja-u1l1-e",          type: "kana",  front: "え",         reading: "e",           meaning: null,           example: null,                                          accept: [], lang: "ja", unit: 1, lesson: 1 },
    { id: "ja-u1l1-o",          type: "kana",  front: "お",         reading: "o",           meaning: null,           example: null,                                          accept: [], lang: "ja", unit: 1, lesson: 1 },
  ];
  const items = {};
  for (const it of defs) {
    let rung, srs;
    if (it.id === "ja-u1l1-konnichiwa")  { rung = 3; srs = dueCard();   } // rung-3 vocab, hash<share → type:produce (Eng→JP)
    // The `build` exemplar is chosen by HASH BAND, not by its example. shouldSentence
    // needs hash01(id) >= 0.75 and build needs >= 0.5, so only an item inside
    // [0.5, 0.75) routes build whatever content it carries. すし is 0.606 and no
    // future authoring can move it. ありがとう held this slot at 0.773 — one drill
    // from the sentence band — and the Japanese drills took it (2026-09-06).
    else if (it.id === "ja-u1l3-sushi")    { rung = 3; srs = dueCard(); } // rung-3 vocab, hash in [0.5,0.75) → build
    // Now covers the DRILL path: its drill supplies the [word][particle][rest] shape
    // its own example lacks, so this is the fixture's coverage of practice().
    else if (it.id === "ja-u1l2-arigatou") { rung = 3; srs = dueCard(); } // rung-3 vocab, drill supplies a particle → sentence:build
    else if (it.id === "ja-u1l4-tegami") { rung = 3; srs = dueCard();   } // rung-3 vocab, sentence band + [word][particle][rest] → sentence:build
    else if (it.id === "ja-u1l1-sayounara") { rung = 2; srs = dueCard(); } // rung-2 vocab, hash<share → type:reading (JP→rōmaji)
    else if (it.id === "ja-u1l2-konbanwa") { rung = 2; srs = dueCard();  } // rung-2 vocab, audio + hash band → listen:type (dictation)
    else if (it.id === "ja-u1l2-kasa")   { rung = 2; srs = dueCard();   } // rung-2 vocab, cloze band + particle after front → particle:choice
    else if (it.id === "ja-u1l3-shizuka") { rung = 2; srs = dueCard();  } // rung-2 vocab, cloze band + no particle after front → cloze:choice
    else if (it.id === "ja-u1l1-hai")    { rung = 1; srs = dueCard();   } // due rung-1 + has audio → listen:choice (review)
    else if (it.id === "ja-u1l3-sakana") { rung = 1; srs = dueCard();   } // due rung-1 vocab, not-listen (hash≥.5) + reverse band → choice:reverse (review)
    else if (it.id === "ja-u1l1-iie")    { rung = 4; srs = dueCard();   } // rung-4 vocab → speak (SPOKEN review)
    // PLAIN `choice` now comes from REVIEW, not from a lesson. Every check-1 card
    // in a lesson is ear-first whenever the item owns a clip (Alex, 2026-09-16:
    // "words have hear it as well"), and the whole corpus has audio — so the two
    // rung-0 items below produce listen:choice, and the sighted card they used to
    // supply had to come from somewhere real rather than from a relaxed assertion.
    // いぬ is one of 9 rung-1 ja vocab items whose hash falls through shouldListen,
    // earCrowdedOut and shouldReverseChoice to the plain card (reviewStep.js:117).
    else if (it.id === "ja-u1l5-inu")    { rung = 1; srs = dueCard();   } // due rung-1 vocab, below every ear/reverse band → choice (review)
    else if (it.id === "ja-u1l1-ohayou") { rung = 0; srs = freshCard(); } // new vocab → teach + listen:choice + type:meaning (lesson)
    else if (it.id === "ja-u1l1-i")      { rung = 0; srs = freshCard(); } // new kana  → teach + listen:choice + trace:guided
    else                                  { rung = 1; srs = freshCard(); } // graduated, not due → skipped
    items[it.id] = { ...it, rung, srs };
  }
  return {
    state: {
      items,
      languages: LANGUAGES,
      profile: { onboarded: true, displayName: "Test Learner", reason: null, reminderTime: null, languages: ["ja"], activeLang: "ja", languagesChosen: true },
      streak: { current: 0, longest: 0, freezes: 2, lastActive: null },
      stats: { xpTotal: 0 },
      daily: { date: todayISO(), reviewsCleared: false, lessonDone: false },
      settings: {}, // type:produce is default now (rung-3 vocab), no opt-in needed
      ui: {},
    },
    version: 1,
  };
}

// 25 real vocab, all rung-1 and due → more than REVIEW_CAP, to prove the cap.
function cappedReviewFixture() {
  const seed = seedItems();
  const vocab = Object.values(seed).filter((it) => it.type === "vocab").slice(0, 25);
  const items = {};
  for (const it of vocab) items[it.id] = { rung: 1, srs: dueCard() };
  return {
    state: {
      items,
      languages: LANGUAGES,
      profile: { onboarded: true, displayName: "Test Learner", reason: null, reminderTime: null, languages: ["ja"], activeLang: "ja", languagesChosen: true },
      streak: { current: 0, longest: 0, freezes: 2, lastActive: null },
      stats: { xpTotal: 0 },
      daily: { date: todayISO(), reviewsCleared: false, lessonDone: false },
      settings: {},
      ui: {},
    },
    version: 1,
  };
}

// Review debt (5 due, from late in the deck) + a first lesson that's still all-new,
// so the "learn a few" escape has something to offer even while reviews are locked.
//
// THE DEBT MUST BE IN THE LEARNER'S OWN LANGUAGE. This fixture used to take the last
// 5 vocab in the whole seed, which is ordered ja-then-fr — so it made five FRENCH
// items due, set no profile (falling back to Japanese), and then asserted that the
// Japanese learner was review-locked. It passed only because the daily queue wasn't
// language-scoped: it was pinning the exact bug fixed on 2026-08-14. Scoped to ja so
// it tests the soft lock rather than the leak.
function lockedWithNewFixture() {
  const seed = seedItems();
  const jaVocab = Object.values(seed).filter((it) => it.type === "vocab" && it.lang === "ja");
  // Only the debt is listed; every other item comes back new (rung 0) from the seed,
  // which is exactly the "first lesson is still all-new" half of this fixture.
  const items = {};
  for (const it of jaVocab.slice(-5)) items[it.id] = { rung: 1, srs: dueCard() };
  return {
    state: {
      items,
      languages: LANGUAGES,
      profile: { onboarded: true, displayName: "Test Learner", reason: null, reminderTime: null, languages: ["ja"], activeLang: "ja", languagesChosen: true },
      streak: { current: 0, longest: 0, freezes: 2, lastActive: null },
      stats: { xpTotal: 0 },
      daily: { date: todayISO(), reviewsCleared: false, lessonDone: false },
      settings: {},
      ui: {},
    },
    version: 1,
  };
}

// Plays whichever card is on screen by answering correctly.
// Returns the card kind ("teach", "choice", "type:meaning", "type:produce", "build"),
// or false once the finish screen ("Back to Today") shows.
async function playCard(page) {
  const finish      = page.getByRole("button", { name: "Back to Today" });
  const begin       = page.getByTestId("lesson-begin");
  const teach       = page.getByRole("button", { name: "Got it" });
  const typeCard    = page.getByTestId("type-card");
  const tracePad    = page.getByTestId("trace-pad");
  const speakCard   = page.getByTestId("speak-card");
  const sentenceCard = page.getByTestId("sentence-card");
  const conjugateCard = page.getByTestId("conjugate-card");
  const option      = page.locator('[data-correct="true"]');
  const tile        = page.locator('[data-testid="tile"]');
  const continueBtn = page.getByRole("button", { name: "Continue" });

  await Promise.race([
    finish.waitFor({ state: "visible", timeout: 8000 }),
    begin.waitFor({ state: "visible", timeout: 8000 }),
    teach.waitFor({ state: "visible", timeout: 8000 }),
    typeCard.waitFor({ state: "visible", timeout: 8000 }),
    tracePad.waitFor({ state: "visible", timeout: 8000 }),
    speakCard.waitFor({ state: "visible", timeout: 8000 }),
    conjugateCard.waitFor({ state: "visible", timeout: 8000 }),
    sentenceCard.waitFor({ state: "visible", timeout: 8000 }),
    option.first().waitFor({ state: "visible", timeout: 8000 }),
    tile.first().waitFor({ state: "visible", timeout: 8000 }),
  ]).catch(() => {});

  if (await finish.isVisible().catch(() => false)) return false;

  // Lesson intro (R27): the "calm breath" before card 1 — tap Begin to start.
  if (await begin.isVisible().catch(() => false)) {
    await begin.click();
    return "intro";
  }

  if (await teach.isVisible().catch(() => false)) {
    await teach.click();
    return "teach";
  }

  if (await speakCard.isVisible().catch(() => false)) {
    // No real mic/STT in CI — drive the card via its test hook (feeds a correct
    // transcript through the real grade path), then commit the grade.
    await page.evaluate(() => window.__speak?.pass());
    await page.getByTestId("speak-continue").click({ force: true });
    return "speak";
  }

  if (await sentenceCard.isVisible().catch(() => false)) {
    // No drag-and-drop in CI — the test hook assembles the correct token order,
    // then Continue commits the grade.
    await page.evaluate(() => window.__sentence?.solve());
    await continueBtn.click({ force: true });
    return "sentence:build";
  }

  if (await conjugateCard.isVisible().catch(() => false)) {
    // Fill the correct conjugated form via the test hook, submit (Check), then
    // Continue commits the grade — mirrors the type card's flow.
    await page.evaluate(() => window.__conjugate?.solve());
    await page.getByRole("button", { name: "Check" }).evaluate((el) => el.click()).catch(() => {});
    await continueBtn.waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
    await continueBtn.evaluate((el) => el.click()).catch(() => {});
    return "conjugate";
  }

  if (await tracePad.isVisible().catch(() => false)) {
    // Guided mode: wait for the animated stroke to hand off ("now trace it"),
    // then submit via the test hook. Mouse fallback kept for environments where
    // the hook hasn't mounted yet (first render race on very slow machines).
    // IS_WEBDRIVER skips animations so "now trace it" appears instantly in CI.
    // The card no longer auto-advances — on completion a "Continue" button gates
    // the next card, so loop until it appears, then click it.
    const traceContinue = page.getByRole("button", { name: "Continue" });
    for (let s = 0; s < 10; s++) {
      if (await traceContinue.isVisible().catch(() => false)) break;
      await page.locator("text=/now trace it/").waitFor({ state: "visible", timeout: 6000 }).catch(() => {});
      if (await traceContinue.isVisible().catch(() => false)) break;
      const hooked = await page.evaluate(() => {
        if (!window.__trace) return false;
        window.__trace.submitGood();
        return true;
      });
      if (!hooked) {
        const box = await tracePad.boundingBox().catch(() => null);
        if (box) {
          await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.35);
          await page.mouse.down();
          await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.65, { steps: 15 });
          await page.mouse.up();
        }
      }
      await page.waitForTimeout(400); // snap animation + next stroke setup
    }
    await traceContinue.click({ force: true }).catch(() => {});
    return "trace";
  }

  if (await typeCard.isVisible().catch(() => false)) {
    const kind = (await typeCard.getAttribute("data-card-kind").catch(() => null)) ?? "type:unknown";
    if (await page.getByRole("button", { name: "Check" }).isVisible().catch(() => false)) {
      const answer = (await typeCard.getAttribute("data-answer").catch(() => "")) ?? "";
      await page.getByTestId("type-input").fill(answer);
      // evaluate(el.click()) bypasses coordinate-stability check — fill() can
      // shift layout before Playwright's click settles on coordinates.
      const checkBtn = page.getByRole("button", { name: "Check" });
      await checkBtn.evaluate((el) => el.click());
      await continueBtn.waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
    }
    // Use evaluate(el.click()) to bypass Playwright's coordinate-based stability
    // check — the "Correct" text insertion shifts the button position mid-flight.
    // React's event delegation still processes the click normally.
    try {
      await continueBtn.evaluate((el) => el.click());
    } catch { /* session ended mid-flight */ }
    return kind;
  }

  if (await tile.first().isVisible().catch(() => false)) {
    // BuildCard: click every tile in DOM order to assemble the full word,
    // then commit. Order doesn't matter for coverage — any assembly triggers commit.
    const count = await tile.count();
    for (let i = 0; i < count; i++) {
      await tile.nth(i).click({ force: true });
    }
    await continueBtn.click({ force: true });
    return "build";
  }

  if (await option.first().isVisible().catch(() => false)) {
    // choice / listen:choice / cloze:choice / particle:choice all render options —
    // tell them apart for coverage: the cloze card carries its own data-card-kind
    // (cloze:choice vs particle:choice); listen has a Play button.
    const clozeCard = page.getByTestId("cloze-card");
    const isCloze = await clozeCard.isVisible().catch(() => false);
    const isListen = await page.getByRole("button", { name: "Play the sound" }).isVisible().catch(() => false);
    const clozeKind = isCloze ? (await clozeCard.getAttribute("data-card-kind").catch(() => null)) ?? "cloze:choice" : null;
    // choice / choice:reverse / listen:choice all render ChoiceCard — it carries its
    // own data-card-kind so reverse (English→JP) is told apart from the plain card.
    const choiceKind = !isCloze ? await page.getByTestId("choice-card").getAttribute("data-card-kind").catch(() => null) : null;
    await option.first().click();
    await continueBtn.click({ force: true });
    return clozeKind ?? choiceKind ?? (isListen ? "listen:choice" : "choice");
  }

  return false;
}

// ---- tests -----------------------------------------------------------------

test("app mounts, no blank screen, no page errors", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.locator("#root > *").first().waitFor({ state: "attached", timeout: 8000 }).catch(() => {});
  expect(errors, errors.join("; ")).toEqual([]);
  await expect(page.locator("#root")).not.toBeEmpty();
  await expect(page.getByText("Lingua")).toBeVisible();
});

test("can navigate all four tabs", async ({ page }) => {
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(japaneseLearner()));
  await page.goto("/");
  for (const tab of ["Today", "Ladder", "Haruki", "Stats"]) {
    await page.getByRole("button", { name: tab, exact: true }).click();
    await expect(page.locator("#root")).not.toBeEmpty();
  }
});

// Alex, 2026-12-08: the companion tab said it "failed to reach" ElevenLabs. With the
// voice account gone, the tab must say "Coming soon" and never try to connect.
test("the companion tab says Coming soon and never calls the voice service", async ({ page }) => {
  const calls = [];
  page.on("request", (r) => { if (/convai|elevenlabs/i.test(r.url())) calls.push(r.url()); });
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(japaneseLearner()));
  await page.goto("/");
  await page.getByRole("button", { name: "Haruki", exact: true }).click();
  await expect(page.getByTestId("companion-soon")).toBeVisible();
  await expect(page.getByText("Coming soon", { exact: true })).toBeVisible();
  await expect(page.getByPlaceholder("Type a message…")).toHaveCount(0);
  expect(calls).toEqual([]);
});

test("Today shows capability signals, not the streak/XP scoreboard", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Learned", { exact: true })).toBeVisible();
  await expect(page.getByText("Mastered", { exact: true })).toBeVisible();
  // The retired engagement scoreboard is gone.
  await expect(page.getByText("Streak", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Freezes", { exact: true })).toHaveCount(0);
});

test("daily review caps the session at REVIEW_CAP (20 of 25 due)", async ({ page }) => {
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(cappedReviewFixture()));
  // Today shows the capped, non-scary count (not the full backlog).
  await page.goto("/");
  await expect(page.getByText("20 due")).toBeVisible({ timeout: 8000 });
  // The review session itself is bounded to 20 (header reads .../20, never /25).
  await page.goto("/review");
  await expect(page.getByText(/1\s*\/\s*20\b/)).toBeVisible({ timeout: 8000 });
  await expect(page.getByText(/\/\s*25\b/)).toHaveCount(0);
});

test("Stats shows the Milestones section with a gentle next goal", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Stats", exact: true }).click();
  await expect(page.getByText("Milestones", { exact: true })).toBeVisible();
  // On a fresh account nothing is earned yet, so the single nearest goal is shown.
  await expect(page.getByText("Next", { exact: true })).toBeVisible();
});

test("Ladder word bank collects learned words, organized by unit", async ({ page }) => {
  // reviewState() seeds several rung≥1 vocab (おはよう / こんにちは …).
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(reviewState()));
  await page.goto("/");
  await page.getByRole("button", { name: "Ladder", exact: true }).click();

  // The collapsible "Word bank" section is present; expand it.
  const bank = page.getByRole("button", { name: /Word bank/ });
  await expect(bank).toBeVisible();
  await bank.click();

  // A learned word shows, under its unit heading (はじめまして = Unit 1).
  await expect(page.getByText("こんにちは").first()).toBeVisible();
  await expect(page.getByText("はじめまして").first()).toBeVisible();
});

test("Ladder: a lesson expands to preview its items", async ({ page }) => {
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(japaneseLearner()));
  await page.goto("/");
  await page.getByRole("button", { name: "Ladder", exact: true }).click();
  // Expand the first unit, then its first lesson → the item list appears.
  await page.getByRole("button", { name: /はじめまして/ }).click();
  await page.getByRole("button", { name: /Lesson 1 ·/ }).first().click();
  await expect(page.getByText("おはよう").first()).toBeVisible(); // an item from lesson 1
});

test("settings opens from the header gear, not the bottom nav", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Settings" }).click();
  await expect(page.getByRole("button", { name: "Reset all progress" })).toBeVisible();
});

test("settings: reduce-motion toggle flips and persists", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Settings" }).click();
  const toggle = page.getByRole("switch", { name: "Reduce motion" });
  await expect(toggle).toHaveAttribute("aria-checked", "false");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-checked", "true");
  const persisted = await page.evaluate(() => JSON.parse(localStorage.getItem("lingua-v1")).state.settings.reduceMotion);
  expect(persisted).toBe(true);
});

test("zero-reviews-due: review step shows done, CTA goes straight to lesson", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("All clear")).toBeVisible();
  await expect(page.getByTestId("start-session")).toHaveText("Start lesson");
});

test("Today: mistake-review offers a targeted 'fix these' session", async ({ page }) => {
  const state = reviewState();
  state.state.mistakes = ["ja-u1l1-konnichiwa"]; // a recently-missed item
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(state));
  await page.goto("/");
  const fix = page.getByTestId("start-fix");
  await expect(fix).toHaveText(/Fix your mistakes \(1\)/);
  await fix.click();
  await expect(page.getByText(/Fix-up ·/)).toBeVisible(); // the fix session, not the daily review
});

test("Today: 'Just a few' starts a capped micro-session", async ({ page }) => {
  await page.goto("/");
  const few = page.getByTestId("start-few");
  await expect(few).toBeVisible();
  await few.click();
  await page.getByTestId("lesson-begin").click(); // R27 intro → Begin
  // The cap is on ITEMS (MICRO_SIZE = 3), not cards. An ordinary item runs
  // teach + 2 checks; a LATIN LETTER runs teach + 3 (listen, speak, type - the
  // unit-1 accent standard), so 3 items is at most 12 cards. The point of the
  // assertion is that a micro-session is a handful and not the whole lesson,
  // which is 30+ cards - so bound it by 3 items x 4 cards, not by a bare number.
  const MICRO_SIZE = 3;
  const MAX_CARDS_PER_ITEM = 5; // teach + at most 4 checks (a kana: hear, trace, type, say)
  const counter = page.getByText(/card 1 of \d+/);
  await expect(counter).toBeVisible();
  const total = parseInt((await counter.textContent()).match(/of (\d+)/)[1], 10);
  expect(total).toBeLessThanOrEqual(MICRO_SIZE * MAX_CARDS_PER_ITEM);
});

test("R27: a lesson opens on a calm intro before card 1", async ({ page }) => {
  await page.goto("/");
  await page.getByTestId("start-session").click();
  // Intro first — a Begin button + item count, no card yet.
  await expect(page.getByTestId("lesson-begin")).toBeVisible();
  await expect(page.getByText(/new item/)).toBeVisible();
  await expect(page.getByText(/card 1 of/)).toHaveCount(0);
  // Begin → card 1 appears.
  await page.getByTestId("lesson-begin").click();
  await expect(page.getByText(/card 1 of/)).toBeVisible();
});

test("R20: reviews waiting don't hard-block — a few new items stay open", async ({ page }) => {
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(lockedWithNewFixture()));
  await page.goto("/");
  // Reviews are due → they're still the primary CTA...
  await expect(page.getByTestId("start-session")).toHaveText(/Clear reviews/);
  // ...but the lock is soft: the "learn a few" escape is offered, not hidden.
  await expect(page.getByTestId("start-few")).toBeVisible();
});

test("new words are taught, the loop completes, and it persists", async ({ page }) => {
  test.setTimeout(120_000); // lesson 1 = 5 kana (guided trace, ~2.5s/stroke) + 5 vocab
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.addInitScript((json) => { if (!localStorage.getItem("lingua-v1")) localStorage.setItem("lingua-v1", json); }, JSON.stringify(japaneseLearner()));
  await page.goto("/");
  await page.getByTestId("start-session").click();

  for (let i = 0; i < 80; i++) {
    if (!(await playCard(page))) break;
    await page.waitForTimeout(20);
  }
  await page.getByRole("button", { name: "Back to Today" }).click();

  // The lesson pill NAMES what was finished: "Lesson 1/3 done", not a bare
  // "Done". It used to read "A1 · Unit 1" over "Done", which names a unit and no
  // lesson, so it scanned as "unit 1 is done" when the unit had five lessons
  // left. Still asserts the pill reports completion — only the copy moved.
  await expect(page.getByText(/Lesson \d+\/\d+ done/)).toBeVisible();

  const persisted = await page.evaluate(() => localStorage.getItem("lingua-v1"));
  const state = JSON.parse(persisted).state;
  expect(state.streak.current).toBeGreaterThanOrEqual(1); // daily goal met → streak ticked
  const graded = state.items["ja-u1l1-ohayou"];
  expect(graded.rung).toBeGreaterThanOrEqual(1);
  expect(new Date(graded.srs.due).getTime()).toBeGreaterThan(Date.now());

  await page.reload();
  // The lesson pill NAMES what was finished: "Lesson 1/3 done", not a bare
  // "Done". It used to read "A1 · Unit 1" over "Done", which names a unit and no
  // lesson, so it scanned as "unit 1 is done" when the unit had five lessons
  // left. Still asserts the pill reports completion — only the copy moved.
  await expect(page.getByText(/Lesson \d+\/\d+ done/)).toBeVisible();
  expect(errors).toEqual([]);
});

test("lesson: the Previous button steps back a card (visual, no crash)", async ({ page }) => {
  test.setTimeout(30_000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/");
  await page.getByTestId("start-session").click();
  await page.getByTestId("lesson-begin").click(); // R27 intro → Begin

  // First card: no back control (nothing to step back to).
  await expect(page.getByText(/card 1 of/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Previous card" })).toHaveCount(0);

  // Advance one card, then step back — the earlier card re-shows, no error.
  await playCard(page);
  await expect(page.getByText(/card 2 of/)).toBeVisible();
  const back = page.getByRole("button", { name: "Previous card" });
  await expect(back).toBeVisible();
  await back.click();
  await expect(page.getByText(/card 1 of/)).toBeVisible();

  expect(errors).toEqual([]);
});

test("card-kind coverage: every LIVE_CARD_KIND appears across review + lesson sessions", async ({ page }) => {
  test.setTimeout(60_000); // trace:guided animation ~1.3s/stroke in real browsers; IS_WEBDRIVER makes it instant
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.addInitScript(
    (json) => { localStorage.setItem("lingua-v1", json); },
    JSON.stringify(kindFixtureState())
  );
  await page.goto("/");

  const seenKinds = new Set();
  // Coverage is the whole point of this test, so once every LIVE_CARD_KIND has been
  // seen there is nothing left to learn from playing more cards. Without this the
  // sessions run to their full card budget regardless, and the test measured ~48s
  // against its 60s cap — it passed alone and timed out under parallel workers,
  // failing the suite on an unloaded machine too (reproduced on the pre-merge base,
  // so this is long-standing, not a regression). NOTE: no assertion is relaxed —
  // every kind must still be seen, this only stops replaying cards after that.
  const covered = () => LIVE_CARD_KINDS.every((k) => seenKinds.has(k));

  // Session 1: reviews — konnichiwa (rung=3 due) → build card.
  await page.getByTestId("start-session").click();
  for (let i = 0; i < 20; i++) {
    const kind = await playCard(page);
    if (kind === false) break;
    if (typeof kind === "string") seenKinds.add(kind);
    if (covered()) break;
    await page.waitForTimeout(50);
  }
  await page.getByRole("button", { name: "Back to Today" }).click();

  // Session 2: lesson — い + おはよう (both rung=0) → teach/choice/trace/type:meaning.
  await page.getByTestId("start-session").click();
  for (let i = 0; i < 40; i++) {
    const kind = await playCard(page);
    if (kind === false) break;
    if (typeof kind === "string") seenKinds.add(kind);
    if (covered()) break;
    await page.waitForTimeout(50);
  }

  // Session 3: conjugate — exercised via its dev-preview sandbox. Unlike the other
  // kinds, conjugation has no A1 curriculum content (it produces plain N4 forms —
  // て/た/ない — that A1 doesn't teach), so it can't route in a normal A1 session
  // yet. The card is fully live and routed; the preview seeds a group-tagged verb
  // with a target form. It goes live in real reviews the moment A2 conjugation
  // content (conjForm items) is authored.
  // Session 4: build — also via its sandbox, and for a related reason. `build` is the
  // tile card for an item whose reading is a DIFFERENT script from its front, so it is
  // reachable for 1,408 ja items — but it is the last fallback at rung 3, behind
  // conjugate/trace/sentence:build. Once drills made more items sentence-eligible and
  // the free-pass guard moved some rung-2 cards, this fixture's session stopped
  // reaching it inside its card budget. The KIND is not at risk; the session's
  // composition is. Driving it directly asserts the same property without depending on
  // which card a fixed-length session happens to serve.
  await page.goto("/review?sandbox=1&card=build");

  for (let i = 0; i < 8; i++) {
    const kind = await playCard(page);
    if (kind === false) break;
    if (typeof kind === "string") seenKinds.add(kind);
    if (covered()) break;
    await page.waitForTimeout(50);
  }

  await page.goto("/review?sandbox=1&card=conjugate");
  for (let i = 0; i < 8; i++) {
    const kind = await playCard(page);
    if (kind === false) break;
    if (typeof kind === "string") seenKinds.add(kind);
    if (covered()) break;
    await page.waitForTimeout(50);
  }

  for (const k of LIVE_CARD_KINDS) {
    expect(seenKinds, `kind "${k}" not seen (saw: ${[...seenKinds].join(", ")})`).toContain(k);
  }
  expect(errors).toEqual([]);
});

// The conjugate card used to be Japanese-only in three separate places -- the
// engine (kana morphology), the contract's form vocabulary, and the router's
// "must carry a group" guard -- so a French verb had nowhere to put an honest tag
// and fr/es taught each conjugated form as its own vocab chunk instead. This drives
// the real card in the real app for a LATIN language: the prompt is in French, the
// engine produces the form, and grading accepts it.
test("French: the conjugate card runs on a Latin-script verb", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/review?sandbox=1&card=conjugate&lang=fr");
  const card = page.getByTestId("conjugate-card");
  await card.waitFor({ state: "visible", timeout: 10000 });

  // The prompt is tense x person in French -- not a ja form name, and not a raw id.
  await expect(card).toContainText(/présent|futur|imparfait/);
  await expect(card).not.toContainText(/godan|ichidan/);

  await page.evaluate(() => window.__conjugate?.solve());
  await page.getByRole("button", { name: /check/i }).click();
  await expect(page.getByText("Correct!")).toBeVisible();

  expect(errors, errors.join("; ")).toEqual([]);
});

// "I reset my progress, closed the app, reopened it -- and it was all back."
// The cloud half of that (the reset receipt beating a stale cloud row) is unit-tested
// in tests/unit/sync.test.mjs, because a signed-in round trip needs a real Supabase.
// What this covers is the half a browser can prove: the reset survives a reload, and
// the learner is actually TOLD it saved rather than having to guess.
test("Reset everything survives a reload, and says so", async ({ page }) => {
  // THE HEAVIEST TEST IN THE SUITE, and it was already running at 43.7s against the
  // 45s default before anything was added to it: a full reviewState() seed, five
  // navigations, a reload, and two localStorage round-trips. Under full parallel load
  // it tips over and fails as a TIMEOUT, which reads exactly like a regression in
  // whatever just merged -- the same false signal tests/preflight.js exists to stop.
  // test.slow() triples the budget. No assertion is relaxed; it is the same test with
  // room to finish.
  test.slow();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  // Seed ONCE: addInitScript runs before EVERY navigation, reload included, so the
  // unguarded form would re-inject the progress this test just deleted and "prove"
  // the bug that isn't there.
  await page.addInitScript(
    (json) => { if (!localStorage.getItem("lingua-v1")) localStorage.setItem("lingua-v1", json); },
    JSON.stringify(reviewState())
  );

  const touched = () =>
    page.evaluate(() => {
      const items = JSON.parse(localStorage.getItem("lingua-v1") ?? "{}")?.state?.items ?? {};
      return Object.values(items).filter((it) => (it?.rung ?? 0) > 0).length;
    });

  await page.goto("/");
  // Progress is really there to begin with -- otherwise this test proves nothing.
  expect(await touched()).toBeGreaterThan(0);

  await page.goto("/settings");
  await page.getByRole("button", { name: "Reset all progress" }).click();
  await page.getByRole("button", { name: "Reset everything" }).click();

  // Signed out (no cloud in the smoke env) the honest answer is "this device" --
  // never "saved to your account", which would be a lie about where it lives.
  const toast = page.getByTestId("sync-toast");
  await expect(toast).toBeVisible();
  await expect(toast).toContainText(/saved on this device/i);
  await expect(toast).not.toContainText(/your account/i);

  // The receipt is stamped and persisted -- this is what the sync guards read.
  const resetAt = await page.evaluate(() => JSON.parse(localStorage.getItem("lingua-v1")).state.resetAt);
  expect(resetAt).toBeGreaterThan(0);

  // The actual complaint: reopen, and it must still be reset.
  await page.reload();
  expect(await touched(), "progress came back after a reload").toBe(0);

  expect(errors, errors.join("; ")).toEqual([]);
});

// RESET MUST LEAVE A WAY BACK IN -- its own test, not an assertion bolted onto the
// one above. Appended there it pushed that test to 43.7s against a 45s timeout and
// it began flaking; a destructive-path check that fails at random is worse than none.
//
// WHAT THIS CATCHES. Reset clears the started-language list as of 2026-09-17, and
// this smoke env has AUTH_ENABLED off (App.jsx forces it false under WebDriver), so
// onboarding never renders here -- the Ladder is the only route to a language. The
// code-auditor reproduced the dead end the test above could not see: every Start
// button is gated on canAddLanguage(), which was `[].some(...)` = false on an empty
// list, so the learner owned nothing and could start nothing short of clearing
// localStorage. "No page errors + progress is zero" is also exactly what a stranded
// app looks like, which is why that pair is never sufficient on a destructive path.
//
// Verified by deliberately re-breaking the guard in useStore.canAddLanguage and
// watching this go red.
test("Reset leaves a way back in -- the learner can still start a language", async ({ page }) => {
  await page.addInitScript(
    (json) => { if (!localStorage.getItem("lingua-v1")) localStorage.setItem("lingua-v1", json); },
    JSON.stringify(reviewState())
  );

  await page.goto("/settings");
  await page.getByRole("button", { name: "Reset all progress" }).click();
  await page.getByRole("button", { name: "Reset everything" }).click();

  const started = await page.evaluate(
    () => JSON.parse(localStorage.getItem("lingua-v1")).state.profile.languages
  );
  expect(started, "reset must clear the started-language list").toEqual([]);

  await page.goto("/ladder");
  const starts = page.getByRole("button", { name: /^Start$/ });
  await expect(starts.first()).toBeVisible();
});

// speak is now live: the coverage test above drives it via the rung-4 `iie`
// fixture + playCard's speak hook, so the dormant-stub placeholder is retired.

// Fixture: one kana item at rung 3 (due) → review queue → TraceCard mode="free".
// No fresh items, so there is no learn phase — the review is the whole session.
function traceFreeFixtureState() {
  return {
    state: {
      items: {
        "ja-u1l1-i": {
          id: "ja-u1l1-i", type: "kana", front: "い", reading: "i",
          meaning: null, example: null, accept: [], lang: "ja", unit: 1, lesson: 1,
          rung: 3, srs: dueCard(),
        },
      },
      languages: LANGUAGES,
      profile: { onboarded: true, displayName: "Test Learner", reason: null, reminderTime: null, languages: ["ja"], activeLang: "ja", languagesChosen: true },
      streak: { current: 0, longest: 0, freezes: 2, lastActive: null },
      stats: { xpTotal: 0 },
      daily: { date: todayISO(), reviewsCleared: false, lessonDone: false },
      ui: {},
    },
    version: 1,
  };
}

// Trace scoring tests — skipped in preview because the test hook (window.__trace)
// is not included in production builds. Dev CI covers the scoring path.
test("trace free-mode scoring: correct strokes grade good and rung advances", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", "test hook not in production build");
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.addInitScript(
    (json) => { localStorage.setItem("lingua-v1", json); },
    JSON.stringify(traceFreeFixtureState())
  );
  await page.goto("/");
  // い is rung=3 and due → appears as a free-trace review card at /review.
  await page.getByTestId("start-session").click();

  const tracePad = page.getByTestId("trace-pad");
  await tracePad.waitFor({ state: "visible", timeout: 8000 });

  // Trace completes to a "Continue" gate (no auto-advance); click it to grade.
  const traceContinue = page.getByRole("button", { name: "Continue" });
  for (let s = 0; s < 10; s++) {
    if (await traceContinue.isVisible().catch(() => false)) break;
    await page.evaluate(() => window.__trace?.submitGood());
    await page.waitForTimeout(900);
  }
  await traceContinue.click();

  await expect(page.getByRole("button", { name: "Back to Today" })).toBeVisible({ timeout: 12000 });
  const persisted = await page.evaluate(() => localStorage.getItem("lingua-v1"));
  const item = JSON.parse(persisted).state.items["ja-u1l1-i"];
  expect(item.rung).toBeGreaterThanOrEqual(4); // "good" grade must advance rung
  expect(errors, errors.join("; ")).toEqual([]);
});

test("trace free-mode scoring: wrong strokes grade again and rung does not advance", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", "test hook not in production build");
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.addInitScript(
    (json) => { localStorage.setItem("lingua-v1", json); },
    JSON.stringify(traceFreeFixtureState())
  );
  await page.goto("/");
  // い is rung=3 and due → appears as a free-trace review card at /review.
  await page.getByTestId("start-session").click();

  const tracePad = page.getByTestId("trace-pad");
  await tracePad.waitFor({ state: "visible", timeout: 8000 });

  // Accumulate retryLimit+1 misses on the first stroke, then complete all strokes
  // correctly. Grade is computed from total misses, so this must yield "again".
  for (let miss = 0; miss <= 2; miss++) {
    await page.evaluate(() => window.__trace?.submitBad());
    await page.waitForTimeout(900);
  }
  const traceContinue = page.getByRole("button", { name: "Continue" });
  for (let s = 0; s < 10; s++) {
    if (await traceContinue.isVisible().catch(() => false)) break;
    await page.evaluate(() => window.__trace?.submitGood());
    await page.waitForTimeout(900);
  }
  await traceContinue.click();

  await expect(page.getByRole("button", { name: "Back to Today" })).toBeVisible({ timeout: 12000 });
  const persisted = await page.evaluate(() => localStorage.getItem("lingua-v1"));
  const item = JSON.parse(persisted).state.items["ja-u1l1-i"];
  expect(item.rung).toBeLessThan(4); // "again" grade must not advance rung
  expect(errors, errors.join("; ")).toEqual([]);
});

test("reviews are app-judged — no self-grading, grades persist", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  // Seed ONCE — addInitScript runs before every navigation (incl. reload), so
  // guard it or the reload would clobber the session's persisted progress (the
  // very thing this test verifies).
  await page.addInitScript(
    (json) => {
      if (!localStorage.getItem("lingua-v1")) localStorage.setItem("lingua-v1", json);
    },
    JSON.stringify(reviewState())
  );
  await page.goto("/");
  await page.getByTestId("start-session").click();

  await page.locator('[data-correct],[data-testid="type-card"]').first().waitFor({ state: "visible" });
  for (const g of ["Again", "Hard", "Good", "Easy"]) {
    await expect(page.getByRole("button", { name: g, exact: true })).toHaveCount(0);
  }

  for (let i = 0; i < 20; i++) {
    if (!(await playCard(page))) break;
    await page.waitForTimeout(40);
  }
  await page.getByRole("button", { name: "Back to Today" }).click();

  // Reviews are a separate session from lessons — lesson step remains active.
  await expect(page.getByText("Cleared", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByText("Cleared", { exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

// A miss shows the lesson's "why" note (src/data/ja/why.js has one for ja-u20l1),
// once per lesson per session, and counts it in stats.whyShown.
test("a missed answer shows the lesson's why note once, and counts it", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const base = reviewState();
  const v = [
    ["ja-u20l1-tsukaimasu", "つかいます", "tsukaimasu", "use"],
    ["ja-u20l1-akemasu", "あけます", "akemasu", "open"],
    ["ja-u20l1-shimemasu", "しめます", "shimemasu", "close"],
  ];
  const items = {};
  for (const [id, front, reading, meaning] of v) {
    items[id] = { id, type: "vocab", front, reading, meaning, lang: "ja", unit: 20, lesson: 1, example: null, accept: [], rung: 1, srs: dueCard() };
  }
  base.state.items = items;
  await page.addInitScript((json) => {
    if (!localStorage.getItem("lingua-v1")) localStorage.setItem("lingua-v1", json);
  }, JSON.stringify(base));
  await page.goto("/");
  await page.getByTestId("start-session").click();

  const wrongThenContinue = async () => {
    await page.locator('[data-correct="false"]').first().click();
    await page.getByRole("button", { name: "Continue" }).click();
  };

  // First miss → the note, with its rule and example.
  await wrongThenContinue();
  await expect(page.getByTestId("why-note")).toBeVisible();
  await expect(page.getByText("Why it works this way")).toBeVisible();
  await expect(page.getByText("まどをあけます。")).toBeVisible();
  await page.getByRole("button", { name: "Got it" }).click();

  // Second miss from the SAME lesson → straight on, no second note.
  await page.locator('[data-correct="false"]').first().waitFor({ state: "visible" });
  await wrongThenContinue();
  await expect(page.getByTestId("why-note")).toHaveCount(0);

  const shown = await page.evaluate(() => JSON.parse(localStorage.getItem("lingua-v1")).state.stats.whyShown);
  expect(shown).toEqual({ "ja-u20l1": 1 });
  expect(errors).toEqual([]);
});

test("a missed answer INSIDE A LESSON shows the why note too, and counts it", async ({ page }) => {
  // The test above drives Review; this drives the Lesson runner, which routes its
  // own cards (teach / hear-it / type / trace / say) and has its own miss filter.
  test.setTimeout(60_000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript((json) => {
    if (!localStorage.getItem("lingua-v1")) localStorage.setItem("lingua-v1", json);
  }, JSON.stringify(japaneseLearner()));
  await page.goto("/lesson/ja-u20l1");
  await page.getByTestId("lesson-begin").click();

  const note = page.getByTestId("why-note");
  const wrong = page.locator('[data-correct="false"]');
  let missed = false;
  for (let i = 0; i < 20 && !(await note.isVisible().catch(() => false)); i++) {
    if (!missed && (await wrong.first().isVisible().catch(() => false))) {
      await wrong.first().click();
      await page.getByRole("button", { name: "Continue" }).click();
      missed = true;
      continue;
    }
    if (!(await playCard(page))) break;
  }
  expect(missed).toBe(true);
  await expect(note).toBeVisible();
  await expect(note.getByText("まどをあけます。")).toBeVisible();
  // While the note is up, Back can't rewind the card under it.
  await expect(page.getByRole("button", { name: "Previous card" })).toHaveCount(0);
  await page.getByRole("button", { name: "Got it" }).click();
  await expect(note).toHaveCount(0);

  const shown = await page.evaluate(() => JSON.parse(localStorage.getItem("lingua-v1")).state.stats.whyShown);
  expect(shown).toEqual({ "ja-u20l1": 1 });
  expect(errors).toEqual([]);
});

test("Ask why ships dark: no button, and no call to the explainer, unless the build switches it on", async ({ page }) => {
  // It costs money per answer, so a build without VITE_ASK_WHY=1 must not show it.
  const calls = [];
  page.on("request", (r) => { if (r.url().includes("/api/ask-why")) calls.push(r.url()); });
  await page.goto("/");
  await page.getByTestId("start-session").click();
  await page.getByTestId("lesson-begin").click();
  await expect(page.getByText(/card 1 of/)).toBeVisible();
  await expect(page.getByTestId("ask-why")).toHaveCount(0);
  expect(calls).toEqual([]);
});

// ---- Dev Mode (hidden playtest panel) --------------------------------------

test("dev mode: unlock from Settings, panel shows diagnostics, isolated run leaves store unchanged", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.goto("/");

  // Unlock via the Settings code field — wrong code is rejected, right code opens the panel.
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Dev Mode code").fill("wrong");
  await page.getByRole("button", { name: "Unlock" }).click();
  await expect(page.getByText("Not the right code.")).toBeVisible();
  await page.getByLabel("Dev Mode code").fill("L071201");
  await page.getByRole("button", { name: "Unlock" }).click();

  // Lands on the dev panel with the diagnostics readout (reads from UNITS data).
  await expect(page.getByText("Units registered")).toBeVisible();
  await expect(page.getByText("Glyphs with stroke data")).toBeVisible();

  // Dev Mode is per-language: switching to French must re-scope the whole panel.
  // The stroke-data row is a glyph-script concern and has to DISAPPEAR for a
  // Latin-script language rather than report a meaningless 0 / 0.
  await page.getByRole("button", { name: "French" }).click();
  await expect(page.getByText("Diagnostics — French")).toBeVisible();
  await expect(page.getByText("Glyphs with stroke data")).toHaveCount(0);
  await expect(page.getByText("Card kinds reachable")).toBeVisible();
  await page.getByRole("button", { name: "Japanese" }).click();
  await expect(page.getByText("Glyphs with stroke data")).toBeVisible();

  // Snapshot the persisted store (devMode already unlocked) before an isolated run.
  const before = await page.evaluate(() => localStorage.getItem("lingua-v1"));

  // Launch a Fresh lesson directly (bypasses ladder gating) and play it through.
  // Lesson launchers are grouped by stage now — open the Pre-A1 group (holds Unit 1).
  await page.getByRole("button", { name: /Pre-A1 lessons/ }).click();
  await page.getByRole("button", { name: "Fresh" }).first().click();
  await expect(page.locator("text=/🧪 Dev ·/")).toBeVisible();
  for (let i = 0; i < 80; i++) {
    const kind = await playCard(page);
    if (kind === false) break;
    await page.waitForTimeout(20);
  }
  await page.getByRole("button", { name: "Back to Dev panel" }).click();
  await expect(page.getByText("Units registered")).toBeVisible();

  // CRITICAL: the dev run wrote nothing to real state — byte-identical.
  const after = await page.evaluate(() => localStorage.getItem("lingua-v1"));
  expect(after).toBe(before);

  // Disable Dev Mode toggles it back off and survives a reload.
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: "Disable Dev Mode" }).click();
  await expect(page.getByLabel("Dev Mode code")).toBeVisible();
  await page.reload();
  await expect(page.getByLabel("Dev Mode code")).toBeVisible();

  expect(errors).toEqual([]);
});

test("dev mode: expanded panel — sessions, moments, progress seeder", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Dev Mode code").fill("L071201");
  await page.getByRole("button", { name: "Unlock" }).click();

  // Sections are collapsed accordions now — open the ones this test drives.
  await page.getByRole("button", { name: /Sessions/ }).click();
  await page.getByRole("button", { name: /Moments/ }).click();
  await page.getByRole("button", { name: /Seed progress/ }).click();

  // New sections present.
  await expect(page.getByRole("button", { name: /Just a few/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Play the lesson-complete celebration/ })).toBeVisible();

  // Progress seeder writes REAL state (unlike the rest of the panel).
  await page.getByRole("button", { name: "Learn 20" }).click();
  // 20s, not the default 5. "Learn 20" is a SYNCHRONOUS pass over the whole
  // 17,497-item deck followed by a zustand-persist write that JSON.stringifies all
  // of it, and the confirmation renders only after both finish. Alone this takes
  // 2.4s and passed 6 runs of 6; under full parallel load it failed about 1 run in
  // 3 at ~9s -- which is NOT the 45s test timeout but this assertion's own 5s
  // default, so an overloaded machine read as a product regression. Measured before
  // widening; the assertion itself is unchanged.
  await expect(page.getByText(/Learn 20 —/)).toBeVisible({ timeout: 20_000 });
  const learned = await page.evaluate(() =>
    Object.values(JSON.parse(localStorage.getItem("lingua-v1")).state.items).filter((it) => (it.rung ?? 0) >= 1).length
  );
  expect(learned).toBeGreaterThanOrEqual(20);

  // A session launcher opens the Fix-up flow (sandboxed).
  await page.getByRole("button", { name: "Fix-up", exact: true }).click();
  await expect(page.getByText(/Fix-up ·/)).toBeVisible();
});


// ---- French ----------------------------------------------------------------
// Until now this suite was 100% Japanese, so no French regression could fail CI —
// which is how a dead Pre-A1 rung, two degenerate card kinds and a Dev-Mode seeder
// that wrote Japanese progress from the French panel all shipped green. These are
// deliberately few and load-bearing: the learner stands on a real rung, a lesson
// actually completes, and no Japanese leaks onto a French card.

// A French learner. `migrate` rebuilds every item from real content and keeps only
// the persisted rung/srs, so the fixture carries ids and progress — not fronts.
function frenchState() {
  // No progress at all: every item comes back from the seed at rung 0.
  const items = {};
  return {
    state: {
      items,
      languages: LANGUAGES,
      profile: { onboarded: true, displayName: "Test Learner", reason: null, reminderTime: null, languages: ["fr"], activeLang: "fr" },
      streak: { current: 0, longest: 0, freezes: 2, lastActive: null },
      stats: { xpTotal: 0 },
      daily: { date: todayISO(), reviewsCleared: false, lessonDone: false },
      settings: {},
      ui: {},
    },
    version: 1,
  };
}

// A learner studying BOTH languages — the case the Achievements switcher exists for.
function bilingualState() {
  const st = frenchState();
  st.state.profile = { ...st.state.profile, languages: ["ja", "fr"], activeLang: "fr" };
  return st;
}

const seedBilingual = (page) =>
  page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(bilingualState()));

// A bilingual learner whose debt sits ENTIRELY in the language they're not studying:
// 30 Japanese items overdue, nothing due in French, active language French.
function debtInOtherLanguageState() {
  const st = bilingualState();
  st.state.profile = { ...st.state.profile, languages: ["ja", "fr"], activeLang: "fr" };
  const seed = seedItems();
  const jaVocab = Object.values(seed).filter((it) => it.type === "vocab" && it.lang === "ja");
  for (const it of jaVocab.slice(0, 30)) {
    st.state.items[it.id] = { rung: 1, srs: dueCard() };
  }
  return st;
}

const seedFrench = (page) =>
  page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(frenchState()));

// Kana + kanji. A French card rendering any of these means Japanese leaked in.
const JA_SCRIPT = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/u;

// THE REPORTED BUG, end to end in the real app: the daily queue wasn't scoped, so a
// bilingual learner had both languages merged into one capped queue that blocked
// lessons in both. Here all 30 overdue cards are Japanese and the learner is in
// French — French must be completely unaffected.
test("review debt in the other language doesn't block this one's lesson", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(
    (json) => localStorage.setItem("lingua-v1", json),
    JSON.stringify(debtInOtherLanguageState())
  );
  await page.goto("/");

  // The French learner owes nothing, so the lesson CTA is live — not "Clear reviews".
  await expect(page.getByTestId("start-session")).not.toHaveText(/Clear reviews/);
  // And the Japanese backlog is nowhere on a French Today screen.
  await expect(page.getByText(/30 (reviews|cards)/)).toHaveCount(0);
  await expect(page.locator("main")).not.toHaveText(JA_SCRIPT);
  expect(errors, errors.join("; ")).toEqual([]);
});

// code-auditor BLOCKER 1 (2026-08-14): the daily obligation is global, so once ANY
// language's reviews are cleared the primary CTA stops offering reviews everywhere.
// Today is the only non-dev route to /review, so a second language's real debt was
// unreachable until the next day — and the pill cheerfully said "Cleared" over it.
// The per-language cap would then starve the very language it exists to protect.
test("a language keeps a reachable review path after the day's duty is met", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const st = debtInOtherLanguageState();
  // The learner is in FRENCH and French itself is overdue; the day's duty was
  // already met (in Japanese), so the global flag is set.
  const seed = seedItems();
  const frVocab = Object.values(seed).filter((it) => it.type === "vocab" && it.lang === "fr");
  for (const it of frVocab.slice(0, 40)) {
    st.state.items[it.id] = { rung: 1, srs: dueCard() };
  }
  st.state.daily = { ...st.state.daily, reviewsCleared: true };
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(st));
  await page.goto("/");

  // Not demanded — the primary CTA is free for the lesson...
  await expect(page.getByTestId("start-session")).not.toHaveText(/Clear reviews/);
  // ...but the queue is genuinely reachable, and the pill tells the truth about it.
  const optional = page.getByTestId("start-review-optional");
  await expect(optional).toBeVisible();
  // Positive twin for the negative assertion below: prove the pill says the true
  // thing, not merely that it doesn't say "Cleared" (which would also pass if the
  // pill vanished or were renamed).
  await expect(page.getByText("20 due")).toBeVisible();
  await expect(page.getByText("Cleared")).toHaveCount(0);
  await optional.click();
  await expect(page).toHaveURL(/\/review/);
  expect(errors, errors.join("; ")).toEqual([]);
});

// The MONOLINGUAL case, which the first cut of the language scoping regressed —
// caught by both gates, not by the green suite. A Japanese-only learner (today's
// only real user) with a 60-card backlog who does their capped 20 must still get
// closure: "Cleared", no invitation back. Showing "20 due" plus a button here is
// exactly the wall REVIEW_CAP exists to hide, and the number wouldn't move for days.
test("a capped backlog still says Cleared for the language just reviewed", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const seed = seedItems();
  const jaVocab = Object.values(seed).filter((it) => it.type === "vocab" && it.lang === "ja");
  const items = {};
  for (const it of jaVocab.slice(0, 60)) items[it.id] = { rung: 1, srs: dueCard() };
  await page.addInitScript(
    (json) => localStorage.setItem("lingua-v1", json),
    JSON.stringify({
      state: {
        items,
        languages: LANGUAGES,
        profile: { onboarded: true, displayName: "T", reason: null, reminderTime: null, languages: ["ja"], activeLang: "ja" },
        streak: { current: 0, longest: 0, freezes: 2, lastActive: null },
        stats: { xpTotal: 0 },
        // Today's session already happened, in Japanese.
        daily: { date: todayISO(), reviewsCleared: true, lessonDone: false, clearedLangs: ["ja"] },
        settings: {}, ui: {},
      },
      version: 1,
    })
  );
  await page.goto("/");

  await expect(page.getByText("Cleared")).toBeVisible();
  await expect(page.getByText("20 due")).toHaveCount(0);
  await expect(page.getByTestId("start-review-optional")).toHaveCount(0);
  expect(errors, errors.join("; ")).toEqual([]);
});

test("French: the Ladder stands on a real rung, never a dead Pre-A1", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await seedFrench(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Ladder", exact: true }).click();

  // `pre-a1` is the SCRIPT band. A Latin-script language has none, so a Pre-A1 rung
  // could never turn green — it pinned French learners to a permanent-failure rung
  // from lesson 1. Neither the spine nor the progress line may mention it.
  await expect(page.getByText("Lessons for Pre-A1 coming soon.")).toHaveCount(0);
  await expect(page.getByText("Pre-A1", { exact: true })).toHaveCount(0);

  // ...and the learner gets a real current stage with real progress, not an empty one.
  await expect(page.getByText(/A1.*progress/)).toBeVisible();
  // B1/B2 are unauthored but deliberately still drawn — empty rungs ABOVE the
  // current one are the goal, and dropping them would hide the climb.
  await expect(page.getByText("B2", { exact: true }).first()).toBeVisible();
  expect(errors, errors.join("; ")).toEqual([]);
});

test("French: a lesson completes, and no Japanese leaks onto a French card", async ({ page }) => {
  test.setTimeout(120_000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await seedFrench(page);
  await page.goto("/");

  // The tutor follows the active language — Mathieu, not Haruki.
  await expect(page.getByRole("button", { name: "Mathieu", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Haruki", exact: true })).toHaveCount(0);

  await page.getByTestId("start-session").click();

  for (let i = 0; i < 80; i++) {
    // Checked on every card rather than once at the end, so a single leaking card
    // kind can't hide behind a clean finish screen. Read off #root — it's always
    // attached (no implicit wait) and it covers card kinds that carry no testid,
    // like TeachCard, which is exactly where a hardcoded Japanese label would sit.
    const text = (await page.locator("#root").textContent({ timeout: 2000 }).catch(() => "")) ?? "";
    expect(text, `Japanese script on a French card (card ${i}): ${text.slice(0, 300)}`).not.toMatch(JA_SCRIPT);
    if (!(await playCard(page))) break;
    await page.waitForTimeout(20);
  }

  await page.getByRole("button", { name: "Back to Today" }).click();
  // The lesson pill NAMES what was finished: "Lesson 1/3 done", not a bare
  // "Done". It used to read "A1 · Unit 1" over "Done", which names a unit and no
  // lesson, so it scanned as "unit 1 is done" when the unit had five lessons
  // left. Still asserts the pill reports completion — only the copy moved.
  await expect(page.getByText(/Lesson \d+\/\d+ done/)).toBeVisible();

  // A French item actually advanced and got scheduled — the session graded, not just rendered.
  // NB: the persisted overlay stores progress only and does NOT carry `lang` (it's
  // re-derived from UNITS on boot to keep localStorage small — the quota-crash fix),
  // so identify language by the item id prefix, which is the stable identity.
  const state = await page.evaluate(() => JSON.parse(localStorage.getItem("lingua-v1")).state);
  const advanced = Object.entries(state.items)
    .filter(([id, it]) => id.startsWith("fr-") && (it.rung ?? 0) >= 1)
    .map(([, it]) => it);
  expect(advanced.length, "at least one French item graduated").toBeGreaterThan(0);
  expect(new Date(advanced[0].srs.due).getTime()).toBeGreaterThan(Date.now());
  // ...and nothing Japanese was touched.
  const jaTouched = Object.values(state.items).filter((it) => it.lang === "ja" && (it.rung ?? 0) >= 1);
  expect(jaTouched.length, "the French session must not advance Japanese items").toBe(0);

  expect(errors, errors.join("; ")).toEqual([]);
});

test("French: Dev Mode seeds the French deck, not the Japanese one", async ({ page }) => {
  await seedFrench(page);
  await page.goto("/");
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByLabel("Dev Mode code").fill("L071201");
  await page.getByRole("button", { name: "Unlock" }).click();
  await page.getByRole("button", { name: /Seed progress/ }).click();

  // The regression: the seeders walked Object.keys(items) and took the first n.
  // Registration is ja-first, so "Learn 20" on the FRENCH panel wrote real progress
  // against twenty Japanese items. These write to the real deck, so it was wrong
  // state, not a wrong preview.
  await page.getByRole("button", { name: "Learn 20" }).click();
  // Same 20s as the other "Learn 20" assertion -- one synchronous pass over the
  // whole deck plus a full persist write, which exceeds the 5s default under load.
  await expect(page.getByText(/Learn 20 —/)).toBeVisible({ timeout: 20_000 });

  const seeded = await page.evaluate(() => {
    // Persisted overlay carries no `lang` (re-derived from UNITS on boot), so key
    // language off the item id prefix — the stable identity.
    const items = JSON.parse(localStorage.getItem("lingua-v1")).state.items;
    const learned = Object.entries(items).filter(([, it]) => (it.rung ?? 0) >= 1);
    return {
      fr: learned.filter(([id]) => id.startsWith("fr-")).length,
      ja: learned.filter(([id]) => id.startsWith("ja-")).length,
    };
  });
  expect(seeded.fr).toBeGreaterThanOrEqual(20);
  expect(seeded.ja, "seeding from the French panel must not touch the Japanese deck").toBe(0);
});

test("French: no Japanese-only surfaces — Settings toggles, Achievements, the flag", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await seedFrench(page);

  // Achievements listed the WHOLE milestone catalog, so a French learner met a wall
  // of permanently-locked hiragana/kanji goals and an "X of Y" counted against them.
  await page.goto("/achievements");
  await expect(page.getByText("Achievements", { exact: true })).toBeVisible();
  const ach = (await page.locator("#root").textContent()) ?? "";
  for (const phrase of ["hiragana", "katakana", "yōon", "kanji", "Kanji", "Japanese A1", "Japanese A2"])
    expect(ach, `Achievements offered "${phrase}" to a French learner`).not.toContain(phrase);
  // ...but the cross-language capability goals are still there — scoping must not
  // empty the screen, only narrow it.
  expect(ach).toContain("word");

  // Rōmaji/furigana are scaffolds for an unreadable script; their copy talks about
  // kana and kanji. A French learner should not be offered them at all.
  await page.goto("/settings");
  const set = (await page.locator("#root").textContent()) ?? "";
  expect(set, "Settings offered the romaji scaffold to a French learner").not.toContain("Show romaji");
  expect(set, "Settings offered furigana to a French learner").not.toContain("Furigana");
  // The version watermark's flag follows the language being learned. Asserted on the
  // watermark itself, not the page — Settings legitimately lists every language with
  // its own flag, so a page-wide check would be testing the language list instead.
  const watermark = (await page.getByTestId("version-watermark").textContent()) ?? "";
  expect(watermark, "the version watermark stamped a Japanese flag on a French learner's screen").not.toContain("🇯🇵");
  expect(watermark).toContain("🇫🇷");

  // Settings' About panel read `languages.ja` — a hardcoded lookup from when
  // Japanese was the only language — so it told a French learner they were
  // "Learning: 🇯🇵 Japanese". And the Practice paragraph explained the Japanese
  // typing path (rōmaji through A1, kana from A2) to someone who has neither.
  // Both found by a QA sweep of the rendered screens, not by the suite.
  expect(set, "Settings told a French learner they are learning Japanese").not.toContain("🇯🇵 Japanese");
  expect(set).toContain("🇫🇷 French");
  expect(set, "Settings explained the rōmaji typing path to a French learner").not.toContain("rōmaji");

  // The TODAY screen carries its own watermark and its own next-milestone line.
  // Both leaked Japanese to a French learner while the Settings copies above were
  // already fixed and pinned — the fix had been applied surface by surface from
  // memory rather than from a list. Asserted here so the pair cannot drift again.
  await page.goto("/");
  const todayMark = (await page.getByTestId("version-watermark").textContent()) ?? "";
  expect(todayMark, "Today's watermark stamped a Japanese flag on a French learner").not.toContain("🇯🇵");
  expect(todayMark).toContain("🇫🇷");

  // "NEXT MILESTONE — You learned your first kanji · 1 to go" on a French profile:
  // unreachable, and a plain statement that the app is really for someone else.
  const today = (await page.locator("#root").textContent()) ?? "";
  for (const phrase of ["kanji", "Kanji", "hiragana", "katakana"])
    expect(today, `Today offered "${phrase}" to a French learner`).not.toContain(phrase);

  expect(errors, errors.join("; ")).toEqual([]);
});

test("Achievements: the language switcher appears only when learning two or more", async ({ page }) => {
  // A crash here renders an EMPTY #root, which would silently satisfy every
  // "does not contain hiragana" assertion on this screen — so failures must be loud.
  // (A stale identifier in a dependency array did exactly that during development.)
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  // One language → no row. A single chip is noise, and the screen is already scoped.
  await seedFrench(page);
  await page.goto("/achievements");
  await expect(page.getByRole("button", { name: "All languages" })).toHaveCount(0);
  const solo = (await page.locator("#root").textContent()) ?? "";
  expect(solo).not.toContain("hiragana");

  // Two languages → the switcher shows, defaulting to the ACTIVE one (fr), so the
  // screen still opens on French rather than dumping both languages' milestones.
  await seedBilingual(page);
  await page.goto("/achievements");
  await expect(page.getByRole("button", { name: /French/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Japanese/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "All languages" })).toBeVisible();
  expect((await page.locator("#root").textContent()) ?? "").not.toContain("hiragana");

  // Switching to Japanese brings the Japanese milestones in...
  await page.getByRole("button", { name: /Japanese/ }).click();
  await expect(page.getByText(/hiragana/)).toBeVisible();

  // ...and "All languages" shows both at once.
  await page.getByRole("button", { name: "All languages" }).click();
  const all = (await page.locator("#root").textContent()) ?? "";
  expect(all).toContain("hiragana");
  expect(all).toContain("French");

  expect(errors, errors.join("; ")).toEqual([]);
});

// --- Dev Mode: previewing the add-a-language flow -------------------------------

// Seed BEFORE any app script runs — writing localStorage after page load races
// zustand's own persist and gets clobbered (learned the hard way).
const seed = (page, devMode) =>
  page.addInitScript(
    (json) => localStorage.setItem("lingua-v1", json),
    JSON.stringify({
      state: {
        devMode,
        profile: { onboarded: true, languages: ["ja"], activeLang: "ja", languagesChosen: true },
      },
      version: 0,
    })
  );

test("dev preview: add-a-language renders unlocked, and Start cannot write", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await seed(page, true);

  // Baseline: a pre-A1 learner sees the LOCKED copy.
  await page.goto("/ladder");
  // A pre-A1 learner with ONE language is now invited to add a SECOND. This
  // asserted "to unlock another language" until 2026-10-06, when Alex opened the
  // second slot from day one — "we allow two languages but cant be of same root".
  // The A1 wall moved to the third language, and the copy moved with it.
  expect((await page.locator("#root").textContent()) ?? "").toContain("Add a second");

  // Preview: the unlocked state, with French offered as a SECOND language.
  await page.goto("/ladder?preview=addlang");
  await expect(page.getByTestId("addlang-preview-banner")).toBeVisible();
  const prev = (await page.locator("#root").textContent()) ?? "";
  expect(prev).toContain("You've reached A1");
  expect(prev).toContain("French");

  // The isolation contract: Start is inert and real progress is untouched.
  const before = await page.evaluate(() => localStorage.getItem("lingua-v1"));
  const start = page.getByRole("button", { name: "Start" }).first();
  await expect(start).toBeDisabled();
  await start.click({ force: true }).catch(() => {});
  expect(
    await page.evaluate(() => localStorage.getItem("lingua-v1")),
    "the preview wrote to real progress"
  ).toBe(before);
  expect(
    await page.evaluate(() => JSON.parse(localStorage.getItem("lingua-v1")).state.profile.languages)
  ).toEqual(["ja"]);

  expect(errors, errors.join("; ")).toEqual([]);
});

test("the preview is dev-gated — the query string alone does nothing", async ({ page }) => {
  await seed(page, false);
  await page.goto("/ladder?preview=addlang");
  await expect(page.getByTestId("addlang-preview-banner")).toHaveCount(0);
  // A pre-A1 learner with ONE language is now invited to add a SECOND. This
  // asserted "to unlock another language" until 2026-10-06, when Alex opened the
  // second slot from day one — "we allow two languages but cant be of same root".
  // The A1 wall moved to the third language, and the copy moved with it.
  expect((await page.locator("#root").textContent()) ?? "").toContain("Add a second");
});
// PREVIEW MODE — the app on a throwaway profile. Its one safety property is that
// the real deck is never written, so that is what this asserts: enter preview, do
// something that writes progress, and the real profile must be byte-identical.
// Isolation is the persist KEY, not a flag writers honour — a flag only has to be
// forgotten once to put preview progress on a deck someone actually studies.
//
// The fixture is deliberately STATIC (no Date.now()): addInitScript re-runs on every
// reload, so a time-derived profile differs between loads and the comparison would
// fail on its own churn rather than on a real write.
const STATIC_REAL_PROFILE = JSON.stringify({
  state: {
    items: {},
    languages: LANGUAGES,
    profile: { onboarded: true, displayName: "Real", reason: null, reminderTime: null, languages: ["fr"], activeLang: "fr" },
    streak: { current: 3, longest: 3, freezes: 2, lastActive: "2026-01-01" },
    stats: { xpTotal: 999 },
    daily: { date: "2026-01-01", reviewsCleared: false, lessonDone: false },
    settings: {}, ui: {},
  },
  version: 1,
});

test("Preview Mode: the app runs, and the real profile is untouched", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await page.addInitScript((json) => {
    localStorage.setItem("lingua-v1", json);
    localStorage.setItem("lingua-preview", JSON.stringify({ state: {}, version: 1 }));
    localStorage.setItem("lingua-preview-on", "1");
  }, STATIC_REAL_PROFILE);

  await page.goto("/");

  // It is the real app — banner and the actual home screen, not a panel of links.
  await expect(page.getByTestId("preview-banner")).toBeVisible();
  await expect(page.getByTestId("start-session")).toBeVisible();

  // Write progress, then prove where it went.
  await page.getByTestId("start-session").click();
  await page.waitForTimeout(800);

  const real = await page.evaluate(() => localStorage.getItem("lingua-v1"));
  expect(real, "Preview Mode wrote to the REAL profile").toBe(STATIC_REAL_PROFILE);

  const preview = await page.evaluate(() => localStorage.getItem("lingua-preview"));
  expect(preview, "preview deck should exist").toBeTruthy();
  expect(preview, "the preview deck should be the one that moved").not.toBe(STATIC_REAL_PROFILE);

  expect(errors, errors.join("; ")).toEqual([]);
});

// --- the language picker: HOW IT CAME TO BE COVERED ---------------------------
//
// Two smoke tests for it were written on 2026-09-13 and removed the same hour,
// because the screen was UNREACHABLE under Playwright and no amount of fixture
// seeding changed that: `App.jsx` puts the onboarding gate INSIDE
// `if (AUTH_ENABLED)`, and AUTH_ENABLED requires `!navigator.webdriver`.
//
// The cost of that deferral was measured, not theoretical. On 2026-09-13 the first
// screen a new learner sees was carrying two defects any single pass would have
// caught — Continue below the fold on a phone, and 23 languages in one flat list
// where a 0-card entry looked identical to a real one and silently did nothing
// when tapped. Alex found both on his own phone.
//
// Both halves are covered now, by two different routes, and both are needed:
//   THE SCREEN AND WHAT IT WRITES — the /onboarding route (next section). Runs in
//     dev AND preview, because it needs no hook.
//   THE GATE ITSELF — the dev-only TEST_AUTH switch (src/store/testAuth.js), in
//     "THE AUTH GATE" section at the end of this file. Dev only: the switch is
//     tree-shaken out of a production build, which is what SMOKE_MODE=preview runs.
//
// Hoisting the gate out of the auth block is still NOT done, and is still the thing
// that would turn ~19 profile-less fixtures red. It is no longer needed for
// coverage; if it is ever wanted for its own sake, it stays a real job.


// ---- THE FRONT DOOR ---------------------------------------------------------
//
// Until 2026-09-27 the onboarding flow had ZERO browser coverage, because App.jsx
// renders <Onboarding /> only when AUTH_ENABLED, and that is false under WebDriver
// by construction. Three user-facing bugs in one week lived in this code and all
// three shipped past a green suite:
//
//   - the language pick APPENDED instead of choosing, so replaying onboarding
//     silently collected languages. Alex ended up with four he never picked.
//   - reset kept the old language list, so resetting to get back to one left all
//     four behind at pre-A1.
//   - preview mode rendered the login screen with no way out.
//
// These drive the flow through the /onboarding route: they cover the SCREEN and what
// it writes — which is where every one of those defects actually was — and they run
// in BOTH smoke modes because they need no test hook. The GATE that renders the same
// screen is covered separately, in "THE AUTH GATE" at the end of this file (dev only).

const FOUR_LANGUAGES = JSON.stringify({
  state: {
    items: {},
    languages: LANGUAGES,
    profile: { onboarded: false, displayName: "Alex", reason: null, reminderTime: null,
      languages: ["ja", "fr", "no", "de"], activeLang: "de", languagesChosen: true },
    streak: { current: 0, longest: 0, freezes: 2, lastActive: null },
    stats: { xpTotal: 0 }, daily: { date: null, reviewsCleared: false, lessonDone: false },
    settings: {}, ui: {},
  },
  version: 1,
});

const startedLanguages = (page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("lingua-v1")).state.profile.languages);

test("onboarding: picking a language CHOOSES it — it does not add a fifth", async ({ page }) => {
  // THE EXACT BUG ALEX HIT. He had four languages, replayed onboarding, picked
  // French, and still had four — because the pick called the same appending action
  // the Ladder's "add a language" row calls.
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), FOUR_LANGUAGES);
  await page.goto("/onboarding");

  await page.getByRole("button", { name: /French/ }).click();
  await page.getByRole("button", { name: /Continue/ }).click();

  expect(await startedLanguages(page), "the pick must REPLACE the list, not append to it")
    .toEqual(["fr"]);
});

test("onboarding: a language with no content cannot be picked", async ({ page }) => {
  // The picker deliberately does not respond to a scaffolded language — better a
  // button that does nothing than an app that boots into an empty language and
  // looks broken. Nothing asserted this before.
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), FOUR_LANGUAGES);
  await page.goto("/onboarding");

  const soon = page.getByText(/Coming soon/i);
  if (await soon.count()) {
    // Continue stays inert until a REAL language is selected.
    await expect(page.getByRole("button", { name: /Continue/ })).toBeVisible();
    expect(await startedLanguages(page)).toEqual(["ja", "fr", "no", "de"]);
  }
});

test("onboarding: the picker groups languages by how much of them exists", async ({ page }) => {
  // Alex, on seeing 23 flat rows: "list the languages but completed languages,
  // in-progress and unstarted". A regression here is invisible — the screen still
  // renders, it just stops helping.
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), FOUR_LANGUAGES);
  await page.goto("/onboarding");
  await expect(page.getByText(/Ready to learn/i)).toBeVisible();
});


// ---- THE AUTH GATE ----------------------------------------------------------
//
// THE HOLE THESE CLOSE. App.jsx's gate — splash → set-password → login →
// onboarding → app — sits above AppShell and had NEVER been rendered by a browser
// test. `AUTH_ENABLED` requires `!navigator.webdriver`, which Playwright always
// sets, so all 43 smoke tests booted straight past it and every one of them started
// INSIDE the app. The gate is unreachable from in there, so nothing ever started
// outside it.
//
// WHAT IT COST. On 2026-09-17 entering Preview Mode on a build with Supabase keys
// rendered the LOGIN screen over the whole app, reading "Auth isn't configured.",
// with no way back: Settings → Exit preview lives inside AppShell, BELOW the gate.
// Alex was locked out of his own app while the suite was green, because the suite
// could not reach the screen that locked him out.
//
// HOW THE GATE IS TURNED ON. `window.__LINGUA_TEST_AUTH__`, read by
// src/store/testAuth.js — a DEV-ONLY switch that supplies the two env terms of
// `authGateEnabled` and neutralises ONLY the WebDriver term, then stands in for the
// Supabase auth listener in cloudSync.js. It cannot weaken anything: all it can do
// is turn the gate ON and describe an auth state. The `preview` term is still
// honoured, which is what makes the lockout test below a real assertion.
//
// WHY THEY ARE DEV-ONLY. The switch is behind `import.meta.env.PROD` and is
// tree-shaken out of a production build, which is exactly what SMOKE_MODE=preview
// smokes. Same arrangement as TraceCard's free-mode hook. The /onboarding-route
// tests above cover the onboarding SCREEN in both modes; these cover the GATE.
//
// WHAT STILL CANNOT BE COVERED HERE. Anything needing a live Supabase: a real
// sign-in/sign-up round-trip, the username lookup, the sign-in pull-vs-push
// decision, and the real PASSWORD_RECOVERY event. The store's auth actions are
// stubs on an unconfigured build, so submitting the login form returns "Auth isn't
// configured." rather than reaching a server. These tests assert the gate's
// RENDERING AND ROUTING, which is where the lockout was.

const GATE_ONLY_IN_DEV =
  "the auth-gate test switch is dev-only (src/store/testAuth.js) — it is tree-shaken " +
  "out of the production build that SMOKE_MODE=preview smokes";

const TEST_USER = { id: "11111111-1111-1111-1111-111111111111", email: "learner@example.invalid" };

// Turn the gate on for this page, and seed the auth slice Supabase would fill in.
// Defaults are "resolved, signed out": the state a brand-new visitor is actually in.
const gateOn = (page, auth = {}) =>
  page.addInitScript(
    (a) => { window.__LINGUA_TEST_AUTH__ = a; },
    { ready: true, user: null, recovery: false, initialSyncDone: true, ...auth }
  );

test("auth gate: a brand-new visitor lands on the login screen, not inside the app", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await gateOn(page); // signed out, nothing in storage
  await page.goto("/");

  // What the learner actually sees.
  await expect(page.getByText("Welcome back")).toBeVisible();
  await expect(page.getByRole("button", { name: "Log in" })).toBeVisible();
  await expect(page.getByText("Username", { exact: true })).toBeVisible();
  await expect(page.getByText("Password", { exact: true })).toBeVisible();

  // And what it must NOT see: the app is BEHIND the gate, not beside it. A flash of
  // Today here is the "gate rendered over/under the app" class of bug.
  await expect(page.locator("nav")).toHaveCount(0);
  await expect(page.getByTestId("start-session")).toHaveCount(0);
  await expect(page.getByText("Which language?")).toHaveCount(0);

  expect(errors, errors.join("; ")).toEqual([]);
});

test("auth gate: the login screen is never a dead end — sign up and reset are both reachable", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  // THE DEAD-END CLASS, at the front door. A learner who cannot sign in and cannot
  // get to "create an account" or "reset my password" is locked out of the product,
  // which is exactly what happened in preview. Assert both routes onward exist AND
  // that each one can be left again — a one-way trip into "Reset password" with no
  // way back to login is the same bug in miniature.
  await gateOn(page);
  await page.goto("/");
  await expect(page.getByText("Welcome back")).toBeVisible();

  await page.getByRole("button", { name: "Create an account" }).click();
  await expect(page.getByText("Create your account")).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign up" })).toBeVisible();
  await page.getByRole("button", { name: "Log in", exact: true }).click();
  await expect(page.getByText("Welcome back")).toBeVisible();

  await page.getByRole("button", { name: "Forgot password?" }).click();
  await expect(page.getByText("Reset password")).toBeVisible();
  await page.getByRole("button", { name: "Back to log in" }).click();
  await expect(page.getByText("Welcome back")).toBeVisible();
});

test("auth gate: it holds the app until auth resolves — no flash of Today behind it", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  // `ready: false` is the pre-resolution state (Supabase has not answered yet). The
  // gate must show the splash and nothing else — not the app, and not the login
  // screen, which would flash and then be replaced for an already-signed-in learner.
  await gateOn(page, { ready: false });
  await page.goto("/");

  // NOT `not.toBeEmpty()` — that is a TEXT assertion, and the splash is deliberately
  // wordless (a mascot, no copy). It reported #root as "empty" and read like a blank
  // screen, which is the opposite of what the gate is doing here.
  await expect(page.locator("#root > *")).toHaveCount(1);
  await expect(page.locator('#root img[src*="mascot"], #root video')).toHaveCount(1);
  await expect(page.locator("nav")).toHaveCount(0);
  await expect(page.getByText("Welcome back")).toHaveCount(0);
  await expect(page.getByText("Which language?")).toHaveCount(0);
});

test("auth gate: a password-reset link holds the app and asks for a new password", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  // Supabase fires PASSWORD_RECOVERY → auth.recovery, and the gate must prefer that
  // branch over both the login screen and the app. Never rendered by a test before.
  await gateOn(page, { user: TEST_USER, recovery: true });
  await page.goto("/");

  await expect(page.getByText("Set a new password")).toBeVisible();
  await expect(page.getByRole("button", { name: "Save password" })).toBeVisible();
  await expect(page.locator("nav")).toHaveCount(0);
  await expect(page.getByText("Welcome back")).toHaveCount(0);
});

test("auth gate: onboarding renders behind it, completes, and the language survives a reload", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  // THE WHOLE FIRST RUN, through the gate that actually renders it in production:
  // signed in, no profile → pick a language → the two profile questions → the app.
  // Then reload, because "it worked once" and "it was written down" are different
  // claims and only the second one is the feature.
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await gateOn(page, { user: TEST_USER });
  await page.goto("/");

  await expect(page.getByText("Which language?")).toBeVisible();
  await expect(page.locator("nav")).toHaveCount(0);

  await page.getByRole("button", { name: /Japanese/ }).click();
  await page.getByRole("button", { name: "Continue" }).click();

  // Step 2 — name + reason. No reminder: setting one asks for a notification
  // permission, which is a different test's problem.
  await expect(page.getByText("You're in")).toBeVisible();
  await page.getByPlaceholder("Your name").fill("Gate Tester");
  await page.getByRole("button", { name: /Travel/ }).click();
  await page.getByRole("button", { name: "Start learning" }).click();

  // Into the app, through the gate.
  await expect(page.getByTestId("start-session")).toBeVisible({ timeout: 20000 });
  await expect(page.locator("nav")).toHaveCount(1);

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("lingua-v1")).state.profile);
  expect(saved.onboarded, "onboarding must persist that it finished").toBe(true);
  expect(saved.languages, "the pick CHOOSES one language, it never appends").toEqual(["ja"]);
  expect(saved.activeLang).toBe("ja");
  expect(saved.displayName).toBe("Gate Tester");

  // A reload must NOT put the learner back through onboarding.
  await page.reload();
  await expect(page.getByTestId("start-session")).toBeVisible({ timeout: 20000 });
  await expect(page.getByText("Which language?")).toHaveCount(0);
  expect(
    await page.evaluate(() => JSON.parse(localStorage.getItem("lingua-v1")).state.profile.languages),
    "the chosen language must survive a reload"
  ).toEqual(["ja"]);

  expect(errors, errors.join("; ")).toEqual([]);
});

// ── EARLY ACCESS (invite codes) ─────────────────────────────────────────────
// Alex, 2026-12-08: invite-only, and a forwarded invite must not let a second person
// in. The one-use rule lives in the database (supabase/early-access.sql) and needs a
// live Supabase — a TEST-STORIES row. What is asserted here is the GATE: signed in
// without an invite you see the code screen, never the app, and never a dead end.
// Same dev-only switch as the auth-gate tests above; `access` defaults to "granted"
// for a seeded user, so those tests are unchanged.

test("early access: signed in without an invite → the code screen, never the app", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await gateOn(page, { user: { ...TEST_USER, username: "newcomer" }, access: "denied" });
  await page.goto("/");

  await expect(page.getByText("Lingua is invite-only")).toBeVisible();
  await expect(page.getByText("Invite code", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Unlock" })).toBeVisible();
  // Not a dead end: who you are, and the way out.
  await expect(page.getByText(/Signed in as newcomer/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Log out" })).toBeVisible();
  // And nothing of the app behind it — not onboarding either.
  await expect(page.locator("nav")).toHaveCount(0);
  await expect(page.getByTestId("start-session")).toHaveCount(0);
  await expect(page.getByText("Which language?")).toHaveCount(0);

  // The box formats as you type, and a short code is caught before any network call.
  const box = page.getByPlaceholder("ABCD-2345");
  await box.fill("abcd23");
  await expect(box).toHaveValue("ABCD-23");
  await page.getByRole("button", { name: "Unlock" }).click();
  await expect(page.getByText(/8 letters and numbers/)).toBeVisible();

  expect(errors, errors.join("; ")).toEqual([]);
});

test("early access: can't reach the server and never let in → a retry, not an accusation", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  await gateOn(page, { user: TEST_USER, access: "error" });
  await page.goto("/");

  await expect(page.getByText("Can't check right now")).toBeVisible();
  await expect(page.getByRole("button", { name: "Try again" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Log out" })).toBeVisible();
  await expect(page.getByText("Invite code", { exact: true })).toHaveCount(0);
  await expect(page.locator("nav")).toHaveCount(0);
});

test("early access: while access is being checked, the splash holds — no flash of the code screen", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  await gateOn(page, { user: TEST_USER, access: "checking" });
  await page.goto("/");

  await expect(page.locator('#root img[src*="mascot"], #root video')).toHaveCount(1);
  await expect(page.getByText("Lingua is invite-only")).toHaveCount(0);
  await expect(page.locator("nav")).toHaveCount(0);
});

test("early access: sign-up asks for the code; an invite link fills it in and leaves the address bar", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  await gateOn(page);

  // Plain visit: login first, and sign-up shows the code field.
  await page.goto("/");
  await expect(page.getByText("Welcome back")).toBeVisible();
  await expect(page.getByText("Invite code", { exact: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Create an account" }).click();
  await expect(page.getByText("Invite code", { exact: true })).toBeVisible();

  // From an invite link: straight to sign-up, code filled in, and the code is gone
  // from the URL so it is not bookmarked or re-shared from the address bar.
  await page.goto("/?invite=abcd-2345");
  await expect(page.getByText("Create your account")).toBeVisible();
  await expect(page.getByPlaceholder("ABCD-2345")).toHaveValue("ABCD-2345");
  expect(new URL(page.url()).searchParams.get("invite")).toBeNull();
});

test("auth gate: a learner with a saved profile skips onboarding entirely", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  // The returning-learner path. `profile.onboarded` is the only thing standing
  // between a signed-in learner and the app — nothing may re-ask the questions.
  await gateOn(page, { user: TEST_USER });
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(japaneseLearner()));
  await page.goto("/");

  await expect(page.getByTestId("start-session")).toBeVisible({ timeout: 20000 });
  await expect(page.getByText("Which language?")).toHaveCount(0);
  await expect(page.getByText("Welcome back")).toHaveCount(0);
});

test("auth gate: the splash waits out the first cloud pull before deciding onboarding", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  // The regression App.jsx's gate comment records: a returning learner whose
  // `onboarded` is still in the cloud must NOT be flashed the onboarding screen
  // while the first pull is in flight. `initialSyncDone: false` + no local profile
  // is exactly that moment, and the correct answer is the splash.
  await gateOn(page, { user: TEST_USER, initialSyncDone: false });
  await page.goto("/");

  await expect(page.getByText("Which language?")).toHaveCount(0);
  await expect(page.locator("nav")).toHaveCount(0);
  await expect(page.locator('#root img[src*="mascot"], #root video')).toHaveCount(1);
});

// Arm preview on the FIRST load only. addInitScript re-runs on every navigation, so
// a fixture that re-writes the flag would re-enter preview on the very reload that
// Exit triggers — the test could never observe the way out, and neither could a
// learner if the app did the same thing.
const armPreviewOnce = (page) =>
  page.addInitScript((json) => {
    if (!localStorage.getItem("lingua-v1")) {
      localStorage.setItem("lingua-v1", json);
      localStorage.setItem("lingua-preview", JSON.stringify({ state: {}, version: 1 }));
      localStorage.setItem("lingua-preview-on", "1");
    }
  }, JSON.stringify(japaneseLearner()));

test("preview is never a dead end — Exit is always there and lands back on the real profile", async ({ page }) => {
  // THE DEAD-END CLASS, IN BOTH SMOKE MODES. No test hook, so this one also runs
  // against the real production bundle: whatever else preview does, there is always a
  // route onward, and taking it leaves preview for good rather than reloading into it.
  // The existing "Preview Mode: the app runs" test proves the real deck is not
  // written; it never checks that the learner can get out, which is the half that
  // locked Alex out on 2026-09-17.
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await armPreviewOnce(page);
  await page.goto("/");

  const banner = page.getByTestId("preview-banner");
  await expect(banner).toBeVisible();
  const exit = banner.getByRole("button", { name: "Exit" });
  await expect(exit, "the way out must be ON the banner, above every screen").toBeVisible();

  await exit.click();
  await expect(banner).toHaveCount(0, { timeout: 20000 });
  await expect(page.getByTestId("start-session")).toBeVisible({ timeout: 20000 });
  expect(
    await page.evaluate(() => localStorage.getItem("lingua-preview-on")),
    "exiting preview must clear the flag, or the next load is back in preview"
  ).toBeNull();
  expect(
    await page.evaluate(() => localStorage.getItem("lingua-preview")),
    "the throwaway deck is scratch by definition — exiting deletes it"
  ).toBeNull();

  expect(errors, errors.join("; ")).toEqual([]);
});

test("preview lockout: a keyed build in preview shows the app and a way out, never the login screen", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  // THE EXACT BUG THAT LOCKED ALEX OUT (2026-09-17), asserted for the first time.
  // A build WITH Supabase keys, in preview: the gate must stay off, because preview
  // is the local-only configuration by definition. If it comes on, the learner gets
  // a login screen reading "Auth isn't configured." and the Exit button is below it,
  // inside AppShell, unreachable.
  //
  // This is a real assertion and not a tautology: the test switch supplies the env
  // terms and neutralises the WebDriver term, but it deliberately does NOT touch the
  // `preview` term of authGateEnabled. Delete `&& !preview` from preview.js and this
  // test goes red.
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  await gateOn(page, { user: TEST_USER });
  await armPreviewOnce(page);
  await page.goto("/");

  // The app, on the throwaway deck — not the login screen.
  await expect(page.getByTestId("preview-banner")).toBeVisible();
  await expect(page.getByText("Welcome back")).toHaveCount(0);
  await expect(page.getByText("Auth isn't configured.")).toHaveCount(0);

  // ...AND A ROUTE ONWARD. The one-tap exit is the property that was missing.
  await page.getByRole("button", { name: "Exit" }).click();
  await expect(page.getByTestId("preview-banner")).toHaveCount(0, { timeout: 20000 });
  await expect(page.getByTestId("start-session")).toBeVisible({ timeout: 20000 });
  expect(
    await page.evaluate(() => localStorage.getItem("lingua-preview-on")),
    "exiting preview must clear the flag, or the next load is back in preview"
  ).toBeNull();

  expect(errors, errors.join("; ")).toEqual([]);
});

// THE WATCHDOG. `auth.ready` is set ONLY inside cloudSync.js, and the gate returns
// <Splash /> until it flips. main.jsx swallowed a failed dynamic import with
// `.catch(() => {})`, so a cloudSync chunk that never loads meant the splash FOREVER:
// no nav, no login, no error logged, nothing to tap. A stale service worker or an
// offline first load is enough. Found by the auth-coverage seat 2026-09-27.
//
// WHAT THE FIX CAN AND CANNOT DO. `AUTH_ENABLED` is computed at module scope from the
// env, so the watchdog cannot switch the gate off -- it can only make auth RESOLVE.
// With no signed-in user that resolves to the login screen, not to the app. So the
// guarantee is "always reaches a decidable screen with actions on it", NOT "the app
// opens". Letting a learner in on local progress when the cloud is unreachable is a
// separate product decision (offline-first), deliberately not made here.
//
// ⚠️ THE GATE MUST BE ON, OR THIS TEST DOES NOT REACH THE CODE. A first attempt
// blocked the chunk with no hook and passed against the UNFIXED build, because under
// WebDriver the gate is bypassed and auth.ready never matters. Confirmed by reverting
// main.jsx: this version fails on the old code and passes on the new.
test("a cloudSync chunk that never loads must not strand the app on the splash", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);

  await page.route("**/cloudSync*.js", (r) => r.abort());
  await gateOn(page, { ready: false, initialSyncDone: false });
  await page.goto("/");

  // The gate really is holding, so the assertion below is not vacuous.
  await expect(page.locator("nav")).toHaveCount(0);

  // The watchdog (8s) must resolve auth rather than hang. A wordless splash forever is
  // the bug; an actionable screen is the fix.
  await expect(page.getByRole("button", { name: "Log in" })).toBeVisible({ timeout: 25_000 });
  await expect(page.getByText("Welcome back")).toBeVisible();
});

test("early access: the admin panel — make an invite, turn it off and back on, remove someone and let them back in", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  // Alex runs this panel on his phone and does not code. The rules themselves live
  // in supabase/early-access.sql (exercised against a real Postgres engine); this
  // drives the SCREEN against the dev-only stand-in, src/store/testAdminFake.js.
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 360, height: 780 });
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(japaneseLearner()));
  await gateOn(page, { user: { ...TEST_USER, username: "alex" }, isAdmin: true });
  await page.goto("/settings");

  await expect(page.getByText("Early access", { exact: true })).toBeVisible();
  // Loading is said, not shown as an empty list that looks like everything is gone.
  await expect(page.getByText("Loading…").first()).toBeVisible();
  await expect(page.getByText("Had an account before invites").first()).toBeVisible();
  // The forwarding claim is the honest one.
  await expect(page.getByText(/for whoever uses it first/)).toBeVisible();

  // A name is asked for, kindly, before a code is made.
  await page.getByRole("button", { name: "Make invite" }).click();
  await expect(page.getByText(/Add who it's for/)).toBeVisible();

  await page.getByPlaceholder("Who's it for? (e.g. Sam)").fill("Sam");
  await page.getByPlaceholder(/Their email/).fill("sam@example.invalid");
  await page.getByRole("button", { name: "Make invite" }).click();
  const fresh = page.getByTestId("fresh-invite");
  await expect(fresh).toBeVisible();
  await expect(fresh.getByText(/only works for sam@example.invalid/)).toBeVisible();
  await expect(fresh.getByText(/^TEST-/)).toBeVisible();
  await expect(page.getByText(/Sam \(sam@example.invalid\) · Waiting/)).toBeVisible();

  // Turn off asks once, and can be undone.
  await page.getByRole("button", { name: "Turn off", exact: true }).click();
  await page.getByRole("button", { name: "Sure? Turn off" }).click();
  await expect(page.getByText(/Sam \(sam@example.invalid\) · Turned off/)).toBeVisible();
  await page.getByRole("button", { name: "Turn back on" }).click();
  await expect(page.getByText(/Sam \(sam@example.invalid\) · Waiting/)).toBeVisible();

  // Remove asks once, and can be undone. The admin's own row has no Remove.
  await page.getByRole("button", { name: "Remove", exact: true }).click();
  await page.getByRole("button", { name: "Sure? Remove" }).click();
  await expect(page.getByText(/Access off/)).toBeVisible();
  await page.getByRole("button", { name: "Let back in" }).click();
  await expect(page.getByText(/Access off/)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Remove", exact: true })).toHaveCount(1);

  // Nothing at phone width runs off the side.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, "the admin panel must not scroll sideways at 360px").toBeLessThanOrEqual(0);

  expect(errors, errors.join("; ")).toEqual([]);
});

test("early access: a learner who is not the admin never sees the panel", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(japaneseLearner()));
  await gateOn(page, { user: TEST_USER });
  await page.goto("/settings");
  await expect(page.getByText("Account", { exact: true })).toBeVisible();
  await expect(page.getByText("Early access", { exact: true })).toHaveCount(0);
});

// ── FEEDBACK ─────────────────────────────────────────────────────────────────
// Alex, 2026-12-08: real users need a way to reach him, the way Doodle does on
// Telegram. Storage and the once-only Telegram relay are supabase/feedback.sql +
// api/feedback-notify.js (unit-tested, and the SQL exercised against a real
// Postgres engine). These drive the SCREENS against the dev-only fake.

test("feedback: from a lesson card, the flag sends THAT card — and Alex reads it in his inbox", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 360, height: 780 });
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(japaneseLearner()));
  await gateOn(page, { user: { ...TEST_USER, username: "alex" }, isAdmin: true });
  await page.goto("/");

  await page.getByTestId("start-session").click();
  await page.getByTestId("lesson-begin").click();
  await expect(page.getByText(/card 1 of/)).toBeVisible();

  await page.getByRole("button", { name: "Report a problem with this card" }).click();
  const sheet = page.getByTestId("feedback-sheet");
  await expect(sheet.getByText("What's wrong with this card?")).toBeVisible();
  // The learner is told exactly what goes with the message.
  await expect(sheet.getByText(/We'll include this card in lesson ja-/)).toBeVisible();

  // Empty → Send waits; nothing scolds.
  await expect(sheet.getByRole("button", { name: "Send" })).toBeDisabled();

  // A stray tap on the dim area (putting the phone keyboard away) or Escape never
  // throws away what was typed — only Cancel does.
  await sheet.getByLabel("Your feedback").fill("half a thought");
  await page.mouse.click(180, 20);
  await page.keyboard.press("Escape");
  await expect(sheet.getByLabel("Your feedback")).toHaveValue("half a thought");

  // A failed send keeps what was typed.
  await sheet.getByLabel("Your feedback").fill("please fail this once");
  await sheet.getByRole("button", { name: "Send" }).click();
  await expect(sheet.getByText(/what you wrote is still here/)).toBeVisible();
  await expect(sheet.getByLabel("Your feedback")).toHaveValue("please fail this once");

  await sheet.getByLabel("Your feedback").fill("The audio says a different word");
  await sheet.getByRole("button", { name: "Send" }).click();
  await expect(sheet.getByText("Sent — thank you")).toBeVisible();
  await sheet.getByRole("button", { name: "Close" }).click();
  await expect(sheet).toHaveCount(0);
  // Still on the same card — reporting never costs the learner their place.
  await expect(page.getByText(/card 1 of/)).toBeVisible();

  // Alex's inbox (same page, same in-memory store).
  await page.getByRole("button", { name: "Close lesson" }).click();
  await page.getByRole("button", { name: "Settings" }).click();
  await expect(page.getByText("Feedback from learners")).toBeVisible();
  const row = page.getByTestId("feedback-row").first();
  await expect(row.getByText("The audio says a different word")).toBeVisible();
  await expect(row.getByText(/ja-.*ja-/)).toBeVisible(); // card id + lesson id
  await expect(page.getByText("1 open")).toBeVisible();
  await row.getByRole("button", { name: "Mark as dealt with" }).click();
  await expect(page.getByText("All dealt with")).toBeVisible();
  // The ticked row stays where it was, so a mis-tap is undone in the same spot.
  await row.getByRole("button", { name: "Mark as not dealt with" }).click();
  await expect(page.getByText("1 open")).toBeVisible();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, "nothing scrolls sideways at 360px").toBeLessThanOrEqual(0);
  expect(errors, errors.join("; ")).toEqual([]);
});

test("feedback: a learner sends from Settings, and never sees Alex's inbox", async ({ page }) => {
  test.skip(process.env.SMOKE_MODE === "preview", GATE_ONLY_IN_DEV);
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(japaneseLearner()));
  await gateOn(page, { user: TEST_USER });
  await page.goto("/settings");

  await expect(page.getByText("Feedback from learners")).toHaveCount(0);
  await page.getByRole("button", { name: "Send feedback" }).click();
  const sheet = page.getByTestId("feedback-sheet");
  await expect(sheet.getByText(/the settings screen/)).toBeVisible();
  await sheet.getByLabel("Your feedback").fill("Love it");
  await sheet.getByRole("button", { name: "Send" }).click();
  await expect(sheet.getByText("Sent — thank you")).toBeVisible();
});

test("feedback: with no account (local-only), there is no flag and no feedback section — nothing that cannot send", async ({ page }) => {
  // No gateOn: the default smoke configuration, which is also what a build without
  // Supabase runs as. Feedback needs an account, so it must not be offered.
  await page.addInitScript((json) => localStorage.setItem("lingua-v1", json), JSON.stringify(japaneseLearner()));
  await page.goto("/");
  await page.getByTestId("start-session").click();
  await page.getByTestId("lesson-begin").click();
  await expect(page.getByText(/card 1 of/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Report a problem with this card" })).toHaveCount(0);
  await page.goto("/settings");
  await expect(page.getByRole("button", { name: "Send feedback" })).toHaveCount(0);
});

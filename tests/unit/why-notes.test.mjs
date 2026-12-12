// "Why" notes: the rule behind a lesson, shown after a missed answer. These tests
// pin the shape the validator enforces and the item → lesson lookup the app uses.
import test from "node:test";
import assert from "node:assert/strict";
import { validateWhyNotes, countSentences, WHY_MAX_CHARS } from "../../src/data/contract.js";
import { UNITS } from "../../src/data/index.js";
import { WHY_NOTES, whyFor, lessonIdOf } from "../../src/data/why.js";

const good = { rule: "One sentence. Two sentences.", example: { text: "まどをあけます。", en: "I open the window." } };
const realLesson = "ja-u20l1";
const check = (notes) => validateWhyNotes(notes, UNITS).errors;

test("every shipped why note passes the validator", () => {
  assert.deepEqual(check(WHY_NOTES), []);
  assert.ok(Object.keys(WHY_NOTES).length > 0);
});

test("a note for a lesson that does not exist is an error", () => {
  const errs = check({ "ja-u999l9": good });
  assert.equal(errs.length, 1);
  assert.match(errs[0], /no playable lesson/);
});

test("a rule over 3 sentences or over the length cap is an error", () => {
  assert.match(check({ [realLesson]: { ...good, rule: "A. B. C. D." } })[0], /4 sentences/);
  assert.match(check({ [realLesson]: { ...good, rule: "x".repeat(WHY_MAX_CHARS + 1) } })[0], /characters/);
});

test("missing rule or example, or extra fields, are errors", () => {
  assert.ok(check({ [realLesson]: { example: good.example } }).some((e) => /rule must be/.test(e)));
  assert.ok(check({ [realLesson]: { rule: good.rule } }).some((e) => /example must be/.test(e)));
  assert.ok(check({ [realLesson]: { ...good, example: { text: "", en: "x" } } }).some((e) => /example.text/.test(e)));
  assert.ok(check({ [realLesson]: { ...good, extra: 1 } }).some((e) => /unknown field/.test(e)));
});

test("sentence count ignores Japanese full stops and counts English ones", () => {
  assert.equal(countSentences("を marks the object. Say まどをあけます。 aloud."), 2);
  assert.equal(countSentences("No full stop"), 0);
});

test("an item finds its lesson's note; an item from a lesson with none finds nothing", () => {
  assert.equal(lessonIdOf("ja-u20l1-tsukaimasu"), "ja-u20l1");
  assert.equal(lessonIdOf("ja-u203l3-kihonteki"), "ja-u203l3");
  assert.equal(lessonIdOf("not-an-id"), null);
  // A card that moved lessons keeps its old id; the note follows the DATA.
  assert.equal(lessonIdOf("nl-u9l2-morgen"), "nl-u2l1");
  assert.equal(whyFor("ja-u20l1-tsukaimasu"), WHY_NOTES["ja-u20l1"]);
  assert.equal(whyFor("ja-u20l1"), WHY_NOTES["ja-u20l1"]);
  assert.equal(whyFor("ja-u5l1-ha"), null);
  assert.equal(whyFor(null), null);
});

// pickWhy — when a missed answer gets its lesson's "why" note. These are the rules
// docs/WHY-NOTES.md promises; the smoke tests drive one Lesson miss and one Review
// miss through the real screens.
import { test } from "node:test";
import assert from "node:assert/strict";
import { pickWhy, cantHearSkips, WHY_MAX_PER_SESSION, NOT_RULE_KINDS } from "../../src/store/whyPick.js";

const JA = "ja-u20l1-akemasu"; // lesson ja-u20l1 has a note
const fresh = () => ({ shown: new Set(), skipped: new Set() });

test("a miss on a noted lesson picks its note; a pass never does", () => {
  const pick = pickWhy({ itemId: JA, grade: "again", kind: "choice", ...fresh() });
  assert.equal(pick.lessonId, "ja-u20l1");
  assert.match(pick.note.rule, /を/);
  for (const grade of ["hard", "good", "easy"]) assert.equal(pickWhy({ itemId: JA, grade, kind: "choice", ...fresh() }), null, grade);
});

test("stroke and speaking misses are not about the rule — no note", () => {
  assert.deepEqual([...NOT_RULE_KINDS].sort(), ["speak", "trace"]);
  for (const kind of ["trace", "speak"]) assert.equal(pickWhy({ itemId: JA, grade: "again", kind, ...fresh() }), null, kind);
  for (const kind of ["choice", "listen:choice", "type:meaning", "listen:type", "cloze:choice"]) assert.ok(pickWhy({ itemId: JA, grade: "again", kind, ...fresh() }), kind);
});

test("once per lesson per session, and at most WHY_MAX_PER_SESSION in all", () => {
  const s = fresh();
  s.shown.add("ja-u20l1");
  assert.equal(pickWhy({ itemId: JA, grade: "again", ...s }), null, "same lesson again");
  const full = fresh();
  for (let i = 0; i < WHY_MAX_PER_SESSION; i++) full.shown.add(`xx-u${i}l1`);
  assert.equal(pickWhy({ itemId: JA, grade: "again", ...full }), null, "cap reached");
});

test("a typed can't-hear escape skips the note on Latin scripts, not on Japanese", () => {
  assert.equal(cantHearSkips("fr-u1l3-liaison"), true);
  assert.equal(cantHearSkips("es-u36l5-he"), true);
  assert.equal(cantHearSkips(JA), false, "Japanese dictation stays answerable after the escape");
  const s = fresh();
  s.skipped.add("fr-u1l3-liaison");
  assert.equal(pickWhy({ itemId: "fr-u1l3-liaison", grade: "again", kind: "listen:type", ...s }), null);
  assert.ok(pickWhy({ itemId: "fr-u1l3-liaison", grade: "again", kind: "listen:type", ...fresh() }));
});

test("a lesson with no note, or an unknown id, picks nothing", () => {
  assert.equal(pickWhy({ itemId: "ja-u1l1-ohayou", grade: "again", ...fresh() }), null);
  assert.equal(pickWhy({ itemId: "nonsense", grade: "again", ...fresh() }), null);
});

test("pickWhy never mutates the session sets", () => {
  const s = fresh();
  s.skipped.add("other");
  pickWhy({ itemId: JA, grade: "again", ...s });
  assert.equal(s.shown.size, 0);
  assert.deepEqual([...s.skipped], ["other"]);
});

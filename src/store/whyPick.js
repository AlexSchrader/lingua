import { whyFor, lessonIdOf } from "../data/why.js";
import { isJapaneseItem } from "./itemLang.js";

// When does a miss get its lesson's "why" note? Pure, so it is unit-tested
// (tests/unit/why-pick.test.mjs); src/components/WhyNote.jsx is the React side.

// At most this many notes in one session. A review-debt day can miss words from a
// dozen lessons; past this, an extra screen per miss is friction exactly when the
// learner is already struggling.
export const WHY_MAX_PER_SESSION = 3;

// Card kinds whose miss is NOT about knowing the rule: a stroke miss is
// handwriting, a speaking miss is the mic or the accent.
export const NOT_RULE_KINDS = new Set(["trace", "speak"]);

// A typed dictation's "Can't hear it" escape: in every script but Japanese it is graded
// `again` outright (nothing left to answer), so the miss is about sound, not the
// rule — skip it. On Japanese it reveals the kana and the card stays answerable,
// so a miss after it is a real miss — don't. (A choice card's escape turns the card
// sighted, so it is never skipped either: callers don't route it here.)
export const cantHearSkips = (itemId) => !isJapaneseItem({ id: itemId });

// → { lessonId, note } to show, or null. Never mutates: the caller records the
// showing in `shown` and clears `itemId` from `skipped`.
//   shown:   Set of lesson ids already shown this session
//   skipped: Set of item ids whose next miss is a can't-hear escape
export function pickWhy({ itemId, grade, kind, shown, skipped }) {
  if (skipped?.has(itemId)) return null;
  if (grade !== "again") return null;
  if (kind && NOT_RULE_KINDS.has(kind)) return null;
  if ((shown?.size ?? 0) >= WHY_MAX_PER_SESSION) return null;
  const lessonId = lessonIdOf(itemId);
  const note = whyFor(lessonId);
  if (!note || shown?.has(lessonId)) return null;
  return { lessonId, note };
}

// FEEDBACK — the pure half (unit-tested in tests/unit/feedback.test.mjs).
//
// Alex, 2026-12-08: real users are coming, and he needs to hear from them the way
// Doodle reaches him — on Telegram. A learner writes a line; the app attaches WHERE
// they were so Alex (or a coding session) can find the exact card without asking.
// Storage + the admin list: supabase/feedback.sql. The Telegram ping:
// api/feedback-notify.js. The I/O: src/store/cloudSync.js.

export const MAX_MESSAGE = 2000;

// Only these keys are ever sent, each a short string. Context is for finding the
// card, not for collecting data about the learner: no answers, no progress, no ids
// of other people.
const KEYS = ["screen", "lessonId", "itemId", "front", "cardTitle", "lang", "version"];
const MAX_FIELD = 120;

export function cleanContext(ctx) {
  const out = {};
  if (!ctx || typeof ctx !== "object") return out;
  for (const k of KEYS) {
    const v = ctx[k];
    if (v == null || v === "") continue;
    if (typeof v !== "string" && typeof v !== "number") continue;
    out[k] = String(v).slice(0, MAX_FIELD);
  }
  return out;
}

export function cleanMessage(s) {
  return String(s ?? "").trim().slice(0, MAX_MESSAGE);
}

// What the learner is told when a send fails. Never blames them.
export function sendErrorMessage(error) {
  const m = String(error?.message ?? error ?? "");
  if (/too many/i.test(m)) return "That's a lot for one day — thank you! Anything else can wait until tomorrow.";
  if (/sign in/i.test(m)) return "Sign in to send feedback.";
  if (/no access/i.test(m)) return "Feedback is for early-access learners. If you think that's you, sign out and back in.";
  if (/could not find the function|does not exist|PGRST202/i.test(m) || error?.code === "PGRST202")
    return "Feedback isn't switched on yet. Try again soon.";
  return "Couldn't send just now. Check your connection and try again — what you wrote is still here.";
}

// The "where" line, in words, shown to the learner before they send — so they know
// exactly what goes with their message. It names THAT a card is attached, never the
// card's word: on recall cards (pick the word, type what you hear, meaning → word)
// the word is the answer, and the card is still live behind the sheet.
export function describeContext(ctx) {
  const c = cleanContext(ctx);
  const parts = [];
  if (c.front || c.itemId) parts.push("this card");
  if (c.lessonId) parts.push(`lesson ${c.lessonId}`);
  if (!parts.length && c.screen) parts.push(`the ${c.screen} screen`);
  return parts.length ? `We'll include ${parts.join(" in ")} and the app version.` : "We'll include the app version.";
}

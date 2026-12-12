// EARLY ACCESS — the invite-code gate's pure half.
//
// Alex, 2026-12-08: "i also might get real users so we need to get it setup with
// early access code or something cuz i dont want the people i sent it to sharing
// it unless they ask me i wanna start small".
//
// The database half is supabase/early-access.sql: a code works ONCE, for the first
// account that uses it, so a forwarded link cannot let a second person in. This file
// holds everything about the gate that can be decided without a network — code
// spelling, the invite link, and how a check's answer becomes "let in" / "ask for a
// code" / "can't tell right now" — so it is unit-tested (tests/unit/access.test.mjs)
// and cloudSync.js only does the I/O.
//
// No Supabase import here, on purpose: this module is in the main bundle.

export const CODE_LENGTH = 8;
export const INVITE_PARAM = "invite";
// An invite code from a link, held across the sign-up → (email confirm) → sign-in
// round trip, then spent on the first signed-in launch. Its own key: never part of
// the persisted store, never synced.
export const PENDING_KEY = "lingua-invite-pending";
// "This account was let in" — remembered per account so a learner who is offline,
// or whose network is flaky, is not locked out of an app they already have.
export const GRANT_KEY = "lingua-access-granted";

// One spelling of a code: upper case, letters and digits only.
export function normalizeCode(s) {
  return String(s ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// How a code is shown and read aloud: ABCD-2345.
export function formatCode(s) {
  const c = normalizeCode(s);
  return c.length > 4 ? `${c.slice(0, 4)}-${c.slice(4)}` : c;
}

export function inviteLink(origin, code) {
  return `${String(origin ?? "").replace(/\/+$/, "")}/?${INVITE_PARAM}=${formatCode(code)}`;
}

// The code in a URL's query string, or null. Accepts a URL string or a Location.
export function codeFromUrl(href) {
  try {
    const raw = new URL(String(href)).searchParams.get(INVITE_PARAM);
    const c = normalizeCode(raw);
    return c.length === CODE_LENGTH ? c : null;
  } catch {
    return null;
  }
}

// PostgREST's answer when the function does not exist — i.e. the SQL has not been
// run on this Supabase project yet. Matched on the code first, the message as a
// fallback for older PostgREST versions.
export function isMissingFunction(error) {
  if (!error) return false;
  if (error.code === "PGRST202" || error.code === "42883") return true;
  return /could not find the function|function .* does not exist/i.test(String(error.message ?? ""));
}

// THE GATE DECISION. Turns one `my_access()` call into the auth slice's fields.
//
//   access: "granted" — into the app
//           "denied"  — the server said no: ask for a code
//           "error"   — could not ask and nothing to go on: ask to retry
//
// Two deliberate leniencies, and nothing else is lenient:
//   1. NOT INSTALLED YET. If the SQL has not been run, the function is missing and
//      everybody is let in — the app behaves exactly as it did before the gate
//      existed. Running the SQL is what switches the gate on. Without this, merging
//      the app before running the SQL would lock out every learner, Alex included.
//      Nobody outside can make a function go missing, so this opens nothing.
//   2. OFFLINE, ALREADY LET IN. A network failure for an account this device has
//      seen granted before keeps it in. A PWA that locks you out of your own
//      progress on a train is worse than a gate that is a day late to notice a
//      revocation. A definite "no" from the server always wins over the memory.
export function accessFromCheck({ result, error, cachedGrant } = {}) {
  if (error) {
    if (isMissingFunction(error)) return { access: "granted", isAdmin: false, gateInstalled: false };
    if (cachedGrant) return { access: "granted", isAdmin: !!cachedGrant.isAdmin, gateInstalled: true };
    return { access: "error", isAdmin: false, gateInstalled: true };
  }
  const has = !!result?.has_access;
  return { access: has ? "granted" : "denied", isAdmin: has && !!result?.is_admin, gateInstalled: true };
}

// What to tell a learner about a code that did not work. Short and kind: the usual
// cause is a typo, and the fix is always the same person.
export function redeemMessage(status) {
  switch (status) {
    case "ok":
      return null;
    case "used":
      return "That code has already been used. Each invite works once — ask for a new one.";
    case "disabled":
      return "That code has been turned off. Ask for a new one.";
    case "wrong-account":
      return "That code was made for a different email. Use the email your invite was sent to, or ask for a new code.";
    case "unknown":
      return "That code doesn't match an invite. Check it and try again.";
    case "signed-out":
      return "Log in first, then enter your code.";
    default:
      return "Couldn't check that code just now. Try again in a moment.";
  }
}

// --- small storage helpers (guarded: private mode / blocked storage throws) ---

const store = () => {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
};

export function readPendingInvite() {
  try {
    const c = normalizeCode(store()?.getItem(PENDING_KEY));
    return c.length === CODE_LENGTH ? c : null;
  } catch {
    return null;
  }
}

export function savePendingInvite(code) {
  try {
    const c = normalizeCode(code);
    if (c.length === CODE_LENGTH) store()?.setItem(PENDING_KEY, c);
  } catch {
    /* storage blocked — the learner can still type the code on the gate screen */
  }
}

export function clearPendingInvite() {
  try {
    store()?.removeItem(PENDING_KEY);
  } catch {
    /* nothing to clear */
  }
}

export function readGrant(userId) {
  try {
    const g = JSON.parse(store()?.getItem(GRANT_KEY) ?? "null");
    return g && g.userId === userId ? g : null;
  } catch {
    return null;
  }
}

export function writeGrant(userId, isAdmin) {
  try {
    store()?.setItem(GRANT_KEY, JSON.stringify({ userId, isAdmin: !!isAdmin }));
  } catch {
    /* storage blocked — the next launch just asks the server again */
  }
}

export function clearGrant() {
  try {
    store()?.removeItem(GRANT_KEY);
  } catch {
    /* nothing to clear */
  }
}

// Called once at boot (main.jsx): if the page was opened from an invite link, keep
// the code for later and take it out of the address bar, so it is not bookmarked,
// shared from the URL bar, or left in history.
export function captureInviteFromUrl(win = globalThis.window) {
  try {
    const code = codeFromUrl(win.location.href);
    if (!code) return null;
    savePendingInvite(code);
    const url = new URL(win.location.href);
    url.searchParams.delete(INVITE_PARAM);
    win.history.replaceState(win.history.state, "", url.pathname + url.search + url.hash);
    return code;
  } catch {
    return null;
  }
}

import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeCode,
  formatCode,
  inviteLink,
  codeFromUrl,
  isMissingFunction,
  accessFromCheck,
  redeemMessage,
  readGrant,
  writeGrant,
  clearGrant,
  readPendingInvite,
  savePendingInvite,
  clearPendingInvite,
  captureInviteFromUrl,
} from "../../src/lib/access.js";

// EARLY ACCESS — the invite gate's pure half (src/lib/access.js). The database half
// (supabase/early-access.sql) needs a live Supabase and is a TEST-STORIES row; the
// screens are covered in tests/smoke.spec.js "early access".

// A minimal localStorage for node.
function memoryStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
  };
}
globalThis.localStorage = memoryStorage();

test("a code has one spelling, whatever the learner types", () => {
  assert.equal(normalizeCode("abcd-2345"), "ABCD2345");
  assert.equal(normalizeCode("  ab cd 23 45 "), "ABCD2345");
  assert.equal(normalizeCode(null), "");
  assert.equal(formatCode("abcd2345"), "ABCD-2345");
  assert.equal(formatCode("ABC"), "ABC", "no dangling dash while typing");
  assert.equal(formatCode("ABCD-"), "ABCD", "backspacing over the dash works");
});

test("an invite link carries the code and survives a trailing slash on the origin", () => {
  assert.equal(inviteLink("https://lingua.app/", "abcd2345"), "https://lingua.app/?invite=ABCD-2345");
  assert.equal(codeFromUrl("https://lingua.app/?invite=ABCD-2345"), "ABCD2345");
  assert.equal(codeFromUrl("https://lingua.app/?invite=abcd2345&x=1"), "ABCD2345");
  assert.equal(codeFromUrl("https://lingua.app/?invite=SHORT"), null, "a mangled code is not kept");
  assert.equal(codeFromUrl("https://lingua.app/"), null);
  assert.equal(codeFromUrl("not a url"), null);
});

test("the server saying yes or no is final", () => {
  assert.deepEqual(accessFromCheck({ result: { has_access: true, is_admin: false } }), { access: "granted", isAdmin: false, gateInstalled: true });
  assert.deepEqual(accessFromCheck({ result: { has_access: true, is_admin: true } }), { access: "granted", isAdmin: true, gateInstalled: true });
  // A "no" wins over a remembered "yes" — that is how a revocation lands.
  assert.deepEqual(
    accessFromCheck({ result: { has_access: false, is_admin: false }, cachedGrant: { userId: "u", isAdmin: true } }),
    { access: "denied", isAdmin: false, gateInstalled: true }
  );
  // is_admin without access is never shown the admin panel.
  assert.equal(accessFromCheck({ result: { has_access: false, is_admin: true } }).isAdmin, false);
});

test("before the SQL is run, nobody is locked out", () => {
  // Merging the app before running supabase/early-access.sql must behave exactly as
  // the app did before the gate existed.
  for (const error of [
    { code: "PGRST202", message: "Could not find the function public.my_access without parameters" },
    { code: "42883", message: "function public.my_access() does not exist" },
    { message: "Could not find the function public.my_access in the schema cache" },
  ]) {
    assert.equal(isMissingFunction(error), true, JSON.stringify(error));
    assert.deepEqual(accessFromCheck({ error }), { access: "granted", isAdmin: false, gateInstalled: false });
  }
});

test("offline: a learner let in before stays in; a stranger is asked to retry, not let in", () => {
  const net = { message: "Failed to fetch" };
  assert.equal(isMissingFunction(net), false);
  assert.deepEqual(accessFromCheck({ error: net, cachedGrant: { userId: "u", isAdmin: true } }), { access: "granted", isAdmin: true, gateInstalled: true });
  assert.deepEqual(accessFromCheck({ error: net }), { access: "error", isAdmin: false, gateInstalled: true });
  assert.deepEqual(accessFromCheck({ error: { message: "timeout" } }), { access: "error", isAdmin: false, gateInstalled: true });
});

test("every redeem answer has a message, and 'ok' has none", () => {
  assert.equal(redeemMessage("ok"), null);
  for (const s of ["used", "disabled", "wrong-account", "unknown", "signed-out", "network", undefined]) {
    assert.ok(typeof redeemMessage(s) === "string" && redeemMessage(s).length > 0, String(s));
  }
  assert.match(redeemMessage("used"), /works once/);
});

test("the remembered grant belongs to one account", () => {
  writeGrant("user-a", true);
  assert.deepEqual(readGrant("user-a"), { userId: "user-a", isAdmin: true });
  assert.equal(readGrant("user-b"), null, "another account on the same device is checked fresh");
  clearGrant();
  assert.equal(readGrant("user-a"), null);
});

test("a code from a link is held, then taken out of the address bar", () => {
  clearPendingInvite();
  const replaced = [];
  const win = {
    location: { href: "https://lingua.app/?invite=abcd-2345&ref=x#top" },
    history: { state: null, replaceState: (_s, _t, url) => replaced.push(url) },
  };
  assert.equal(captureInviteFromUrl(win), "ABCD2345");
  assert.equal(readPendingInvite(), "ABCD2345");
  assert.deepEqual(replaced, ["/?ref=x#top"], "only the invite param is removed");

  const plain = { location: { href: "https://lingua.app/" }, history: { replaceState: () => assert.fail("nothing to strip") } };
  assert.equal(captureInviteFromUrl(plain), null);

  savePendingInvite("bad");
  assert.equal(readPendingInvite(), "ABCD2345", "a malformed code never replaces a good one");
  clearPendingInvite();
  assert.equal(readPendingInvite(), null);
});

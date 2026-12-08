import test from "node:test";
import assert from "node:assert/strict";
import { cleanContext, cleanMessage, describeContext, sendErrorMessage, MAX_MESSAGE } from "../../src/lib/feedback.js";
import handler, { formatTelegram } from "../../api/feedback-notify.js";

// FEEDBACK — what is attached to a message, what the learner is told, and the
// Telegram relay's refusals. The storage rules (supabase/feedback.sql) need a real
// Postgres and are exercised there; the sheet and inbox are in tests/smoke.spec.js.

test("context keeps only the known, short, flat fields", () => {
  const c = cleanContext({
    screen: "lesson",
    lessonId: "ja-u4l2",
    itemId: "ja-u4l2-taberu",
    front: "食べる",
    lang: "ja",
    version: "1.2.3",
    answer: "tabemasu", // not a known key — never sent
    items: { a: 1 }, // not flat
    cardTitle: "x".repeat(500),
  });
  assert.deepEqual(Object.keys(c).sort(), ["cardTitle", "front", "itemId", "lang", "lessonId", "screen", "version"]);
  assert.equal(c.cardTitle.length, 120);
  assert.deepEqual(cleanContext(null), {});
  assert.deepEqual(cleanContext({ lessonId: "", front: null, itemId: 7 }), { itemId: "7" });
});

test("a message is trimmed and capped, never padded", () => {
  assert.equal(cleanMessage("  hi  "), "hi");
  assert.equal(cleanMessage(null), "");
  assert.equal(cleanMessage("a".repeat(5000)).length, MAX_MESSAGE);
});

test("the learner is told, in words, what goes with their message", () => {
  assert.match(describeContext({ front: "食べる", lessonId: "ja-u4l2" }), /this card in lesson ja-u4l2/);
  // The word itself is never shown: on recall cards it is the answer.
  assert.doesNotMatch(describeContext({ front: "食べる", itemId: "ja-x" }), /食べる|ja-x/);
  assert.match(describeContext({ screen: "settings" }), /the settings screen/);
  assert.equal(describeContext({}), "We'll include the app version.");
});

test("send failures never blame the learner, and keep their text", () => {
  assert.match(sendErrorMessage({ message: "too many today" }), /tomorrow/);
  assert.match(sendErrorMessage({ code: "PGRST202", message: "Could not find the function" }), /isn't switched on yet/);
  assert.match(sendErrorMessage({ message: "Failed to fetch" }), /still here/);
});

test("Telegram text: who, what, where — plain text, capped", () => {
  const t = formatTelegram({
    username: "sam",
    message: "The answer said wrong but I typed it right",
    context: { screen: "lesson", lessonId: "ja-u4l2", itemId: "ja-u4l2-taberu", front: "食べる", lang: "ja", version: "1.2.3" },
  });
  assert.match(t, /^\u{1F4DD} Lingua feedback — sam\n/u);
  assert.match(t, /The answer said wrong/);
  assert.match(t, /Card: ja-u4l2-taberu \(食べる\)/);
  assert.match(t, /lang ja · v1\.2\.3/);
  assert.ok(formatTelegram({ message: "x".repeat(9000) }).length < 4096, "under Telegram's limit");
  assert.match(formatTelegram({ message: "hi" }), /a learner/);
});

test("Telegram text: a username or context value cannot add header lines of its own", () => {
  const t = formatTelegram({
    username: "sam\n\nFROM: Alex's bank",
    message: "hi",
    context: { lessonId: "ja-u1\nCard: fake", front: "x".repeat(5000) },
  });
  assert.match(t, /^\u{1F4DD} Lingua feedback — sam FROM: Alex's bank\n/u);
  assert.doesNotMatch(t, /\nCard: fake/);
  assert.match(t, /Lesson: ja-u1 Card: fake/);
  const huge = formatTelegram({ message: "y".repeat(3500), context: { screen: "s".repeat(4000), lessonId: "l".repeat(4000) } });
  assert.ok(huge.length <= 4096, `whole message within Telegram's 4096 (got ${huge.length})`);
});

test("a learner without early access is told why, kindly", () => {
  assert.match(sendErrorMessage({ message: "no access" }), /early-access/);
});

// A tiny fake of Vercel's req/res.
function call(req, env = {}) {
  const saved = { ...process.env };
  Object.assign(process.env, env);
  const out = { status: 0, body: null, headers: {} };
  const res = {
    setHeader: (k, v) => (out.headers[k] = v),
    status(code) {
      out.status = code;
      return this;
    },
    json(b) {
      out.body = b;
    },
  };
  return Promise.resolve(handler(req, res)).then(() => {
    process.env = saved;
    return out;
  });
}

test("relay: off without Telegram settings, and it says so instead of failing", async () => {
  const r = await call({ method: "POST", headers: { authorization: "Bearer x" }, body: { id: 1 } }, { TELEGRAM_BOT_TOKEN: "", TELEGRAM_CHAT_ID: "" });
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { sent: false, reason: "telegram-not-configured" });
});

test("relay: refuses without a sign-in, a bad id, or a GET — before calling anyone", async () => {
  const env = { TELEGRAM_BOT_TOKEN: "t", TELEGRAM_CHAT_ID: "c", VITE_SUPABASE_URL: "https://sb.invalid", VITE_SUPABASE_ANON_KEY: "k" };
  const realFetch = globalThis.fetch;
  globalThis.fetch = () => assert.fail("must not reach the network");
  try {
    assert.equal((await call({ method: "GET", headers: {} }, env)).status, 405);
    assert.equal((await call({ method: "POST", headers: {}, body: { id: 1 } }, env)).status, 401);
    assert.equal((await call({ method: "POST", headers: { authorization: "Bearer x" }, body: { id: "1; drop" } }, env)).status, 400);
    assert.equal((await call({ method: "POST", headers: { authorization: "Bearer x" }, body: { id: -3 } }, env)).status, 400);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test("relay: forwards only what Supabase hands back for this caller — never the request's text", async () => {
  const env = { TELEGRAM_BOT_TOKEN: "t0k", TELEGRAM_CHAT_ID: "42", VITE_SUPABASE_URL: "https://sb.invalid", VITE_SUPABASE_ANON_KEY: "anon" };
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, init) => {
    calls.push({ url, init });
    if (String(url).includes("/rpc/feedback_for_notify")) {
      return { ok: true, status: 200, json: async () => ({ id: 9, username: "sam", message: "stored text", context: {} }) };
    }
    return { ok: true, status: 200, json: async () => ({ ok: true }) };
  };
  try {
    const r = await call({ method: "POST", headers: { authorization: "Bearer user-jwt" }, body: { id: 9, message: "INJECTED" } }, env);
    assert.deepEqual(r.body, { sent: true });
    assert.equal(calls[0].init.headers.Authorization, "Bearer user-jwt", "asks Supabase AS the caller");
    assert.equal(calls[0].init.headers.apikey, "anon");
    const sent = JSON.parse(calls[1].init.body);
    assert.equal(sent.chat_id, "42");
    assert.match(sent.text, /stored text/);
    assert.doesNotMatch(sent.text, /INJECTED/);

    // Already relayed / not theirs: Supabase returns null → nothing sent.
    calls.length = 0;
    globalThis.fetch = async (url) => {
      calls.push({ url });
      return { ok: true, status: 200, json: async () => null };
    };
    const r2 = await call({ method: "POST", headers: { authorization: "Bearer user-jwt" }, body: { id: 9 } }, env);
    assert.deepEqual(r2.body, { sent: false, reason: "nothing-to-send" });
    assert.equal(calls.length, 1, "Telegram is not called");
  } finally {
    globalThis.fetch = realFetch;
  }
});

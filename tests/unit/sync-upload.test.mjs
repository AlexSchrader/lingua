// The upload plumbing under cloudSync.js. Two real failures it exists for:
//   1. a THROWN network error was swallowed, leaving the badge on "Syncing…" forever;
//   2. uploads could run side by side, so an older blob could land last.
import test from "node:test";
import assert from "node:assert/strict";
import { attemptUpload, createUploadQueue } from "../../src/store/sync.js";

const tick = () => new Promise((r) => setTimeout(r, 0));

test("attemptUpload: success → ok", async () => {
  assert.deepEqual(await attemptUpload(async () => ({ error: null })), { ok: true, error: null, code: null, data: null });
  assert.deepEqual(await attemptUpload(async () => undefined), { ok: true, error: null, code: null, data: null });
  // The server's reply rides along: a conditional write reads its rows to tell
  // "landed" from "the row changed underneath".
  const rows = [{ updated_at: "2026-12-14T10:00:00.123456+00:00" }];
  assert.deepEqual(await attemptUpload(async () => ({ data: rows, error: null })), { ok: true, error: null, code: null, data: rows });
});

test("attemptUpload: a RETURNED error → not ok, with its message", async () => {
  const r = await attemptUpload(async () => ({ error: { message: "row-level security" } }));
  assert.deepEqual(r, { ok: false, error: "row-level security", code: null, data: null });
});

test("attemptUpload: a THROWN error (network down) → not ok, never rethrown", async () => {
  const r = await attemptUpload(async () => {
    throw new TypeError("Failed to fetch");
  });
  assert.deepEqual(r, { ok: false, error: "Failed to fetch", code: null, data: null });
});

test("attemptUpload: a synchronous throw from send is caught too", async () => {
  const r = await attemptUpload(() => {
    throw new Error("boom");
  });
  assert.deepEqual(r, { ok: false, error: "boom", code: null, data: null });
});

test("queue: never runs two uploads at once", async () => {
  let live = 0;
  let maxLive = 0;
  const q = createUploadQueue(async () => {
    live++;
    maxLive = Math.max(maxLive, live);
    await tick();
    live--;
  });
  await Promise.all([q.request(), q.request(), q.request(), q.request()]);
  assert.equal(maxLive, 1);
});

test("queue: requests during a flight collapse into ONE follow-up run", async () => {
  let runs = 0;
  const q = createUploadQueue(async () => {
    runs++;
    await tick();
  });
  const p = q.request(); // starts run 1
  q.request();
  q.request();
  q.request(); // all three collapse into run 2
  await p;
  assert.equal(runs, 2);
  assert.equal(q.busy(), false);
});

test("queue: the follow-up run reads the NEWEST state, not the state at request time", async () => {
  let state = "v1";
  const sent = [];
  const q = createUploadQueue(async () => {
    sent.push(state);
    await tick();
  });
  const p = q.request();
  state = "v2";
  q.request();
  state = "v3";
  q.request();
  await p;
  assert.deepEqual(sent, ["v1", "v3"]); // v3 is what landed last — no rollback to v2
});

test("queue: a run that throws does not wedge it", async () => {
  let runs = 0;
  const q = createUploadQueue(async () => {
    runs++;
    if (runs === 1) throw new Error("unexpected");
  });
  await q.request();
  assert.equal(q.busy(), false);
  await q.request();
  assert.equal(runs, 2);
});

test("queue: a request after the queue drains starts a fresh run", async () => {
  let runs = 0;
  const q = createUploadQueue(async () => {
    runs++;
  });
  await q.request();
  await q.request();
  assert.equal(runs, 2);
});

test("attemptUpload: an error object with no message reads as text, not [object Object]", async () => {
  const r = await attemptUpload(async () => ({ error: { code: "PGRST301" } }));
  assert.equal(r.ok, false);
  assert.equal(r.error, '{"code":"PGRST301"}');
  assert.equal(r.code, "PGRST301", "the code is kept, so a unique violation can be told apart");
});

test("sameProgress: key order does not matter (Postgres jsonb reorders keys)", async () => {
  const { sameProgress } = await import("../../src/store/sync.js");
  assert.equal(sameProgress({ a: 1, bb: { x: 1, y: 2 } }, { bb: { y: 2, x: 1 }, a: 1 }), true);
  assert.equal(sameProgress({ a: 1 }, { a: 2 }), false);
});

test("sameProgress: a local Date equals the ISO string the cloud sends back", async () => {
  const { sameProgress } = await import("../../src/store/sync.js");
  const due = new Date("2026-12-08T10:00:00.000Z");
  assert.equal(sameProgress({ srs: { due } }, { srs: { due: "2026-12-08T10:00:00.000Z" } }), true);
  assert.equal(sameProgress({ srs: { due } }, { srs: { due: "2026-12-09T10:00:00.000Z" } }), false);
});

test("sameProgress: undefined fields are ignored, as JSON drops them on the wire", async () => {
  const { sameProgress } = await import("../../src/store/sync.js");
  assert.equal(sameProgress({ a: 1, b: undefined }, { a: 1 }), true);
  assert.equal(sameProgress(null, undefined), true);
});

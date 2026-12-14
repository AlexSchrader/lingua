// PROGRESS SAFETY — no path except a deliberate reset may lower a learner's progress.
//
// Alex, 2026-12-08: "Make sure no changes ever wipe someones progress cuz that
// happened to me." Each test here is one way progress could silently go backwards:
// a stale cloud copy pulled over a newer device, a reload, a curriculum re-seed.
// If one of these goes red, a change has reopened a wipe path. Fix the change —
// never loosen the test.
import test from "node:test";
import assert from "node:assert/strict";
import { useStore, reconstructItems } from "../../src/store/useStore.js";
import { extractProgress, slimItems, mergeItemProgress, cloudOnlyItems, withCloudOnly, itemsReviewedAfter } from "../../src/store/sync.js";
import { eligibleKinds } from "../../src/store/cardRouting.js";

useStore.getState().seedOnce();
const pristine = useStore.getState();
const ids = Object.keys(pristine.items);
const ID = ids.find((id) => eligibleKinds(pristine.items[id]).length > 0);
const KIND = eligibleKinds(pristine.items[ID])[0];

const reset = () => useStore.setState(pristine, true);
const asSent = (state) => JSON.parse(JSON.stringify(extractProgress(state)));
const withItem = (patch) =>
  useStore.setState((s) => ({ items: { ...s.items, [ID]: { ...s.items[ID], ...patch } } }));
const item = () => useStore.getState().items[ID];
const srsAt = (iso, reps, stability = 10) => ({ ...pristine.items[ID].srs, reps, stability, last_review: new Date(iso) });

// Build the blob another device would send: this device's state, with the target
// item replaced by `patch`, through the real extractProgress → JSON path.
function cloudWith(patch, extra = {}) {
  const s = useStore.getState();
  const other = { ...s, items: { ...s.items, [ID]: { ...s.items[ID], ...patch } } };
  return { ...asSent(other), ...extra };
}

test("a STALE cloud copy cannot lower a rung this device earned later", () => {
  reset();
  const stale = cloudWith({ rung: 1, srs: srsAt("2026-12-01T10:00:00Z", 2, 2) });
  withItem({ rung: 4, srs: srsAt("2026-12-07T10:00:00Z", 8, 30) });
  useStore.getState().hydrateFromCloud(stale);
  assert.equal(item().rung, 4);
  assert.equal(item().srs.stability, 30);
});

test("a NEWER review on another device wins, even when it lowered the rung (a real lapse)", () => {
  reset();
  withItem({ rung: 4, srs: srsAt("2026-12-01T10:00:00Z", 8, 30) });
  const lapse = cloudWith({ rung: 3, srs: srsAt("2026-12-07T10:00:00Z", 9, 5) });
  useStore.getState().hydrateFromCloud(lapse);
  assert.equal(item().rung, 3, "the other device's newer answer is the truth");
  assert.equal(item().srs.stability, 5);
});

// The case Alex most likely hit: a STALE device (never pulled) re-learns a word
// from scratch — 1 review, stamped NOW — while this device has it at rung 5. Its
// review is newer, but it has far less history, and it must not win.
test("a re-learn on a device that never pulled cannot lower a rung", () => {
  reset();
  withItem({ rung: 5, srs: srsAt("2026-12-01T10:00:00Z", 12, 60) });
  const relearned = cloudWith({ rung: 1, srs: srsAt("2026-12-07T10:00:00Z", 1, 2) });
  useStore.getState().hydrateFromCloud(relearned);
  assert.equal(item().rung, 5);
  assert.equal(item().srs.stability, 60);
});

test("mastery passes never go down on a pull — each kind keeps the larger count", () => {
  reset();
  const cloud = cloudWith({ rung: 2, passes: { [KIND]: 2, other: 9 } });
  withItem({ rung: 2, passes: { [KIND]: 5 } });
  useStore.getState().hydrateFromCloud(cloud);
  assert.equal(item().passes[KIND], 5);
  assert.equal(item().passes.other, 9);
});

test("today's pass log is not replaced by an older day's", () => {
  reset();
  const cloud = cloudWith({ rung: 2, passes: { [KIND]: 1 }, passLog: { date: "2026-12-07", n: 1 } });
  withItem({ rung: 2, passes: { [KIND]: 4 }, passLog: { date: "2026-12-08", n: 4 } });
  useStore.getState().hydrateFromCloud(cloud);
  assert.deepEqual(item().passLog, { date: "2026-12-08", n: 4 });
});

test("same day on both devices: the pass log keeps the larger count (the stricter cap)", () => {
  reset();
  const cloud = cloudWith({ rung: 2, passes: { [KIND]: 3 }, passLog: { date: "2026-12-08", n: 3 } });
  withItem({ rung: 2, passes: { [KIND]: 1 }, passLog: { date: "2026-12-08", n: 1 } });
  useStore.getState().hydrateFromCloud(cloud);
  assert.deepEqual(item().passLog, { date: "2026-12-08", n: 3 });
});

test("same day, this device counted more: its pass log is kept", () => {
  reset();
  const cloud = cloudWith({ rung: 2, passes: { [KIND]: 1 }, passLog: { date: "2026-12-08", n: 1 } });
  withItem({ rung: 2, passes: { [KIND]: 3 }, passLog: { date: "2026-12-08", n: 3 } });
  useStore.getState().hydrateFromCloud(cloud);
  assert.deepEqual(item().passLog, { date: "2026-12-08", n: 3 });
});

test("an item missing from the cloud blob keeps this device's progress", () => {
  reset();
  withItem({ rung: 3, passes: { [KIND]: 6 } });
  const blob = asSent(pristine); // pristine has nothing touched → item absent
  assert.equal(blob.items[ID], undefined);
  useStore.getState().hydrateFromCloud(blob);
  assert.equal(item().rung, 3);
  assert.equal(item().passes[KIND], 6);
});

test("a milestone earned on this device survives a pull from a device without it", () => {
  reset();
  useStore.setState({ milestonesEarned: ["local-only"] });
  const blob = { ...asSent(pristine), milestonesEarned: ["cloud-only"] };
  useStore.getState().hydrateFromCloud(blob);
  const got = useStore.getState().milestonesEarned;
  assert.ok(got.includes("local-only"));
  assert.ok(got.includes("cloud-only"));
});

test("a DELIBERATE reset on another device still wipes — the one allowed way down", () => {
  reset();
  withItem({ rung: 5, passes: { [KIND]: 15 }, srs: srsAt("2026-12-07T10:00:00Z", 20, 60) });
  useStore.setState({ resetAt: 1, milestonesEarned: ["local-only"] });
  const wipe = { ...asSent(pristine), resetAt: Date.now(), milestonesEarned: [] };
  useStore.getState().hydrateFromCloud(wipe);
  assert.equal(item().rung ?? 0, 0);
  assert.equal(item().passes, undefined);
  assert.deepEqual(useStore.getState().milestonesEarned, []);
});

test("a reload (slim → reconstruct) keeps rung, schedule and passes", () => {
  reset();
  withItem({ rung: 4, passes: { [KIND]: 7 }, passLog: { date: "2026-12-08", n: 2 }, srs: srsAt("2026-12-07T10:00:00Z", 8, 30) });
  const back = reconstructItems(JSON.parse(JSON.stringify(slimItems(useStore.getState().items))))[ID];
  assert.equal(back.rung, 4);
  assert.equal(back.passes[KIND], 7);
  assert.deepEqual(back.passLog, { date: "2026-12-08", n: 2 });
  assert.equal(back.srs.stability, 30);
});

test("a curriculum re-seed (seedOnce) keeps rung, schedule and passes", () => {
  reset();
  withItem({ rung: 4, passes: { [KIND]: 7 }, srs: srsAt("2026-12-07T10:00:00Z", 8, 30) });
  useStore.getState().seedOnce();
  assert.equal(item().rung, 4);
  assert.equal(item().passes[KIND], 7);
  assert.equal(item().srs.stability, 30);
});

// An explicit table, written out by hand — NOT recomputed from the function's own
// rule, so a wrong rule turns this red instead of agreeing with itself.
test("mergeItemProgress: which copy's rung + schedule wins", () => {
  const base = pristine.items[ID];
  const mk = (rung, reps, iso, stability) => ({
    ...base, rung, srs: { ...base.srs, reps, stability, last_review: iso ? new Date(iso) : undefined },
  });
  const D1 = "2026-12-01T10:00:00Z", D7 = "2026-12-07T10:00:00Z";
  // [name, local, cloud, expected rung, expected stability]
  const table = [
    ["more reviews on cloud wins", mk(2, 3, D1, 11), mk(4, 6, D1, 22), 4, 22],
    ["more reviews on local wins", mk(4, 6, D1, 11), mk(2, 3, D7, 22), 4, 11],
    ["stale re-learn (newer, 1 review) loses", mk(5, 12, D1, 11), mk(1, 1, D7, 22), 5, 11],
    ["real lapse (one more review) wins", mk(4, 8, D1, 11), mk(3, 9, D7, 22), 3, 22],
    ["equal reviews → later date (cloud)", mk(3, 5, D1, 11), mk(2, 5, D7, 22), 2, 22],
    ["equal reviews → later date (local)", mk(2, 5, D7, 11), mk(3, 5, D1, 22), 2, 11],
    ["no reviews, no stamps → higher rung", mk(1, 0, null, 11), mk(5, 0, null, 22), 5, 22],
    ["no reviews, no stamps → local keeps higher", mk(5, 0, null, 11), mk(1, 0, null, 22), 5, 11],
    ["reviewed copy beats an unstamped dev rung", mk(1, 1, D1, 11), mk(5, 0, null, 22), 1, 11],
  ];
  for (const [name, local, cloud, rung, stability] of table) {
    const m = mergeItemProgress(local, { rung: cloud.rung, srs: JSON.parse(JSON.stringify(cloud.srs)) });
    assert.equal(m.rung, rung, name);
    assert.equal(m.srs.stability, stability, `${name} — schedule must come from the same copy`);
  }
});

// `seeded` is progress too. reconstructItems/seedOnce dropped it on reload until
// PR #130 (merged 2026-12-12); this was a todo until then.
test("a reload keeps `seeded` credit", () => {
  const id = Object.keys(useStore.getState().items)[0];
  const items = { ...useStore.getState().items, [id]: { ...useStore.getState().items[id], rung: 3, seeded: 6 } };
  const back = reconstructItems(JSON.parse(JSON.stringify(slimItems(items))))[id];
  assert.equal(back.seeded, 6);
  assert.equal(back.rung, 3);
});

// --- the upload side (2026-12-14) ---------------------------------------------
// Every upload is a conditional write after merging the cloud row in; the end-to-end
// guards (stale phone, race between read and write, two first inserts, both kinds of
// reset, push-back after a pull) are in tests/unit/cloud-sync-wiring.test.mjs, which
// has the fake Supabase they need. These are the pure parts.

test("an upload carries items this build has never heard of instead of deleting them", () => {
  const deck = { a: {}, b: {} };
  const cloud = { a: { rung: 1 }, z: { rung: 4 } };
  assert.deepEqual(cloudOnlyItems(cloud, deck), { z: { rung: 4 } }, "only the unknown id");
  const sent = withCloudOnly({ items: { a: { rung: 2 } }, stats: { x: 1 } }, cloudOnlyItems(cloud, deck));
  assert.deepEqual(sent.items, { a: { rung: 2 }, z: { rung: 4 } });
  assert.deepEqual(sent.stats, { x: 1 });
});

test("an item this build knows but has not touched is NOT carried — this device's merge decides it", () => {
  // `b` is in the deck untouched (slimItems leaves it out of the blob). It must not be
  // treated as unknown, or a stale cloud copy would ride past mergeItemProgress.
  assert.deepEqual(cloudOnlyItems({ b: { rung: 5 } }, { a: {}, b: {} }), {});
});

test("this device's own copy always wins the key over a carried-through cloud item", () => {
  const sent = withCloudOnly({ items: { a: { rung: 2 } } }, { a: { rung: 9 } });
  assert.equal(sent.items.a.rung, 2);
});

test("a reset keeps only the cloud items reviewed AFTER it", () => {
  const items = {
    before: { rung: 5, srs: { last_review: "2026-01-01T00:00:00.000Z" } },
    after: { rung: 2, srs: { last_review: "2026-03-01T00:00:00.000Z" } },
    never: { rung: 1 },
  };
  assert.deepEqual(Object.keys(itemsReviewedAfter(items, Date.parse("2026-02-01"))), ["after"]);
});

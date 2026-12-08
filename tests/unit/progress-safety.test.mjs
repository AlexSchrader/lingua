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
import { extractProgress, slimItems, mergeItemProgress } from "../../src/store/sync.js";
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
const srsAt = (iso, stability = 10) => ({ ...pristine.items[ID].srs, stability, last_review: new Date(iso) });

// Build the blob another device would send: this device's state, with the target
// item replaced by `patch`, through the real extractProgress → JSON path.
function cloudWith(patch, extra = {}) {
  const s = useStore.getState();
  const other = { ...s, items: { ...s.items, [ID]: { ...s.items[ID], ...patch } } };
  return { ...asSent(other), ...extra };
}

test("a STALE cloud copy cannot lower a rung this device earned later", () => {
  reset();
  const stale = cloudWith({ rung: 1, srs: srsAt("2026-12-01T10:00:00Z", 2) });
  withItem({ rung: 4, srs: srsAt("2026-12-07T10:00:00Z", 30) });
  useStore.getState().hydrateFromCloud(stale);
  assert.equal(item().rung, 4);
  assert.equal(item().srs.stability, 30);
});

test("a NEWER review on another device wins, even when it lowered the rung (a real lapse)", () => {
  reset();
  withItem({ rung: 4, srs: srsAt("2026-12-01T10:00:00Z", 30) });
  const lapse = cloudWith({ rung: 3, srs: srsAt("2026-12-07T10:00:00Z", 5) });
  useStore.getState().hydrateFromCloud(lapse);
  assert.equal(item().rung, 3, "the other device's newer answer is the truth");
  assert.equal(item().srs.stability, 5);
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
  withItem({ rung: 5, passes: { [KIND]: 15 }, srs: srsAt("2026-12-07T10:00:00Z", 60) });
  useStore.setState({ resetAt: 1, milestonesEarned: ["local-only"] });
  const wipe = { ...asSent(pristine), resetAt: Date.now(), milestonesEarned: [] };
  useStore.getState().hydrateFromCloud(wipe);
  assert.equal(item().rung ?? 0, 0);
  assert.equal(item().passes, undefined);
  assert.deepEqual(useStore.getState().milestonesEarned, []);
});

test("a reload (slim → reconstruct) keeps rung, schedule and passes", () => {
  reset();
  withItem({ rung: 4, passes: { [KIND]: 7 }, passLog: { date: "2026-12-08", n: 2 }, srs: srsAt("2026-12-07T10:00:00Z", 30) });
  const back = reconstructItems(JSON.parse(JSON.stringify(slimItems(useStore.getState().items))))[ID];
  assert.equal(back.rung, 4);
  assert.equal(back.passes[KIND], 7);
  assert.deepEqual(back.passLog, { date: "2026-12-08", n: 2 });
  assert.equal(back.srs.stability, 30);
});

test("a curriculum re-seed (seedOnce) keeps rung, schedule and passes", () => {
  reset();
  withItem({ rung: 4, passes: { [KIND]: 7 }, srs: srsAt("2026-12-07T10:00:00Z", 30) });
  useStore.getState().seedOnce();
  assert.equal(item().rung, 4);
  assert.equal(item().passes[KIND], 7);
  assert.equal(item().srs.stability, 30);
});

test("mergeItemProgress: the result is never behind the copy that was reviewed later", () => {
  const base = pristine.items[ID];
  const cases = [];
  // Stamp pairs include ONE side stamped and the other not: a reviewed copy beats
  // an unstamped one (only dev seeders and the pre-FSRS migration raise a rung
  // without a review stamp).
  for (const [lr, cr] of [[0, 5], [5, 0], [3, 3], [1, 4]])
    for (const [lt, ct] of [
      ["2026-12-01", "2026-12-05"], ["2026-12-05", "2026-12-01"], [null, null],
      ["2026-12-01", null], [null, "2026-12-01"],
    ])
      cases.push([lr, cr, lt, ct]);
  for (const [lr, cr, lt, ct] of cases) {
    const local = { ...base, rung: lr, srs: { ...base.srs, last_review: lt ? new Date(lt) : undefined, stability: 100 + lr } };
    const cloud = { rung: cr, srs: { ...base.srs, last_review: ct ?? undefined, stability: 200 + cr } };
    const m = mergeItemProgress(local, cloud);
    const lms = lt ? Date.parse(lt) : -Infinity;
    const cms = ct ? Date.parse(ct) : -Infinity;
    const fromCloud = cms > lms || (cms === lms && cr > lr);
    const label = `local ${lr}@${lt} vs cloud ${cr}@${ct}`;
    assert.equal(m.rung, fromCloud ? cr : lr, label);
    // rung and schedule always come from the SAME copy
    assert.equal(m.srs.stability, fromCloud ? 200 + cr : 100 + lr, label);
  }
});

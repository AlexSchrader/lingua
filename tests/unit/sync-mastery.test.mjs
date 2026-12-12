// Mastery evidence crosses devices. slimItems uploads passes / passLog / seeded with
// every touched item; hydrateFromCloud used to read back only rung and srs. On a
// fresh device every bar read 0; on a device with its own history the other
// device's passes were ignored; either way the next upload overwrote the cloud's
// passes. Each test here builds the blob the way the
// sending device really does (extractProgress → JSON, as it travels) and checks the
// receiving device ends up with the same mastery the sender had.
import test from "node:test";
import assert from "node:assert/strict";
import { useStore } from "../../src/store/useStore.js";
import { extractProgress } from "../../src/store/sync.js";
import { PASSES_PER_KIND, countedPasses, isMastered, masteryPct } from "../../src/store/mastery.js";
import { eligibleKinds } from "../../src/store/cardRouting.js";

useStore.getState().seedOnce();
const pristine = useStore.getState();
const ids = Object.keys(pristine.items);
// An item with at least one eligible kind, so mastery is reachable.
const ID = ids.find((id) => eligibleKinds(pristine.items[id]).length > 0);

const reset = () => useStore.setState(pristine, true);
const asSent = (state) => JSON.parse(JSON.stringify(extractProgress(state)));
const withItem = (patch) =>
  useStore.setState((s) => ({ items: { ...s.items, [ID]: { ...s.items[ID], ...patch } } }));
const item = () => useStore.getState().items[ID];
const fullPasses = () =>
  Object.fromEntries(eligibleKinds(pristine.items[ID]).map((k) => [k, PASSES_PER_KIND]));

test("a pull brings another device's mastery with it — a mastered item stays mastered", () => {
  reset();
  withItem({ rung: 5, passes: fullPasses(), passLog: { date: "2026-12-08", n: 4 } });
  const sender = item();
  assert.equal(isMastered(sender), true, "precondition: mastered on the sending device");
  const blob = asSent(useStore.getState());

  reset(); // the receiving device: same deck, no progress
  assert.equal(countedPasses(item()), 0);
  useStore.getState().hydrateFromCloud(blob);

  assert.deepEqual(item().passes, sender.passes);
  assert.deepEqual(item().passLog, sender.passLog, "today's pass cap carries over too");
  assert.equal(isMastered(item()), true);
  assert.equal(masteryPct(item()), masteryPct(sender));
});

test("partial progress arrives exactly — the bar reads the same on both devices", () => {
  reset();
  const [k] = eligibleKinds(pristine.items[ID]);
  withItem({ rung: 2, passes: { [k]: 4 } });
  const sender = item();
  const blob = asSent(useStore.getState());

  reset();
  useStore.getState().hydrateFromCloud(blob);
  assert.equal(countedPasses(item()), countedPasses(sender));
  assert.equal(masteryPct(item()), masteryPct(sender));
});

test("the migration's seeded credit crosses too", () => {
  reset();
  withItem({ rung: 3, seeded: 6 });
  const blob = asSent(useStore.getState());

  reset();
  useStore.getState().hydrateFromCloud(blob);
  assert.equal(item().seeded, 6);
});

test("an OLDER blob with no mastery fields does not erase passes this device has", () => {
  reset();
  const [k] = eligibleKinds(pristine.items[ID]);
  withItem({ rung: 2, passes: { [k]: 5 }, passLog: { date: "2026-12-08", n: 2 } });
  // A blob from a build before mastery counted passes: rung/srs only.
  const legacy = { items: { [ID]: { rung: 3, srs: item().srs } } };
  useStore.getState().hydrateFromCloud(JSON.parse(JSON.stringify(legacy)));
  assert.equal(item().rung, 3, "rung still follows the cloud");
  assert.deepEqual(item().passes, { [k]: 5 }, "passes kept");
  assert.deepEqual(item().passLog, { date: "2026-12-08", n: 2 });
});

test("after a pull, this device's next upload carries the passes back (no empty-bar write-back)", () => {
  reset();
  withItem({ rung: 5, passes: fullPasses() });
  const blob = asSent(useStore.getState());

  reset();
  useStore.getState().hydrateFromCloud(blob);
  const next = asSent(useStore.getState());
  assert.deepEqual(next.items[ID].passes, blob.items[ID].passes);
});

test("a deliberate reset pulled from another device still wipes mastery", () => {
  reset();
  withItem({ rung: 5, passes: fullPasses() });
  // The other device reset: newer resetAt, no item progress in its blob.
  useStore.getState().hydrateFromCloud({ items: {}, resetAt: Date.now() + 1000 });
  assert.equal(countedPasses(item()), 0);
  assert.equal(item().rung, 0);
});

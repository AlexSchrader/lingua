// cloudSync.js end to end: the REAL store, the REAL sync rules and the REAL wiring,
// against an in-memory Supabase (tests/unit/fixtures/). The fake behaves like the
// real stack where it matters to sync: a network failure is RETURNED as
// { error, status: 0 } (postgrest-js does not throw), the row's updated_at is stamped
// by the SERVER's clock when the write lands (supabase/schema.sql trigger), and the
// blob comes back with its keys reordered (Postgres jsonb).
//
// Each scenario is a story a learner can live through. Before 2026-12-08 a stale
// phone opening the app was pushed over the laptop's newer progress — on every open,
// and on the first open of a new day even after the first fix attempt.
import { register } from "node:module";
import test from "node:test";
import assert from "node:assert/strict";

register("./fixtures/cloudsync-hooks.mjs", import.meta.url);

const { useStore } = await import("../../src/store/useStore.js");
const { PERSIST_VERSION } = await import("../../src/store/migrate.js");
const { extractProgress } = await import("../../src/store/sync.js");

// Reconcile the deck first (what the app shell does on mount), so the item picked
// below is one seedOnce keeps — the new-day scenario calls seedOnce again.
useStore.getState().seedOnce();
const ID = Object.keys(useStore.getState().items)[0];
const pristine = useStore.getState();

const settle = async () => {
  for (let i = 0; i < 30; i++) await new Promise((r) => setImmediate(r));
};

function makeFake() {
  const f = {
    cloud: null, // the progress row: { data, version, updated_at }
    upserts: [],
    missed: [],
    fetches: 0, // progress reads that reached the server
    beforeWrite: null, // runs once, just before the next write lands (a race)
    fetchFail: false,
    fetchHold: null, // a promise the progress fetch waits on (a slow network)
    uploadMode: "ok", // ok | offline | hang
    hung: [],
    authCb: null,
    serverNow: () => Date.now(),
  };
  const offline = { message: "TypeError: Failed to fetch", details: "", hint: "", code: "" };
  const query = (table) => ({
    select: () => ({
      eq: () => ({
        maybeSingle: async () => {
          if (table !== "progress") return { data: null, error: null };
          if (f.fetchHold) await f.fetchHold;
          if (f.fetchFail) return { data: null, error: offline, status: 0 };
          f.fetches++;
          return { data: f.cloud, error: null, status: 200 };
        },
      }),
    }),
    // Every write cloudSync makes is CONDITIONAL (2026-12-14): an insert when it read
    // no row, else an update "where updated_at is still the stamp I folded in".
    // `upserts` logs every write ATTEMPT (the name predates conditional writes);
    // `missed` logs the ones that found the row changed underneath and wrote nothing.
    insert: (row) => ({
      select: async () => {
        f.upserts.push(row);
        if (f.uploadMode === "offline") return { data: null, error: offline, status: 0 };
        if (f.uploadMode === "hang") await new Promise((r) => f.hung.push(r));
        if (f.beforeWrite) {
          const hook = f.beforeWrite;
          f.beforeWrite = null;
          hook();
        }
        if (f.cloud) {
          f.missed.push(row);
          return { data: null, error: { message: "duplicate key value violates unique constraint", code: "23505" }, status: 409 };
        }
        land(row);
        return { data: [{ updated_at: f.cloud.updated_at }], error: null, status: 201 };
      },
    }),
    update: (row) => {
      const where = {};
      const chain = {
        eq: (col, val) => {
          where[col] = val;
          return chain;
        },
        select: async () => {
          f.upserts.push({ ...row, user_id: where.user_id });
          if (f.uploadMode === "offline") return { data: null, error: offline, status: 0 };
          if (f.uploadMode === "hang") await new Promise((r) => f.hung.push(r));
          if (f.beforeWrite) {
            const hook = f.beforeWrite;
            f.beforeWrite = null;
            hook(); // another device's write lands between this device's read and write
          }
          if (!f.cloud || f.cloud.updated_at !== where.updated_at) {
            f.missed.push(row);
            return { data: [], error: null, status: 200 };
          }
          land(row);
          return { data: [{ updated_at: f.cloud.updated_at }], error: null, status: 200 };
        },
      };
      return chain;
    },
  });
  // Server-stamped when the write lands, NOT the client's clock; strictly increasing,
  // like Postgres's microsecond timestamps. Over the wire as JSON (Dates become
  // strings), stored as jsonb (keys reordered).
  let lastStamp = 0;
  function land(row) {
    const at = Math.max(f.serverNow(), lastStamp + 1);
    lastStamp = at;
    f.cloud = { data: jsonb(JSON.parse(JSON.stringify(row.data))), version: row.version, updated_at: new Date(at).toISOString() };
  }
  // Another device saving: the row changes and gets a new server stamp.
  f.otherDeviceWrites = (data) => land({ data, version: PERSIST_VERSION });
  f.from = query;
  f.rpc = async () => ({ data: null, error: null });
  f.auth = {
    onAuthStateChange(cb) {
      f.authCb = cb;
      return { data: { subscription: { unsubscribe() {} } } };
    },
    signOut: async () => {},
  };
  return f;
}

// Postgres jsonb key order: shorter keys first, then bytewise.
function jsonb(v) {
  if (Array.isArray(v)) return v.map(jsonb);
  if (v && typeof v === "object") {
    const out = {};
    const keys = Object.keys(v).sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0));
    for (const k of keys) if (v[k] !== undefined) out[k] = jsonb(v[k]);
    return out;
  }
  return v;
}

let scenario = 0;
let previous = null;
async function boot(fake, { keepStore = false } = {}) {
  // End the previous scenario's session even if that test failed before its own
  // signOut — otherwise its cloudSync instance keeps reacting to this one's store.
  if (previous?.authCb) previous.authCb("SIGNED_OUT", null);
  previous = fake;
  await settle();
  if (!keepStore) useStore.setState(pristine, true);
  globalThis.__fakeSupabase = fake;
  globalThis.document = Object.assign(new EventTarget(), { visibilityState: "visible" });
  globalThis.window = new EventTarget();
  // A fresh module instance per scenario: cloudSync keeps its session in module state.
  const mod = await import(`../../src/store/cloudSync.js?scenario=${++scenario}`);
  mod.initCloudSync();
}
const signIn = async (fake) => {
  fake.authCb("SIGNED_IN", { user: { id: "u1", email: null } });
  await settle();
};
const signOut = async (fake) => {
  fake.authCb("SIGNED_OUT", null);
  await settle();
};
const hide = async () => {
  document.visibilityState = "hidden";
  document.dispatchEvent(new Event("visibilitychange"));
  await settle();
};
const show = async () => {
  document.visibilityState = "visible";
  document.dispatchEvent(new Event("visibilitychange"));
  await settle();
};
const setRung = (rung, at = Date.now()) =>
  useStore.setState((s) => ({ items: { ...s.items, [ID]: { ...s.items[ID], rung } }, lastModified: at }));
const rung = () => useStore.getState().items[ID].rung;
const auth = () => useStore.getState().auth;
const cloudRow = (r, when) => ({
  data: jsonb(JSON.parse(JSON.stringify({ items: { [ID]: { rung: r, srs: useStore.getState().items[ID].srs } } }))),
  version: PERSIST_VERSION,
  updated_at: new Date(when).toISOString(),
});

test("a stale device opening the app PULLS the newer cloud — it is not pushed over it", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01")); // this phone last studied in January
  fake.cloud = cloudRow(3, Date.parse("2026-06-01")); // the laptop studied in June
  await signIn(fake);
  assert.equal(rung(), 3, "the laptop's newer progress landed on the phone");
  assert.equal(fake.upserts.length, 0, "the phone's January state was never uploaded");
  await signOut(fake);
});

test("no upload of any kind before the sign-in comparison has run (app opened offline)", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  fake.fetchFail = true; // offline at open: the comparison cannot run
  await signIn(fake);
  assert.equal(auth().status, "error");
  useStore.getState().markImportantChange("Lesson complete");
  setRung(2); // studies offline
  await hide(); // closes the app with an upload pending: it retries the COMPARISON, not a push
  assert.equal(fake.upserts.length, 0, "nothing pushed over a cloud nobody compared with");
  assert.equal(auth().status, "error", "still offline: an honest error, never stuck on Syncing");
  assert.equal(useStore.getState().syncNotice?.tone, "warn", "the save toast says it is not saved yet");

  fake.fetchFail = false;
  fake.cloud = cloudRow(1, Date.parse("2026-01-02")); // older than what this device did
  await show(); // back, and online
  assert.equal(fake.upserts.length, 1, "the comparison ran on return, then pushed");
  assert.equal(fake.cloud.data.items[ID].rung, 2);
  assert.equal(auth().status, "synced");
  await signOut(fake);
});

test("an upload that fails offline is retried on return, and the save toast waits for it", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  await signIn(fake); // no cloud row yet → first push
  assert.equal(fake.upserts.length, 1);
  assert.equal(auth().status, "synced");

  fake.uploadMode = "offline";
  useStore.getState().markImportantChange("Lesson complete");
  setRung(2);
  await hide(); // the pending upload fires NOW, not 1.5 s later
  assert.equal(fake.upserts.length, 2, "hiding the app sent the pending upload immediately");
  assert.equal(auth().status, "error");
  assert.equal(useStore.getState().syncNotice?.tone, "warn");
  assert.equal(useStore.getState().pendingSyncLabel, "Lesson complete", "still owed an answer");

  fake.uploadMode = "ok";
  await show(); // back online: cloud is older than this device → retry the unsent state
  assert.equal(fake.cloud.data.items[ID].rung, 2, "the failed upload was retried and landed");
  assert.equal(auth().status, "synced");
  assert.match(useStore.getState().syncNotice?.text ?? "", /saved to your account/);
  await signOut(fake);
});

test("a failed upload is NOT pushed over another device's newer work on return — the cloud is checked first", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  await signIn(fake);

  fake.uploadMode = "offline"; // the phone goes offline mid-study
  setRung(2);
  await hide();
  assert.equal(auth().status, "error");
  const before = fake.upserts.length;
  await hide(); // closing the app again (no upload pending) must NOT push the old failed state blind

  // Meanwhile the learner studies on the laptop, which saves newer progress.
  fake.uploadMode = "ok";
  fake.cloud = cloudRow(5, Date.now() + 60_000);

  await show(); // the phone comes back
  assert.equal(rung(), 5, "the phone took the laptop's newer progress");
  assert.equal(fake.upserts.length, before, "the phone's stale state was not pushed");
  assert.equal(fake.cloud.data.items[ID].rung, 5, "the laptop's work survives in the cloud");
  await signOut(fake);
});

test("signing out while an upload is in flight: its late answer touches nothing", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  await signIn(fake);

  fake.uploadMode = "hang";
  setRung(2);
  await hide(); // upload now in flight
  assert.equal(fake.hung.length, 1);
  await signOut(fake);
  assert.equal(auth().status, "idle");
  fake.hung[0](); // the server finally answers "ok"
  await settle();
  assert.equal(auth().status, "idle", "a signed-out learner is not told they are synced");
});

test("two quick changes never upload side by side, and the NEWEST lands last", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  await signIn(fake);
  const before = fake.upserts.length;

  fake.uploadMode = "hang";
  setRung(2);
  await hide(); // upload of rung 2 in flight
  await show();
  setRung(3);
  await hide(); // rung 3 must wait for rung 2, not race it
  assert.equal(fake.hung.length, 1, "the second upload waited");
  fake.uploadMode = "ok";
  fake.hung[0]();
  await settle();
  const sent = fake.upserts.slice(before).map((u) => u.data.items[ID].rung);
  assert.deepEqual(sent, [2, 3]);
  assert.equal(fake.cloud.data.items[ID].rung, 3);
  assert.equal(auth().status, "synced");
  await signOut(fake);
});

test("first open of a NEW DAY on a stale phone: the daily rollover does not make it look newest", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  useStore.setState({ daily: { date: "2026-01-01", reviewsCleared: true, lessonDone: true, clearedLangs: [] } });
  fake.cloud = cloudRow(3, Date.parse("2026-06-01")); // the laptop is newer
  let release;
  fake.fetchHold = new Promise((r) => (release = r)); // a real network round trip
  fake.authCb("SIGNED_IN", { user: { id: "u1", email: null } });
  await settle();
  // The app shell mounts while the comparison is still waiting on the cloud, and
  // seedOnce rolls the day over — a change to a synced key (daily).
  useStore.getState().seedOnce();
  assert.notEqual(useStore.getState().daily.date, "2026-01-01", "the day did roll over");
  release();
  await settle();
  assert.equal(rung(), 3, "the laptop's progress landed on the phone");
  assert.equal(fake.upserts.length, 0, "the phone's January state was never uploaded");
  await signOut(fake);
});

test("reopening on the same device moves nothing — no pull of its own upload, no push", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(2, Date.parse("2026-01-01"));
  await signIn(fake); // first sign-in: pushes, and the server stamps the row later
  assert.equal(fake.upserts.length, 1);
  const before = useStore.getState().lastModified;
  await signOut(fake);

  await boot(fake, { keepStore: true }); // close and reopen the app
  await signIn(fake);
  assert.equal(fake.upserts.length, 1, "nothing pushed");
  assert.equal(useStore.getState().lastModified, before, "nothing pulled (a pull restamps lastModified)");
  assert.equal(auth().status, "synced");
  await signOut(fake);
});

test("an answer given while an upload is in flight, then not sent, is not pulled over by that upload", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  await signIn(fake);

  fake.uploadMode = "hang";
  setRung(2);
  await hide(); // rung 2 in flight
  setRung(3); // answered meanwhile
  fake.uploadMode = "offline";
  fake.hung[0](); // rung 2 lands — stamped by the server AFTER the rung-3 answer
  await settle();
  await hide(); // rung 3's upload fires and fails: still offline
  assert.equal(fake.cloud.data.items[ID].rung, 2);
  assert.equal(auth().status, "error");

  fake.uploadMode = "ok";
  await show(); // back online
  assert.equal(rung(), 3, "the unsent answer survived");
  assert.equal(fake.cloud.data.items[ID].rung, 3, "and was sent");
  await signOut(fake);
});

test("sign out and in as someone else while the first check is still waiting: the new account still gets its check", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  let release;
  fake.fetchHold = new Promise((r) => (release = r));
  fake.authCb("SIGNED_IN", { user: { id: "A", email: null } }); // A's fetch hangs
  await settle();
  await signOut(fake);
  fake.authCb("SIGNED_IN", { user: { id: "B", email: null } }); // B's fetch waits on the same network
  await settle();
  release();
  await settle();
  assert.equal(auth().initialSyncDone, true, "B is not stranded on the splash");
  assert.equal(auth().status, "synced");
  await signOut(fake);
});

test('"saved to your account" waits for the NEWEST change, not the upload that was already in flight', async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  await signIn(fake);

  fake.uploadMode = "hang";
  setRung(2);
  await hide(); // rung 2 in flight
  useStore.getState().markImportantChange("Lesson complete");
  setRung(3); // the lesson finishes while rung 2 is still on its way
  fake.hung[0](); // rung 2 lands
  await settle();
  assert.equal(useStore.getState().syncNotice, null, "not 'saved' yet — the finished lesson has not gone up");
  assert.equal(auth().status, "syncing");

  await hide(); // rung 3's upload goes
  fake.hung[1]();
  await settle();
  assert.match(useStore.getState().syncNotice?.text ?? "", /saved to your account/);
  assert.equal(fake.cloud.data.items[ID].rung, 3);
  await signOut(fake);
});

// Last-write-wins on the whole blob: an answer given in that window makes THIS device
// the newest copy, so it is pushed — and a newer session from another device is
// overwritten. The alternative (pull) silently loses the answer instead. No merge
// exists to avoid both; this pins the documented choice (PR "Known, not fixed").
test("a real answer given while the first check is still waiting counts as new work here (and wins, by last-write-wins)", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  fake.cloud = cloudRow(3, Date.parse("2026-06-01"));
  let release;
  fake.fetchHold = new Promise((r) => (release = r));
  fake.authCb("SIGNED_IN", { user: { id: "u1", email: null } });
  await settle();
  useStore.getState().gradeItem(ID, "good"); // studies before the check returns
  const answered = useStore.getState().items[ID].rung;
  release();
  await settle();
  assert.equal(rung(), answered, "the answer was not pulled over");
  assert.equal(fake.upserts.length, 1, "this device's work went up");
  await signOut(fake);
});

test("first open of a new day on the SAME device: a pull never brings back yesterday's 'lesson done'", async () => {
  const fake = makeFake();
  await boot(fake);
  const yesterday = { date: "2026-01-01", reviewsCleared: true, lessonDone: true, clearedLangs: [] };
  setRung(2, Date.parse("2026-01-01T10:00:00Z"));
  useStore.setState({ daily: yesterday, lastModified: Date.parse("2026-01-01T10:00:00Z") });
  // Yesterday's upload is what the cloud holds — the full blob, daily included,
  // stamped by the server just after the change it carries.
  fake.cloud = {
    data: jsonb(JSON.parse(JSON.stringify(extractProgress(useStore.getState())))),
    version: PERSIST_VERSION,
    updated_at: new Date(Date.parse("2026-01-01T10:00:01Z")).toISOString(),
  };
  let release;
  fake.fetchHold = new Promise((r) => (release = r));
  fake.authCb("SIGNED_IN", { user: { id: "u1", email: null } });
  await settle();
  useStore.getState().seedOnce(); // the app shell mounts and rolls the day over
  release();
  await settle();
  const daily = useStore.getState().daily;
  assert.notEqual(daily.date, "2026-01-01", "today's record, not yesterday's");
  assert.equal(daily.lessonDone, false, "today's lesson is not shown as done");
  assert.equal(daily.reviewsCleared, false, "today's reviews are not skipped");
  assert.equal(rung(), 2, "progress itself is untouched");
  await signOut(fake);
});

// --- the UPLOAD never lowers progress either (2026-12-14) -------------------------
// Until this date the pull merged per item but the push still wrote this device's
// whole blob: a phone that had not pulled lately put its older rungs, schedules and
// mastery evidence back over the laptop's. Every write is now conditional on the row
// this device last merged, and a write that finds the row changed re-reads, merges
// and tries again.

const ID2 = Object.keys(useStore.getState().items)[1];
const setItem = (id, r, at = Date.now()) =>
  useStore.setState((s) => ({ items: { ...s.items, [id]: { ...s.items[id], rung: r } }, lastModified: at }));
// An item further along on another device: a higher rung AND more reviews behind it,
// so mergeItemProgress keeps it over this device's copy on its own merits.
const ahead = (id, r) => ({
  rung: r,
  srs: { ...JSON.parse(JSON.stringify(pristine.items[id].srs)), reps: 9, last_review: "2026-03-01T00:00:00.000Z" },
});
const JAN = Date.parse("2026-01-01T00:00:00Z");

test("an upload merges another device's newer item first — it never puts an older rung back", async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 1, JAN);
  await signIn(fake); // no row yet → this device creates it
  assert.equal(fake.cloud.data.items[ID].rung, 1);

  fake.otherDeviceWrites({ items: { [ID]: ahead(ID, 5) } }); // the laptop moved ID to rung 5
  setItem(ID2, 2); // the phone, which has not pulled, answers a different word
  await hide();

  assert.equal(fake.missed.length, 1, "the write against the stale row changed nothing");
  assert.equal(fake.cloud.data.items[ID].rung, 5, "the laptop's rung 5 survived the phone's upload");
  assert.equal(fake.cloud.data.items[ID2].rung, 2, "and the phone's answer went up with it");
  assert.equal(rung(), 5, "the phone now has the laptop's progress too");
  assert.equal(auth().status, "synced");
  await signOut(fake);
});

test("another device saving BETWEEN this device's read and its write loses nothing", async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 1, JAN);
  await signIn(fake);
  // The race: the laptop's save lands after the phone's upload has set off.
  fake.beforeWrite = () => fake.otherDeviceWrites({ items: { [ID]: ahead(ID, 4) } });
  setItem(ID2, 3);
  await hide();
  assert.equal(fake.missed.length, 1);
  assert.equal(fake.cloud.data.items[ID].rung, 4);
  assert.equal(fake.cloud.data.items[ID2].rung, 3);
  await signOut(fake);
});

test("two devices creating the row at once: the one that loses merges instead of overwriting", async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 1, JAN);
  fake.beforeWrite = () => fake.otherDeviceWrites({ items: { [ID2]: ahead(ID2, 5) } });
  await signIn(fake); // read: no row → insert → the other device's insert won
  assert.equal(fake.missed.length, 1, "the losing insert wrote nothing");
  assert.equal(fake.cloud.data.items[ID].rung, 1);
  assert.equal(fake.cloud.data.items[ID2].rung, 5);
  assert.equal(auth().status, "synced");
  await signOut(fake);
});

test("an older cached build carries a newer build's units through instead of deleting them", async () => {
  const fake = makeFake();
  const FUTURE = "zz-unit-this-build-has-never-heard-of";
  fake.cloud = cloudRow(1, JAN);
  fake.cloud.data.items[FUTURE] = { rung: 4, srs: fake.cloud.data.items[ID].srs };
  await boot(fake);
  setItem(ID, 2, Date.parse("2026-02-01")); // newer here → this device pushes
  await signIn(fake);
  assert.equal(fake.cloud.data.items[ID].rung, 2);
  assert.equal(fake.cloud.data.items[FUTURE]?.rung, 4, "the newer unit's progress is still in the cloud");
  assert.equal(useStore.getState().items[FUTURE], undefined, "and was not forced into this build's deck");
  setItem(ID, 3);
  await hide();
  assert.equal(fake.cloud.data.items[FUTURE]?.rung, 4, "still there after the next answer");
  await signOut(fake);
});

for (const [when, clock] of [
  ["written before the tap", () => JAN],
  // The case that used to undo the reset: the other device's save lands AFTER the
  // tap by the server's clock (or this device's clock runs behind the server's).
  ["landing after the tap, by the server's clock", () => Date.now() + 60_000],
]) test(`this device's own 'Reset everything' is not undone by another device's save ${when}`, async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 3, JAN);
  await signIn(fake);
  useStore.getState().resetAll();
  fake.serverNow = clock;
  // The laptop, which has not heard of the reset, saves its older progress.
  fake.otherDeviceWrites({ items: { [ID]: { ...ahead(ID, 5), passes: { choice: 7 } } } });
  await hide();
  assert.equal(rung(), 0, "the reset stands on this device");
  assert.ok((fake.cloud.data.items?.[ID]?.rung ?? 0) === 0, "and in the cloud");
  assert.equal(useStore.getState().items[ID].passes, undefined, "no mastery evidence came back either");
  assert.ok(Number(fake.cloud.data.resetAt) > JAN, "the reset receipt went up");
  await signOut(fake);
});

test("after this device's reset has gone up, progress made on another device that HAS the reset merges normally", async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 3, JAN);
  await signIn(fake);
  useStore.getState().resetAll();
  await hide();
  const receipt = fake.cloud.data.resetAt;
  assert.ok(receipt > 0);
  // The laptop pulled the reset, studied ID2 to rung 2, and saved — with the same receipt.
  fake.otherDeviceWrites({ items: { [ID2]: ahead(ID2, 2) }, resetAt: receipt });
  setItem(ID, 1);
  await hide();
  assert.equal(fake.cloud.data.items[ID2].rung, 2, "post-reset work from the other device kept");
  assert.equal(fake.cloud.data.items[ID].rung, 1);
  assert.equal(useStore.getState().items[ID2].rung, 2);
  await signOut(fake);
});

test("a newer 'Reset everything' from another device is applied, not pushed over", async () => {
  const fake = makeFake();
  fake.serverNow = () => JAN;
  await boot(fake);
  setItem(ID, 3, JAN);
  await signIn(fake);
  const writes = fake.upserts.length;
  fake.otherDeviceWrites({ items: {}, resetAt: Date.parse("2026-06-01") }); // the laptop reset
  setItem(ID2, 2); // the phone, not having heard, answers
  await hide();
  assert.equal(fake.upserts.length, writes + 1, "one write tried, against the stale row — nothing landed");
  assert.equal(fake.missed.length, 1);
  assert.equal(fake.cloud.data.resetAt, Date.parse("2026-06-01"), "the reset is still the cloud's state");
  assert.equal(fake.cloud.data.items[ID], undefined, "the phone's pre-reset rung did not come back");
  assert.equal(rung(), 0, "the phone took the reset");
  await signOut(fake);
});

test("one device, nothing changed elsewhere: an answer goes up in ONE request, no read first", async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 1, JAN);
  await signIn(fake);
  const reads = fake.fetches;
  setItem(ID, 2);
  await hide(); // closing the app: the last answers must not wait on a round trip
  assert.equal(fake.fetches, reads, "no extra read before the write");
  assert.equal(fake.missed.length, 0);
  assert.equal(fake.cloud.data.items[ID].rung, 2);
  await signOut(fake);
});

test("a pull that keeps this device's further-along item sends the merged result back", async () => {
  const fake = makeFake();
  // The cloud is newer as a whole (so this device pulls) but has ID2 at rung 1 —
  // this device has it at rung 5 with more reviews behind it.
  fake.cloud = {
    data: jsonb(JSON.parse(JSON.stringify({ items: { [ID]: { rung: 3, srs: pristine.items[ID].srs }, [ID2]: { rung: 1, srs: pristine.items[ID2].srs } } }))),
    version: PERSIST_VERSION,
    updated_at: new Date(Date.parse("2026-02-01")).toISOString(),
  };
  await boot(fake);
  useStore.setState((s) => ({ items: { ...s.items, [ID2]: { ...s.items[ID2], ...ahead(ID2, 5) } }, lastModified: JAN }));
  await signIn(fake);
  assert.equal(rung(), 3, "the cloud's newer item came down");
  assert.equal(useStore.getState().items[ID2].rung, 5, "this device's further-along item was kept");
  assert.equal(fake.cloud.data.items[ID2].rung, 5, "and went back up, without waiting for another answer");
  assert.equal(fake.cloud.data.items[ID].rung, 3);
  assert.equal(auth().status, "synced");
  await signOut(fake);
});


test("'Reset everything' also clears units this build cannot see, so a newer build does not get them back", async () => {
  const fake = makeFake();
  const FUTURE = "zz-unit-this-build-has-never-heard-of";
  fake.cloud = cloudRow(1, JAN);
  fake.cloud.data.items[FUTURE] = { rung: 4, srs: fake.cloud.data.items[ID].srs };
  await boot(fake);
  setItem(ID, 2, Date.parse("2026-02-01"));
  await signIn(fake);
  assert.equal(fake.cloud.data.items[FUTURE]?.rung, 4, "carried through while nothing was reset");
  useStore.getState().resetAll();
  await hide();
  assert.equal(fake.cloud.data.items[FUTURE], undefined, "the reset cleared it too");
  await signOut(fake);
});

test("a reset made OFFLINE is not pulled back over when the app comes back and another device has saved since", async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 3, JAN);
  await signIn(fake);
  fake.uploadMode = "offline";
  useStore.getState().resetAll();
  await hide(); // the reset's upload fails
  assert.equal(auth().status, "error");
  // Meanwhile the laptop, which never heard of the reset, saves — with a stamp far
  // newer than anything this device did, so a time rule alone would pull it.
  fake.serverNow = () => Date.now() + 60_000;
  fake.otherDeviceWrites({ items: { [ID]: ahead(ID, 5) } });
  fake.uploadMode = "ok";
  await show();
  assert.equal(rung(), 0, "the reset still stands here");
  assert.equal(fake.cloud.data.items?.[ID]?.rung ?? 0, 0, "and went up over the laptop's pre-reset save");
  assert.ok(Number(fake.cloud.data.resetAt) > 0);
  await signOut(fake);
});

// A reset clears what came BEFORE it, never what came after (truth-agent, 2026-12-14):
// a reset that sat unsent must not wipe the other device's later work when it goes up.
const reviewedOn = (id, r, iso) => ({ rung: r, srs: { ...JSON.parse(JSON.stringify(pristine.items[id].srs)), reps: 4, last_review: iso } });
const inDays = (d) => new Date(Date.now() + d * 86_400_000).toISOString();

test("a reset that sat unsent keeps the other device's work from AFTER the tap, and still clears what came before", async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 3, JAN);
  await signIn(fake);
  fake.uploadMode = "offline";
  useStore.getState().resetAll();
  await hide(); // the reset does not go up
  fake.serverNow = () => Date.now() + 14 * 86_400_000;
  // Two weeks later the laptop, which never heard of the reset, has studied ID2 (new
  // work, after the tap) and still carries ID from before it.
  fake.otherDeviceWrites({ items: { [ID]: ahead(ID, 5), [ID2]: reviewedOn(ID2, 6, inDays(14)) } });
  fake.uploadMode = "ok";
  await show();
  assert.equal(fake.cloud.data.items[ID2]?.rung, 6, "the laptop's post-reset word survived the reset going up");
  assert.equal(useStore.getState().items[ID2].rung, 6, "and reached this device");
  assert.equal(fake.cloud.data.items?.[ID]?.rung ?? 0, 0, "the pre-reset word is still cleared");
  assert.ok(Number(fake.cloud.data.resetAt) > 0, "the reset went up");
  await signOut(fake);
});

test("a reset made offline in an EARLIER session goes up on reopen — not held back behind a false 'synced'", async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 3, JAN);
  await signIn(fake);
  fake.uploadMode = "offline";
  useStore.getState().resetAll();
  await hide();
  await signOut(fake); // the app is closed with the reset unsent
  fake.uploadMode = "ok";
  fake.serverNow = () => Date.now() + 5 * 86_400_000;
  fake.otherDeviceWrites({ items: { [ID]: ahead(ID, 5), [ID2]: reviewedOn(ID2, 4, inDays(5)) } });
  await signIn(fake); // reopened, days later
  assert.ok(Number(fake.cloud.data.resetAt) > 0, "the reset went up at once, not with some later answer");
  assert.equal(fake.cloud.data.items?.[ID]?.rung ?? 0, 0, "pre-reset progress cleared");
  assert.equal(fake.cloud.data.items[ID2]?.rung, 4, "the other device's later work kept");
  assert.equal(rung(), 0);
  assert.equal(auth().status, "synced", "and 'synced' is now true");
  await signOut(fake);
});

test("an unsent reset from an earlier session goes up on reopen even when it leaves this device EMPTY", async () => {
  const fake = makeFake();
  await boot(fake);
  setItem(ID, 3, JAN);
  await signIn(fake);
  fake.uploadMode = "offline";
  useStore.getState().resetAll();
  await hide();
  await signOut(fake);
  fake.uploadMode = "ok";
  fake.otherDeviceWrites({ items: { [ID]: ahead(ID, 5) } }); // only pre-reset progress out there
  await signIn(fake);
  assert.ok(Number(fake.cloud.data.resetAt) > 0, "the empty-profile guard let the learner's own reset through");
  assert.equal(fake.cloud.data.items?.[ID]?.rung ?? 0, 0);
  assert.equal(auth().status, "synced");
  await signOut(fake);
});

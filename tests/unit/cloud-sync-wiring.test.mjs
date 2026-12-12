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
          return { data: f.cloud, error: null, status: 200 };
        },
      }),
    }),
    upsert: async (row) => {
      f.upserts.push(row);
      if (f.uploadMode === "offline") return { error: offline, status: 0 };
      if (f.uploadMode === "hang") await new Promise((r) => f.hung.push(r));
      // Server-stamped when the write lands, NOT the client's updated_at.
      // Over the wire as JSON (Dates become strings), stored as jsonb (keys reordered).
      const sent = JSON.parse(JSON.stringify(row.data));
      f.cloud = { data: jsonb(sent), version: row.version, updated_at: new Date(f.serverNow()).toISOString() };
      return { error: null, status: 201 };
    },
  });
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

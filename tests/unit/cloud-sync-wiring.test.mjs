// cloudSync.js end to end: the REAL store, the REAL sync rules and the REAL wiring,
// against an in-memory Supabase (tests/unit/fixtures/). Each scenario is a story a
// learner can live through, and each one failed on `main` before 2026-12-08:
//   - a stale phone opened the app and was pushed over the laptop's newer progress;
//   - a network error left the badge on "Syncing…" and the save toast unanswered;
//   - the last answers before closing the app waited on a 1.5 s timer that died with it.
import { register } from "node:module";
import test from "node:test";
import assert from "node:assert/strict";

register("./fixtures/cloudsync-hooks.mjs", import.meta.url);

const { useStore } = await import("../../src/store/useStore.js");
const { PERSIST_VERSION } = await import("../../src/store/migrate.js");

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
    uploadMode: "ok", // ok | throw | error | hang
    hung: [],
    authCb: null,
  };
  const query = (table) => ({
    select: () => ({
      eq: () => ({
        maybeSingle: async () => {
          if (table !== "progress") return { data: null, error: null };
          if (f.fetchFail) throw new TypeError("Failed to fetch");
          return { data: f.cloud, error: null };
        },
      }),
    }),
    upsert: async (row) => {
      f.upserts.push(row);
      if (f.uploadMode === "throw") throw new TypeError("Failed to fetch");
      if (f.uploadMode === "error") return { error: { message: "server said no" } };
      if (f.uploadMode === "hang") await new Promise((r) => f.hung.push(r));
      f.cloud = { data: row.data, version: row.version, updated_at: row.updated_at };
      return { error: null };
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

let scenario = 0;
async function boot(fake) {
  useStore.setState(pristine, true);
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
  data: { items: { [ID]: { rung: r, srs: useStore.getState().items[ID].srs } } },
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
  setRung(2); // studies offline
  await hide(); // closes the app with an upload pending
  assert.equal(fake.upserts.length, 0, "nothing pushed over a cloud nobody compared with");

  fake.fetchFail = false;
  fake.cloud = cloudRow(1, Date.parse("2026-01-02")); // older than what this device did
  await show(); // back, and online
  assert.equal(fake.upserts.length, 1, "the comparison ran on return, then pushed");
  assert.equal(fake.cloud.data.items[ID].rung, 2);
  assert.equal(auth().status, "synced");
  await signOut(fake);
});

test("a THROWN network error shows as an error — never stuck on Syncing — and the save toast answers", async () => {
  const fake = makeFake();
  await boot(fake);
  setRung(1, Date.parse("2026-01-01"));
  await signIn(fake); // no cloud row yet → first push
  assert.equal(fake.upserts.length, 1);
  assert.equal(auth().status, "synced");

  fake.uploadMode = "throw";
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

  fake.uploadMode = "throw"; // the phone goes offline mid-study
  setRung(2);
  await hide();
  assert.equal(auth().status, "error");
  const before = fake.upserts.length;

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

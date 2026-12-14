// Cloud sync orchestration — the side-effecting layer that ties the Supabase
// client, the store, and the pure decision logic (sync.js) together. Imported
// dynamically at startup (main.jsx) so the Supabase SDK stays out of the initial
// render path. The push-vs-pull decision lives in sync.js (unit-tested); this
// file is the plumbing: auth listener, fetch/upload, debounced uploads.
import { supabase, isCloudConfigured } from "../lib/supabase.js";
import { isPreview } from "./preview.js";
import { testAuthSeed } from "./testAuth.js";
import { useStore } from "./useStore.js";
import { PERSIST_VERSION, migrateState } from "./migrate.js";
import {
  ROW_EXISTS,
  attemptUpload,
  chooseSource,
  cloudOnlyItems,
  createUploadQueue,
  itemsReviewedAfter,
  extractProgress,
  hasMeaningfulProgress,
  sameProgress,
  withCloudOnly,
} from "./sync.js";
import { cleanContext, cleanMessage, sendErrorMessage } from "../lib/feedback.js";
import {
  accessFromCheck,
  redeemMessage,
  normalizeCode,
  readPendingInvite,
  savePendingInvite,
  clearPendingInvite,
  readGrant,
  writeGrant,
  clearGrant,
  isMissingFunction,
} from "../lib/access.js";

const DEBOUNCE_MS = 1500;
// How long the sign-in comparison waits for the cloud before giving up for now. A
// hung request must not leave the device unable to upload for the whole session;
// it is retried on the next change, return to the app, or reconnect.
const DECIDE_TIMEOUT_MS = 8000;

let currentUser = null;
// Bumped on every sign-in and sign-out. Async work captures it when it starts and
// drops its result if it changed meanwhile — "the same user id" is not enough, since
// A → sign out → A again is a new session whose comparison has not run yet.
let session = 0;
let lastSerialized = null; // last blob SEEN by onStoreChange (change-detection dedupe)
// The last blob sync is DONE with: confirmed on the server, just pulled from it, or
// deliberately refused by the empty-profile interlock. `lastSerialized` cannot do
// this job — it is set before the upload is even attempted, so a failed upload used
// to look finished and nothing ever retried it.
let settledSerialized = null;
let inFlightSerialized = null; // the blob an upload is sending right now
// The FIRST comparison after sign-in is waiting on the cloud. Store changes
// in that window are boot housekeeping — the app shell's daily rollover on the first
// open of a new day, the deck reconciling with new content — and must not stamp this
// device as "just changed", or the comparison sees a stale phone as the newest copy.
// Holds the session number while that session's first comparison is in flight
// (-1 otherwise), so an older session finishing late cannot switch it off.
let bootSession = -1;
// True once this sign-in's push-or-pull decision actually ran. A flush before that
// would push local over a cloud nobody has compared it with — the exact overwrite
// chooseSource exists to prevent — so uploadNow refuses until it has run.
let signInDecided = false;
let applyingCloud = false; // guards the pull → setState → subscription loop
let uploadTimer = null;
// Whether the cloud row is known to hold real progress. Seeded from the fetch at
// sign-in and kept current on every push/pull. It's the safety interlock that stops
// a transient EMPTY local (a hot-reload reset, a mid-boot fresh seed, a torn tab)
// from being uploaded over a real profile — chooseSource only runs at sign-in, so
// the debounced upload path needs its own guard. See uploadNow / pullFromCloud.
let cloudHasProgress = false;
// The reset receipt this session has already accounted for. Seeded at sign-in from
// whatever the device already carried, so only a reset performed AFTER that — a
// live "Reset everything" tap — can unlock the empty-upload guard below. A stale
// receipt sitting in a restored blob is therefore inert, which is what keeps the
// guard as strong as it was against torn/fresh states.
let seenResetAt = 0;

function blobNow() {
  return extractProgress(useStore.getState());
}

async function fetchCloud(userId) {
  const { data, error } = await supabase
    .from("progress")
    .select("data, version, updated_at")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  // `stamp` is the row's updated_at exactly as the server sent it. An upload writes
  // only "where updated_at is still <stamp>", so it is compared as the server's own
  // string, never re-formatted from a parsed Date (which would drop microseconds).
  return { updatedAt: Date.parse(data.updated_at), stamp: data.updated_at, blob: data.data ?? {}, version: data.version ?? 1 };
}

// --- the cloud row as this device last saw it -------------------------------
// An upload must never put older item progress over newer progress from another
// device (Alex lost real progress to exactly that). So every write is CONDITIONAL:
// "update the row only if it is still the version I last folded in". If another
// device wrote in between, the write changes nothing, the upload re-reads the row,
// merges it in (mergeCloudItems) and tries again.
//
//   UNKNOWN — not read since sign-in, or a conditional write just missed: read first.
//   NO_ROW  — read, and there is no row yet: the first write is an insert.
//   string  — the row's updated_at after the last read this device FOLDED IN, or
//             after its own last write. Only ever set from a row whose content is
//             already merged here — that is what makes the conditional write safe.
const UNKNOWN = undefined;
const NO_ROW = null;
let knownStamp = UNKNOWN;
// Items the cloud holds that this build's deck does not (a newer build's units).
// Carried through every upload so an older cached build never deletes them.
let cloudExtras = {};
// The blob exactly as the server holds it after this device's last write or read.
// "Has another device changed the cloud?" is a comparison with THIS — not with
// settledSerialized, which leaves out cloudExtras.
let serverBlob = null;
const MAX_WRITE_TRIES = 3;

function fail(error) {
  useStore.getState().setAuth({ status: "error", error });
  useStore.getState().resolveSyncNotice(false, error);
}

// Merge a freshly read cloud row into this device. Returns false when the row is a
// newer RESET from another device, which is applied instead (it is a wipe, not progress
// to merge) — the caller then has nothing of its own left to send.
function foldIn(cloud) {
  if (!cloud) {
    knownStamp = NO_ROW;
    cloudExtras = {};
    serverBlob = null;
    return true;
  }
  let blob = cloud.blob ?? {};
  if ((cloud.version ?? 1) < PERSIST_VERSION) blob = migrateState({ ...blob }, cloud.version);
  cloudHasProgress = hasMeaningfulProgress(blob);
  const st = useStore.getState();
  const localReset = Number(st.resetAt) || 0;
  const remoteReset = Number(blob.resetAt) || 0;
  if (remoteReset > localReset) {
    // Another device reset AFTER anything this one has heard of. Pushing this device's
    // progress over it would undo the learner's own "Reset everything". Apply it.
    applyCloud(blob, cloud);
    return false;
  }
  // This device's own reset, which the row has not heard of (its receipt is older):
  // whatever the row holds was written by a device that did not know about the reset —
  // pre-reset progress, however recently it landed — and it is exactly what the reset
  // was meant to clear. Nothing of it is merged or carried through.
  //
  // Decided by the RECEIPTS, never by comparing this device's clock with the server's
  // stamp: a save from another device landing just after the tap (or a device clock a
  // few seconds behind the server) used to merge the old rungs straight back, and the
  // reset was silently undone on every device (stats-auditor, 2026-12-14). Once the
  // row carries this reset's receipt, the two agree and later progress merges normally.
  const resetHere = localReset > remoteReset;
  // ...but only what came BEFORE the reset. Words the other device reviewed after the
  // tap are its own new progress and are merged as usual — otherwise a reset that sat
  // unsent for a week would wipe the week (truth-agent, 2026-12-14).
  const theirs = resetHere ? { ...blob, items: itemsReviewedAfter(blob.items, localReset) } : blob;
  const alreadyHere = serverBlob && sameProgress(cloud.blob, serverBlob);
  const nothingAfterReset = resetHere && Object.keys(theirs.items ?? {}).length === 0;
  if (!alreadyHere && !nothingAfterReset) {
    applyingCloud = true;
    try {
      st.mergeCloudItems(resetHere ? { items: theirs.items } : theirs);
    } finally {
      applyingCloud = false;
    }
    lastSerialized = JSON.stringify(blobNow());
  }
  cloudExtras = cloudOnlyItems(theirs.items, useStore.getState().items);
  knownStamp = cloud.stamp;
  serverBlob = cloud.blob;
  return true;
}

// One conditional write. Resolves to "ok", "moved" (another device wrote first —
// re-read and retry) or "failed".
async function writeRow(userId, send) {
  // updated_at is sent as well, though the touch_updated_at trigger (supabase/schema.sql)
  // overrides it with the server's clock on every update. Belt and braces: if that
  // trigger were ever missing, the stamp would still move on each write, so the
  // conditional write would still detect another device's save.
  const row = { data: send, version: PERSIST_VERSION, updated_at: new Date().toISOString() };
  const res =
    knownStamp === NO_ROW
      ? await attemptUpload(() => supabase.from("progress").insert({ user_id: userId, ...row }).select("updated_at"))
      : await attemptUpload(() =>
          supabase.from("progress").update(row).eq("user_id", userId).eq("updated_at", knownStamp).select("updated_at")
        );
  if (!res.ok) return res.code === ROW_EXISTS ? { result: "moved" } : { result: "failed", error: res.error };
  const rows = Array.isArray(res.data) ? res.data : res.data ? [res.data] : [];
  if (rows.length === 0) return { result: "moved" };
  return { result: "ok", stamp: rows[0].updated_at };
}

async function uploadNow() {
  if (!currentUser) return;
  // No upload of any kind until this sign-in has compared local with the cloud
  // (decideSource). A debounced timer or a queued follow-up firing first would push
  // local over a cloud nobody has looked at — the overwrite chooseSource exists to stop.
  if (!signInDecided) return;
  // Second guard on the write path specifically. initCloudSync already returns
  // early in preview so currentUser is never set - but an upload that overwrites a
  // real cloud save deserves a check at the point of the write, not only at setup.
  if (isPreview()) return;
  const userId = currentUser.id;
  const mySession = session;
  for (let attempt = 0; attempt < MAX_WRITE_TRIES; attempt++) {
    // Read and merge first whenever this device does not know the row's current
    // version. The common case — one device, nothing changed elsewhere — skips the
    // read: the conditional write below is itself the check, so a closing app still
    // gets its last answers out in ONE request (flushPending).
    if (knownStamp === UNKNOWN) {
      let cloud;
      try {
        cloud = await withTimeout(fetchCloud(userId), DECIDE_TIMEOUT_MS);
      } catch (e) {
        if (session === mySession) fail(String(e?.message ?? e));
        return;
      }
      if (session !== mySession) return;
      if (!foldIn(cloud)) {
        // A newer reset from another device was applied: this device now matches the
        // server, so there is nothing to send (unless applyCloud queued a push-back).
        useStore.getState().setAuth({ status: isSettled() ? "synced" : "syncing", error: null });
        return;
      }
    }
    const out = await writeOnce(userId, mySession);
    if (out !== "moved") return;
    knownStamp = UNKNOWN; // someone else wrote since: read, merge, try again
  }
  if (session === mySession) fail("another device kept saving at the same time — will retry");
}

// One attempt at sending this device's state. Returns "done" (sent, refused on purpose,
// or failed — all reported) or "moved" (the row changed underneath; caller retries).
async function writeOnce(userId, mySession) {
  const blob = blobNow();
  // SAFETY INTERLOCK: never overwrite a cloud that holds real progress with an
  // empty/torn local state. This path fires debounced on ANY store change — a
  // hot-reload reset, a fresh seed before the sign-in pull lands, a cleared tab —
  // and chooseSource only guards sign-in, so without this a transient empty local
  // silently WIPES the learner's cloud save (which is exactly what happened once).
  // A genuinely new user (cloud empty → cloudHasProgress false) still pushes fine.
  // ...UNLESS the learner emptied it on purpose. A reset is a real edit that
  // happens to be empty, and refusing it is why "Reset everything" never survived a
  // reopen: the wipe stayed on the device, and the next sign-in pulled the old
  // profile back down. One-shot by construction — the receipt must be NEWER than
  // the one this session started with, so only a live reset opens the gate.
  const resetAt = Number(blob?.resetAt) || 0;
  // Also deliberate: a reset the server has not received yet, even one made in an
  // earlier session (offline, then the app was closed). Without this, reopening showed
  // "synced" while the reset sat refused here, then went up unannounced with the next
  // answer. A receipt the server already has is not newer than its own, so a stale
  // receipt in a restored blob still opens nothing.
  const deliberate = resetAt > seenResetAt || (serverBlob != null && resetAt > (Number(serverBlob.resetAt) || 0));
  if (!hasMeaningfulProgress(blob) && cloudHasProgress && !deliberate) {
    console.warn("[sync] refused to upload an empty profile over a cloud with real progress");
    settledSerialized = JSON.stringify(blob); // refused on purpose — a flush must not retry it
    useStore.getState().setAuth({ status: "synced", error: null });
    useStore.getState().resolveSyncNotice(false, "protected save");
    return "done";
  }
  const serialized = JSON.stringify(blob);
  lastSerialized = serialized;
  inFlightSerialized = serialized;
  // A reset the server has not received yet clears everything — including the items
  // this build cannot see, which would otherwise ride through it and come back on a
  // newer build's next pull.
  if (resetAt > (Number(serverBlob?.resetAt) || 0)) cloudExtras = {};
  const send = withCloudOnly(blob, cloudExtras);
  const w = await writeRow(userId, send);
  inFlightSerialized = null;
  // Signed out, or into another account, while this was in flight: the answer is
  // about a session that no longer exists. Touch nothing — not the badge, not the
  // settled mark, not the interlock state the next sign-in seeds for itself.
  if (session !== mySession) return "done";
  if (w.result === "moved") return "moved";
  const ok = w.result === "ok";
  const error = w.error;
  if (ok) {
    knownStamp = w.stamp;
    serverBlob = JSON.parse(JSON.stringify(send));
    settledSerialized = serialized;
    cloudHasProgress = hasMeaningfulProgress(send);
    seenResetAt = Math.max(seenResetAt, resetAt); // receipt spent
    // "Synced" — and "saved to your account" — only if nothing changed while this
    // was in flight. Otherwise the newest state (say, the lesson that just finished)
    // is still on its way: a follow-up upload is already scheduled, and it is the
    // one that gets to say "saved".
    if (isSettled()) {
      useStore.getState().setAuth({ status: "synced", error: null });
      useStore.getState().resolveSyncNotice(true);
    }
  } else {
    // Never a false "synced". Retried on the next change, and on return to the app
    // or reconnect once the cloud has been checked first (catchUp).
    useStore.getState().setAuth({ status: "error", error });
    useStore.getState().resolveSyncNotice(false, error);
  }
  return "done";
}

const uploads = createUploadQueue(uploadNow);

function isSettled() {
  return settledSerialized === JSON.stringify(blobNow());
}

function scheduleUpload() {
  if (!currentUser) return;
  useStore.getState().setAuth({ status: "syncing" });
  clearTimeout(uploadTimer);
  uploadTimer = setTimeout(() => {
    uploadTimer = null;
    sendOrDecide();
  }, DEBOUNCE_MS);
}

// Upload — or, if this sign-in has not compared with the cloud yet (it opened
// offline, or the check timed out), run that comparison instead. It ends in a push
// or a pull and always settles the badge, so it can never sit on "Syncing…".
function sendOrDecide() {
  if (signInDecided) uploads.request();
  else decideSource();
}

// The app is being hidden or closed: fire a PENDING debounce now instead of letting
// it die with the page. Before this, the last ~1.5 s of answers sat on that timer,
// so closing the app straight after a lesson left them on this device only — another
// device opened before this one came back never saw them, and a reinstall lost them.
//
// Deliberately ONLY a pending timer — "the upload that was about to happen anyway,
// sooner". An OLDER unsent state (an upload that failed while offline) is not pushed
// from here: another device may have saved since, and nothing has compared them.
// That case is catchUp's, which checks the cloud first.
//
// Best effort: the upsert is an ordinary fetch, and a browser may cancel it as the
// page goes away. If it is lost, the progress is still in this device's storage and
// goes up at the next open (onSignIn → decideSource sees local is newer).
function flushPending() {
  if (!uploadTimer || !currentUser) return;
  clearTimeout(uploadTimer);
  uploadTimer = null;
  sendOrDecide();
}

// Push whatever is still unsent — ONLY after the cloud has been checked (see catchUp).
function retryUnsent() {
  const current = JSON.stringify(blobNow());
  if (current === settledSerialized || current === inFlightSerialized) return;
  useStore.getState().setAuth({ status: "syncing" });
  uploads.request();
}

// Fires on every store change; uploads (debounced) when the synced slice really
// changed and we're signed in. Ignores changes we caused by applying a pull.
function onStoreChange() {
  if (!currentUser || applyingCloud) return;
  const blob = blobNow();
  const ser = JSON.stringify(blob);
  if (ser === lastSerialized) return;
  const prev = lastSerialized;
  lastSerialized = ser;
  // During the first comparison (bootSession), housekeeping does not count: the
  // daily rollover and deck reconcile leave the items' progress untouched. A real
  // answer does change it (gradeItem relies on this bump — it sets no timestamp of
  // its own), so that still counts, and the comparison then rightly sees this device
  // as having new work.
  if (bootSession === session && !itemsChanged(prev, blob)) return;
  useStore.getState().bumpModified();
  scheduleUpload();
}

function itemsChanged(prevSerialized, blob) {
  if (!prevSerialized) return true;
  try {
    return JSON.stringify(JSON.parse(prevSerialized).items ?? {}) !== JSON.stringify(JSON.parse(JSON.stringify(blob.items ?? {})));
  } catch {
    return true;
  }
}

async function onSignIn(u) {
  if (currentUser && currentUser.id === u.id) return; // already handled (e.g. token refresh)
  // Mark the device's state as already SEEN before currentUser is set. Otherwise the
  // setAuth just below — the first store change with a user present — reaches
  // onStoreChange with lastSerialized still null, looks like fresh progress, and
  // bumps lastModified to NOW. decideSource then compares a brand-new local timestamp
  // with the cloud's, so a stale device always "won" and was pushed over newer
  // progress from another device on every single app open.
  lastSerialized = JSON.stringify(blobNow());
  currentUser = u;
  session++;
  signInDecided = false;
  forgetRow(); // a new sign-in reads its own row before it writes
  // Anything the device already carried is history as far as the upload guard is
  // concerned; only a reset performed from here on counts as live intent. Seeded HERE,
  // not in decideSource, so a reset done while a retried decision is pending still counts.
  seenResetAt = Number(useStore.getState().resetAt) || 0;
  const st = useStore.getState();
  st.setAuth({ user: { id: u.id, email: u.email ?? null }, status: "syncing", error: null });
  // The invite gate runs beside the sync, not in front of it: it decides what the
  // learner SEES (App.jsx), and the sync below is the learner's own data either way.
  checkAccess(u.id);
  // Best-effort: pull the chosen username so the UI can greet by handle. Not
  // awaited — the progress comparison below should not wait a round trip on it.
  loadUsername(u);
  const mySession = session;
  bootSession = mySession;
  try {
    await decideSource();
  } finally {
    if (bootSession === mySession) bootSession = -1;
  }
}

async function loadUsername(u) {
  const mySession = session;
  try {
    const { data: prof } = await supabase
      .from("profiles")
      .select("username")
      .eq("id", u.id)
      .maybeSingle();
    if (prof?.username && currentUser?.id === u.id && session === mySession)
      useStore.getState().setAuth({ user: { id: u.id, email: u.email ?? null, username: prof.username } });
  } catch {
    /* non-fatal — greeting just falls back to the display name */
  }
}

function withTimeout(promise, ms) {
  let timer;
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error("timed out")), ms);
    }),
  ]).finally(() => clearTimeout(timer));
}

// This sign-in's one comparison of local with the cloud: push, or pull. Runs at
// sign-in, and again from catchUp if it could not run then (app opened offline) —
// until it has run, uploadNow refuses to send anything at all.
let decidingSession = -1; // the session whose comparison is in flight, if any
async function decideSource() {
  const u = currentUser;
  const mySession = session;
  if (!u || signInDecided || decidingSession === mySession) return;
  decidingSession = mySession;
  try {
    const cloud = await withTimeout(fetchCloud(u.id), DECIDE_TIMEOUT_MS);
    if (session !== mySession) return; // signed out / switched account meanwhile
    // Seed the safety interlock from the real cloud state BEFORE any local write can
    // fire an upload — this is what protects a real cloud from a torn local.
    cloudHasProgress = hasMeaningfulProgress(cloud?.blob);
    const local = { updatedAt: useStore.getState().lastModified ?? 0, blob: blobNow() };
    // Already identical (the usual reopen on one device): nothing to move either way.
    // Without this, every same-device reopen pulled back its own last upload — the
    // server stamps the row after the change it carries, so the cloud always looks newer.
    if (cloud && sameProgress(cloud.blob, local.blob)) {
      settledSerialized = JSON.stringify(local.blob);
      rememberRow(cloud);
      signInDecided = true;
      useStore.getState().setAuth({ status: "synced", error: null });
      return;
    }
    // A reset made here that the row has not received (receipt newer than the row's) is
    // the learner's latest intent, whatever the timestamps say: push it — foldIn will
    // not merge the row's pre-reset items. Pulling would merge them back over the reset.
    const unsentReset = !!cloud && (Number(local.blob?.resetAt) || 0) > (Number(cloud.blob?.resetAt) || 0);
    const decision = unsentReset ? "push" : chooseSource(local, cloud);
    if (decision === "pull" && cloud) {
      let blob = cloud.blob;
      if ((cloud.version ?? 1) < PERSIST_VERSION) blob = migrateState({ ...blob }, cloud.version);
      signInDecided = true; // before applyCloud: it may push the merged result back
      applyCloud(blob, cloud);
      // "Synced" only if the pull left nothing to send back (applyCloud queued it).
      useStore.getState().setAuth({ status: isSettled() ? "synced" : "syncing", error: null });
    } else {
      signInDecided = true;
      // This device is newer — but "newer" is a whole-blob timestamp, and the cloud
      // may still hold items another device moved further. Merge them in first, so the
      // push below carries both. A newer reset from another device is applied instead,
      // and then there is nothing to push.
      if (!foldIn(cloud)) {
        useStore.getState().setAuth({ status: "synced", error: null });
        return;
      }
      // Push — also creates the row on first sign-in. Not awaited: the upload settles
      // the badge itself, and the onboarding gate (initialSyncDone) only needs to know
      // nothing is coming DOWN. Awaiting it would hold a new sign-in behind a previous
      // session's hung upload in the shared queue.
      uploads.request();
    }
  } catch (e) {
    if (session === mySession) {
      const error = String(e?.message ?? e);
      useStore.getState().setAuth({ status: "error", error });
      useStore.getState().resolveSyncNotice(false, error);
    }
  } finally {
    if (decidingSession === mySession) decidingSession = -1;
    // The initial post-sign-in pull is now resolved (pulled, pushed, or errored).
    // Release the onboarding gate: a returning user's `onboarded` has landed, and
    // any later "syncing" is just a debounced upload — which must NOT splash-unmount
    // the onboarding flow (that was the "Continue does nothing" trap). See App.jsx.
    if (session === mySession) useStore.getState().setAuth({ initialSyncDone: true });
  }
}

// Active pull: fetch the cloud blob and apply it IF it's strictly newer than the
// local copy (another device saved more recently). Guarded by the same
// last-write-wins timestamp check as sign-in, and by `applyingCloud` so it never
// fights its own subscription. Best-effort — a failed pull is silently ignored.
// Returns true when the cloud WAS compared (whatever the outcome) — catchUp only
// pushes unsent local progress after that, never on a guess.
async function pullFromCloud() {
  if (!currentUser || applyingCloud) return false;
  const u = currentUser;
  const mySession = session;
  try {
    const cloud = await fetchCloud(u.id);
    if (session !== mySession) return false; // signed out / switched account meanwhile
    if (!cloud || cloud.blob == null) return true;
    // The cloud holds exactly what this device last sent or received: nothing new
    // from another device. Do not pull it back — the server's timestamp is later than
    // the change it carries, so the time check below would call it "newer" and
    // overwrite anything made here since (an answer given mid-upload, then not sent).
    if (serverBlob && sameProgress(cloud.blob, serverBlob)) {
      knownStamp = cloud.stamp;
      return true;
    }
    const localAt = Number(useStore.getState().lastModified) || 0;
    const cloudAt = Number(cloud.updatedAt) || 0;
    // Local is same-or-newer as a whole — but another device did write, so its item
    // progress is merged in here (never down), and catchUp's retryUnsent then pushes
    // the merged result. Before 2026-12-14 this case was skipped, and the push that
    // followed put this device's older items over the other device's.
    // Same branch when this device holds a reset the row has not received: the row is
    // pre-reset progress however new its stamp, and pulling it would merge it back over
    // the reset (foldIn refuses to).
    const unsentReset = (Number(useStore.getState().resetAt) || 0) > (Number(cloud.blob?.resetAt) || 0);
    if (cloudAt <= localAt || unsentReset) {
      foldIn(cloud);
      return true;
    }
    // SAFETY INTERLOCK: never pull an empty cloud over a local that has real
    // progress, even when the cloud row is newer (an empty profile pushed from a
    // torn session carries a fresh timestamp). Protects this device from a remote
    // wipe — the mirror of the uploadNow guard.
    // ...unless that empty cloud is another device's deliberate reset, newer than
    // anything this device has done. Same asymmetry as the upload guard, same test:
    // an explicit, timestamped receipt beats a merely-empty state, and nothing else does.
    const remoteReset = Number(cloud.blob?.resetAt) || 0;
    const deliberateRemote = remoteReset > (Number(useStore.getState().resetAt) || 0) && remoteReset > localAt;
    if (!hasMeaningfulProgress(cloud.blob) && hasMeaningfulProgress(blobNow()) && !deliberateRemote) {
      console.warn("[sync] refused to pull an empty cloud over local real progress");
      return true;
    }
    let blob = cloud.blob;
    if ((cloud.version ?? 1) < PERSIST_VERSION) blob = migrateState({ ...blob }, cloud.version);
    applyCloud(blob, cloud);
    useStore.getState().setAuth({ status: isSettled() ? "synced" : "syncing", error: null });
    return true;
  } catch {
    /* offline / transient — try again on the next focus */
    return false;
  }
}

// Back in the foreground, or back online: settle anything left over, CLOUD FIRST.
//   - Sign-in could not compare (opened offline) → run that comparison now.
//   - Otherwise pull if the cloud is newer (another device studied meanwhile), and
//     only THEN push what is still unsent here — by then it is known to be newer.
// Pushing first, or alongside the pull, is how a phone that failed an upload offline
// would land its stale progress over the laptop's newer work.
async function catchUp() {
  if (!currentUser) return;
  if (!signInDecided) {
    await decideSource();
    return;
  }
  if (await pullFromCloud()) retryUnsent();
}

// Put a cloud blob into the store without it echoing back as a local change.
// try/finally: a throw inside hydrate must not leave applyingCloud stuck on, which
// would silently stop every later change from syncing for the rest of the session.
function applyCloud(blob, cloud = null) {
  applyingCloud = true;
  try {
    useStore.getState().hydrateFromCloud(blob);
  } finally {
    applyingCloud = false;
  }
  lastSerialized = JSON.stringify(blobNow());
  settledSerialized = lastSerialized; // just pulled: this IS the server's copy
  cloudHasProgress = hasMeaningfulProgress(blob);
  // A reset that arrived from another device is accounted for: it must not later count
  // as this device's own live reset and hold the empty-profile guard open.
  seenResetAt = Math.max(seenResetAt, Number(blob?.resetAt) || 0);
  if (!cloud) return;
  rememberRow(cloud);
  // The pull MERGED, so this device can now hold more than the cloud does (an item it
  // had further along). Send that back now, rather than leaving the cloud behind until
  // this device's next answer — another device opened meanwhile would read the lower
  // copy. Conditional on the row just read, like every write.
  const merged = withCloudOnly(blobNow(), cloudExtras).items ?? {};
  if (!sameProgress(merged, blob.items ?? {})) {
    settledSerialized = null;
    if (signInDecided) uploads.request();
  }
}

// The row just read is now fully reflected on this device (identical, or applied):
// later writes may be conditional on it.
function rememberRow(cloud) {
  knownStamp = cloud.stamp;
  serverBlob = cloud.blob;
  cloudExtras = cloudOnlyItems(cloud.blob?.items, useStore.getState().items);
}

function forgetRow() {
  knownStamp = UNKNOWN;
  serverBlob = null;
  cloudExtras = {};
}

function onSignOut() {
  currentUser = null;
  session++;
  clearTimeout(uploadTimer);
  signInDecided = false; // the next sign-in compares with its cloud before any flush
  settledSerialized = null;
  forgetRow();
  cloudHasProgress = false; // re-seeded from the fetch on the next sign-in
  seenResetAt = 0; // re-seeded on the next sign-in, from that device's own receipt
  // Local progress stays as the offline cache; next sign-in re-syncs it. Reset
  // initialSyncDone so the next sign-in waits out ITS first pull before the
  // onboarding gate decides anything.
  useStore.getState().setAuth({ user: null, status: "idle", error: null, initialSyncDone: false, access: "unknown", isAdmin: false, inviteError: null });
  clearGrant();
}

// --- early access (invite codes) ---------------------------------------------
// The decision is pure and lives in src/lib/access.js; the SQL in
// supabase/early-access.sql. This is the I/O: ask the server, spend a code from an
// invite link, and the admin's calls.

const ACCESS_TIMEOUT_MS = 8000;

// A hung request must not hold the splash forever (the main.jsx watchdog only
// covers auth.ready). Resolves to a Supabase-shaped { data, error }.
function accessCall(promise) {
  return Promise.race([
    promise,
    new Promise((resolve) => setTimeout(() => resolve({ data: null, error: { message: "timeout" } }), ACCESS_TIMEOUT_MS)),
  ]).catch((e) => ({ data: null, error: { message: String(e?.message ?? e) } }));
}

async function checkAccess(userId, { quiet = false } = {}) {
  const cached = readGrant(userId);
  // Let a known learner straight in while we re-check; anyone else waits on the
  // splash for one round trip. A retry from the gate screen is `quiet`: the screen
  // stays up showing its own "…" instead of flashing to the splash and back.
  if (!quiet) useStore.getState().setAuth({ access: cached ? "granted" : "checking", isAdmin: !!cached?.isAdmin, inviteError: null });

  // A code from an invite link: spend it before asking, so the answer includes it.
  const pending = readPendingInvite();
  let inviteError = null;
  if (pending) {
    const { data, error } = await accessCall(supabase.rpc("redeem_invite", { p_code: pending }));
    if (!error) {
      clearPendingInvite(); // a definite answer either way — never retry a used code forever
      inviteError = redeemMessage(data);
    } else if (isMissingFunction(error)) {
      clearPendingInvite(); // gate not installed: nothing to spend it on
    } // else: network trouble — keep it for the next launch
  }

  const { data, error } = await accessCall(supabase.rpc("my_access"));
  if (currentUser?.id !== userId) return; // signed out / switched account meanwhile
  const next = accessFromCheck({ result: data, error, cachedGrant: cached });
  // Remembered even while the gate is not installed: any account signing in before
  // the SQL is run exists when it IS run, so the SQL lets it in too — and a learner
  // whose first launch after that is offline is not locked out by the switch-on.
  if (next.access === "granted") writeGrant(userId, next.isAdmin);
  if (next.access === "denied") clearGrant();
  useStore.getState().setAuth({ access: next.access, isAdmin: next.isAdmin, inviteError });
}

// Typed into the gate screen. { ok } or { error } like the other auth actions.
async function redeemInvite(code) {
  if (!currentUser) return { error: redeemMessage("signed-out") };
  const { data, error } = await accessCall(supabase.rpc("redeem_invite", { p_code: normalizeCode(code) }));
  if (error) return { error: redeemMessage("network") };
  if (data !== "ok") return { error: redeemMessage(data) };
  await checkAccess(currentUser.id);
  return { ok: true };
}

async function retryAccess() {
  if (currentUser) await checkAccess(currentUser.id, { quiet: true });
}

// Admin calls — each is refused by the database for anyone not in `admins`, so the
// app hiding the screen is convenience, not the lock.
async function adminRpc(fn, args) {
  const { data, error } = await accessCall(supabase.rpc(fn, args));
  return error ? { error: error.message || "Something went wrong." } : { ok: true, data };
}
// --- feedback -----------------------------------------------------------------
// Saved in Supabase first (supabase/feedback.sql); the Telegram ping is a separate,
// best-effort call that can never fail or slow the send (api/feedback-notify.js).
async function sendFeedback(message, context) {
  if (!currentUser) return { error: sendErrorMessage("sign in") };
  const msg = cleanMessage(message);
  if (!msg) return { error: "Write a few words first." };
  const { data: id, error } = await accessCall(
    supabase.rpc("submit_feedback", { p_message: msg, p_context: cleanContext(context) })
  );
  if (error) return { error: sendErrorMessage(error) };
  try {
    const { data } = await supabase.auth.getSession();
    const token = data?.session?.access_token;
    if (token && id) {
      fetch("/api/feedback-notify", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ id }),
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    /* the message is saved; the ping is optional */
  }
  return { ok: true };
}

const adminFeedback = {
  list: () => adminRpc("admin_feedback"),
  setDone: (id, done) => adminRpc("admin_feedback_done", { p_id: id, p_done: !!done }),
};

const adminInvites = {
  overview: () => adminRpc("admin_overview"),
  create: (note, email) => adminRpc("admin_create_invite", { p_note: note ?? "", p_email: email ?? "" }),
  setInvite: (code, on) => adminRpc("admin_set_invite", { p_code: code, p_on: !!on }),
  setAccess: (userId, on) => adminRpc("admin_set_access", { p_user: userId, p_on: !!on }),
};

// --- auth actions (username + email + password) ------------------------------
// All return { ok: true } or { error: "<message>" } so the UI can show a line
// without importing the Supabase SDK. The onAuthStateChange listener handles the
// resulting session (sync + greeting); these just kick it off.

// Sign up needs all three. Supabase auth is keyed on the real email (so reset
// works); the username lives in `profiles` for login-by-handle.
async function signUp({ username, email, password, invite }) {
  const uname = (username ?? "").trim();
  const mail = (email ?? "").trim();
  const code = normalizeCode(invite);
  try {
    // Invite first, so a wrong code never leaves an account behind that cannot get
    // in. A missing function means the gate is not installed: sign-up stays open.
    const { data: status, error: invErr } = await supabase.rpc("invite_status", { p_code: code, p_email: mail });
    if (invErr && !isMissingFunction(invErr)) return { error: invErr.message };
    if (!invErr && status !== "ok") {
      // A code from an old link that turned out used/off must not sit pre-filled forever.
      if (status === "used" || status === "disabled" || status === "unknown") clearPendingInvite();
      return { error: code ? redeemMessage(status) : "Lingua is invite-only for now. Enter the code from your invite." };
    }
    // Spent on the first signed-in launch (checkAccess) — which also covers the
    // "confirm your email first" path, where there is no session yet.
    if (code) savePendingInvite(code);

    const { data: free, error: rpcErr } = await supabase.rpc("username_available", { p_username: uname });
    if (rpcErr) return { error: rpcErr.message };
    if (!free) return { error: "That username is taken." };

    const { data, error } = await supabase.auth.signUp({ email: mail, password });
    if (error) return { error: error.message };
    if (!data.session) {
      // "Confirm email" is still ON in Supabase — the user can't log straight in.
      return { error: "Check your email to confirm your account, then log in." };
    }
    const { error: pErr } = await supabase
      .from("profiles")
      .insert({ id: data.user.id, username: uname, email: mail });
    if (pErr) return { error: pErr.message };
    return { ok: true }; // onAuthStateChange → onSignIn fires next
  } catch (e) {
    return { error: String(e?.message ?? e) };
  }
}

// Log in with username + password: resolve the handle to its email, then auth.
async function signIn({ username, password }) {
  const uname = (username ?? "").trim();
  try {
    const { data: email, error: rpcErr } = await supabase.rpc("email_for_username", { p_username: uname });
    if (rpcErr) return { error: rpcErr.message };
    if (!email) return { error: "No account with that username." };
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: "Wrong username or password." };
    return { ok: true };
  } catch (e) {
    return { error: String(e?.message ?? e) };
  }
}

// Password reset goes to the real email on file (Supabase sends the link).
async function requestPasswordReset(email) {
  try {
    const { error } = await supabase.auth.resetPasswordForEmail((email ?? "").trim(), {
      redirectTo: window.location.origin,
    });
    return error ? { error: error.message } : { ok: true };
  } catch (e) {
    return { error: String(e?.message ?? e) };
  }
}

// Set a new password (used from the recovery screen after the email link, or a
// signed-in user changing it). Clears the recovery flag on success.
async function updatePassword(password) {
  try {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return { error: error.message };
    useStore.getState().setAuth({ recovery: false });
    return { ok: true };
  } catch (e) {
    return { error: String(e?.message ?? e) };
  }
}

// Call once at startup. When Supabase isn't configured (no env, e.g. CI/local),
// mark auth ready+unconfigured so the gate falls through to the app.
export function initCloudSync() {
  // PREVIEW IS OFFLINE, ENTIRELY. No pull, no push, no auth listener.
  //
  // preview.js promises "nothing you do touches the profile you actually study
  // on", and that was only ever true of localStorage. Sync was never gated on it,
  // so signed in:
  //   PULL  - the real cloud profile landed on top of the preview seconds after
  //           boot. Alex saw the companion switch to Tiago and revert to Haruki:
  //           that is the pull overwriting activeLang. "Preview as a Portuguese
  //           learner" could not work for any signed-in learner.
  //   PUSH  - worse. The debounced upload fires on any store change, and its
  //           safety interlock only refuses an EMPTY upload over a cloud holding
  //           progress. A preview with a lesson done in it is not empty, so it
  //           would have been uploaded OVER the learner's real cloud save.
  //
  // Treated exactly as "cloud not configured", which is the already-supported
  // fully-local path - so the app runs, the auth gate resolves, and the throwaway
  // deck stays throwaway.
  if (isPreview()) {
    useStore.getState().setAuth({ configured: false, ready: true });
    return;
  }
  // DEV-ONLY TEST SEED — stands in for the Supabase auth listener so a browser test
  // can drive the gate's branches (splash / recovery / login / onboarding / app)
  // without a live round-trip. Sets exactly the slice onAuthStateChange sets, and
  // nothing else: no client, no pull, no push. Deliberately AFTER the preview
  // early-return, so preview stays offline exactly as it is in production, and
  // BEFORE the isCloudConfigured check, so the branch taken does not depend on
  // whether the machine running the test happens to have a .env.local.
  // Null in every production build — see src/store/testAuth.js.
  const testSeed = testAuthSeed();
  if (testSeed) {
    // A seeded signed-in user is let in unless the test describes the invite gate
    // (`access: "denied"` / `"error"` / `"checking"`), so every existing gate test
    // keeps meaning what it meant before invites existed.
    useStore.getState().setAuth({ configured: true, ready: true, access: "granted", isAdmin: false, ...testSeed });
    // A seed marked as the admin gets the in-memory admin calls, so the panel can be
    // rendered by a test (src/store/testAdminFake.js). Dead in production with the
    // rest of this branch.
    // `!PROD` as well, so Vite folds this to `if (false)` in a build and the fake's
    // chunk is never emitted — the seed being null at runtime is not enough for
    // Rollup to drop a dynamic import (measured: it shipped a dead chunk without it).
    if (!import.meta.env.PROD && testSeed.user) {
      import("./testAdminFake.js").then((m) => {
        const fb = m.fakeFeedback({ delayMs: 300 });
        useStore.setState({
          sendFeedback: fb.send,
          ...(testSeed.isAdmin ? { adminInvites: m.fakeAdminInvites({ delayMs: 300 }), adminFeedback: fb.admin } : {}),
        });
      });
    }
    return;
  }
  if (!isCloudConfigured) {
    useStore.getState().setAuth({ configured: false, ready: true });
    return;
  }
  useStore.getState().setAuth({ configured: true });

  // Expose auth actions through the store so the UI never imports the SDK.
  useStore.setState({
    signUp,
    signIn,
    requestPasswordReset,
    updatePassword,
    signOut: () => supabase.auth.signOut(),
    redeemInvite,
    retryAccess,
    adminInvites,
    sendFeedback,
    adminFeedback,
  });

  // INITIAL_SESSION / SIGNED_IN / TOKEN_REFRESHED all arrive here. The first
  // event (session or not) means auth is resolved → the gate can render.
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      // Landed via the reset-email link: hold the app and show "set new password".
      useStore.getState().setAuth({
        ready: true,
        recovery: true,
        user: session?.user ? { id: session.user.id, email: session.user.email ?? null } : null,
      });
      return;
    }
    if (session?.user) onSignIn(session.user);
    else onSignOut();
    if (!useStore.getState().auth.ready) useStore.getState().setAuth({ ready: true });
  });

  // Upload local changes (debounced) while signed in.
  useStore.subscribe(onStoreChange);

  // Active pull: when the app returns to the foreground, check for newer progress
  // from another device and apply it. Throttled so a burst of focus/visibility
  // events can't hammer the API. This is what makes sync feel live across devices
  // — without it, a second device only pulls on sign-in or a token refresh.
  // Same throttle also paces catchUp's retries (decision, pull, then unsent push).
  let lastPull = 0;
  const maybeCatchUp = () => {
    if (!currentUser || document.visibilityState === "hidden") return;
    const now = Date.now();
    if (now - lastPull < 10000) return; // at most once per 10s
    lastPull = now;
    catchUp();
  };
  document.addEventListener("visibilitychange", maybeCatchUp);
  window.addEventListener("focus", maybeCatchUp);
  // Reconnecting is rare and is exactly when unsent work should go: not throttled, or
  // a foreground event while still offline would use up the window.
  window.addEventListener("online", () => {
    if (currentUser) catchUp();
  });

  // Never let a pending upload die with the page. Hidden = app switched away or
  // closing (on phones often the last event a page gets); pagehide is the close-a-tab
  // net for browsers that skip it. See flushPending for why this is ONLY the timer.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushPending();
  });
  window.addEventListener("pagehide", flushPending);
}

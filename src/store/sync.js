// Cloud-sync decision logic — PURE and dependency-free so it's unit-tested in
// isolation (no Supabase, no network). The actual transport (Supabase client,
// auth, debounced upload) lives in the wiring layer; this module only answers
// the one question that's easy to get dangerously wrong:
//
//   "On sign-in, should this device PUSH its local progress up, or PULL the
//    cloud's progress down?"
//
// Model: last-write-wins by timestamp, with a new-device safety. Each cloud row
// carries an `updatedAt`; the local store carries a `lastModified` (bumped on any
// progress change). Simultaneous edits on two devices are vanishingly rare for a
// solo learner, so a merge engine isn't worth the complexity or the risk — but
// silently clobbering real progress IS the thing to prevent, so:
//
//   - No cloud row yet            → PUSH  (first login = migrate this device up)
//   - Local has no real progress  → PULL  (fresh device must not overwrite cloud)
//   - Cloud newer than local      → PULL
//   - otherwise                   → PUSH

// The persisted slice that travels to/from the cloud. Must mirror `partialize`
// in useStore.js — keep the two in lockstep when either changes.
export const SYNC_KEYS = ["items", "languages", "streak", "stats", "daily", "devMode", "settings", "profile", "milestonesEarned", "resetAt"];

// Slim the item map down to a PROGRESS OVERLAY: only the mutable fields (rung +
// FSRS srs) of items the learner has actually touched (rung > 0). Everything else
// — the front/reading/meaning/example content, and the thousands of untouched
// rung-0 items — is reconstructed from the curriculum seed on load, so it never
// needs to travel to storage or the cloud. This is what keeps the persisted blob
// (and the Supabase row) a few KB instead of multiple MB; the full deck of 5,500+
// items was blowing past mobile Safari's ~5MB localStorage quota (a crash on boot).
export function slimItems(items = {}) {
  const out = {};
  for (const id in items) {
    const it = items[id];
    // `passes` and `passLog` ride along with rung/srs: mastery is counted evidence, so
    // dropping them from the overlay would reset every learner's bar on reload and hand
    // back four fresh passes a day on every device. The touched-only rule still holds —
    // an untouched item has neither.
    const touched = (it?.rung ?? 0) > 0 || !!it?.passes;
    if (!touched) continue;
    const slim = { rung: it.rung ?? 0, srs: it.srs };
    // Only when present — an item with no passes must not carry two undefined keys
    // into the blob (noise in every payload, and it changes the persisted shape for
    // every learner who has never practised).
    if (it.passes) slim.passes = it.passes;
    if (it.passLog) slim.passLog = it.passLog;
    if (it.seeded != null) slim.seeded = it.seeded;
    out[id] = slim;
  }
  return out;
}

// Pull just the synced slice out of a full store snapshot. Items are slimmed to the
// progress overlay so the cloud blob stays tiny and can't drift into the localStorage
// quota problem either. hasMeaningfulProgress still works (it keys on rung > 0, which
// is exactly what survives the slim).
export function extractProgress(state = {}) {
  const out = {};
  for (const k of SYNC_KEYS) if (state[k] !== undefined) out[k] = state[k];
  if (out.items) out.items = slimItems(out.items);
  return out;
}

// Does this blob represent a learner who has actually done something? A brand-new
// device (seeded items at rung 0, no streak/stats) has NO meaningful progress, so
// signing in there must PULL the cloud rather than push an empty store over it.
export function hasMeaningfulProgress(blob = {}) {
  const items = blob.items ?? {};
  for (const id in items) {
    if ((items[id]?.rung ?? 0) > 0) return true;
  }
  // The store's streak shape is { current, longest, ... }. This used to read
  // `blob.streak?.count` — a field that never existed — so a streak alone never
  // counted as progress and the guard was weaker than it looked. Kept `count` as a
  // fallback only for paranoia; `current` is the real field.
  if ((blob.streak?.current ?? blob.streak?.count ?? 0) > 0) return true;
  const stats = blob.stats ?? {};
  for (const k in stats) {
    if (Number(stats[k]) > 0) return true;
  }
  return false;
}

// The core decision. `local` / `cloud` are { updatedAt:number|null, blob:object|null }.
// `cloud` is null when no row exists yet. Returns "push" | "pull".
//
// The ONE invariant that matters: real progress is never overwritten by an empty
// state, in EITHER direction, no matter the timestamps. Timestamps only break ties
// between two states that both have progress (or are both empty). A "newer" empty
// blob — e.g. one an earlier torn/hot-reloaded session pushed up — must never win
// over a device that actually has the learner's data. (That asymmetry is exactly
// how a real profile got wiped; see fix/sync-never-overwrite-real-progress.)
// Was this empty local state RESET ON PURPOSE, after the cloud row was written?
// That is the one case where an empty local legitimately beats a cloud that holds
// progress — and it is what separates "the learner tapped Reset everything" from
// the torn/fresh/hot-reloaded empty state the guards above exist to reject.
//
// The `>` against the cloud's own timestamp is what keeps this safe: a STALE reset
// (one from before the cloud was last written) loses, so an old receipt sitting in
// a persisted blob can never resurrect itself and wipe newer work. Only a reset
// that happened after the last cloud write wins.
export function isDeliberateReset(local, cloud) {
  const resetAt = Number(local?.blob?.resetAt) || 0;
  return resetAt > 0 && resetAt > (Number(cloud?.updatedAt) || 0);
}

export function chooseSource(local, cloud) {
  if (!cloud || cloud.blob == null) return "push"; // first login: migrate up
  const localHas = hasMeaningfulProgress(local?.blob);
  const cloudHas = hasMeaningfulProgress(cloud?.blob);
  // An intentional reset is a real edit that happens to be empty. Without this the
  // rule below sends it straight back down: reset, reopen, progress returns — and
  // no amount of waiting helps, because the reset was never the newer state as far
  // as these guards could tell.
  if (!localHas && cloudHas && isDeliberateReset(local, cloud)) return "push";
  if (!localHas && cloudHas) return "pull"; // fresh/empty device must not overwrite real cloud
  if (localHas && !cloudHas) return "push"; // real device must not be overwritten by empty cloud
  const localAt = Number(local?.updatedAt) || 0;
  const cloudAt = Number(cloud?.updatedAt) || 0;
  return cloudAt > localAt ? "pull" : "push";
}

// --- upload plumbing ----------------------------------------------------------
// Also pure: cloudSync.js hands these a Supabase call and a run function. Kept here
// so the two failure modes they exist for are unit-tested without a network.

// One upload attempt, normalised to { ok, error }. Never throws. The supabase-js
// client in use returns network failures as `{ error, status: 0 }` rather than
// throwing (postgrest-js 2.108), so in practice this is the returned-error path —
// the catch is a safety net, because the old path sent any throw to
// `.catch(() => {})`, which would have left the badge on "Syncing…" for good.
export async function attemptUpload(send) {
  try {
    const res = await send();
    const err = res?.error;
    if (err) return { ok: false, error: describeError(err), code: err?.code ?? null, data: null };
    return { ok: true, error: null, code: null, data: res?.data ?? null };
  } catch (e) {
    return { ok: false, error: describeError(e), code: e?.code ?? null, data: null };
  }
}

// Postgres "unique violation": an insert found a row already there — another device
// created this learner's row first. The upload re-reads it and merges instead.
export const ROW_EXISTS = "23505";

// --- an upload never lowers progress either -------------------------------
//
// The pull side merges (mergeItemProgress). Until 2026-12-14 the PUSH side still
// wrote this device's whole blob, so a device that had not pulled lately could put
// older rungs, schedules and mastery evidence back over another device's newer ones.
// cloudSync.js now folds the cloud row in before every write and writes only if the
// row has not changed since it was read. These are that path's pure parts.

// Items the cloud carries that this device's deck does not have at all — units a
// newer build shipped, on a device still running an older cached build. Without them
// an old build's upload would delete that progress from the cloud; with them it is
// carried through untouched. `deck` is this device's full item map (content items,
// touched or not), so "missing" means "this build has never heard of it", never
// "untouched here".
export function cloudOnlyItems(cloudItems = {}, deck = {}) {
  const out = {};
  for (const id in cloudItems ?? {}) if (!(id in (deck ?? {}))) out[id] = cloudItems[id];
  return out;
}

// Items whose last review is AFTER `t` — progress another device made after this
// device's reset. A reset clears what came before it, never what came after: a reset
// that sat unsent (offline, app closed) must not wipe days of later work from the other
// device when it finally goes up. Compares the other device's review time with this
// device's reset time — two device clocks, so a large skew between them blurs the line;
// it cannot be closer than that without a server-stamped reset.
export function itemsReviewedAfter(items = {}, t = 0) {
  const out = {};
  for (const id in items ?? {}) if (reviewedAt(items[id]?.srs) > t) out[id] = items[id];
  return out;
}

// The blob that actually goes up: this device's progress plus the cloud-only items.
// This device's own items always win the key — they were just merged with the cloud.
export function withCloudOnly(blob, extras) {
  if (!extras || Object.keys(extras).length === 0) return blob;
  return { ...blob, items: { ...extras, ...(blob?.items ?? {}) } };
}

// A readable line for the badge and the toast — never "[object Object]".
function describeError(e) {
  if (e == null) return "unknown error";
  if (typeof e === "string") return e;
  if (e.message) return String(e.message);
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}

// Runs uploads one at a time. A request made while one is in flight is neither
// dropped nor run beside it — two upserts racing can land the OLDER blob last,
// which is a silent rollback. It queues ONE follow-up run instead (any number of
// requests during a flight collapse into it), and that run reads the newest state
// when it starts. A `run` that throws does not wedge the queue.
export function createUploadQueue(run) {
  let running = null;
  let again = false;
  function request() {
    if (running) {
      again = true;
      return running;
    }
    running = (async () => {
      try {
        do {
          again = false;
          try {
            await run();
          } catch {
            /* run reports its own failures; the queue must keep working */
          }
        } while (again);
      } finally {
        running = null;
      }
    })();
    return running;
  }
  return { request, busy: () => running !== null };
}

// Do two progress blobs hold the same thing? Compared by CONTENT, not by text:
// Postgres stores the blob as jsonb, which reorders object keys, so the copy that
// comes back from the server never string-matches the one that was sent. Used to
// tell "the cloud is exactly what this device last sent or received" (nothing new
// from anywhere else) from "another device changed it".
export function sameProgress(a, b) {
  return canonicalJSON(asSent(a)) === canonicalJSON(asSent(b));
}

// The blob as it travels: Dates (FSRS `due`, `last_review`) become ISO strings,
// undefined disappears. A local blob still holds Date objects; the cloud copy never
// does — comparing them raw would call every device "different".
function asSent(v) {
  return v == null ? null : JSON.parse(JSON.stringify(v));
}

function canonicalJSON(v) {
  if (Array.isArray(v)) return `[${v.map(canonicalJSON).join(",")}]`;
  if (v && typeof v === "object") {
    const keys = Object.keys(v)
      .filter((k) => v[k] !== undefined)
      .sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${canonicalJSON(v[k])}`).join(",")}}`;
  }
  return JSON.stringify(v ?? null);
}

// --- a pull never lowers progress ------------------------------------------
//
// Alex lost real progress to sync. Whole-blob last-write-wins meant ONE stale copy
// — an old phone, an old tab — could replace every item with older values. This is
// the per-item rule a pull now applies instead: the cloud copy of an item is merged
// with this device's copy, and the result is never behind either of them.
//
//   - rung + srs travel TOGETHER (one FSRS history can't be mixed with another),
//     from the copy with MORE REVIEWS behind it (srs.reps — a counter that only
//     goes up). More reviews = the copy that already contains the other's history:
//       · a real lapse on an up-to-date device has one more review, so it wins —
//         nextRung drops a rung on "again" on purpose, and that is the truth;
//       · a STALE device that re-learns a word it never pulled starts that word
//         over at 1 review, so it loses to the device that had it at rung 5 —
//         even though its review is newer. (Recency alone got this wrong.)
//     Equal reviews → the later srs.last_review; still equal → the higher rung.
//     Counting reviews also keeps device clocks mostly out of it.
//   - passes: max per kind. Passes only ever go up (recordPass), so the larger
//     count is the one that has seen more evidence.
//   - passLog: the later day; same day → the larger n (it is a daily cap, so
//     the larger n is the conservative one).
//   - seeded: max. It is migration credit that never shrinks.
//
// A deliberate reset does not come through here as a merge: hydrateFromCloud
// starts a wiped pull from a fresh seed, so the reset's own values are the only
// ones in play.
function reviewedAt(srs) {
  const t = srs?.last_review;
  if (t == null) return -Infinity;
  const ms = t instanceof Date ? t.getTime() : Date.parse(t);
  return Number.isFinite(ms) ? ms : -Infinity;
}

function reviewCount(srs) {
  const n = Number(srs?.reps);
  return Number.isFinite(n) ? n : 0;
}

function maxPasses(a, b) {
  if (!a) return b;
  if (!b) return a;
  const out = { ...a };
  for (const k in b) out[k] = Math.max(Number(a[k]) || 0, Number(b[k]) || 0);
  return out;
}

function laterPassLog(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (a.date !== b.date) return String(a.date) > String(b.date) ? a : b;
  return (Number(b.n) || 0) > (Number(a.n) || 0) ? b : a;
}

// `local` is this device's full item (content + progress); `cloud` is the slim
// overlay from the blob. Returns the full item with merged progress.
export function mergeItemProgress(local, cloud) {
  if (!cloud) return local;
  let rung = local.rung ?? 0;
  let srs = local.srs;
  const cloudRung = cloud.rung ?? rung;
  const lr = reviewCount(local.srs);
  // A cloud copy with no schedule at all (never written by slimItems) can't out-count
  // this device; it falls through to the date, then the rung.
  const cr = cloud.srs ? reviewCount(cloud.srs) : lr;
  const lt = reviewedAt(local.srs);
  const ct = cloud.srs ? reviewedAt(cloud.srs) : -Infinity;
  const cloudWins = cr !== lr ? cr > lr : ct !== lt ? ct > lt : cloudRung > rung;
  if (cloudWins) {
    rung = cloudRung;
    srs = cloud.srs ?? srs;
  }
  const next = { ...local, rung, srs };
  const passes = maxPasses(local.passes, cloud.passes);
  if (passes) next.passes = passes;
  const passLog = laterPassLog(local.passLog, cloud.passLog);
  if (passLog) next.passLog = passLog;
  const seeded = Math.max(Number(local.seeded) || 0, Number(cloud.seeded) || 0);
  if (seeded > 0 || local.seeded != null || cloud.seeded != null) next.seeded = seeded;
  return next;
}

// DEV-ONLY: an in-memory stand-in for the early-access admin calls, so a browser
// test can render and drive the admin panel (src/components/EarlyAccessAdmin.jsx)
// without a live Supabase. Loaded ONLY from the TEST_AUTH branch of
// initCloudSync (src/store/cloudSync.js), which is dead code in a production build
// — tests/smoke.spec.js "early access: the admin panel" drives it, and the build
// check greps dist/ for the marker below to prove it never ships.
//
// It mirrors the rules of supabase/early-access.sql closely enough for the UI —
// one use, turn off/on, remove/let back in — and is NOT a test of those rules.
// They are exercised against a real Postgres engine; see BUILD-CHECKLIST.
export const FAKE_ADMIN_MARKER = "__LINGUA_FAKE_ADMIN__";

export function fakeAdminInvites({ delayMs = 0 } = {}) {
  const invites = [];
  const people = [
    { user_id: "admin", username: "alex", granted_at: new Date().toISOString(), via_code: null, note: null, revoked: false, is_admin: true },
    { user_id: "old-1", username: "early_friend", granted_at: new Date().toISOString(), via_code: null, note: null, revoked: false, is_admin: false },
  ];
  let n = 0;
  const wait = () => new Promise((r) => setTimeout(r, delayMs));
  const ok = (data) => ({ ok: true, data });
  return {
    overview: async () => (await wait(), ok({ invites: invites.map((i) => ({ ...i })), people: people.map((p) => ({ ...p })) })),
    create: async (note, email) => {
      await wait();
      const code = `TEST${String(2222 + n++).replace(/[01]/g, "9")}`;
      invites.unshift({ code, note: note ?? "", email: email ? email.toLowerCase() : null, created_at: new Date().toISOString(), disabled: false, used_at: null, used_by_name: null });
      return ok(code);
    },
    setInvite: async (code, on) => {
      await wait();
      const i = invites.find((x) => x.code === code && !x.used_at);
      if (i) i.disabled = !on;
      return ok(!!i);
    },
    setAccess: async (userId, on) => {
      await wait();
      const p = people.find((x) => x.user_id === userId);
      if (p) p.revoked = !on;
      return ok(!!p);
    },
  };
}

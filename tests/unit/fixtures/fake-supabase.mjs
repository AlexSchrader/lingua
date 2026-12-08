// Stand-in for src/lib/supabase.js under node. Every call goes to whatever fake the
// running test installed on globalThis.__fakeSupabase, so each scenario gets its own.
export const supabase = new Proxy({}, { get: (_, key) => globalThis.__fakeSupabase[key] });
export const isCloudConfigured = true;

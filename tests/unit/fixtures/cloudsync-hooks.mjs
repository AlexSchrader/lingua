// Module hooks for tests/unit/cloud-sync-wiring.test.mjs ONLY. cloudSync.js reaches
// Supabase through src/lib/supabase.js, which reads Vite's import.meta.env and so
// cannot load under node. These hooks swap that module (and the dev-only test-auth
// seed, which reads import.meta.env too) for in-memory fakes. Nothing else changes:
// the real store, the real sync rules, the real cloudSync wiring all run.
export async function resolve(specifier, context, next) {
  if (specifier.endsWith("/lib/supabase.js"))
    return { url: new URL("./fake-supabase.mjs", import.meta.url).href, shortCircuit: true };
  if (specifier.endsWith("/store/testAuth.js") || specifier === "./testAuth.js")
    return { url: new URL("./fake-testauth.mjs", import.meta.url).href, shortCircuit: true };
  return next(specifier, context);
}

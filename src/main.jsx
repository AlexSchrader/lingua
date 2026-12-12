import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import { setActiveTheme, resolveTheme, C } from "./theme.js";
import { useStore } from "./store/useStore.js";
import { STUDYBOT } from "./studybot/flag.js";
import { captureInviteFromUrl } from "./lib/access.js";

// Opened from an invite link (…/?invite=ABCD-2345)? Keep the code for sign-up and
// take it out of the address bar before anything renders. See src/lib/access.js.
captureInviteFromUrl();

// StudyBot (Doodle's study window) — TEST BUILDS ONLY. In a normal build STUDYBOT
// is the literal `false`, this branch is dropped and ./studybot/hook.js is never
// emitted (scripts/check-no-studybot.mjs checks dist/). The import is async, so it
// installs just after the first render; events before that are not recorded.
if (STUDYBOT) {
  import("./studybot/hook.js").then((m) => m.install());
}

// Apply the saved theme BEFORE first render to avoid a light-mode flash. Reads
// the persisted preference straight from localStorage (the store hasn't rehydrated
// yet at this point); App keeps it in sync live thereafter.
try {
  const settings = JSON.parse(localStorage.getItem("lingua-v1"))?.state?.settings ?? {};
  const pref = settings.theme ?? "system";
  const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  setActiveTheme(resolveTheme(pref, systemDark));
  document.documentElement.style.colorScheme = resolveTheme(pref, systemDark);
  document.body.style.background = C.washi;
  const scale = { small: 0.85, default: 1.05, large: 1.2 }[settings.textSize ?? "default"] ?? 1.05;
  document.documentElement.style.setProperty("--app-zoom", String(scale));
  document.documentElement.style.zoom = String(scale);
} catch {
  /* first run / no storage — defaults to light, scale 1 */
}

// Keep the PWA fresh. The default register-only script never checked for new
// deploys, so a cached build stuck until a manual hard-refresh (the stale
// Ladder/audio bug). Here we check for a new service worker on load and reload
// ONCE when it takes control — but only if the page was already controlled (a
// real update), never on first install or in test runs.
// Not in a StudyBot build: it is served as plain static files on a fake origin
// inside a sandboxed window, where a service worker has nothing to update.
if (import.meta.env.PROD && !STUDYBOT && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker
      // updateViaCache:"none" → always fetch sw.js fresh (never from the HTTP
      // cache) when checking for updates, so a cached SW script can't hide a new
      // deploy. This was the recurring "I don't see the changes" cause.
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then((reg) => reg.update())
      .catch(() => {});
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing || !hadController) return; // skip first-install claim
      refreshing = true;
      window.location.reload();
    });
  });
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>
);

// Cloud progress sync (Supabase) — dynamically imported so the SDK stays out of
// the initial render path. No-ops entirely when Supabase env isn't configured.
//
// ⚠️ THE WATCHDOG IS NOT OPTIONAL. `auth.ready` is set ONLY inside cloudSync.js,
// and App.jsx returns <Splash /> until it flips. So a swallowed failure here used to
// mean the splash screen FOREVER, silently: `.catch(() => {})` ate the error, nothing
// logged, no nav, no login, no way forward. Reproduced 2026-09-27 on a keyed build by
// aborting the cloudSync chunk request (a stale service worker or an offline first
// load does the same thing): after 12s the page held one wordless element and zero
// page errors. Falling through to the app un-synced is strictly better than a dead
// end -- local progress still works, and a later load can sync.
const authFellThrough = () => {
  const { auth, setAuth } = useStore.getState();
  if (!auth?.ready) setAuth({ configured: false, ready: true });
};

// Fires whether the import rejects, initCloudSync throws, or it resolves but
// onAuthStateChange never calls back (the case a catch block cannot see).
const authWatchdog = setTimeout(authFellThrough, 8000);

import("./store/cloudSync.js")
  .then(({ initCloudSync }) => initCloudSync())
  .catch((err) => {
    console.warn("cloudSync failed to load; continuing without cloud sync", err);
    authFellThrough();
  })
  .finally(() => {
    // initCloudSync resolving does NOT mean auth resolved, so the watchdog stands
    // until `ready` is actually true.
    if (useStore.getState().auth?.ready) clearTimeout(authWatchdog);
  });

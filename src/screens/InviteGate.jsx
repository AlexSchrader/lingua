import { useState } from "react";
import { useStore } from "../store/useStore.js";
import { formatCode, normalizeCode, CODE_LENGTH } from "../lib/access.js";
import { C, F } from "../theme.js";

// EARLY ACCESS — what a signed-in account without an invite sees (App.jsx gate).
// Two states:
//   denied — the server said this account has no access: ask for a code.
//   error  — we could not ask (offline, server trouble) and this device has never
//            seen the account let in: say so plainly and offer a retry, rather than
//            implying the learner did something wrong.
// Always a way out: log out is on screen in both states, so this is never a dead end.
export default function InviteGate() {
  const auth = useStore((s) => s.auth);
  const redeemInvite = useStore((s) => s.redeemInvite);
  const retryAccess = useStore((s) => s.retryAccess);
  const signOut = useStore((s) => s.signOut);

  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [retried, setRetried] = useState(false);

  const offline = auth.access === "error";
  // A code from an invite link that did not work is reported once, here.
  const shownError = error ?? auth.inviteError;

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    if (normalizeCode(code).length !== CODE_LENGTH) return setError("Invite codes are 8 letters and numbers, like ABCD-2345.");
    setBusy(true);
    setError(null);
    const res = await redeemInvite(code);
    setBusy(false);
    if (res?.error) setError(res.error);
    // success → checkAccess flips auth.access to "granted" and the gate moves on.
  }

  async function retry() {
    if (busy) return;
    setBusy(true);
    await retryAccess();
    setBusy(false);
    setRetried(true); // if this screen is still up, the retry failed too — say so
  }

  return (
    <div
      style={{
        minHeight: "calc(100dvh / var(--app-zoom, 1))",
        background: C.washi,
        color: C.ink,
        fontFamily: F.body,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
      }}
    >
      <div style={{ width: "100%", maxWidth: 360, display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ textAlign: "center" }}>
          <img src="/mascot/lingua-wave.png" alt="" aria-hidden style={{ width: 96, height: "auto", margin: "0 auto 8px" }} />
          <div style={{ fontFamily: F.disp, fontSize: 24, fontWeight: 700 }}>
            {offline ? "Can't check right now" : "Lingua is invite-only"}
          </div>
          <div style={{ fontSize: 13, color: C.inkSoft, marginTop: 4, lineHeight: 1.4 }}>
            {offline
              ? "We couldn't reach the server to check your account. You may be offline."
              : "We're starting small. Enter the code from your invite to get in."}
          </div>
        </div>

        {offline && retried && !busy && (
          <div role="alert" style={{ fontSize: 13, color: C.shu, fontWeight: 600, textAlign: "center" }}>
            Still can't reach the server. Check your connection, then try again.
          </div>
        )}
        {offline ? (
          <button type="button" onClick={retry} disabled={busy} style={primary(busy)}>
            {busy ? "…" : "Try again"}
          </button>
        ) : (
          <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <label style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: C.inkSoft }}>Invite code</span>
              <input
                value={code}
                onChange={(e) => setCode(formatCode(e.target.value).slice(0, CODE_LENGTH + 1))}
                placeholder="ABCD-2345"
                autoComplete="one-time-code"
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                autoFocus
                style={{
                  padding: "13px 14px",
                  borderRadius: 12,
                  border: `1.5px solid ${C.line}`,
                  background: C.surface,
                  color: C.ink,
                  fontSize: 20,
                  letterSpacing: 2,
                  textAlign: "center",
                  fontFamily: F.mono,
                  outline: "none",
                }}
              />
            </label>
            {shownError && <div role="alert" style={{ fontSize: 13, color: C.shu, fontWeight: 600 }}>{shownError}</div>}
            <button type="submit" disabled={busy} style={primary(busy)}>
              {busy ? "…" : "Unlock"}
            </button>
          </form>
        )}

        <div style={{ textAlign: "center", fontSize: 13, color: C.inkSoft, display: "flex", flexDirection: "column", gap: 6 }}>
          {!offline && <span>No code? Ask the person who told you about Lingua.</span>}
          <span>
            Signed in as {auth.user?.username ?? auth.user?.email ?? "you"} ·{" "}
            <button style={linkStyle} onClick={() => signOut()}>Log out</button>
          </span>
        </div>
      </div>
    </div>
  );
}

const primary = (busy) => ({
  marginTop: 2,
  padding: 15,
  borderRadius: 14,
  border: "none",
  background: busy ? C.lockedBg : C.ai,
  color: busy ? C.locked : "#fff",
  fontSize: 16,
  fontWeight: 700,
  fontFamily: F.body,
  cursor: busy ? "default" : "pointer",
});

const linkStyle = {
  border: "none",
  background: "transparent",
  color: C.ai,
  fontWeight: 700,
  fontSize: 13,
  fontFamily: "inherit",
  cursor: "pointer",
  padding: 0,
};

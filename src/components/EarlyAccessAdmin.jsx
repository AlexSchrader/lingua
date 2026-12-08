import { useCallback, useEffect, useRef, useState } from "react";
import { Copy, Share2, Ticket, UserCheck, UserX, Lock } from "lucide-react";
import { useStore } from "../store/useStore.js";
import { formatCode, inviteLink } from "../lib/access.js";
import { C, F } from "../theme.js";

// EARLY ACCESS — the admin's controls (Settings, shown only when auth.isAdmin).
// Alex does not code, so everything the invite gate needs day to day is here:
//   1. make a code for one person (optionally locked to their email), and copy or
//      share its link
//   2. see every code: waiting, used (by whom, when), or turned off — and turn one
//      off or back on
//   3. switch a person's access off — and back on
// Every action that ends something asks once ("Sure? …") and can be undone.
// The database refuses every one of these calls for a non-admin
// (supabase/early-access.sql); hiding this panel is convenience, not the lock.
export default function EarlyAccessAdmin() {
  const admin = useStore((s) => s.adminInvites);
  const [data, setData] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const [note, setNote] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [fresh, setFresh] = useState(null); // the code just made
  const [copied, setCopied] = useState(null); // which code's link is on the clipboard
  const [copyFailed, setCopyFailed] = useState(false);
  const [armed, setArmed] = useState(null); // the one "Sure? …" button showing
  const disarm = useRef(null);

  const load = useCallback(async () => {
    if (!admin) return;
    const res = await admin.overview();
    if (res.error) setLoadError(plain(res.error));
    else {
      setLoadError(null);
      setData(res.data);
    }
  }, [admin]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => () => clearTimeout(disarm.current), []);

  if (!admin) return null;

  const origin = typeof window !== "undefined" ? window.location.origin : "";

  // A "Sure?" button quietly goes back to normal after a few seconds untouched.
  function arm(key) {
    clearTimeout(disarm.current);
    setArmed(key);
    disarm.current = setTimeout(() => setArmed(null), 4000);
  }

  async function act(run) {
    clearTimeout(disarm.current);
    setArmed(null);
    setActionError(null);
    setBusy(true);
    const res = await run();
    setBusy(false);
    if (res?.error) setActionError(plain(res.error));
    await load();
    return res;
  }

  async function make() {
    if (busy) return;
    if (!note.trim()) return setActionError("Add who it's for, so you can tell your invites apart later.");
    setCopied(null);
    const res = await act(() => admin.create(note.trim(), email.trim()));
    if (res?.error) return;
    setFresh({ code: res.data, note: note.trim(), email: email.trim() });
    setNote("");
    setEmail("");
  }

  async function copy(code) {
    setCopyFailed(false);
    try {
      await navigator.clipboard.writeText(inviteLink(origin, code));
      setCopied(code);
    } catch {
      setCopied(null);
      setCopyFailed(true);
    }
  }

  async function share(code) {
    try {
      await navigator.share({ title: "Lingua invite", text: `Your Lingua invite code: ${formatCode(code)}`, url: inviteLink(origin, code) });
    } catch {
      /* cancelled, or no share sheet — the copy button covers it */
    }
  }

  const invites = data?.invites ?? [];
  const people = data?.people ?? [];
  const loading = !data && !loadError;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div style={{ fontSize: 13, color: C.inkSoft, lineHeight: 1.45 }}>
        Each code works <b>once</b>, for whoever uses it first — so a forwarded link lets in whoever
        opens it first. Add their email to lock it: then only an account with that email can use it.
      </div>

      {/* 1 — make a code */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Who's it for? (e.g. Sam)"
          aria-label="Who's the invite for"
          maxLength={80}
          style={inputStyle}
        />
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          placeholder="Their email (optional — locks the code to them)"
          aria-label="Their email, optional"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={200}
          style={inputStyle}
        />
        <button onClick={make} disabled={busy} style={btn(true, busy)}>
          <Ticket size={16} /> Make invite
        </button>
      </div>

      {actionError && <div role="alert" style={errStyle}>{actionError}</div>}

      {fresh && (
        <div data-testid="fresh-invite" style={{ border: `1.5px solid ${C.ai}`, borderRadius: 14, padding: 14, display: "flex", flexDirection: "column", gap: 10, alignItems: "center" }}>
          <div style={{ fontSize: 12, color: C.inkSoft, textAlign: "center" }}>
            Invite for {fresh.note}
            {fresh.email ? ` · only works for ${fresh.email}` : ""}
          </div>
          <div style={{ fontFamily: F.mono, fontSize: 26, fontWeight: 700, letterSpacing: 3 }}>{formatCode(fresh.code)}</div>
          <div style={{ display: "flex", gap: 8, width: "100%" }}>
            <button onClick={() => copy(fresh.code)} style={{ ...btn(false), flex: 1 }}>
              <Copy size={16} /> {copied === fresh.code ? "Link copied" : "Copy link"}
            </button>
            {typeof navigator !== "undefined" && navigator.share && (
              <button onClick={() => share(fresh.code)} style={{ ...btn(false), flex: 1 }}>
                <Share2 size={16} /> Share
              </button>
            )}
          </div>
          <div style={{ fontSize: 12, color: C.inkSoft, textAlign: "center" }}>
            The link opens sign-up with the code filled in.
          </div>
        </div>
      )}

      {copyFailed && (
        <div role="alert" style={errStyle}>Couldn't copy on this device. Press and hold the code to copy it instead.</div>
      )}
      {loadError && <div role="alert" style={errStyle}>Couldn't load your invites. {loadError}</div>}

      {/* 2 — every code */}
      <ListTitle>{loading ? "Invites" : `Invites (${invites.length})`}</ListTitle>
      {loading ? (
        <Empty>Loading…</Empty>
      ) : invites.length === 0 ? (
        <Empty>No invites yet.</Empty>
      ) : (
        invites.map((i) => {
          const waiting = !i.used_at && !i.disabled;
          return (
            <div key={i.code} style={rowStyle}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: F.mono, fontSize: 14, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                  {formatCode(i.code)}
                  {i.email && <Lock size={12} color={C.inkSoft} aria-label={`Locked to ${i.email}`} />}
                </div>
                <div style={{ fontSize: 12, color: C.inkSoft, overflowWrap: "anywhere" }}>
                  {i.note || "No name"}
                  {i.email ? ` (${i.email})` : ""} ·{" "}
                  {i.disabled
                    ? "Turned off"
                    : i.used_at
                      ? `Used by ${i.used_by_name ?? "someone"} · ${day(i.used_at)}`
                      : copied === i.code
                        ? "Link copied"
                        : "Waiting"}
                </div>
              </div>
              {waiting && (
                <>
                  <button onClick={() => copy(i.code)} aria-label={`Copy link for ${i.note || formatCode(i.code)}`} style={iconBtn}>
                    <Copy size={16} />
                  </button>
                  {armed === `off:${i.code}` ? (
                    <button disabled={busy} onClick={() => act(() => admin.setInvite(i.code, false))} style={dangerBtn}>Sure? Turn off</button>
                  ) : (
                    <button onClick={() => arm(`off:${i.code}`)} style={smallBtn}>Turn off</button>
                  )}
                </>
              )}
              {i.disabled && !i.used_at && (
                <button disabled={busy} onClick={() => act(() => admin.setInvite(i.code, true))} style={smallBtn}>Turn back on</button>
              )}
            </div>
          );
        })
      )}

      {/* 3 — every person */}
      <ListTitle>{loading ? "People with access" : `People with access (${people.filter((p) => !p.revoked).length})`}</ListTitle>
      {loading ? (
        <Empty>Loading…</Empty>
      ) : people.length === 0 ? (
        <Empty>Nobody yet.</Empty>
      ) : (
        people.map((p) => (
          <div key={p.user_id} style={rowStyle}>
            {p.revoked ? <UserX size={16} color={C.inkSoft} /> : <UserCheck size={16} color={C.matcha} />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: p.revoked ? C.inkSoft : C.ink }}>
                {p.username ?? "(no username)"}
                {p.is_admin ? " · you" : ""}
              </div>
              <div style={{ fontSize: 12, color: C.inkSoft }}>
                {p.revoked ? "Access off · " : ""}
                {p.via_code ? `Invite${p.note ? ` for ${p.note}` : ""} · ${day(p.granted_at)}` : "Had an account before invites"}
              </div>
            </div>
            {!p.is_admin &&
              (p.revoked ? (
                <button disabled={busy} onClick={() => act(() => admin.setAccess(p.user_id, true))} style={smallBtn}>Let back in</button>
              ) : armed === `rm:${p.user_id}` ? (
                <button disabled={busy} onClick={() => act(() => admin.setAccess(p.user_id, false))} style={dangerBtn}>Sure? Remove</button>
              ) : (
                <button onClick={() => arm(`rm:${p.user_id}`)} style={smallBtn}>Remove</button>
              ))}
          </div>
        ))
      )}
    </div>
  );
}

// Server and network errors, in words for someone who does not code.
function plain(msg) {
  const m = String(msg ?? "");
  if (/timeout|fetch|network/i.test(m)) return "Couldn't reach the server — check your connection and try again.";
  if (/not allowed/i.test(m)) return "This account isn't the admin.";
  if (/email/i.test(m)) return "That email doesn't look right.";
  return "Something went wrong. Try again in a moment.";
}

const day = (iso) => {
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
  } catch {
    return "";
  }
};

function ListTitle({ children }) {
  return <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginTop: 4 }}>{children}</div>;
}

function Empty({ children }) {
  return <div style={{ fontSize: 13, color: C.inkSoft }}>{children}</div>;
}

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 12px",
  borderRadius: 12,
  border: `1.5px solid ${C.line}`,
  background: C.surface,
  color: C.ink,
  fontSize: 16, // 16px or iOS Safari zooms the page on focus
  fontFamily: F.body,
};

const errStyle = { fontSize: 13, color: C.shu, fontWeight: 600, lineHeight: 1.4 };

const rowStyle = { display: "flex", alignItems: "center", gap: 8, padding: "8px 0", borderTop: `1px solid ${C.line}` };

const btn = (primary, busy = false) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 6,
  minHeight: 44,
  padding: "10px 12px",
  borderRadius: 12,
  border: primary ? "none" : `1.5px solid ${C.line}`,
  background: primary ? (busy ? C.lockedBg : C.ai) : C.surface,
  color: primary ? (busy ? C.locked : "#fff") : C.ink,
  fontSize: 15,
  fontWeight: 700,
  fontFamily: F.body,
  cursor: busy ? "default" : "pointer",
  whiteSpace: "nowrap",
});

const smallBtn = {
  minHeight: 40,
  padding: "8px 12px",
  borderRadius: 10,
  border: `1.5px solid ${C.line}`,
  background: C.surface,
  color: C.inkSoft,
  fontSize: 13,
  fontWeight: 700,
  fontFamily: F.body,
  cursor: "pointer",
  whiteSpace: "nowrap",
};

const dangerBtn = { ...smallBtn, color: C.shu, borderColor: C.shu };

const iconBtn = { ...smallBtn, minWidth: 40, padding: 8, display: "flex", alignItems: "center", justifyContent: "center" };

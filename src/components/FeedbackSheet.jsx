import { useEffect, useId, useRef, useState } from "react";
import { useStore, activeLangId } from "../store/useStore.js";
import { cleanContext, cleanMessage, describeContext, MAX_MESSAGE } from "../lib/feedback.js";
import { VERSION } from "../version.js";
import { C, F } from "../theme.js";

// FEEDBACK — the sheet a learner writes in. Opened from Settings ("Send feedback")
// or from the flag on any lesson/review card (PhaseShell), which passes the card.
// One box, one button. The context line says, in words, exactly what is attached.
// Nothing loses what was typed: a failed send keeps the text and says why, and a
// stray tap outside or Escape only closes an EMPTY sheet.
export function feedbackAvailable(auth) {
  return !!(auth?.configured && auth?.user && auth?.access === "granted");
}

export default function FeedbackSheet({ context, onClose, prompt, placeholder }) {
  const sendFeedback = useStore((s) => s.sendFeedback);
  const lang = activeLangId(useStore((s) => s.profile));
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(false);
  const box = useRef(null);
  const sheet = useRef(null);
  const closeBtn = useRef(null);
  // The latest onClose / text, read by the mount-only key handler. The parent
  // passes a fresh onClose on every render; depending on it re-ran the focus call
  // and popped the phone keyboard back up after the learner had put it away.
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  const textRef = useRef(text);
  textRef.current = text;

  const ctx = cleanContext({ lang, version: VERSION, ...context });
  const titleId = useId();

  // A stray tap on the dim area (often just "put the keyboard away") or Escape
  // closes the sheet only when nothing has been written. With words in the box,
  // only Cancel closes it — what someone typed is never thrown away by accident.
  const softClose = () => {
    if (!textRef.current.trim()) closeRef.current();
  };

  useEffect(() => {
    const returnTo = document.activeElement;
    box.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") return softClose();
      if (e.key !== "Tab" || !sheet.current) return;
      // Keep Tab inside the sheet; the card behind it is inert while it's open.
      const f = sheet.current.querySelectorAll("button:not([disabled]), textarea");
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!sheet.current.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (returnTo && typeof returnTo.focus === "function" && document.contains(returnTo)) returnTo.focus();
    };
  }, []);

  useEffect(() => {
    if (sent) closeBtn.current?.focus();
  }, [sent]);

  const empty = !cleanMessage(text);

  async function send() {
    if (busy || empty) return;
    setBusy(true);
    setError(null);
    const res = await sendFeedback(cleanMessage(text), ctx);
    setBusy(false);
    if (res?.error) return setError(res.error);
    setSent(true);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      data-testid="feedback-sheet"
      onClick={(e) => e.target === e.currentTarget && softClose()}
      style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "flex-end", justifyContent: "center" }}
    >
      <div
        ref={sheet}
        style={{
          width: "100%",
          maxWidth: 600,
          background: C.surface,
          color: C.ink,
          fontFamily: F.body,
          borderRadius: "18px 18px 0 0",
          padding: 16,
          paddingBottom: "calc(16px + env(safe-area-inset-bottom))",
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        {sent ? (
          <div role="status" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div id={titleId} style={{ fontFamily: F.disp, fontSize: 20, fontWeight: 700 }}>Sent — thank you</div>
            <div style={{ fontSize: 14, color: C.inkSoft, lineHeight: 1.45 }}>Alex reads every one.</div>
            <button ref={closeBtn} onClick={onClose} style={primary(false)}>Close</button>
          </div>
        ) : (
          <>
            <div id={titleId} style={{ fontFamily: F.disp, fontSize: 20, fontWeight: 700 }}>{prompt ?? "Send feedback"}</div>
            <textarea
              ref={box}
              value={text}
              onChange={(e) => setText(e.target.value.slice(0, MAX_MESSAGE))}
              placeholder={placeholder ?? "What happened, or what would make it better?"}
              aria-label="Your feedback"
              rows={4}
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: 12,
                borderRadius: 12,
                border: `1.5px solid ${C.line}`,
                background: C.washi,
                color: C.ink,
                fontSize: 16,
                fontFamily: F.body,
                lineHeight: 1.4,
                resize: "vertical",
              }}
            />
            <div style={{ fontSize: 12, color: C.inkSoft, lineHeight: 1.4 }}>{describeContext(ctx)}</div>
            {error && <div role="alert" style={{ fontSize: 13, color: C.shu, fontWeight: 600, lineHeight: 1.4 }}>{error}</div>}
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={onClose} style={{ ...secondary, flex: 1 }}>Cancel</button>
              <button onClick={send} disabled={busy || empty} style={{ ...primary(busy || empty), flex: 2 }}>{busy ? "Sending…" : "Send"}</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const primary = (busy) => ({
  minHeight: 48,
  padding: 12,
  borderRadius: 14,
  border: "none",
  background: busy ? C.lockedBg : C.ai,
  color: busy ? C.locked : "#fff",
  fontSize: 16,
  fontWeight: 700,
  fontFamily: F.body,
  cursor: busy ? "default" : "pointer",
});

const secondary = {
  minHeight: 48,
  padding: 12,
  borderRadius: 14,
  border: `1.5px solid ${C.line}`,
  background: C.surface,
  color: C.inkSoft,
  fontSize: 16,
  fontWeight: 700,
  fontFamily: F.body,
  cursor: "pointer",
};

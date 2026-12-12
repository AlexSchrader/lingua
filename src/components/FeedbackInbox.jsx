import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { useStore } from "../store/useStore.js";
import { C } from "../theme.js";

// FEEDBACK — the admin's inbox (Settings, admin only). Open messages first, newest
// first; tick one off when it's dealt with, untick if that was a mis-tap (the row
// stays put until the next visit; then dealt-with rows fold behind one button). The
// Telegram ping (api/feedback-notify.js) is the nudge; this is the full list,
// including anything that arrived before Telegram was set up.
export default function FeedbackInbox() {
  const admin = useStore((s) => s.adminFeedback);
  const [rows, setRows] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [saveError, setSaveError] = useState(null);
  const [showDone, setShowDone] = useState(false);

  const load = useCallback(async () => {
    if (!admin) return;
    setLoadError(false);
    const res = await admin.list();
    if (res.error) setLoadError(true);
    else setRows(res.data ?? []);
  }, [admin]);

  useEffect(() => {
    load();
  }, [load]);

  if (!admin) return null;

  // Ticks change the row IN PLACE (no reload, no re-sort), so a mis-tap is undone
  // where it happened. Done rows fold away on the next visit.
  async function toggle(id, done) {
    setSaveError(null);
    const res = await admin.setDone(id, done);
    if (res.error) return setSaveError("Couldn't save that tick. Check your connection and tap it again.");
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, done_at: done ? new Date().toISOString() : null, _touched: true } : r)));
  }

  if (loadError && !rows)
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" }}>
        <div role="alert" style={{ fontSize: 13, color: C.shu, fontWeight: 600 }}>Couldn't load feedback. Check your connection.</div>
        <button onClick={load} style={retryBtn}>Try again</button>
      </div>
    );
  if (!rows) return <div style={{ fontSize: 13, color: C.inkSoft }}>Loading…</div>;
  if (!rows.length) return <div style={{ fontSize: 13, color: C.inkSoft }}>No feedback yet.</div>;

  const open = rows.filter((r) => !r.done_at).length;
  // Rows ticked THIS visit stay visible (dimmed); older done rows fold away.
  const shown = rows.filter((r) => !r.done_at || r._touched || showDone);
  const folded = rows.length - shown.length;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.inkSoft, marginBottom: 4 }}>
        {open ? `${open} open` : "All dealt with"}
      </div>
      {saveError && <div role="alert" style={{ fontSize: 13, color: C.shu, fontWeight: 600 }}>{saveError}</div>}
      {shown.map((r) => {
        const c = r.context ?? {};
        const where = [
          c.lang,
          c.front && `“${c.front}”`,
          c.cardTitle,
          c.itemId,
          c.lessonId,
          c.screen && !c.lessonId ? c.screen : null,
        ]
          .filter(Boolean)
          .join(" · ");
        return (
          <div key={r.id} data-testid="feedback-row" style={{ display: "flex", gap: 10, padding: "10px 0", borderTop: `1px solid ${C.line}`, opacity: r.done_at ? 0.55 : 1 }}>
            <button
              onClick={() => toggle(r.id, !r.done_at)}
              aria-label={r.done_at ? "Mark as not dealt with" : "Mark as dealt with"}
              style={{ minWidth: 44, minHeight: 44, border: "none", background: "transparent", cursor: "pointer", padding: 0, display: "flex", alignItems: "flex-start", justifyContent: "center", color: r.done_at ? C.matcha : C.inkSoft }}
            >
              {r.done_at ? <CheckCircle2 size={22} /> : <Circle size={22} />}
            </button>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, lineHeight: 1.45, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{r.message}</div>
              <div style={{ fontSize: 12, color: C.inkSoft, marginTop: 4, overflowWrap: "anywhere" }}>
                {r.username ?? "a learner"} · {when(r.created_at)}
                {where ? ` · ${where}` : ""}
                {c.version ? ` · v${c.version}` : ""}
              </div>
            </div>
          </div>
        );
      })}
      {(folded > 0 || showDone) && (
        <button onClick={() => setShowDone((v) => !v)} style={{ ...retryBtn, alignSelf: "flex-start", marginTop: 4 }}>
          {showDone ? "Hide dealt-with" : `Show dealt-with (${folded})`}
        </button>
      )}
    </div>
  );
}

const retryBtn = {
  minHeight: 44,
  padding: "0 14px",
  borderRadius: 12,
  border: `1.5px solid ${C.line}`,
  background: C.surface,
  color: C.inkSoft,
  fontSize: 14,
  fontWeight: 700,
  cursor: "pointer",
};

const when = (iso) => {
  try {
    return new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  } catch {
    return "";
  }
};

// For the section title in Settings.
export const FEEDBACK_TITLE = "Feedback from learners";

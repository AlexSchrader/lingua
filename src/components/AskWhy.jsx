import { useRef, useState } from "react";
import { MessageCircleQuestion } from "lucide-react";
import { C, F } from "../theme.js";
import { useStore } from "../store/useStore.js";
import { askWhy, ASK_WHY_ON, QUESTION_MAX } from "../store/askWhy.js";

// "Ask why": a learner types a question about the lesson they are in, and the
// explainer (api/ask-why.js → Claude) answers with the rule and one example.
//
// SHIPS DARK: hidden unless the build sets VITE_ASK_WHY=1, and the server refuses
// unless ASK_WHY_ON=1 — every answer costs money, so Alex switches both on.
//
//   const ask = useAskWhy({ lessonId, itemId });
//   <PhaseShell aside={ask.button}> … {ask.panel ?? card}
//
// Offer the button ONLY where the answer is already on screen (a teach card, the
// why note after a miss) — never on a card that is testing the learner.
export function useAskWhy({ lessonId, itemId }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [state, setState] = useState({ phase: "idle" }); // idle | asking | answer | error
  const signedIn = useStore((s) => !!s.auth?.user);
  // Bumped on close: a reply that lands after the panel was closed is dropped,
  // so reopening never shows an old answer under an empty box.
  const asked = useRef(0);

  if (!ASK_WHY_ON || !lessonId) return { open: false, button: null, panel: null };

  const close = () => {
    asked.current += 1;
    setOpen(false);
    setQuestion("");
    setState({ phase: "idle" });
  };
  const send = async () => {
    const q = question.trim();
    if (!q || state.phase === "asking") return;
    setState({ phase: "asking" });
    const mine = ++asked.current;
    const r = await askWhy({ lessonId, itemId, question: q });
    if (mine !== asked.current) return;
    setState(r.reply ? { phase: "answer", reply: r.reply } : { phase: "error", error: r.error });
  };

  const button = (
    <button
      data-testid="ask-why"
      onClick={() => setOpen(true)}
      aria-label="Ask why"
      style={{ display: "flex", alignItems: "center", gap: 4, border: "none", background: "transparent", color: C.ai, fontSize: 13, fontWeight: 700, fontFamily: F.body, cursor: "pointer", padding: 0 }}
    >
      <MessageCircleQuestion size={18} />
      Ask why
    </button>
  );

  const panel = open ? (
    <section data-testid="ask-why-panel" aria-labelledby="ask-why-h" style={{ display: "flex", flexDirection: "column", flex: 1, gap: 12 }}>
      <h2 id="ask-why-h" style={{ margin: 0, fontSize: 15, fontWeight: 700, color: C.ink }}>Ask why</h2>
      {!signedIn ? (
        <p style={{ margin: 0, fontSize: 15, color: C.ink, lineHeight: 1.5 }}>Sign in (Settings → Account) to ask questions about a lesson.</p>
      ) : (
        <>
          <label htmlFor="ask-why-q" style={{ fontSize: 14, color: C.inkSoft }}>
            What would you like explained about this lesson?
          </label>
          <textarea
            id="ask-why-q"
            autoFocus
            value={question}
            maxLength={QUESTION_MAX}
            rows={3}
            onChange={(e) => setQuestion(e.target.value)}
            style={{ fontFamily: F.body, fontSize: 16, padding: 10, borderRadius: 10, border: `1px solid ${C.line}`, background: C.surface, color: C.ink, resize: "vertical" }}
          />
          <button
            data-testid="ask-why-send"
            onClick={send}
            disabled={!question.trim() || state.phase === "asking"}
            style={{ alignSelf: "flex-start", padding: "10px 24px", borderRadius: 12, border: "none", background: C.ai, color: "#fff", fontSize: 15, fontWeight: 700, fontFamily: F.body, cursor: "pointer", opacity: !question.trim() || state.phase === "asking" ? 0.6 : 1 }}
          >
            {state.phase === "asking" ? "Thinking…" : "Ask"}
          </button>
          <div aria-live="polite">
            {state.phase === "answer" && (
              <p data-testid="ask-why-reply" style={{ margin: 0, fontSize: 16, lineHeight: 1.5, color: C.ink, background: C.surface, border: `1px solid ${C.line}`, borderRadius: 12, padding: 14, whiteSpace: "pre-wrap" }}>
                {state.reply}
              </p>
            )}
            {state.phase === "error" && <p style={{ margin: 0, fontSize: 15, color: C.inkSoft }}>{state.error}</p>}
          </div>
        </>
      )}
      <button
        data-bot-main="1"
        onClick={close}
        style={{ marginTop: "auto", alignSelf: "center", padding: "12px 32px", borderRadius: 12, border: `1px solid ${C.line}`, background: C.surface, color: C.ink, fontSize: 16, fontWeight: 700, fontFamily: F.body, cursor: "pointer" }}
      >
        Back to the lesson
      </button>
    </section>
  ) : null;

  return { open, button: open ? null : button, panel };
}

import { useRef, useState } from "react";
import { C, F } from "../theme.js";
import { useStore } from "../store/useStore.js";
import { whyFor, lessonIdOf } from "../data/why.js";
import { useBotSurface } from "../studybot/bus.js";

// The "why" note: the rule behind a lesson (src/data/<lang>/why.js), shown right
// after the card has shown its correction for a missed answer. Calm on purpose —
// the learner just got something wrong, so this explains, it never scolds.
export function WhyNote({ lessonId, note, onDone }) {
  // StudyBot (test builds): a screen of its own, read on screen; "Got it" is its main control.
  useBotSurface(2, { screen: "why", item: null }, [lessonId]);
  return (
    <div data-testid="why-note" style={{ display: "flex", flexDirection: "column", flex: 1, gap: 16, justifyContent: "center" }}>
      <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 16, padding: 18, display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.ai, letterSpacing: 0.3 }}>Why it works this way</div>
        <div style={{ fontFamily: F.body, fontSize: 16, lineHeight: 1.5, color: C.ink }}>{note.rule}</div>
        <div style={{ borderLeft: `3px solid ${C.ai}`, paddingLeft: 12, display: "flex", flexDirection: "column", gap: 4 }}>
          <div lang={lessonId?.slice(0, 2)} style={{ fontFamily: F.jp, fontSize: 18, color: C.ink }}>{note.example.text}</div>
          <div style={{ fontSize: 14, color: C.inkSoft, lineHeight: 1.4 }}>{note.example.en}</div>
        </div>
      </div>
      <button
        data-bot-main="1"
        autoFocus
        onClick={onDone}
        style={{ alignSelf: "center", padding: "12px 32px", borderRadius: 12, border: "none", background: C.ai, color: "#fff", fontSize: 16, fontWeight: 700, fontFamily: F.body, cursor: "pointer" }}
      >
        Got it
      </button>
    </div>
  );
}

// Show a lesson's note after a miss, at most ONCE per lesson per session: a learner
// who misses three words from the same lesson needs the rule once, not three times.
//
//   const why = useWhyAfterMiss({ track: !sandbox });
//   onGraded = (grade) => { if (why.intercept(item.id, grade, advance)) return; advance(); }
//   render: why.panel ?? card
//
// intercept() returns true when it took over; `then` runs when the learner taps
// "Got it". `track` counts the showing (noteWhyShown) — off in sandbox runs, which
// must leave the learner's store untouched.
export function useWhyAfterMiss({ track = true } = {}) {
  const shown = useRef(new Set());
  const [pending, setPending] = useState(null);
  const noteWhyShown = useStore((s) => s.noteWhyShown);

  const intercept = (itemId, grade, then) => {
    if (grade !== "again") return false;
    const lessonId = lessonIdOf(itemId);
    const note = whyFor(lessonId);
    if (!note || shown.current.has(lessonId)) return false;
    shown.current.add(lessonId);
    if (track) noteWhyShown(lessonId);
    setPending({ lessonId, note, then });
    return true;
  };

  const panel = pending ? (
    <WhyNote
      key={pending.lessonId}
      lessonId={pending.lessonId}
      note={pending.note}
      onDone={() => {
        const { then } = pending;
        setPending(null);
        then();
      }}
    />
  ) : null;

  return { intercept, panel };
}

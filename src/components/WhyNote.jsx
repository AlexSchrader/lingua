import { useRef, useState } from "react";
import { C, F } from "../theme.js";
import { useStore } from "../store/useStore.js";
import { whyFor, lessonIdOf } from "../data/why.js";
import { getLesson } from "../data/index.js";
import { useBotSurface } from "../studybot/bus.js";

// A held Enter from the card's Continue button repeats onto "Got it" and would
// dismiss the note unread. A KEYBOARD click (event.detail 0) this soon after the
// note appears is ignored; a tap or mouse click always works.
const DISMISS_GUARD_MS = 400;

// The "why" note: the rule behind a lesson (src/data/<lang>/why.js), shown right
// after the card has shown its correction for a missed answer. Calm on purpose —
// the learner just got something wrong, so this explains, it never scolds.
export function WhyNote({ lessonId, note, onDone }) {
  // StudyBot (test builds): a screen of its own, read on screen; "Got it" is its main control.
  useBotSurface(2, { screen: "why", item: null }, [lessonId]);
  const shownAt = useRef(performance.now());
  const lang = lessonId?.slice(0, 2);
  // Japanese text gets the Japanese face; every other language uses the body font,
  // the same rule the cards follow.
  const exampleFont = lang === "ja" ? F.jp : F.body;
  // In Review, cards from different lessons are mixed — name the lesson so the
  // note connects to the card just missed.
  const title = getLesson(lessonId)?.title;
  const headingId = `why-h-${lessonId}`;
  const ruleId = `why-r-${lessonId}`;
  return (
    <section
      data-testid="why-note"
      aria-labelledby={headingId}
      style={{ display: "flex", flexDirection: "column", flex: 1, gap: 16, justifyContent: "center" }}
    >
      <div style={{ background: C.surface, border: `1px solid ${C.line}`, borderRadius: 16, padding: 18, display: "flex", flexDirection: "column", gap: 12 }}>
        <h2 id={headingId} style={{ margin: 0, fontSize: 13, fontWeight: 700, color: C.ai, letterSpacing: 0.3 }}>
          Why it works this way{title ? ` · ${title}` : ""}
        </h2>
        <p id={ruleId} style={{ margin: 0, fontFamily: F.body, fontSize: 16, lineHeight: 1.5, color: C.ink }}>{note.rule}</p>
        <div style={{ borderLeft: `3px solid ${C.ai}`, paddingLeft: 12, display: "flex", flexDirection: "column", gap: 4 }}>
          <div lang={lang} style={{ fontFamily: exampleFont, fontSize: 18, color: C.ink }}>{note.example.text}</div>
          <div style={{ fontSize: 14, color: C.inkSoft, lineHeight: 1.4 }}>{note.example.en}</div>
        </div>
      </div>
      <button
        data-bot-main="1"
        autoFocus
        aria-describedby={ruleId}
        onClick={(e) => {
          if (e.detail === 0 && performance.now() - shownAt.current < DISMISS_GUARD_MS) return;
          onDone();
        }}
        style={{ alignSelf: "center", padding: "12px 32px", borderRadius: 12, border: "none", background: C.ai, color: "#fff", fontSize: 16, fontWeight: 700, fontFamily: F.body, cursor: "pointer" }}
      >
        Got it
      </button>
    </section>
  );
}

// At most this many notes in one session. A review-debt day can miss words from a
// dozen lessons; past this, an extra screen per miss is friction exactly when the
// learner is already struggling.
export const WHY_MAX_PER_SESSION = 3;

// Show a lesson's note after a miss, at most ONCE per lesson per session, and at
// most WHY_MAX_PER_SESSION in all: a learner who misses three words from the same
// lesson needs the rule once, not three times.
//
//   const why = useWhyAfterMiss({ track: !sandbox });
//   onGraded = (grade) => { if (why.intercept(item.id, grade, advance)) return; advance(); }
//   <TypeCard onCantHear={why.skip} … />
//   render: why.panel ?? card
//
// Only call intercept for a miss that is about KNOWING the word — not a stroke
// card, a speaking card, or a TYPED dictation's "Can't hear it" escape (pass
// why.skip as that TypeCard's onCantHear: on a Latin script the escape is graded
// `again` outright). A choice card's escape is NOT skipped — it turns the card
// sighted, so a wrong pick after it is a real miss.
// Those are sound, mic or handwriting misses; a rule note answers the wrong
// question, and counting them would blur the "where learners struggle" data.
//
// intercept() returns true when it took over; `then` runs when the learner taps
// "Got it". `track` counts the showing (noteWhyShown) — off in sandbox runs, which
// must leave the learner's store untouched.
export function useWhyAfterMiss({ track = true } = {}) {
  const shown = useRef(new Set());
  const skipped = useRef(new Set());
  const [pending, setPending] = useState(null);
  const noteWhyShown = useStore((s) => s.noteWhyShown);

  const skip = (itemId) => {
    skipped.current.add(itemId);
  };

  const intercept = (itemId, grade, then) => {
    if (skipped.current.delete(itemId)) return false;
    if (grade !== "again") return false;
    if (shown.current.size >= WHY_MAX_PER_SESSION) return false;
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

  return { intercept, skip, panel };
}

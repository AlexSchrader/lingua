import { useState } from "react";
import { ArrowLeft, Flag } from "lucide-react";
import { C, F } from "../theme.js";
import { useStore } from "../store/useStore.js";
import FeedbackSheet, { feedbackAvailable } from "./FeedbackSheet.jsx";

// Reusable lesson-phase layout: a pinned top bar (title + progress), a scrolling
// body, and a pinned footer for the primary action. Mirrors AppShell's column
// model so lessons feel native on a phone.
// onBack (optional): renders a "previous card" control — a visual step back to
// recover from an accidental skip. Callers omit it where back isn't meaningful.
// report (optional): what is on screen ({ lessonId, itemId, front, … }) — shows a
// small flag that opens the feedback sheet with that card attached. Only for a
// signed-in learner with access; never in a StudyBot or local-only build.
export default function PhaseShell({ title, progress, onClose, onBack, children, footer, report, aside }) {
  const auth = useStore((s) => s.auth);
  const [reporting, setReporting] = useState(false);
  const canReport = !!report && feedbackAvailable(auth);
  return (
    <div
      style={{
        height: "calc(100dvh / var(--app-zoom, 1))",
        display: "flex",
        flexDirection: "column",
        background: C.washi,
        color: C.ink,
        fontFamily: F.body,
      }}
    >
      <header
        style={{
          flexShrink: 0,
          padding: "12px 16px",
          paddingTop: "calc(12px + env(safe-area-inset-top))",
          background: C.surface,
          borderBottom: `1px solid ${C.line}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close lesson"
              style={{
                border: "none",
                background: "transparent",
                fontSize: 20,
                lineHeight: 1,
                cursor: "pointer",
                color: C.inkSoft,
                padding: 0,
              }}
            >
              ✕
            </button>
          )}
          {onBack && (
            <button
              onClick={onBack}
              aria-label="Previous card"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: C.inkSoft,
                padding: 0,
              }}
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <div
            style={{
              flex: 1,
              height: 8,
              borderRadius: 999,
              background: C.lockedBg,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${Math.round((progress ?? 0) * 100)}%`,
                height: "100%",
                background: C.ai,
                transition: "width 200ms ease",
              }}
            />
          </div>
          {/* A quiet secondary action, right of the progress bar (e.g. "Ask why"). */}
          {aside}
          {canReport && (
            <button
              onClick={() => setReporting(true)}
              aria-label="Report a problem with this card"
              title="Report a problem with this card"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: 44,
                minHeight: 44,
                margin: -6,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                color: C.inkSoft,
                padding: 0,
              }}
            >
              <Flag size={18} />
            </button>
          )}
        </div>
        {title && (
          <div style={{ marginTop: 8, fontSize: 13, fontWeight: 600, color: C.inkSoft }}>{title}</div>
        )}
      </header>

      <main
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: "auto",
          // Same rule as AppShell: the lesson body scrolls, the page never does.
          overscrollBehavior: "contain",
          WebkitOverflowScrolling: "touch",
          display: "flex",
          flexDirection: "column",
          padding: 16,
        }}
      >
        {/* Centered column on wide screens so lessons match the rest of the app. */}
        <div style={{ width: "100%", maxWidth: 600, margin: "0 auto", flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
          {children}
        </div>
      </main>

      {reporting && (
        <FeedbackSheet
          context={report}
          prompt="What's wrong with this card?"
          placeholder="What went wrong? If it marked you wrong, what did you type?"
          onClose={() => setReporting(false)}
        />
      )}

      {footer && (
        <footer
          style={{
            flexShrink: 0,
            padding: 16,
            paddingBottom: "calc(16px + env(safe-area-inset-bottom))",
            background: C.surface,
            borderTop: `1px solid ${C.line}`,
          }}
        >
          {footer}
        </footer>
      )}
    </div>
  );
}

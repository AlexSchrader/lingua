import { C, F } from "../theme.js";
import { useStore, activeLangId } from "../store/useStore.js";
import { companionName, COMPANION_NAMES } from "../data/companions.js";
import { langName } from "../data/languages.js";

// The companion tab while the conversation AI is not live.
//
// The voice companion ran on an ElevenLabs agent, and the account behind it is
// gone — so tapping the tab ended in a raw "couldn't reach" error the moment the
// learner typed or called. Alex, 2026-12-08: show "coming soon" instead.
//
// This screen makes no network call and loads no voice SDK. App.jsx routes here
// unless the build sets VITE_COMPANION=1; Haruki.jsx (the real chat) is kept
// unchanged for the day the companion comes back.
export default function CompanionSoon() {
  const lang = activeLangId(useStore((s) => s.profile));
  const name = companionName(lang);
  // A language with no named companion gets "Tutor" as its title; the sentence
  // must not read "Chatting with Tutor in Dutch".
  const who = COMPANION_NAMES[lang] ? name : "a tutor";
  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0, padding: 16 }}>
      <div style={{ fontFamily: F.disp, fontSize: 22, fontWeight: 700, flexShrink: 0 }}>{name}</div>
      <div
        data-testid="companion-soon"
        style={{ margin: "auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, textAlign: "center", color: C.inkSoft, maxWidth: 280 }}
      >
        <img src="/mascot/lingua-wave.png" alt="" aria-hidden style={{ width: "clamp(120px, 32vw, 180px)", height: "auto", objectFit: "contain" }} />
        <div style={{ fontFamily: F.disp, fontSize: 20, fontWeight: 700, color: C.ink }}>Coming soon</div>
        <div style={{ fontSize: 15, lineHeight: 1.45 }}>
          Chatting with {who} in {langName(lang)} is on its way. Your lessons and reviews work as normal.
        </div>
      </div>
    </div>
  );
}

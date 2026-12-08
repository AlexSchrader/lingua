import { useNavigate, useLocation } from "react-router-dom";
import { Home, ListTree, MessageCircle, BarChart3 } from "lucide-react";
import { C, F } from "../theme.js";
import { useStore, activeLangId } from "../store/useStore.js";
import { navTabs } from "./navTabs.js";
import { TUTOR_TAB } from "../lib/voiceTutor.js";

const ICONS = { today: Home, ladder: ListTree, tutor: MessageCircle, stats: BarChart3 };

const MAXW = 600; // keep tabs aligned with the centered content column (see AppShell)

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  // The tutor tab is named after the ACTIVE language's companion (ja Haruki,
  // fr Mathieu, …) — each language's tutor is a different person.
  // Resolved, not defaulted: `?? "ja"` named the tab after Japanese's companion for
  // any learner whose activeLang had not been written yet.
  const activeLang = activeLangId(useStore((s) => s.profile));
  // The tutor tab only when there is a tutor to talk to (src/lib/voiceTutor.js).
  const TABS = navTabs(activeLang, { tutor: TUTOR_TAB }).map((t) => ({ ...t, icon: ICONS[t.key] }));

  return (
    <nav
      style={{
        borderTop: `1px solid ${C.line}`,
        background: C.surface,
        paddingBottom: "env(safe-area-inset-bottom)",
        flexShrink: 0,
      }}
    >
     <div style={{ maxWidth: MAXW, margin: "0 auto", display: "flex" }}>
      {TABS.map(({ label, path, icon: Icon }) => {
        const active = pathname === path;
        return (
          <button
            key={label}
            aria-label={label}
            onClick={() => navigate(path)}
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 3,
              padding: "10px 0 8px",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: active ? C.ai : C.inkSoft,
              fontFamily: F.body,
              fontSize: 11,
              fontWeight: active ? 600 : 500,
            }}
          >
            <Icon size={22} strokeWidth={active ? 2.4 : 1.8} />
            <span>{label}</span>
          </button>
        );
      })}
     </div>
    </nav>
  );
}

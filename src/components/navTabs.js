// The bottom nav's tabs, as data — pure, so which tabs a learner sees is
// unit-tested (tests/unit/nav-tabs.test.mjs) rather than only clicked through.
//
// The tutor tab is named after the ACTIVE language's companion (ja Haruki, fr
// Mathieu, …) and is only present when there is a tutor to talk to: see
// src/lib/voiceTutor.js for why it is off in normal builds right now.
import { companionName } from "../data/companions.js";

export function navTabs(lang, { tutor } = {}) {
  return [
    { key: "today", label: "Today", path: "/" },
    { key: "ladder", label: "Ladder", path: "/ladder" },
    ...(tutor ? [{ key: "tutor", label: companionName(lang), path: "/haruki" }] : []),
    { key: "stats", label: "Stats", path: "/stats" },
  ];
}

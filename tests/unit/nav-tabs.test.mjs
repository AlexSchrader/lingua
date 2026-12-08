import test from "node:test";
import assert from "node:assert/strict";
import { navTabs } from "../../src/components/navTabs.js";

// Which tabs the bottom nav shows. The voice tutor is switched off in normal builds
// while its ElevenLabs account is gone (src/lib/voiceTutor.js), so the browser suite
// can no longer see the tutor tab's NAME — "the tutor follows the active language"
// used to be asserted there (French → Mathieu, never Haruki). It is asserted here
// instead, for the day the tab comes back.

test("voice tutor off: three tabs, and no way to the dead call", () => {
  const tabs = navTabs("ja", { tutor: false });
  assert.deepEqual(tabs.map((t) => t.label), ["Today", "Ladder", "Stats"]);
  assert.equal(tabs.some((t) => t.path === "/haruki"), false);
});

test("tutor on: the tab is named after the active language's companion", () => {
  assert.deepEqual(navTabs("ja", { tutor: true }).map((t) => t.label), ["Today", "Ladder", "Haruki", "Stats"]);
  assert.equal(navTabs("fr", { tutor: true })[2].label, "Mathieu");
  // A language with no companion yet gets the neutral word, never another language's tutor.
  assert.equal(navTabs("it", { tutor: true })[2].label, "Tutor");
  assert.equal(navTabs("fr", { tutor: true }).some((t) => t.label === "Haruki"), false);
});

test("no flags given means no tutor tab — off is the default", () => {
  assert.equal(navTabs("ja").length, 3);
});

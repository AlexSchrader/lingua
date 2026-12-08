// THE VOICE TUTOR SWITCH.
//
// The companion tab (Haruki, Mathieu, …) is a live voice call on an ElevenLabs
// Conversational AI agent (api/convai-session.js). Alex, 2026-12-08: "the ais dont
// work in app my elevenlabs account got banned". So for every real learner the tab
// was one of four primary tabs, and it opened onto a call that could not connect —
// with real early-access users about to arrive.
//
// Off by default. It comes back with ONE build variable once the new account exists:
//
//   VITE_VOICE_TUTOR=1   (Vercel → Project → Settings → Environment Variables)
//
// together with the new ELEVENLABS_API_KEY and the new agent ids in
// server/companions.js. Nothing else changes: the screen, the route and the server
// function are all still there.
//
// A StudyBot build (Doodle's study window) keeps its tab: there it is the TEXT
// tutor (src/screens/TutorText.jsx), which never used ElevenLabs.
import { STUDYBOT } from "../studybot/flag.js";

export const VOICE_TUTOR_ON = import.meta.env.VITE_VOICE_TUTOR === "1";
export const TUTOR_TAB = STUDYBOT || VOICE_TUTOR_ON;

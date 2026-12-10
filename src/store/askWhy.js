import { supabase } from "../lib/supabase.js";
import { STUDYBOT } from "../studybot/flag.js";

// Client for /api/ask-why (see api/ask-why.js). Ships dark: the button only exists
// in a build with VITE_ASK_WHY=1, never in a StudyBot build (no accounts there).
export const ASK_WHY_ON = import.meta.env.VITE_ASK_WHY === "1" && !STUDYBOT;
export const QUESTION_MAX = 300; // same cap as the server

const SIGN_IN = "Sign in (Settings → Account) to ask questions about a lesson.";

// → { reply } or { error } — never throws; every error is a sentence for the learner.
export async function askWhy({ lessonId, itemId, question }) {
  if (!supabase) return { error: SIGN_IN };
  const { data } = await supabase.auth.getSession();
  const token = data?.session?.access_token;
  if (!token) return { error: SIGN_IN };
  try {
    const r = await fetch("/api/ask-why", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
      body: JSON.stringify({ lessonId, itemId, question }),
    });
    const body = await r.json().catch(() => ({}));
    if (r.ok && body.reply) return { reply: body.reply };
    if (r.status === 503) return { error: "Ask why isn't switched on yet." };
    return { error: body.error || "Couldn't get an answer — try again in a moment." };
  } catch {
    return { error: "You look offline — try again when you're connected." };
  }
}

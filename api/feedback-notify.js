// Vercel serverless function: push one learner's feedback to Alex's Telegram.
//
// Alex, 2026-12-08: "i also need to setup feedback doodle gives me feedback in
// telegram but thats cuz thats how we talk to eachother". Feedback is STORED in
// Supabase whatever happens here (submit_feedback, supabase/feedback.sql) and read in
// Settings → Feedback. This function only adds the ping on his phone.
//
// POST /api/feedback-notify   { id }   Authorization: Bearer <the learner's Supabase token>
//   -> 200 { sent: true } | 200 { sent: false, reason } | 4xx
//
// WHY IT CANNOT BE USED TO SPAM HIM. It never takes message text from the request.
// It asks Supabase, AS THE CALLER, for feedback row `id` via feedback_for_notify(),
// which returns the row only if it belongs to the caller, the caller still has early
// access, and the row has never been relayed,
// and marks it relayed in the same statement. So each stored message reaches Telegram
// at most once, and only its own author can trigger that. Storing is capped at 20 a
// day per account (submit_feedback).
//
// OFF unless the deployment has both Telegram settings (Vercel → Settings →
// Environment Variables, Production). Without them it answers { sent: false } and
// the app carries on — the feedback is already saved.
//   TELEGRAM_BOT_TOKEN   the bot's token from @BotFather (secret; server-side only)
//   TELEGRAM_CHAT_ID     Alex's chat with that bot
//   VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY — already set for the app
// Plain text only (no parse_mode), so nothing a learner types can format, link or
// break the message.

const MAX_LEN = 3500; // the learner's text; Telegram's whole-message limit is 4096
const TELEGRAM_MAX = 4096;

// One line, short: a username or a context value can never add lines of its own and
// pass itself off as part of the header.
const oneLine = (v, n = 120) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);

export function formatTelegram(row) {
  const c = row?.context && typeof row.context === "object" && !Array.isArray(row.context) ? row.context : {};
  const f = (k) => oneLine(c[k]);
  const where = [
    f("screen") && `Screen: ${f("screen")}`,
    f("lessonId") && `Lesson: ${f("lessonId")}`,
    f("itemId") && `Card: ${f("itemId")}${f("front") ? ` (${f("front")})` : ""}`,
    f("cardTitle") && `Step: ${f("cardTitle")}`,
  ].filter(Boolean);
  const meta = [f("lang") && `lang ${f("lang")}`, f("version") && `v${f("version")}`].filter(Boolean).join(" · ");
  const body = String(row?.message ?? "").slice(0, MAX_LEN);
  return [
    `\u{1F4DD} Lingua feedback — ${oneLine(row?.username, 60) || "a learner"}`,
    "",
    body,
    ...(where.length || meta ? ["", ...where, ...(meta ? [meta] : [])] : []),
  ]
    .join("\n")
    .slice(0, TELEGRAM_MAX);
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.status(405).json({ error: "POST only" });
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    res.status(200).json({ sent: false, reason: "telegram-not-configured" });
    return;
  }
  const sbUrl = (process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL || "").replace(/\/+$/, "");
  const sbKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
  if (!sbUrl || !sbKey) {
    res.status(200).json({ sent: false, reason: "supabase-not-configured" });
    return;
  }

  const auth = String(req.headers?.authorization ?? "");
  if (!/^Bearer\s+\S+$/.test(auth)) {
    res.status(401).json({ error: "sign in first" });
    return;
  }
  const body = typeof req.body === "string" ? safeJson(req.body) : req.body;
  const id = Number(body?.id);
  if (!Number.isSafeInteger(id) || id <= 0) {
    res.status(400).json({ error: "bad id" });
    return;
  }

  try {
    const r = await fetch(`${sbUrl}/rest/v1/rpc/feedback_for_notify`, {
      method: "POST",
      headers: { apikey: sbKey, Authorization: auth, "Content-Type": "application/json" },
      body: JSON.stringify({ p_id: id }),
    });
    if (r.status === 401 || r.status === 403) {
      res.status(401).json({ error: "sign in first" });
      return;
    }
    if (!r.ok) {
      res.status(502).json({ error: `supabase ${r.status}` });
      return;
    }
    const row = await r.json();
    if (!row) {
      // Not theirs, or already relayed — nothing to do, and nothing to say about why.
      res.status(200).json({ sent: false, reason: "nothing-to-send" });
      return;
    }
    const t = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: formatTelegram(row), disable_web_page_preview: true }),
    });
    if (!t.ok) {
      // Never echo Telegram's response: an error body can repeat the request URL,
      // and the URL carries the bot token.
      res.status(502).json({ error: `telegram ${t.status}` });
      return;
    }
    res.status(200).json({ sent: true });
  } catch {
    res.status(502).json({ error: "relay failed" });
  }
}

function safeJson(s) {
  try {
    return JSON.parse(s);
  } catch {
    return null;
  }
}

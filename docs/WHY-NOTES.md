# "Why" notes — how they work, and how often they're shown

## What a learner sees
- A lesson can have a **"why" note**: the rule behind it in 1–3 sentences, plus one example.
- When the learner **misses** an answer, the card shows its correction as usual. Then, if that item's lesson has a note, the note appears ("Why it works this way") with a **Got it** button.
- **Once per lesson per session, and at most 3 notes per session** (`WHY_MAX_PER_SESSION` in `src/store/whyPick.js`, which holds all of these rules). Three misses from the same lesson show the note once; a bad review day doesn't become a pile of extra screens.
- **Only misses about knowing the word.** No note (and no count) after a stroke card, a speaking card, or the "Can't hear it" escape on a type-what-you-hear card in any language but Japanese — those are handwriting, mic or sound problems, not the rule. (On a pick-the-answer card, and on Japanese dictation, "Can't hear it" shows the word and you can still answer, so a miss after it still counts.)
- The note names its lesson, so in a mixed review it's clear which card it belongs to.
- Lessons and reviews both do this. Dev-panel sandbox runs show the note but never count it.

## Where the notes live
- `src/data/<lang>/why.js`, keyed by lesson id. Edit there; no app code changes needed.
- New language → also add one import + one spread in `src/data/why.js`.
- Shape and rules: `CONTENT.md` → "Why note". Checked by `npm run validate:content`.

## How often each note is shown
Each showing adds 1 to `stats.whyShown["<lesson id>"]` in the learner's store. `stats` already syncs to their row in Supabase (`public.progress.data`).

- **Your own counts:** Dev panel → "Why notes shown, by lesson".
- **Every learner's counts:** paste this into the Supabase dashboard → SQL editor:

```sql
select key                as lesson,
       sum(value::int)    as times_shown,
       count(*)           as learners
from public.progress,
     jsonb_each_text(data -> 'stats' -> 'whyShown')
group by key
order by times_shown desc
limit 50;
```

## What the count does and doesn't tell you
- **It's "how often this note was needed", not a miss rate.** There is no denominator: a lesson more learners reach will show more, even if it's easier. The query's `learners` column counts only learners who were SHOWN the note, not everyone who reached the lesson — so it can't turn this into a rate either.
- **1 miss and 10 misses in one session both count 1** (once per lesson per session), and past 3 notes a session the rest aren't shown or counted — so on a heavy review day, the lessons that came up first get the counts.
- **It only covers lessons that have a note** — 6 today.
- **The truer struggle signal is per item, and already exists:** every reviewed item's FSRS card (with its `lapses`) rides the synced progress. A per-item miss report built on that is a separate piece of work, not done here.

## "Ask why" — the learner asks, Claude explains (SHIPS OFF)
- **Where the button is:** top right of a lesson, **only on a teach card and on the why note after a miss** — places where the answer is already on screen. Never on a card that is testing you: there it would hand over the answer, and the card would then mark a word you didn't know as known.
- **What it does:** the learner types a question (≤ 300 characters); the reply is the rule in 2–3 sentences plus one example (with a reading in Latin letters for ja/ru/hi). In English.
- **What Claude sees:** the lesson's words, meanings, examples and hints, the lesson's own why note if it has one — all looked up **on the server** by lesson id — plus the card the learner is on and their question. Nothing else; the app can't send its own "lesson".
- **Who can use it:** signed-in learners. **That is a speed bump, not a spending limit** — sign-up is open, so anyone can make accounts, each with its own daily allowance.
- **Allowance:** 20 questions a learner a day (`ASK_WHY_DAILY_CAP`), counted **per server instance**. A question whose answer never arrives is given back.
- **Cost (estimates — no real call has been made yet):** typical **1–3¢** a question; worst case about **9¢** (long answer + thinking at the 4,000-token cap); so up to ~**$1.80** per learner per day per instance.
- **To switch it on:**
  1. **Anthropic Console → set a monthly spend limit on the key first.** That is the only hard ceiling.
  2. Vercel → Settings → Environment Variables, ticked for **Preview and Production**: `ANTHROPIC_API_KEY`, `ASK_WHY_ON` = `1`, `VITE_ASK_WHY` = `1`.
  3. **Redeploy** (Deployments → latest → Redeploy). Env changes only reach a NEW deployment.
  4. Ask one question on a preview deployment before telling learners — the request has only been tested against a stub. If answers fail with a timeout, the function's time limit on Vercel is below the 25-second wait; raise it there.
- **To switch it off:** set `ASK_WHY_ON` to `0` (or delete it) **and redeploy** — the running deployment keeps the old value until then. Faster in an emergency: revoke the key in the Anthropic Console (instant).
- Code: `api/ask-why.js` (server; tests in `tests/unit/ask-why.test.mjs`), `src/components/AskWhy.jsx`, `src/store/askWhy.js`.

## Limits (known)
- Counts ride on `stats`, which syncs last-write-wins: two devices used offline can lose a few counts. Fine for spotting patterns, not exact.
- Only signed-in learners reach Supabase. A learner using the app without an account is counted only on their own device.
- If `stats` is ever removed with the XP scoreboard (pitch R17/R18), move `whyShown` first.

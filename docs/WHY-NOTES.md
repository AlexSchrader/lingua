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
- **What it is:** an **Ask why** button at the top right of a lesson. The learner types a question (≤ 300 characters); the reply is the rule in 2–3 sentences plus one example.
- **What Claude sees:** the lesson's words, meanings, examples and hints — looked up **on the server** from the content files by lesson id — the card the learner is on, and their question. Nothing else. The app can't send its own "lesson".
- **Who can use it:** signed-in learners only (the server checks their Supabase sign-in). Signed out → "Sign in to ask".
- **Limit:** 20 questions a learner a day (`ASK_WHY_DAILY_CAP`) — **per server instance**, so a soft limit, not a billing guarantee (same as the Doodle tutor).
- **Cost:** Claude Opus 5.5 at low effort. **Estimate, not measured:** about 1–3 cents a question.
- **To switch it on (Vercel → Settings → Environment Variables):**
  1. `ANTHROPIC_API_KEY` — the Claude key (Production).
  2. `ASK_WHY_ON` = `1` — the server switch.
  3. `VITE_ASK_WHY` = `1` — shows the button (needs a redeploy).
  4. `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` are already set; the server reuses them.
- **To switch it off:** remove `ASK_WHY_ON` → the server refuses at once; the button says it isn't on.
- Code: `api/ask-why.js` (server, tests in `tests/unit/ask-why.test.mjs`), `src/components/AskWhy.jsx`, `src/store/askWhy.js`.

## Limits (known)
- Counts ride on `stats`, which syncs last-write-wins: two devices used offline can lose a few counts. Fine for spotting patterns, not exact.
- Only signed-in learners reach Supabase. A learner using the app without an account is counted only on their own device.
- If `stats` is ever removed with the XP scoreboard (pitch R17/R18), move `whyShown` first.

# "Why" notes — how they work, and where learners struggle

## What a learner sees
- A lesson can have a **"why" note**: the rule behind it in 1–3 sentences, plus one example.
- When the learner **misses** an answer, the card shows its correction as usual. Then, if that item's lesson has a note, the note appears ("Why it works this way") with a **Got it** button.
- **Once per lesson per session.** Three misses from the same lesson show the note once, not three times.
- Lessons and reviews both do this. Dev-panel sandbox runs show the note but never count it.

## Where the notes live
- `src/data/<lang>/why.js`, keyed by lesson id. Edit there; no app code changes needed.
- New language → also add one import + one spread in `src/data/why.js`.
- Shape and rules: `CONTENT.md` → "Why note". Checked by `npm run validate:content`.

## Where learners struggle
Each showing adds 1 to `stats.whyShown["<lesson id>"]` in the learner's store. `stats` already syncs to their row in Supabase (`public.progress.data`).

- **Your own counts:** Dev panel → "Why notes shown — where you struggle".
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

## Limits (known)
- Counts ride on `stats`, which syncs last-write-wins: two devices used offline can lose a few counts. Fine for spotting patterns, not exact.
- Only signed-in learners reach Supabase. A learner using the app without an account is counted only on their own device.
- If `stats` is ever removed with the XP scoreboard (pitch R17/R18), move `whyShown` first.

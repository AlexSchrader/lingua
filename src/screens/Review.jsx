import { useMemo, useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import PhaseShell from "../components/PhaseShell.jsx";
import { botEmit, useBotSurface } from "../studybot/bus.js";
import ChoiceCard from "../components/games/ChoiceCard.jsx";
import ClozeCard from "../components/games/ClozeCard.jsx";
import TypeCard from "../components/games/TypeCard.jsx";
import BuildCard from "../components/games/BuildCard.jsx";
import TraceCard from "../components/games/TraceCard.jsx";
import SpeakCard from "../components/games/SpeakCard.jsx";
import { canGradeSpeech } from "../store/speechTargets.js";
import { SPEECH_TARGETS } from "../data/speechTargets.js";
import { SPEECH_CARRIERS } from "../data/speechCarriers.js";
import SentenceCard from "../components/games/SentenceCard.jsx";
import ConjugateCard from "../components/games/ConjugateCard.jsx";
import CardBreath from "../components/CardBreath.jsx";
import { useWhyAfterMiss } from "../components/WhyNote.jsx";
import Celebration from "../components/Celebration.jsx";
import { useStore, REVIEW_CAP, activeLangId } from "../store/useStore.js";
import { isReviewable, nextRung, MAX_RUNG } from "../store/mastery.js";
import { buildPracticeQueue, PRACTICE_SIZE } from "../store/practice.js";
import { sfxRungUp, sfxMastered } from "../store/sfx.js";
import { reviewStepFor } from "../store/reviewStep.js";
import { buildSandboxItems, buildCardPreviewItems, runnerWriters } from "../store/dev.js";
import { LIVE_CARD_KINDS } from "../data/contract.js";
import { C, F } from "../theme.js";

// A practice run is deliberately short — it is meant to be repeatable three times a
// day without becoming a slog, and the 4/day per-item cap means a longer run would
// just hit the ceiling on the same words.

function assertLiveKind(kindKey) {
  if (!LIVE_CARD_KINDS.includes(kindKey)) {
    throw new Error(`Review routed unlisted card kind "${kindKey}". Add it to LIVE_CARD_KINDS first.`);
  }
}


export default function Review() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Sandbox (Dev Mode) run: review a single lesson's items at a preview depth,
  // against a throwaway in-memory map, with every store writer no-op'd. Used by
  // the dev panel's mid-progress / mastered previews. Fully isolated from real state.
  const sandbox = searchParams.get("sandbox") === "1";
  const home = sandbox ? "/dev" : "/";
  // ?fix=1 → the mistake-review: a targeted pass over recently-missed items
  // (not the FSRS-due queue), so it doesn't touch the daily-review bookkeeping.
  const fix = searchParams.get("fix") === "1";
  // Practice: counts toward mastery, never toward the schedule. See practiceItem.
  const practice = searchParams.get("practice") === "1";

  const storeItems = useStore((s) => s.items);
  const dueItems = useStore((s) => s.dueItems);
  const mistakeIds = useStore((s) => s.mistakes);
  const profile = useStore((s) => s.profile);
  // The mistake list is profile-wide; the mistake REVIEW is not. Without this a
  // Japanese learner's "fix these" served French cards — the same defect the daily
  // queue had, one screen over. dueItems() scopes itself in the store.
  const activeId = activeLangId(profile);
  // `?card=<kind>` → the Quick-card launcher (one item seeded to yield that kind);
  // otherwise `?lesson=&state=` → the per-lesson depth preview.
  const cardParam = searchParams.get("card");
  const sandboxItems = useMemo(
    () =>
      sandbox
        ? cardParam
          ? buildCardPreviewItems(cardParam, searchParams.get("lang"))
          : buildSandboxItems(searchParams.get("lesson"), searchParams.get("state") ?? "mid")
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sandbox]
  );
  const items = sandbox ? sandboxItems : storeItems;

  const realWriters = {
    gradeItem: useStore((s) => s.gradeItem),
    completeReviews: useStore((s) => s.completeReviews),
    rollDailyGoal: useStore((s) => s.rollDailyGoal),
  };
  const practiceItem = useStore((s) => s.practiceItem);
  const { gradeItem, completeReviews, rollDailyGoal } = runnerWriters(sandbox, realWriters);

  // Snapshot the queue on mount — grading mutates items but shouldn't reshuffle.
  // In sandbox only the previewed lesson's items are reviewable (everything else
  // is rung 0), so filtering by isReviewable yields exactly that lesson.
  const { reviewQueue, totalDue } = useMemo(
    () => {
      let source, total = 0;
      if (sandbox) source = Object.values(items).filter(isReviewable);
      else if (practice) {
        // Widest gaps first, PLUS a reserved slice of words you already know.
        // NOT filtered by SRS due-ness: that is the whole point. Practice is the only
        // way to get the passes the schedule will not offer for months — and until
        // 2026-10-06 it excluded mastered items, so a word you had finished could
        // only come back via its FSRS interval, which ran to years. See
        // buildPracticeQueue, where the selection now lives and is tested.
        source = buildPracticeQueue({ items, lang: activeId });
      } else if (fix)
        source = (mistakeIds ?? [])
          .map((mid) => items[mid])
          .filter((it) => it && it.lang === activeId && isReviewable(it));
      else {
        // Daily review: cap to REVIEW_CAP, OLDEST-due first, so a backlog doesn't
        // wall up. `total` is the true due count (for the honest "N of M" message);
        // the rest stay due and return next session.
        const all = dueItems();
        total = all.length;
        source = all
          .slice()
          .sort((a, b) => new Date(a.srs?.due ?? 0) - new Date(b.srs?.due ?? 0))
          .slice(0, REVIEW_CAP);
      }
      const queue = source.map((it) => ({ ...reviewStepFor(it), id: it.id }));
      return { reviewQueue: queue, totalDue: total || queue.length };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  const capped = !sandbox && !fix && totalDue > reviewQueue.length;

  const [idx, setIdx] = useState(0);
  // After a missed answer, the lesson's "why" note (once per lesson per session).
  const why = useWhyAfterMiss({ track: !sandbox });
  const [finished, setFinished] = useState(false);

  // --- "you can't listen right now" ---------------------------------------
  // Tapping "Can't hear it? Show it" is usually a fact about the ROOM, not the
  // word: no headphones, a loud bus, a phone on silent, sensory overload. One is
  // noise; a pattern is a message.
  //
  // The obvious design - make those cards mandatory before the next lesson - has a
  // trap. A learner in a library still cannot hear them TOMORROW, so the pile only
  // grows and the app has locked them out for being somewhere quiet. Audio can also
  // be switched off entirely in Settings, which would gate that learner forever.
  // "Never a hard fail wall" (CLAUDE.md); this is the accommodation instead.
  //
  // The cards are not forgiven - the grade already stands, so FSRS brings them back
  // on its own. This only stops the session from stacking up failures the learner
  // had no way to avoid.
  const CANT_HEAR_LIMIT = 3;
  const [cantHear, setCantHear] = useState(() => new Set());
  const [silent, setSilent] = useState(false);
  const [nudgeDismissed, setNudgeDismissed] = useState(false);
  // Count DISTINCT items: three escapes on one stubborn word is one word, three
  // escapes on three words is a room.
  const noteCantHear = (id) => setCantHear((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  const showNudge = !silent && !nudgeDismissed && cantHear.size >= CANT_HEAR_LIMIT;

  const done = idx >= reviewQueue.length;

  // StudyBot (test builds only): review progress, and a `done` event with the tally.
  const tally = useRef({ done: 0, right: 0 });
  useBotSurface(
    1,
    { screen: done || finished ? "done" : "review", item: null, progress: { done: Math.min(idx, reviewQueue.length), total: reviewQueue.length } },
    [done || finished, idx, reviewQueue.length]
  );

  useEffect(() => {
    if (done && !finished) {
      if (reviewQueue.length > 0) botEmit("done", { done: tally.current.done, right: tally.current.right, total: reviewQueue.length });
      // Mark the daily review complete only when there was REAL work AND this is
      // the daily review: an empty queue (opening /review with nothing due) mustn't
      // bump the streak for zero work, and the mistake-review (fix mode) is a bonus
      // session that never satisfies the daily goal.
      if (reviewQueue.length > 0 && !fix) {
        completeReviews();
        rollDailyGoal();
      }
      setFinished(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  if (reviewQueue.length === 0) {
    return (
      <PhaseShell title={fix ? "Fix-up" : "Reviews"} progress={1} onClose={() => navigate(home)}>
        <div style={{ margin: "auto", textAlign: "center", color: C.inkSoft }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>✓</div>
          {fix ? "No mistakes to fix — nice." : "Nothing due right now."}
          <br />
          <button
            data-bot-main="1" onClick={() => navigate(home)}
            style={{ marginTop: 16, padding: "12px 24px", borderRadius: 12, border: "none", background: C.ai, color: "#fff", fontSize: 15, fontWeight: 700, fontFamily: F.body, cursor: "pointer" }}
          >
            {sandbox ? "Back to Dev panel" : "Back to Today"}
          </button>
        </div>
      </PhaseShell>
    );
  }

  const progress = Math.min(idx, reviewQueue.length) / reviewQueue.length;

  if (finished || done) {
    return (
      <PhaseShell title="Reviews" progress={1}>
        {/* Reviews are the mandatory daily habit (the streak trigger) — they earn
            the same fanfare + confetti as a lesson. Fires once on mount; the sound
            respects the SFX toggle and confetti is skipped under reduced-motion. */}
        <Celebration />
        <div style={{ margin: "auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 16, textAlign: "center" }}>
          <div style={{ fontSize: 56 }}>✓</div>
          <div style={{ fontFamily: F.disp, fontSize: 24, fontWeight: 700 }}>{fix ? "Mistakes cleared" : "Reviews cleared"}</div>
          <div style={{ color: C.inkSoft, maxWidth: 320 }}>
            {capped ? (
              <>You reviewed {reviewQueue.length} of {totalDue} due — the rest come back next time. No need to clear them all at once.</>
            ) : (
              <>{reviewQueue.length} item{reviewQueue.length === 1 ? "" : "s"} {fix ? "revisited." : "reviewed."}</>
            )}
          </div>
          <button
            data-testid="back-to-today"
            data-bot-main="1" onClick={() => navigate(home)}
            style={{ marginTop: 8, padding: "14px 28px", borderRadius: 14, border: "none", background: C.ai, color: "#fff", fontSize: 16, fontWeight: 700, fontFamily: F.body, cursor: "pointer" }}
          >
            {sandbox ? "Back to Dev panel" : "Back to Today"}
          </button>
        </div>
      </PhaseShell>
    );
  }

  const step = reviewQueue[idx];
  const item = items[step.id];
  const onGraded = (grade) => {
    // A rung climb is real progress up the ladder — chime for it (the ladder was
    // silent between the answer sound and the finish fanfare). Reaching the TOP rung
    // (MASTERED) gets its own warmer sound. nextRung is pure, so this reads the
    // would-be rung without depending on gradeItem's async write.
    const after = nextRung(item, grade);
    tally.current.done += 1;
    if (grade !== "again") tally.current.right += 1;
    if (after > (item.rung ?? 1)) (after >= MAX_RUNG ? sfxMastered : sfxRungUp)();
    // Tell the store WHICH card this was, so mastery credits the right skill.
    // kindKey is computed below in the same body and is assigned by the time this
    // closure runs (it fires on an answer, after render).
    if (practice) {
      // The load-bearing line of this whole mode: a practice answer records a pass and
      // touches nothing else. No srs, no rung, no daily goal. Drilling a word four
      // times a day would otherwise collapse its FSRS interval and destroy the
      // retention model that sits beside mastery.
      practiceItem(item.id, kindKey, grade);
    } else {
      gradeItem(item.id, grade, kindKey);
    }
    // The grade is already saved above; a miss shows the lesson's "why" note before
    // the next card (once per lesson per session).
    const next = () => setIdx((i) => i + 1);
    // The card kind lets pickWhy skip stroke and speaking misses — not the rule.
    if (why.intercept(item.id, grade, next, silenced.kind)) return;
    next();
  };
  // In silent mode a listening card becomes its sighted twin rather than being
  // skipped: the learner still reviews the word, just through the eye. The item is
  // unchanged, so nothing is dropped from the session or from the schedule.
  const silenced =
    silent && step.kind === "listen:choice" ? { ...step, kind: "choice" }
    : silent && step.kind === "listen:type" ? { ...step, kind: "type", mode: "meaning" }
    : step;
  const kindKey = silenced.kind === "type" ? `type:${silenced.mode}` : silenced.kind;
  assertLiveKind(kindKey);

  let card;
  if (silenced.kind === "choice") {
    card = <ChoiceCard item={item} allItems={items} onGraded={onGraded} />;
  } else if (silenced.kind === "choice:reverse") {
    card = <ChoiceCard item={item} allItems={items} onGraded={onGraded} reverse />;
  } else if (silenced.kind === "listen:choice") {
    card = <ChoiceCard item={item} allItems={items} onGraded={onGraded} onCantHear={noteCantHear} audioFirst />;
  } else if (step.kind === "cloze:choice") {
    card = <ClozeCard item={item} allItems={items} onGraded={onGraded} />;
  } else if (step.kind === "particle:choice") {
    card = <ClozeCard item={item} allItems={items} onGraded={onGraded} particle />;
  } else if (silenced.kind === "listen:type") {
    card = <TypeCard item={item} listen onGraded={onGraded} onCantHear={(id) => { noteCantHear(id); why.skip(id); }} />;
  } else if (silenced.kind === "type") {
    card = <TypeCard item={item} mode={silenced.mode} onGraded={onGraded} />;
  } else if (step.kind === "trace") {
    card = <TraceCard item={item} mode="free" onGraded={onGraded} />;
  } else if (step.kind === "speak") {
    // A LETTER IS SPOKEN THROUGH A CARRIER WORD IN REVIEW TOO.
    //
    // This rendered SpeakCard bare, which is right for a WORD and wrong for a
    // LETTER. A bare letter cannot be graded by either mechanism measured here:
    // transcription returns "Et" for a perfect é, and alignment loss on a single
    // character overlaps completely between right and wrong answers. So a letter is
    // spoken through a word containing it ("le bébé", not "é") — and the carrier has
    // to be passed in, or the card silently falls back to the broken path.
    //
    // THE 2026-09-27 CARRIER FIX ONLY COVERED LESSONS. Lesson.jsx passed the
    // carrier; this call site never did, and nothing failed — the card still
    // rendered, still recorded, still graded. Measured 2026-10-17: 52 of 80 sampled
    // letters can draw a speak card in REVIEW, so half the fix was dead for three
    // weeks. Found while landing the exams branch, by reading what each render site
    // actually passed rather than trusting that "the fix shipped".
    //
    // Same props as Lesson.jsx, deliberately: these two drifting apart is exactly
    // how this happened, and tests/unit/speak-render-sites.test.mjs now pins both.
    {
      // LETTERS ONLY. The first version of this applied the carrier/shadow pair to
      // EVERY item, which quietly broke WORDS: a word has no carrier and no measured
      // speech key, so `shadow` came out true and its speak card stopped grading and
      // became record-and-play-back. Lesson.jsx only does this in its glyph branch;
      // words there get a bare SpeakCard, and that asymmetry is the whole point.
      // Caught by card-kind coverage, which noticed `speak` no longer grading.
      const isLetter = item.type === "glyph";
      const carrier = isLetter ? SPEECH_CARRIERS[item.id] ?? null : null;
      card = (
        <SpeakCard
          item={item}
          onGraded={onGraded}
          carrier={carrier}
          shadow={isLetter && !carrier && !canGradeSpeech(item, SPEECH_TARGETS)}
        />
      );
    }
  } else if (step.kind === "sentence:build") {
    card = <SentenceCard item={item} onGraded={onGraded} />;
  } else if (step.kind === "conjugate") {
    card = <ConjugateCard item={item} onGraded={onGraded} />;
  } else {
    card = <BuildCard item={item} onGraded={onGraded} />;
  }

  return (
    <PhaseShell title={`${sandbox ? "🧪 Dev · " : ""}${fix ? "Fix-up" : "Review"} · ${idx + 1}/${reviewQueue.length}`} progress={progress} onClose={() => navigate(home)} report={sandbox ? undefined : { screen: fix ? "fix-up" : "review", itemId: item?.id, front: item?.front, cardTitle: step?.kind }}>
      {/* Offered, never imposed — and it appears ABOVE the card rather than as a
          modal, so it never blocks an answer the learner was mid-way through.
          Wording matters here: it names the room, not the learner. "You keep
          getting these wrong" would be both wrong and unkind. */}
      {showNudge && (
        <div
          role="status"
          style={{ background: C.aiSoft, border: `1px solid ${C.ai}`, borderRadius: 14, padding: 14, marginBottom: 12 }}
        >
          <div style={{ fontSize: 14, fontWeight: 700, fontFamily: F.body, color: C.aiDeep, marginBottom: 4 }}>
            Can't listen right now?
          </div>
          <div style={{ fontSize: 13, color: C.ink, fontFamily: F.body, marginBottom: 10 }}>
            No problem — the rest of this session can skip the listening cards. You'll
            still review every word, and they'll come back with sound another time.
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button
              onClick={() => setSilent(true)}
              style={{ padding: "9px 14px", borderRadius: 999, border: "none", background: C.ai, color: "#fff", fontSize: 13, fontWeight: 700, fontFamily: F.body, cursor: "pointer" }}
            >
              Skip listening this session
            </button>
            <button
              onClick={() => setNudgeDismissed(true)}
              style={{ padding: "9px 14px", borderRadius: 999, border: `1px solid ${C.line}`, background: "transparent", color: C.inkSoft, fontSize: 13, fontWeight: 700, fontFamily: F.body, cursor: "pointer" }}
            >
              Keep the sound
            </button>
          </div>
        </div>
      )}

      {/* Keyed remount per card drives the entrance "breath" (fade + brief
          input guard) so carried taps don't bleed into the next card. */}
      <CardBreath key={why.panel ? `r${idx}-why` : `r${idx}`}>{why.panel ?? card}</CardBreath>
    </PhaseShell>
  );
}

import { useState, useMemo, useEffect } from "react";
import { Volume2 } from "lucide-react";
import { C, F, headwordSize, headwordWrap } from "../../theme.js";
import { buildOptions } from "../../store/distractors.js";
import { isGlyph } from "../../store/cardRouting.js";
import { deriveGrade } from "../../store/grading.js";
import { sfxCorrect, sfxWrong } from "../../store/sfx.js";
import { useItemAudio } from "../../store/itemAudio.js";
import { langName } from "../../data/languages.js";
import { botEmit, botItem, useBotSurface } from "../../studybot/bus.js";

// Multiple choice (rung RECOGNIZED). Normally the glyph is shown and you pick the
// reading (kana) / meaning (vocab). In `audioFirst` mode — the listening card —
// the glyph is HIDDEN and you hear the clip instead: same recognition skill,
// ear-in not eye-in. A "Show it" escape reveals the glyph (deaf / muted / noisy
// contexts) and turns it back into a normal choice. correct → `good`, wrong →
// `again`, no retry. No self-grade buttons.
export default function ChoiceCard({ item, allItems, onGraded, onCantHear, audioFirst = false, reverse = false }) {
  // A glyph choice card asks "which sound is this?", exactly as kana does - never
  // "what does this mean", which is not a question about a letter.
  const isKana = isGlyph(item);
  const isJaGlyph = item.type === "kana";
  const [picked, setPicked] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const listening = audioFirst && !revealed;
  // Reinforce the pronunciation ~1s after an answer is in (respects the auto-pronounce
  // preference). autoplay:false so a plain choice never speaks the answer up front.
  const { reinforce, settled } = useItemAudio(item, { autoplay: false });

  // Options field: reverse recognition and listening-kana both offer GLYPH options
  // (the answer is the Japanese); every other case uses the normal field (meaning /
  // reading). Rebuild when the listening mode flips ("Show it").
  const options = useMemo(
    // byEar: while the prompt is a CLIP, a peer that sounds like this item is a
    // second right answer to "what did you hear" — and picking it is graded wrong,
    // which drops a rung. Flipped off by "Show it", because once the word is on
    // screen the prompt is no longer lossy and those peers are good distractors
    // again. See buildOptions.
    () => buildOptions(item, allItems, 4, reverse || (listening && isKana) ? "front" : null, { byEar: listening }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [item.id, listening]
  );

  useEffect(() => {
    setPicked(null);
    setRevealed(false);
  }, [item.id]);

  const answered = picked !== null;
  const grade = answered ? deriveGrade({ kind: "mc", correct: options[picked].correct }) : null;
  // Font follows the SCRIPT, not the card kind: a Japanese glyph wants the JP face,
  // a Latin one (é, eau, sch) must not - it would render an accent in a kana font.
  const optionFont = reverse ? F.jp : listening && isJaGlyph ? F.jp : isJaGlyph ? F.mono : F.body;

  // StudyBot (test builds only): what is on screen — the prompt as printed (none
  // while it is a sound), the options by text. Never which one is correct.
  const cardKind = audioFirst ? "listen:choice" : reverse ? "choice:reverse" : "choice";
  useBotSurface(
    2,
    {
      screen: answered ? "feedback" : "question",
      item: botItem(item, {
        card: cardKind,
        prompt: listening ? "" : reverse ? item.meaning : item.front,
        choices: options.map((o, i) => ({ id: `c${i}`, text: o.text })),
        audio: listening,
      }),
    },
    [item.id, listening, answered, options]
  );

  return (
    <div
      data-testid="choice-card"
      data-card-kind={cardKind}
      style={{ display: "flex", flexDirection: "column", flex: 1, gap: 16 }}
    >
      <div style={{ fontSize: 13, color: C.inkSoft, fontWeight: 600, textAlign: "center" }}>
        {listening ? "Which one did you hear?" : reverse ? `Which is this in ${langName(item.lang)}?` : isKana ? "Which sound is this?" : "What does this mean?"}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          background: C.surface,
          border: `1px solid ${C.line}`,
          borderRadius: 20,
          padding: "28px 20px",
        }}
      >
        {listening ? (
          // onCantHear tells the session the learner could not hear it - a signal
          // about the ROOM more often than about the word. See TypeCard.
          // The escape is for BEFORE an answer. Once one is in, the right option is
          // already green: "Show it" there used to clear the pick (setPicked(null)) and
          // let the learner re-pick for a `good` grade. Hidden once answered, as on
          // TypeCard, and the handler refuses a late tap anyway.
          <ListenPrompt
            item={item}
            showEscape={!answered}
            onShowIt={() => { if (answered) return; onCantHear?.(item.id); setRevealed(true); }}
          />
        ) : reverse ? (
          <span style={{ fontSize: 28, fontWeight: 600, textAlign: "center" }}>{item.meaning}</span>
        ) : (
          <span style={{ fontFamily: F.jp, fontSize: headwordSize(item.front, 64), fontWeight: 500, lineHeight: 1.08, ...headwordWrap }}>{item.front}</span>
        )}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {options.map((o, i) => {
          let bg = C.surface;
          let border = C.line;
          let color = C.ink;
          if (answered) {
            if (o.correct) {
              bg = C.matcha; border = C.matcha; color = "#fff";
            } else if (i === picked) {
              bg = C.shu; border = C.shu; color = "#fff";
            } else {
              color = C.locked;
            }
          }
          return (
            <button
              key={i}
              data-testid="option"
              data-correct={String(o.correct)}
              disabled={answered}
              onClick={() => {
                if (answered) return;
                options[i].correct ? sfxCorrect() : sfxWrong();
                setPicked(i);
                // After "Show it" the learner has said they cannot hear: the clip still
                // plays, but Continue does not wait for it.
                reinforce({ wait: !revealed });
                // The answer as the card now shows it: the option it turns green.
                botEmit("feedback", { itemId: item.id, right: !!options[i].correct, answer: options.find((x) => x.correct)?.text ?? "", given: options[i].text });
              }}
              style={{
                padding: "16px 12px",
                borderRadius: 12,
                border: `1.5px solid ${border}`,
                background: bg,
                color,
                fontSize: 16,
                fontWeight: 600,
                fontFamily: optionFont,
                cursor: answered ? "default" : "pointer",
                minHeight: 56,
              }}
            >
              {o.text}
            </button>
          );
        })}
      </div>

      {/* Continue waits for the word to actually be HEARD: the reinforcement clip
          plays ~1s after the answer, and dismissing the card used to outrun it.
          `settled` is true whenever nothing will play — audio off, WebDriver, or no
          clip for this item in the manifest — so a silent item never waits. While it
          IS waiting the button must LOOK waiting; a full-strength button that ignores
          taps reads as a broken app. */}
      {answered && (
        <button
          disabled={!settled}
          data-bot-main="1" onClick={() => onGraded(grade)}
          style={{ padding: 16, borderRadius: 14, border: "none", background: C.ai, color: "#fff", fontSize: 16, fontWeight: 700, fontFamily: F.body, cursor: settled ? "pointer" : "default", opacity: settled ? 1 : 0.55, transition: "opacity 140ms ease" }}
        >
          Continue
        </button>
      )}
    </div>
  );
}

// Kept as its own component so `useItemAudio` (which autoplays on mount) is only
// active in listening mode — a plain choice never auto-speaks and gives itself away.
function ListenPrompt({ item, onShowIt, showEscape = true }) {
  const { play, active } = useItemAudio(item);
  return (
    <>
      <button
        onClick={play}
        aria-label="Play the sound"
        style={{ width: 72, height: 72, borderRadius: "50%", border: `2px solid ${C.ai}`, background: active ? C.ai : C.aiSoft, color: active ? "#fff" : C.aiDeep, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "background 150ms" }}
      >
        <Volume2 size={30} />
      </button>
      {showEscape && (
        <button
          data-bot="show"
          onClick={onShowIt}
          style={{ border: "none", background: "transparent", color: C.inkSoft, fontSize: 12, fontWeight: 700, fontFamily: F.body, cursor: "pointer", textDecoration: "underline" }}
        >
          Can't hear it? Show it
        </button>
      )}
    </>
  );
}

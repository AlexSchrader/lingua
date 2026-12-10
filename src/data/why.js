// The "why" note registry: one import per language that has notes. A lesson's note
// is the rule behind what it teaches (src/data/<lang>/why.js has the shape). The
// app shows it after a missed answer; validateWhyNotes (contract.js) checks every
// note on `npm run validate:content`.
//
// Adding a language's notes = create src/data/<lang>/why.js and add one import +
// one spread here. Languages with no file simply have no notes yet.
import { JA_WHY } from "./ja/why.js";
import { FR_WHY } from "./fr/why.js";
import { ES_WHY } from "./es/why.js";
import { DE_WHY } from "./de/why.js";

export const WHY_NOTES = { ...JA_WHY, ...FR_WHY, ...ES_WHY, ...DE_WHY };

// The lesson an item belongs to, from its id: "ja-u20l1-tsukaimasu" → "ja-u20l1".
// Item ids are pattern-checked by the contract, so this cannot drift from the data.
export function lessonIdOf(itemId) {
  const m = /^([a-z]{2}-u\d+l\d+)-/.exec(String(itemId ?? ""));
  return m ? m[1] : null;
}

// The note for a lesson, or null. Accepts a lesson id or an item id.
export function whyFor(id) {
  if (!id) return null;
  return WHY_NOTES[id] ?? WHY_NOTES[lessonIdOf(id)] ?? null;
}

import { validateContent, validateWhyNotes } from "../src/data/contract.js";
import { UNITS, LANGUAGES } from "../src/data/index.js";
import { WHY_NOTES } from "../src/data/why.js";

const content = validateContent(UNITS, LANGUAGES);
// "Why" notes (src/data/<lang>/why.js) are checked with the content they explain.
const why = validateWhyNotes(WHY_NOTES, UNITS);
const errors = [...content.errors, ...why.errors];
const warnings = [...content.warnings, ...why.warnings];

if (warnings.length) {
  console.warn(`\nContent warnings (${warnings.length}):`);
  warnings.forEach((w) => console.warn(`  ⚠  ${w}`));
}

if (errors.length) {
  console.error(`\nContent errors (${errors.length}):`);
  errors.forEach((er) => console.error(`  ✗  ${er}`));
  console.error("\nContent validation FAILED.");
  process.exit(1);
}

console.log(`Content OK — ${UNITS.length} unit(s), ${Object.keys(WHY_NOTES).length} why note(s), 0 errors, ${warnings.length} warning(s).`);

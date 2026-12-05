// One-Sentence Moon Restaurant Review — entry program.
//
// Writes a single original sentence — a restaurant review of the Moon,
// written as if the reviewer has just eaten there — to /output/entry.txt.
// The sentence lands in one breath: a verdict, a complaint, a
// recommendation, the atmosphere, and the bill.
//
// Run: node main.ts
// The output directory can be overridden with the OUTPUT_DIR variable
// (the grader runs it with the default, /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: one sentence, 1-240 characters, as the gate requires.
// The conceit is a restaurant that serves the Moon itself — one grey rock
// in twelve disguises — and bills you for the air you breathed.
const REVIEW =
  "Four stars: the crater dining room is silent as a vacuum, the Earthrise is free, " +
  "and the chef serves one grey rock twelve ways — but the bill itemises " +
  "the oxygen, so go once, sit by the window, and eat before you arrive.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space, and a single sentence.
function checkReview(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 240) {
    throw new Error(`review is ${trimmed.length} characters, must be 1-240`);
  }
  if (trimmed !== text) {
    throw new Error("review has leading or trailing white space");
  }
  if (/\n/.test(text)) {
    throw new Error("review must be a single line");
  }
  // One sentence: exactly one terminal full stop, at the end.
  const stops = (text.match(/\./g) ?? []).length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error("review must be exactly one sentence");
  }
}

function main(): void {
  checkReview(REVIEW);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, REVIEW, "utf8");
  console.log(`wrote ${REVIEW.length} characters to ${outPath}`);
}

main();

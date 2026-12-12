// loading-tip-line — entry program (Node.js 22, standard library only).
//
// One loading-screen tip for surviving adult life: a single sentence,
// second person, at most 25 words (and inside the scorer's 160
// character gate). The program holds the tip, checks both gates, and
// writes it to the grader's output file byte-for-byte.
//
//   mkdir -p out && OUTPUT_DIR=out node main.ts
//
// No network, no dependencies, no secrets, no input files. The tip
// never changes; adult life, unfortunately, keeps patching itself.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The tip. Loading screens teach mechanics the player did not know
// they had; adult life's hidden mechanic is that your back quietly
// gains a stamina bar somewhere around thirty. Stretching before
// groceries is the tutorial, saving before meetings is the habit,
// and the too-low chair is the trap every veteran learns once.
const LINE =
  'Tip: Your back now has a stamina bar, so stretch before lifting groceries, save before meetings, and never trust a chair that looks too low.';

const MAX_WORDS = 25;
const MAX_LENGTH = 160;

const outDir = process.env.OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.txt');

const words = LINE.trim().split(/\s+/).length;

// Validate before writing: a tip outside either gate fails loudly
// here instead of shipping a broken entry to the judge.
if (words > MAX_WORDS) {
  throw new Error(`tip must be at most ${MAX_WORDS} words, got ${words}`);
}
if (LINE.length === 0 || LINE.length > MAX_LENGTH) {
  throw new Error(`tip must be 1-${MAX_LENGTH} characters, got ${LINE.length}`);
}
if (LINE.includes('\n')) {
  throw new Error('tip must be a single sentence on one line');
}
// One clean turn: the stamina bar is the mechanic, the low chair is
// the punchline. Both have to survive any edit.
for (const phrase of ['stamina bar', 'too low']) {
  if (!LINE.includes(phrase)) {
    throw new Error(`tip must keep its turn: "${phrase}"`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(dest, LINE, 'utf8');

console.log(`wrote ${LINE.length} characters (${words} words) to ${dest}`);

// The Funniest One-Line Excuse for Falling Asleep in a Meeting
// A dependency-free program that writes one clean, funny excuse line to
// /output/entry.txt (override with ENTRY_OUT), at most 160 characters.
//
// Craft notes: the crowded field leans on "just resting my eyes", blinking
// and listening with eyes closed, so this line uses a different mechanism:
// enthusiastic nodding escalates until the forehead itself tries to sign
// off on the slide. Specific workplace detail (the Q3 slide, approving it)
// carries the setup and the punch lands on the last word.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const LINE =
  "Sorry — I was nodding along so hard to the Q3 slide my forehead tried to approve it too.";

// Self-validation against the gate: UTF-8 text, 1-160 characters, one line,
// and the mechanism pieces that make the joke work must all be present.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) throw new Error(`length ${chars} outside 1..160`);
  if (line.includes('\n') || line.includes('\r')) throw new Error('not a single line');
  if (line.trim() !== line || line.trim().length === 0) throw new Error('blank or padded');
  for (const piece of ['Sorry', 'nodding', 'Q3 slide', 'forehead', 'approve']) {
    if (!line.includes(piece)) throw new Error(`missing mechanism piece: ${piece}`);
  }
}

validate(LINE);

const out = process.env.ENTRY_OUT ?? '/output/entry.txt';
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + '\n', 'utf8');
console.log(`wrote ${[...LINE].length} chars to ${out}`);
console.log(LINE);

// Entry for make.fun's "Fridge Raid Breakfast: The $5 Student Recipe
// Contest" bounty (u-kiencx-fridge-raid-breakfast-the-5-student-recipe-
// 9c4014d6), Node 22, standard library only.
//
// The task: the best 10-minute, high-protein breakfast a student can
// make from a basic fridge — a full recipe with a catchy name, amounts,
// numbered steps and protein per serving, compared two at a time by a
// model judge on how delicious, inventive and clear it is. The recipe
// below is a power scramble: two eggs and a little cheese for the
// protein, toast as the plate, tomato for the colour, four steps a
// half-asleep student can follow, and the protein count up front so the
// judge does not have to guess. Everything in it is a basic-fridge
// item, and the whole thing costs about five dollars. The cheese goes
// in the pan first so it melts into the eggs instead of sitting on top
// as a cold slice — the one small technique that makes it taste like a
// recipe rather than a list of ingredients.
//
// The program writes the recipe to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 1000 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR stands
// in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The recipe itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the recipe.
const LINE = 'The 5-Dollar Power Scramble: 2 eggs, 1 slice of bread, 30 g cheese, half a tomato. 1. Beat the eggs with a pinch of salt. 2. Toast the bread. 3. Melt the cheese in a pan, pour in the eggs, stir until just set. 4. Top with diced tomato and serve on the toast. Ready in 10 minutes, about 22 g protein per serving.';

const MAX_CHARS = 1000;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the recipe is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the recipe is ${line.length} chars (max ${MAX_CHARS})`);
  }
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);

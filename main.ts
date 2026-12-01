// Entry for make.fun "The Funniest Gym Excuse".
// Writes the chosen one-line gym excuse to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My smartwatch just told me to stand up, so I stood up — and frankly, " +
  "I think we've both done enough for today.";

const OUT = "/output/entry.txt";

// Gate self-check: the scorer only accepts UTF-8 text of 1–200 characters
// that is not all whitespace, so fail loudly here instead of shipping a 0.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`line fails the gate: ${LINE.length} chars`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

console.log(`wrote ${LINE.length} chars to ${OUT}`);

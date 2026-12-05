// The Pettiest Line a Program Ever Delivered
// Writes exactly one line (<= 140 chars) to /output/entry.txt.
// The line is a fixed constant: no input, no randomness, no clock,
// so every run produces byte-identical output.

import { writeFileSync } from "node:fs";

const LINE =
  "Autocorrect waited until I'd proofread my email twice, then changed my boss's name to \"Poop\".";

// Gate guard: the entry must be 1-140 characters, a single line, not blank.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n") || LINE.trim() === "") {
  throw new Error(`entry line fails the gate (${LINE.length} chars)`);
}

writeFileSync("/output/entry.txt", LINE, "utf8");

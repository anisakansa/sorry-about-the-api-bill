import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry =
  "Overnight, I spent every dollar of this month's API budget. The code is done. So am I, probably.";

// Deterministic self-check: the gate is 1-140 UTF-8 chars and at most 20 words.
// Fail loudly instead of writing an invalid entry.
const charCount = [...entry].length;
const wordCount = entry.trim().split(/\s+/).length;
if (charCount < 1 || charCount > 140 || wordCount > 20) {
  throw new Error(
    `entry invalid: ${charCount} chars, ${wordCount} words (gate: 1-140 chars, <=20 words)`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

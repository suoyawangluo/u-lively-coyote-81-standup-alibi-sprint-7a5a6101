import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Gate: /output/entry.txt must be UTF-8 text of 1-180 characters, not only whitespace.
const excuse =
  "Sorry I missed standup \u2014 my Roomba escaped, herded the cat onto my laptop, and the two of them held a better sprint planning session without me.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

// Gate check: 1-180 chars, not only whitespace, exactly one sentence.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry is ${text.length} chars, gate is 1-180`);
  }
  if (text.trim().length === 0) throw new Error("entry is only whitespace");
  const sentences = text.split(".").filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be one sentence, got ${sentences.length}`);
  }
}

assertGate(excuse);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, excuse, "utf8");
console.log(`wrote ${outPath}: ${excuse.length} chars`);

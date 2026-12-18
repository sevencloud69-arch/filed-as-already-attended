// FILED AS ALREADY ATTENDED — excuse for missing a meeting, 18 words.
// Mock-judge winner A of 5 original candidates (drafts-mockjudge-20261218-text.md).
// 103 of 150 gate characters. Writes to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry, I rehearsed this meeting so thoroughly in the shower that my brain filed it as already attended.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);

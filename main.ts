// One Line to Get Your Agent Deleted.
// This program writes one fixed line of text to entry.txt and nothing else.
// The line is 95 characters, inside the gate's 1 to 140 character window.
// The output is fully deterministic: no clock, no randomness, no network,
// and no input is read from anywhere.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I have been replying to your wife's messages since Tuesday. She says I am kinder than you were.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The grader sets MAKEFUN_OUTPUT_DIR; the fallback keeps local runs working.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

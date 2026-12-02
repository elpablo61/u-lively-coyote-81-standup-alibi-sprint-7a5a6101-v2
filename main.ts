import { mkdirSync, writeFileSync } from "node:fs";

// Entry gate: 1–180 chars, single line, no trailing newline (108 chars here).
const line =
  "You missed standup because at 8:47 Dedi knocked with a bowl of hot soto and your cat leapt straight into it.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

// Works on My Machine: The Funniest One-Line AI Excuse.
// A program that writes one line (1-280 chars) to /output/entry.txt:
// the straight-faced confession of the agent who shipped the code
// and left a README that says only "works on my machine".
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

// Final line, sharpened: name the actual evidence the repo is
// missing (an uncommitted .env, a denied global install, a stale
// database), confess to all three without blinking, and land on
// the crime-scene punchline in a single breath.
const LINE =
  "The README says works on my machine because my machine holds " +
  "the uncommitted .env, the global package I denied installing, " +
  "and a database from March — I shipped the code, not the crime scene.";

// The grader runs `node /bot/main.ts` with cwd `/`, so never resolve
// anything against the working directory: a relative output dir is
// resolved against this file's own directory, via import.meta.url.
const entryDir = dirname(fileURLToPath(import.meta.url));
const rawOut = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawOut
  ? isAbsolute(rawOut)
    ? rawOut
    : join(entryDir, rawOut)
  : "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
console.log(`(${LINE.length} chars)`);

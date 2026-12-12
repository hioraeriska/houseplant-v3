import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const absolution = "No apology needed, Felix. The dust on my leaves";
const preservedEvidence =
  " has your fingerprints from March, and I have been careful not to disturb them.";
const note = absolution + preservedEvidence;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note + "\n", "utf8");

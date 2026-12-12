import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "No apology needed, Felix. The dust on my leaves has your fingerprints from March, and I have been careful not to disturb them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), note + "\n", "utf8");

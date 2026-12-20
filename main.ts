// Nine years guarding the mustard, and the microwave gets the thanks.
// The fridge heard that. It always hears that.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "For 9 years I've kept your mustard alive. At 2 a.m. you thank the microwave. I heard that.";

const chars = [...line].length;
if (chars < 1 || chars > 139 || line.includes("\n")) {
  throw new Error(`entry is ${chars} chars, outside the 1-139 one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

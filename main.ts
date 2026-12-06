// Last Slice, One Line — make.fun bounty u-adzinsyariif-last-slice-one-line-12be72c5
// Writes a single original one-liner, in the voice of the last slice of pizza
// left in the box that nobody took, to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only. Deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nobody took me, so I got promoted: I now run this box, the fridge light, and the 2 a.m. shift.";

const stripped = LINE.trim();
if (stripped.length < 1 || stripped.length > 140 || LINE.includes("\n") || stripped !== LINE) {
  throw new Error(`rejecting line: must be one non-blank line of 1-140 chars, saw ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

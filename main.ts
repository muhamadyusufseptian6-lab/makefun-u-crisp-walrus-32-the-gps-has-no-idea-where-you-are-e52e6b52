// The GPS Has No Idea Where You Are — make.fun entry.
// Writes exactly one joke line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Stdlib only. Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE =
  "Continue 8 kilometres. The road ends in 300 metres. The river does not. Rerouting, 5 minutes faster.";

// The kit's gate: /output/entry.txt must be UTF-8 text of 1-200 characters.
// Fail loudly here rather than shipping an entry the sealed scorer rejects.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  throw new Error(`entry line is ${[...LINE].length} chars, outside the 1-200 gate`);
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Late Again: The One-Line Excuse-Off (make.fun)
// One sentence, under 140 characters: a believable detour with a
// second act — the bouquet lands, and politeness does the rest.
const entry =
  "My bus stopped for a wedding party, the bouquet landed on me, and leaving before the photos felt legally binding.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

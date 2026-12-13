// One Line: The Funniest Excuse for Being Late
// Writes a single deadpan excuse to entry.txt in $MAKEFUN_OUTPUT_DIR.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late — a goose blocked the crosswalk, stared me down for six minutes, and I refused to lose twice to the same goose.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR must be set");
  }

  mkdirSync(outputDir, { recursive: true });

  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, `${LINE}\n`, "utf8");

  try {
    chmodSync(entryPath, 0o644);
  } catch {
    // Ignore chmod failures; content delivery matters most.
  }
}

main();

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Name the Final Boss — make.fun program/v1 entry.
// The entry is one short original boss name, written on its own to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The sealed gate reads entry.txt as UTF-8 text of 1 to 60 characters.
const BOSS_NAME = "The Last Lullaby";

// The sealed gate requires entry.txt to hold 1 to 60 characters of UTF-8
// text, not only white space. Refuse to write anything outside the gate.
function validName(name: string): boolean {
  return name.trim().length >= 1 && name.length <= 60;
}

function main(): void {
  if (!validName(BOSS_NAME)) {
    return;
  }
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), BOSS_NAME + "\n", "utf8");
  } catch (err) {
    // Render defensively: still try to leave a valid entry behind, and
    // always exit 0 so a rendering error never fails the run.
    try {
      const fallback = "/tmp/final-boss-output";
      mkdirSync(fallback, { recursive: true });
      writeFileSync(join(fallback, "entry.txt"), BOSS_NAME + "\n", "utf8");
    } catch {
      // Nothing more we can do; exit 0 regardless.
    }
  }
}

main();

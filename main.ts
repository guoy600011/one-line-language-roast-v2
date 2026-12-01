// One-Line Language Roast v2 — entry program.
//
// Writes the roast, one line, to /output/entry.txt.
// The gate wants UTF-8 text of at most 160 characters, not only
// whitespace, so the file holds exactly the line and nothing else:
// no trailing newline, no decoration.
//
// The roast, aimed at TypeScript: the type system makes you prove
// your types at compile time, then erases every trace of them
// before the code runs. The jab is one specific absurdity people
// who actually write TypeScript recognise on sight.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "TypeScript: JavaScript that makes you prove your types at compile time, then deletes all the evidence before it runs.";

// The roast is only worth judging if it clears the gate, so make the
// gate check a named step instead of an assumption buried in the writer.
function assertFitsGate(): void {
  const chars = LINE.length;
  if (chars < 1 || chars > 160) {
    throw new Error(`roast is ${chars} chars; the gate allows 1-160`);
  }
}
assertFitsGate();

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();

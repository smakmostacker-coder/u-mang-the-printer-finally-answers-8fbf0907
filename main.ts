// The Printer Finally Answers — make.fun entry.
// Writes a single line (the office printer's comeback to everyone staring
// at it) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22+, standard library only, deterministic, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have printed 12,847 pages for this office and not one of them said thank you — so this last sheet is mine.";

// Gate validation, mirroring the competition gate: 1-240 characters,
// single line, not only whitespace.
function validate(line: string): void {
  if (line.length < 1 || line.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

validate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);

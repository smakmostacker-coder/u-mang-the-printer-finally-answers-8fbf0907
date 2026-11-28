// The Printer Finally Answers — make.fun entry.
// Writes a single line (the office printer's comeback to everyone staring
// at it) to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22+, standard library only, deterministic, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The competition gate accepts exactly one line of 1-240 characters that
// is not only whitespace. These caps mirror it, so a bad line fails here
// with a named reason instead of silently reaching the judge as invalid.
const MIN_CHARS = 1;
const MAX_CHARS = 240;

const LINE =
  "I have printed 12,847 pages for this office and not one of them said thank you — so this last sheet is mine.";

// Normalise once: stray leading/trailing whitespace never reaches the
// gate, and the trimmed text is what gets validated and written.
const ENTRY = LINE.trim();

// Each failure gets its own error, so a rejected line says exactly which
// gate rule it broke instead of a generic "invalid entry".
function validate(line: string): void {
  if (line.length < MIN_CHARS) {
    throw new Error(`entry is empty, must be at least ${MIN_CHARS} character`);
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, over the ${MAX_CHARS}-character limit`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line, no line breaks allowed");
  }
  if (!/\S/.test(line)) {
    throw new Error("entry must contain at least one visible character, not only whitespace");
  }
}

validate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);

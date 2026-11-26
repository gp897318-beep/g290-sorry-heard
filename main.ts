// g290-sorry-heard: writes one single-line smart-speaker apology to
// /output/entry.txt. Chosen from 10 distinct candidates (see comparison.md):
// the "set a timer" / "set a tiger free" mishearing — a bureaucratic device
// formally withdrawing a tiger it just released. The apology, the
// mishearing and the undercut are all in the device's own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'Sorry. You said "set a timer," I heard "set a tiger free," and I would like to formally withdraw that tiger.';

// The gate needs exactly one line of UTF-8 text, 1 to 140 characters, not
// only white space — no trailing newline, so the file is the apology alone.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error("entry must be one line of 1-140 characters");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const out = join(dir, "entry.txt");
writeFileSync(out, LINE, "utf8");

// Read back what was written: the file the judge sees must be byte-identical
// to the line above, one line of 108 characters, no trailing newline.
import { readFileSync } from "node:fs";
const written = readFileSync(out, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the chosen line");
}
console.log(`wrote ${written.length} characters to ${out}`);

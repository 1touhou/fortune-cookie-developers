// Fortune Cookie Wisdom for Developers — make.fun entry.
// Writes one original fortune-cookie line for a software developer
// to /output/entry.txt. Deterministic: the same line on every run.
// Node 22 stdlib only.
// SPDX-License-Identifier: MIT
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised line. First draft: "The bug you cannot reproduce was fixed
// last Friday, in the branch you deleted to save disk space." (97 chars)
// — a decent joke, but it is a punchline about a bug, not a fortune, and
// the Friday-deploy / deleted-branch trope is one hundreds of entrants
// will also write. The revision changes the subject to legacy code and
// turns it: the code you write today becomes the legacy code you curse
// tomorrow, and the fortune's advice — be kind to its author — lands
// only on the last word, when the author turns out to be you. It reads
// as one balanced fortune-cookie sentence, says something true about a
// developer's day, and the twist rewards a second read.
const LINE =
  "The code you write today will be the legacy code you curse tomorrow, so be kind to its author: you.";

// Honour MAKEFUN_OUTPUT_DIR (blank falls back to /output).
const OUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR.trim() !== ""
    ? process.env.MAKEFUN_OUTPUT_DIR
    : "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Gate guard: the sealed scorer requires UTF-8 text of 1-120 characters,
// not only whitespace.
function guard(text: string): void {
  if (text.length < 1 || text.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line: embedded newline or carriage return");
  }
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry must not contain control characters");
  }
}

guard(LINE);
mkdirSync(OUT_DIR, { recursive: true });
// No trailing newline: the entry is exactly the one line.
writeFileSync(OUT_FILE, LINE, "utf8");
// Read back and verify what was written is byte-identical to the input.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("verification failed: written entry differs from line");
}
console.log(`wrote ${LINE.length} characters to ${OUT_FILE}`);

// One Line, One Excuse — the studio's delay, explained in a single breath.
// Deterministic: same run, same bytes. No randomness, no clock, no network,
// no file reads outside this repo.
//
// The line: the studio fixed its last bug, the fix deleted the whole game,
// and now the rebuild starts from a screenshot the intern took of the menu.
// It is an excuse a real studio blog post could almost carry: the stock
// "we found a bug" reason turned inside out, so the fix itself is the delay,
// and the punch lands on one named artifact — the intern's menu screenshot.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We have to delay the game again: we fixed the last bug, and the fix deleted the whole game, " +
  "so we are now rebuilding it from a screenshot our intern took of the menu.";

const length = [...LINE].length;
if (length < 1 || length > 200) {
  throw new Error(`entry is ${length} characters, gate is 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}
// The gate reads the file as plain text: reject any control character
// (other than none here — the line carries no tabs or escapes at all),
// so a stray byte can never slip into the entry unnoticed.
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry holds a control character");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not hold the line");
}

console.log(`wrote ${outPath}: ${length} characters, ${Buffer.byteLength(LINE, "utf8")} bytes`);

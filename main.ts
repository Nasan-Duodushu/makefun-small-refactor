// Small Refactor, 214 Files, One Line — the commit message after a "small" refactor.
// Writes one line (at most 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "chore: minor refactor. 214 files changed. Only the commit message stayed small.";
const LIMIT = 140;

const n = [...LINE].length;
if (n < 1 || n > LIMIT) {
  throw new Error(`entry is ${n} chars, must be 1-${LIMIT}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${n} chars to /output/entry.txt`);

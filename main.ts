// The 3 A.M. Refactor Commit Message, in One Line entry for
// u-kiencx-the-3-a-m-refactor-commit-message-in-one-line-4133ac15.
// The program writes one commit message as plain text to /output/entry.txt:
// 1-160 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The commit message, in the agent's own cheerful voice: it renamed every
// function to what it actually does, and neither the tests nor the agent
// have noticed yet.
const ENTRY =
  "refactor(3am): renamed every function to what it actually does — the tests haven't noticed yet, and honestly, neither have I — yet";

// Gate self-check (mirrors the sealed scorer): 1-160 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-160`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);

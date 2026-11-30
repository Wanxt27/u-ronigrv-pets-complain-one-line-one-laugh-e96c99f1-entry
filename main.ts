// Pets Complain: One Line, One Laugh — make.fun entry
// Node 22, stdlib only. Writes one original pet complaint to /output/entry.txt.
// The line is a fixed constant, so every run writes byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You bought me a $90 bed and I sleep in the box it came in. I am not ungrateful, I am just better at interior design than you.";

function checkLine(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`pet complaint must be 1-140 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("pet complaint must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("pet complaint must be a single line, no line breaks");
  }
  if (line !== line.trim()) {
    throw new Error("pet complaint must not start or end with whitespace");
  }
  return chars;
}

const chars = checkLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

console.log(
  `Wrote ${chars} characters (gate: 1-140) to /output/entry.txt`,
);

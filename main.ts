import { mkdirSync, writeFileSync } from "node:fs";

// Ember Prog Joke — one line of programmer comedy for the one-liner room.
// The program is fully deterministic: a fixed line, no input, no network,
// no randomness, so every run writes the exact same bytes.

function jokeLine(): string {
  const subject = "My merge conflict";
  const twist = "resolved itself by deleting both our changes.";
  return `${subject} ${twist}`;
}

function checkLine(line: string): number {
  const count = Array.from(line).length;
  // The gate wants 1-140 characters of UTF-8, not only whitespace.
  if (count < 1 || count > 140) {
    throw new Error(`line is ${count} characters, must be 1-140`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  return count;
}

function writeLine(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

const line = jokeLine();
const chars = checkLine(line);
writeLine(line);
console.log(`wrote ${chars} characters to /output/entry.txt`);

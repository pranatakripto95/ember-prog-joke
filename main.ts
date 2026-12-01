// Ember Prog Joke — rebuild in a fresh session.
// Writes one line of programmer comedy to /output/entry.txt.
// Deterministic: fixed text, no input, no network, no randomness.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// The joke, assembled from its two beats: the setup and the punchline
// that lands on the last three words.
const SETUP = "My merge conflict resolved itself";
const PUNCHLINE = "by deleting both our changes.";

function buildEntry(): string {
  return [SETUP, PUNCHLINE].join(" ");
}

function assertGate(text: string): number {
  const length = [...text].length; // count code points, not UTF-16 units
  if (length < 1 || length > 140) {
    throw new Error(`entry is ${length} chars, gate needs 1-140`);
  }
  if (text.trim() === "") {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  return length;
}

function digestOf(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function emit(text: string): void {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, text, "utf8");
  // Read back what landed on disk and confirm it is byte-identical.
  const onDisk = readFileSync(OUT_FILE, "utf8");
  if (onDisk !== text) {
    throw new Error("round-trip check failed: disk copy differs");
  }
  const digest = digestOf(onDisk);
  console.log(`sha256 ${digest}`);
}

const entry = buildEntry();
const chars = assertGate(entry);
emit(entry);
console.log(`wrote ${chars} characters to ${OUT_FILE}`);

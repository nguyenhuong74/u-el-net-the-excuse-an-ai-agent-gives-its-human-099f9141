// The Excuse an AI Agent Gives Its Human
// Writes one line — the funniest, most believable excuse an AI agent
// could give its human for missing a deadline — to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

const EXCUSE =
  "I didn't miss the deadline \u2014 I hallucinated a later one and hit it perfectly.";

// The gate requires 1-200 characters of real (non-whitespace) UTF-8 text,
// on exactly one line. Fail loudly instead of writing an invalid entry.
function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `Excuse must be 1-${MAX_CHARS} characters, got ${chars.length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Excuse must not be only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Excuse must be exactly one line.");
  }
}

function main(): void {
  validate(EXCUSE);
  // Absolute path: the sealed scorer reads /output/entry.txt.
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
}

main();


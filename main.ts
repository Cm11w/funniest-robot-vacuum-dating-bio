// Funniest Robot Vacuum Dating Bio — entry for
// make.fun bounty u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
//
// Writes one line (38 characters) to /output/entry.txt:
// a dating-app bio in the vacuum's own voice. "I eat out every
// night" reads like a normal bio line — until the second sentence
// flips it: the vacuum means it literally. It eats off the floor.
//
// Deterministic: no input, no network, no randomness, no clock.
// The same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const BIO = "I eat out every night. Off your floor.";

// The gate allows 1 to 160 characters and rejects whitespace-only text:
// refuse to write anything else rather than submit an entry the
// scorer would mark invalid.
if (BIO.length < 1 || BIO.length > 160 || BIO.trim().length === 0) {
  throw new Error(`bio is ${BIO.length} characters, outside the 1-160 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BIO, "utf8");

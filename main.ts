// The Solana One-Liner Open — writes one line of copy pitching Solana to /output/entry.txt.
// Deterministic: the same fixed line is written on every run, no randomness, no network, no clock.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Solana sends money and powers apps in about a second, for less than a penny — thousands of payments at once, and no waiting room.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

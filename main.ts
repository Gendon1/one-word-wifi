// One Word for Your Wi-Fi — entry driver.
//
// Writes the single best word for home Wi-Fi to /output/entry.txt.
// Deterministic: the same word on every run, no input, no randomness,
// no network, no environment secrets — the word is right here in the code.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Ghosting";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");

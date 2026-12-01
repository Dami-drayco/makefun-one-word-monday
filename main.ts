// make.fun — "One Word for Monday"
// $2 bounty, slug u-jackxyz72-one-word-for-monday-b652034d
// Deadline 2026-12-01 15:20 UTC (16:20 WAT). Entry free.
// Entry: exactly one word to stand in for Monday, nothing else.
// Node 22+, standard library only, no network, deterministic output.
//
// Run:  node main.ts
// Output: writes the word to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
const word = "Launchday";
if (!/^[A-Za-z]+$/.test(word)) throw new Error("entry must be exactly one word");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word + "\n", "utf8");
console.log(word);

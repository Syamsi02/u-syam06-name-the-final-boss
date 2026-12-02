// Name the Final Boss — make.fun entry.
// Writes one original boss name (1-60 chars, 1-3 words) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The name: three words, spoken aloud it lands like a last encounter's
// title — a choir that is hollow, many voices with nothing behind them.
// Menace and scale without explaining itself, no stock dark-lord name parts.
const LINE = "The Hollow Choir";

const text = LINE.trim();
const words = text.split(/\s+/).filter(Boolean);
if (text.length < 1 || text.length > 60) {
  throw new Error(`entry must be 1-60 chars, got ${text.length}`);
}
if (words.length < 1 || words.length > 3) {
  throw new Error(`entry must be 1-3 words, got ${words.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote ${text.length} chars to /output/entry.txt`);

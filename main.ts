// The Cat Can't Lick a Spoon That Clean — one line spoken by the fridge
// light at 3 a.m.: leftover, excuse, breakfast blame, and a closing turn.
// At most 160 characters, written to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "3 a.m. I watched you eat Maya's labelled tiramisu 'before it expired,' then blame the cat at breakfast — funny, the cat can't lick a spoon that clean.";

// Refuse to write anything the gate would reject: 1-160 non-blank chars.
if (entry.length < 1 || entry.length > 160 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars; the gate needs 1-160`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);

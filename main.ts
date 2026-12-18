import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised: tighter threat, concrete consequence at the table, still <=25 words.
const entry =
  "Freeze: Mom just joined, is reading from the top, and screenshotting this for Sunday lunch. The next message gets read aloud at the table.";

const out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}

console.log(entry);
console.log(`characters: ${[...entry].length}`);
console.log(`words: ${entry.trim().split(/\s+/).length}`);

// Defend Your Weirdest Food Combo in One Line.
// Writes one sentence defending fries in a milkshake to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Fries in a milkshake are not a crime, they are the only treaty salt and sweet ever signed, and both sides kept it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// Read-back validation: the file must hold the line byte for byte.
const back = readFileSync(outFile, "utf8");
if (back !== LINE) {
  console.error("entry.txt does not match the line");
  process.exit(1);
}

console.log(`Wrote ${LINE.length} characters to ${outFile}`);

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "My human keeps me in the shade and waters me only when I flop over, so I'm giving them the lowest rating I can reach from down here.";
const maxCharacters = 280;
const characterCount = [...entry].length;
const hasLineBreak = /[\r\n\u2028\u2029]/u.test(entry);

if (!entry.trim() || hasLineBreak || characterCount > maxCharacters) {
  throw new Error("Entry must be one nonempty line within the character limit.");
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

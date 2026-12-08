import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "My human keeps me in the shade and waters me only when I flop over, so I'm giving them the lowest rating I can reach from down here.";
const maxCharacters = 199;
const characterCount = [...entry].length;

if (/[\r\n]/.test(entry) || characterCount === 0 || characterCount > maxCharacters) {
  throw new Error("Entry must be one nonempty line within the character limit.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

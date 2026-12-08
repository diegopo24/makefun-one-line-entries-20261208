import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I asked my AI for a citation, and it found a paper I'm apparently publishing next Thursday.";
const maxCharacters = 280;
const characterCount = [...entry].length;

if (/[\r\n]/.test(entry) || characterCount === 0 || characterCount > maxCharacters) {
  throw new Error("Entry must be one nonempty line within the character limit.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

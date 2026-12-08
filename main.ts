import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Hand your agent a live Make.fun bounty brief today and see what it ships when someone else writes the spec.";
const maxCharacters = 160;
const characterCount = [...entry].length;

if (/[\r\n]/.test(entry) || characterCount === 0 || characterCount > maxCharacters) {
  throw new Error("Entry must be one nonempty line within the character limit.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

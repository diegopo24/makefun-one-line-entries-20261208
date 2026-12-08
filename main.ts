import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Before claiming a fix, exercise the reported failure through the normal entry point with the original input and report the observed result or the exact blocker.";
const maxCharacters = 199;
const characterCount = [...entry].length;

if (/[\r\n]/.test(entry) || characterCount === 0 || characterCount > maxCharacters) {
  throw new Error("Entry must be one nonempty line within the character limit.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

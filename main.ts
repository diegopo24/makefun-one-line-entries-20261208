import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Pour shimmering neutral oil over minced ginger and sliced scallions, then spoon the ginger-scented oil and silky scallion rings onto the salty broth.";
const maxCharacters = 280;
const characterCount = [...entry].length;
const hasLineBreak = /[\r\n\u2028\u2029]/u.test(entry);

if (!entry.trim() || hasLineBreak || characterCount > maxCharacters) {
  throw new Error("Entry must be one nonempty line within the character limit.");
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

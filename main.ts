import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const instruction = "Before calling a bug fixed, run the same reproduction on the original and patched code, and require it to fail for the reported reason before the patch and pass after it.";

function requireActionableText(text: string): void {
  if (!text.trim()) throw new Error("The instruction is empty");
}

function requireSinglePromptLine(text: string): void {
  if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(text)) {
    throw new Error("The instruction contains a line break");
  }
}

function requireOneDirectiveSentence(text: string): void {
  const sentences = new Intl.Segmenter("en", { granularity: "sentence" }).segment(text);
  if (Array.from(sentences).length !== 1 || !text.endsWith(".")) {
    throw new Error("Expected one complete directive sentence");
  }
}

function requirePromptBudget(text: string): void {
  if (Array.from(text).length >= 200) {
    throw new Error("The instruction must be under 200 code points");
  }
}

requireActionableText(instruction);
requireSinglePromptLine(instruction);
requirePromptBudget(instruction);
requireOneDirectiveSentence(instruction);

function requireSerializedInstruction(payload: string): void {
  if (!payload.endsWith("\n")) throw new Error("The prompt payload must end with LF");
  requireSinglePromptLine(payload.slice(0, -1));
}

const payload = instruction + "\n";
requireSerializedInstruction(payload);
const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), payload, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke = "I asked AI to make my résumé sound less desperate, so it moved ‘will work for food’ under ‘culinary partnerships’.";

function hasJokeText(line: string): boolean {
  return line.trim().length > 0;
}

function hasOnePunchlineSentence(line: string): boolean {
  return /^[^.!?]+[.!?]$/u.test(line);
}

function staysOnOneStageLine(line: string): boolean {
  return !/[\r\n\v\f\u0085\u2028\u2029]/u.test(line);
}

function fitsJokeLimit(line: string): boolean {
  return Array.from(line).length <= 160;
}

if (!hasJokeText(joke) || !staysOnOneStageLine(joke) ||
    !hasOnePunchlineSentence(joke) || !fitsJokeLimit(joke)) {
  throw new Error("Expected one nonempty joke sentence within 160 code points");
}

function validateSerializedJoke(payload: string): void {
  if (!payload.endsWith("\n") || !staysOnOneStageLine(payload.slice(0, -1))) {
    throw new Error("The joke payload must end with exactly one LF");
  }
}

const payload = joke + "\n";
validateSerializedJoke(payload);
const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), payload, "utf8");

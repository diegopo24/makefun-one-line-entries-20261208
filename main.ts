import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review = "My human bought a moisture meter, so now instead of guessing when to water me, she has data she can ignore.";

function reviewHasWords(review: string): boolean {
  return review.trim() !== "";
}

function reviewFitsOneLine(review: string): boolean {
  return !/[\r\n\v\f\u0085\u2028\u2029]/u.test(review);
}

function reviewHasOneSentence(review: string): boolean {
  const endings = review.match(/[.!?]/gu);
  return endings?.length === 1 && /[.!?]$/u.test(review);
}

function reviewFitsCharacterLimit(review: string): boolean {
  return [...review].length <= 199;
}

const checks = [
  [reviewHasWords(review), "an empty review"],
  [reviewFitsOneLine(review), "a line break"],
  [reviewHasOneSentence(review), "an invalid sentence count"],
  [reviewFitsCharacterLimit(review), "more than 199 code points"],
] as const;

for (const [passed, problem] of checks) {
  if (!passed) throw new Error("Plant review has " + problem);
}

function validateReviewPayload(payload: string): void {
  const [line, ...remainingLines] = payload.split("\n");
  if (remainingLines.length !== 1 || remainingLines[0] !== "" || !reviewFitsOneLine(line)) {
    throw new Error("The review payload must be one line followed by one LF");
  }
}

const payload = review + "\n";
validateReviewPayload(payload);
const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), payload, "utf8");

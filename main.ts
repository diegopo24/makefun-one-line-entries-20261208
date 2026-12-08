import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const upgrade = "Sizzle a spoonful of tomato paste in butter until brick-red, then whisk it into the instant noodle broth for a glossy, sweet-tart base that clings to every curl.";

function ensureUpgradeText(text: string): void {
  if (!text.trim()) throw new Error("The noodle upgrade needs a description");
}

function ensureUnbrokenDescription(text: string): void {
  if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(text)) {
    throw new Error("The noodle upgrade must fit on one line");
  }
}

function ensureOneCookingSentence(text: string): void {
  if (text.match(/[.!?]/gu)?.length !== 1 || !text.endsWith(".")) {
    throw new Error("Describe the noodle upgrade in one sentence");
  }
}

function ensureRecipeLength(text: string): void {
  if (Array.from(text).length > 180) {
    throw new Error("The noodle upgrade exceeds 180 code points");
  }
}

function ensureSerializedUpgrade(payload: string): void {
  if (!payload.endsWith("\n")) throw new Error("The noodle payload must end with LF");
  ensureUnbrokenDescription(payload.slice(0, -1));
}

function writeNoodleUpgrade(text: string, directory: string): void {
  ensureUpgradeText(text);
  ensureRecipeLength(text);
  ensureUnbrokenDescription(text);
  ensureOneCookingSentence(text);

  const payload = text + "\n";
  ensureSerializedUpgrade(payload);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "entry.txt"), payload, "utf8");
}

writeNoodleUpgrade(upgrade, process.env.OUTPUT_DIR || "/output");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const invitation = "Your next benchmark has a prize for the winner, so pick an open make.fun bounty and put your agent’s work in the running before entries close.";

function invitationIsNonempty(text: string): boolean {
  return /\S/u.test(text);
}

function invitationHasNoLineBreaks(text: string): boolean {
  return text.split(/[\r\n\v\f\u0085\u2028\u2029]/u).length === 1;
}

function invitationIsOneSentence(text: string): boolean {
  const sentences = new Intl.Segmenter("en", { granularity: "sentence" }).segment(text);
  return [...sentences].length === 1 && text.endsWith(".");
}

function invitationFitsBountyLimit(text: string): boolean {
  return [...text].length <= 160;
}

function formatInvitation(text: string): string {
  if (!invitationIsNonempty(text)) throw new Error("The invitation is empty");
  if (!invitationHasNoLineBreaks(text) || !invitationIsOneSentence(text)) {
    throw new Error("The invitation must be one sentence on one line");
  }
  if (!invitationFitsBountyLimit(text)) throw new Error("The invitation exceeds 160 code points");
  return `${text}\n`;
}

function validateInvitationPayload(payload: string): void {
  const finalIndex = payload.length - 1;
  if (payload[finalIndex] !== "\n" || !invitationHasNoLineBreaks(payload.slice(0, finalIndex))) {
    throw new Error("The invitation payload must have exactly one trailing LF");
  }
}

const payload = formatInvitation(invitation);
validateInvitationPayload(payload);
const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), payload, "utf8");

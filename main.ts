import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'The bakery hired a ghost for the early shift because it already knew how to make the dough rise and disappear.';
const characterLimit = 280;

function validateNonempty(text: string): void {
  if (text.trim().length === 0) {
    throw new Error('The entry must contain text.');
  }
}

function validateOneSentence(text: string): void {
  const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' });
  if (Array.from(segmenter.segment(text)).length !== 1 || !/[.!?]$/u.test(text)) {
    throw new Error('The entry must contain exactly one complete sentence.');
  }
}

function validateOneLine(text: string): void {
  if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(text)) {
    throw new Error('The entry must fit on one line.');
  }
}

function validateCharacterCap(text: string): void {
  if (Array.from(text).length > characterLimit) {
    throw new Error('The entry must contain at most 280 Unicode code points.');
  }
}

validateNonempty(entry);
validateOneSentence(entry);
validateOneLine(entry);
validateCharacterCap(entry);

const payload = entry + '\n';
if (!payload.endsWith('\n') || payload.indexOf('\n') !== payload.length - 1 || payload.includes('\r')) {
  throw new Error('The output must contain exactly one LF at the end and no CR.');
}

const outputDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), payload, 'utf8');

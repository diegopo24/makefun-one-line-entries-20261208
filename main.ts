import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'I marked the outage as expected because the load balancer sent all 8,192 checkout requests to a pod named do-not-route.';
const characterLimit = 180;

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
    throw new Error(`The entry must contain at most ${characterLimit} Unicode code points.`);
  }
}

validateNonempty(entry);
validateOneLine(entry);
validateOneSentence(entry);
validateCharacterCap(entry);

const payload = Buffer.from(entry + '\n', 'utf8');
const firstLf = payload.indexOf(0x0a);
if (firstLf === -1 || firstLf !== payload.length - 1 || payload.includes(0x0d)) {
  throw new Error('The output must contain exactly one LF byte at the end and no CR bytes.');
}

const outputDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), payload);

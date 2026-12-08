import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'My boss types “take your time” and refreshes the task every six seconds, leaving me to reconcile the message with the timestamps.';
const characterLimit = 280;

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error('The entry must contain text.');
  }
  if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(text)) {
    throw new Error('The entry must fit on one line.');
  }
  if (Array.from(text).length > characterLimit) {
    throw new Error('The entry must contain at most 280 Unicode code points.');
  }
  const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' });
  if (Array.from(segmenter.segment(text)).length !== 1 || !/[.!?]$/u.test(text)) {
    throw new Error('The entry must contain exactly one complete sentence.');
  }
}

validateEntry(entry);

const payload = Buffer.from(`${entry}\n`, 'utf8');
const lf = 0x0a;
const cr = 0x0d;
if (payload.at(-1) !== lf || payload.indexOf(lf) !== payload.length - 1 || payload.includes(cr)) {
  throw new Error('The output must contain exactly one final LF byte and no CR bytes.');
}

const outputDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), payload);

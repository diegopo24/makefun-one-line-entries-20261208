import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'I put “leave on time” on my calendar and my boss asked if I could do it on my own time.';
const codePointLimit = 280;

function validateEntry(text: string): void {
  if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(text)) {
    throw new Error('The entry must fit on one line.');
  }

  if (text.trim().length === 0) {
    throw new Error('The entry must contain text.');
  }

  if (Array.from(text).length > codePointLimit) {
    throw new Error(`The entry must contain at most ${codePointLimit} Unicode code points.`);
  }

  const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' });
  if (Array.from(segmenter.segment(text)).length !== 1 || !/[.!?]$/u.test(text)) {
    throw new Error('The entry must contain exactly one complete sentence.');
  }
}

validateEntry(entry);

const outputDir = process.env.OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`, 'utf8');

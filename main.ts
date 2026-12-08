import { mkdirSync, writeFileSync } from 'node:fs';

const entry = 'Please select every square where you waved back at someone waving to the person behind you. Yes, turning it into a stretch counts.';
const codePointLimit = 200;

if (entry.trim().length === 0 || /[\n\r\v\f\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error('The entry must be one nonempty line.');
}

if (Array.from(entry).length > codePointLimit) {
  throw new Error('The entry must contain at most 200 Unicode code points.');
}

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry + '\n', 'utf8');

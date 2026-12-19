// Fastest CSV Dedupe Sprint in Node (judged artifact).
// The entry program writes /output/entry.txt: the complete main.mjs
// dedupe program the judge compares. That program reads each
// /input/<id>.in CSV and writes /output/<id>.out with the header once
// unchanged, exact duplicate data rows removed keeping the first
// occurrence in original order, rows compared as whole lines, a single
// trailing empty line ignored, every output line ending in a newline.
import { writeFileSync, mkdirSync } from 'node:fs';

const program = `// CSV dedupe (Node): header once unchanged, exact duplicate rows
// dropped, first occurrence kept in original order, whole-line rows.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
for (const file of readdirSync(inDir).filter((f) => f.endsWith('.in'))) {
  const lines = readFileSync(inDir + '/' + file, 'utf8').split('\\n');
  if (lines[lines.length - 1] === '') lines.pop(); // trailing empty line
  const seen = new Set();
  const kept = [];
  for (let i = 0; i < lines.length; i++) {
    const row = lines[i].endsWith('\\r') ? lines[i].slice(0, -1) : lines[i];
    if (i === 0 || !seen.has(row)) { // header always, then first wins
      seen.add(row);
      kept.push(row);
    }
  }
  writeFileSync(outDir + '/' + file.slice(0, -3) + '.out',
    kept.length ? kept.join('\\n') + '\\n' : '');
}
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, program);
} catch {
  writeFileSync('entry.txt', program);
}

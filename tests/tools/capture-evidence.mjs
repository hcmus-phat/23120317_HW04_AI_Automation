// Chạy lại các test bằng chứng của từng bug trên Chromium và lưu ảnh cuối test vào bugs/screenshots/<BUG>.png
// Dùng (trong tests/, sau khi chạy xong ma trận): node tools/capture-evidence.mjs
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { bugs } from '../../bugs/bugs-data.mjs';

const OUT = 'evidence-results';
const ids = [...new Set(bugs.map((b) => b.evidence))];
fs.rmSync(OUT, { recursive: true, force: true });
spawnSync('npx', ['playwright', 'test', '--project=chromium', `--output=${OUT}`, '-g', `"${ids.join('|')}"`], {
  stdio: 'inherit', shell: true, env: { ...process.env, REPORT_DIR: 'reports/evidence-chromium', JSON_FILE: 'reports/evidence.json' },
});

const dirs = fs.readdirSync(OUT);
fs.mkdirSync('../bugs/screenshots', { recursive: true });
const results = JSON.parse(fs.readFileSync('reports/evidence.json', 'utf8'));
// Map test id -> thư mục output qua đường dẫn attachment trong JSON.
const shotOf = {};
(function walk(s) {
  for (const x of s.suites ?? []) walk(x);
  for (const spec of s.specs ?? []) {
    const id = spec.title.split(' ')[0];
    const att = spec.tests[0]?.results.at(-1)?.attachments.find((a) => a.contentType === 'image/png');
    if (att?.path) shotOf[id] = att.path;
  }
})({ suites: results.suites });
for (const b of bugs) {
  const src = shotOf[b.evidence];
  if (src && fs.existsSync(src)) fs.copyFileSync(src, path.join('../bugs/screenshots', `${b.id}.png`));
  else console.warn('missing screenshot for', b.id, b.evidence, dirs.length);
}
console.log('done');

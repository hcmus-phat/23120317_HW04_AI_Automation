// Tổng hợp reports/json/<FR>-<browser>.json → results/summary.md + results/summary.json
import fs from 'node:fs';
import path from 'node:path';

const dir = 'reports/json';
const runs = [];
const perTest = {}; // id -> { title, feature, browsers: {b: status}, annotations }

function walk(suite, cb) {
  for (const s of suite.suites ?? []) walk(s, cb);
  for (const spec of suite.specs ?? []) cb(spec);
}

for (const f of fs.readdirSync(dir).filter((x) => /^FR-\d+-(chromium|firefox|webkit)\.json$/.test(x)).sort()) {
  const [feature, browser] = f.replace('.json', '').split(/-(?=[a-z]+$)/);
  const j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  const row = { feature, browser, automated: 0, executed: 0, passed: 0, failed: 0, skipped: 0, startTime: j.stats.startTime };
  for (const s of j.suites) {
    walk(s, (spec) => {
      for (const t of spec.tests) {
        row.automated++;
        const res = t.results.at(-1);
        const st = t.status === 'expected' ? 'passed' : t.status === 'skipped' ? 'skipped' : 'failed';
        if (st !== 'skipped') row.executed++;
        row[st]++;
        const id = spec.title.split(' ')[0];
        perTest[id] ??= { id, title: spec.title, feature, browsers: {}, annotations: t.annotations ?? [] };
        perTest[id].browsers[browser] = st;
        if (res?.status === 'timedOut') perTest[id].browsers[browser] = 'timedOut';
      }
    });
  }
  runs.push(row);
}

const sum = (k) => runs.reduce((a, r) => a + r[k], 0);
let md = `# Kết quả chạy tự động – Run by: 23120317\n\n`;
md += `| Tính năng | Trình duyệt | Bắt đầu (ISO) | Automated | Executed | Passed | Failed |\n|---|---|---|---|---|---|---|\n`;
for (const r of runs) md += `| ${r.feature} | ${r.browser} | ${r.startTime} | ${r.automated} | ${r.executed} | ${r.passed} | ${r.failed} |\n`;
md += `| **Tổng (${runs.length} lần chạy)** | | | **${sum('automated')}** | **${sum('executed')}** | **${sum('passed')}** | **${sum('failed')}** |\n\n`;

md += `## Kết quả từng test case\n\n| ID | Test | chromium | firefox | webkit | Bug / quan sát |\n|---|---|---|---|---|---|\n`;
const icon = (s) => ({ passed: '✅', failed: '❌', timedOut: '⏱️', skipped: '⏭️' }[s] ?? '—');
for (const t of Object.values(perTest)) {
  const notes = t.annotations.map((a) => `${a.type}: ${a.description}`).join('; ');
  const title = t.title.replace(/^\S+\s/, '').replace(/\|/g, '\\|');
  md += `| ${t.id} | ${title} | ${icon(t.browsers.chromium)} | ${icon(t.browsers.firefox)} | ${icon(t.browsers.webkit)} | ${notes.replace(/\|/g, '\\|')} |\n`;
}
fs.mkdirSync('results', { recursive: true });
fs.writeFileSync('results/summary.md', md);
fs.writeFileSync('results/summary.json', JSON.stringify({ runs, perTest }, null, 2));
console.log(md.split('\n## ')[0]);

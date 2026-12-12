// Chạy ma trận 3 tính năng × 3 trình duyệt = 9 lần chạy, mỗi lần 1 HTML report riêng.
// Dùng: node tools/run-matrix.mjs [FR-05|FR-10|FR-18 ...] [--browsers=chromium,firefox,webkit]
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const FEATURES = {
  'FR-05': 'specs/fr05-search.spec.ts',
  'FR-10': 'specs/fr10-state-machine.spec.ts',
  'FR-18': 'specs/fr18-admin-orders.spec.ts',
};
const args = process.argv.slice(2);
const pickF = args.filter((a) => FEATURES[a]);
const bArg = args.find((a) => a.startsWith('--browsers='));
const features = pickF.length ? pickF : Object.keys(FEATURES);
const browsers = bArg ? bArg.split('=')[1].split(',') : ['chromium', 'firefox', 'webkit'];

mkdirSync('reports/json', { recursive: true });
const summary = [];
for (const f of features) {
  for (const b of browsers) {
    const dir = `reports/${f}-${b}`;
    console.log(`\n=== ${f} × ${b} → ${dir}/index.html`);
    const r = spawnSync('npx', ['playwright', 'test', FEATURES[f], `--project=${b}`], {
      stdio: 'inherit',
      shell: true,
      env: { ...process.env, REPORT_DIR: dir, JSON_FILE: `reports/json/${f}-${b}.json` },
    });
    summary.push({ feature: f, browser: b, exit: r.status });
  }
}
console.table(summary);

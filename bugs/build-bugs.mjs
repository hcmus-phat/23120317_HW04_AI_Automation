// Sinh bugs/BUG-*.md + bugs/README.md từ bugs-data.mjs.
// Ảnh bằng chứng: bugs/screenshots/<BUG>.png (chụp bằng tests/tools/capture-evidence.mjs).
import fs from 'node:fs';
import path from 'node:path';
import { bugs, SUT } from './bugs-data.mjs';

const here = import.meta.dirname;
let issues = {};
try { issues = JSON.parse(fs.readFileSync(path.join(here, 'issues.json'), 'utf8')); } catch {}

const env = 'Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.';

const full = [];
for (const b of bugs) {
  const shot = fs.existsSync(path.join(here, 'screenshots', `${b.id}.png`)) ? `\n## Bằng chứng\n\n![${b.id}](screenshots/${b.id}.png)\n` : '';
  const issue = issues[b.id] ? `\n**GitHub Issue:** ${issues[b.id]}\n` : '';
  const md = `# [BUG][${b.fr}][${b.area}] ${b.title}

**Mã:** \`${b.id}\` · **Mức độ:** ${b.sev} · **Test tự động phát hiện:** ${b.tests.map((t) => `\`${t}\``).join(', ')} (fail trên cả 3 trình duyệt)
${issue}
## Môi trường

${env}

## Steps to reproduce

${b.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

## Actual result

${b.actual}

## Expected result

${b.expected}

**Oracle (đặc tả):** ${b.oracle} – [README SRS](${SUT}/README.md)

## Nguyên nhân nghi ngờ (đọc code)

${b.cause}
${shot}`;
  fs.writeFileSync(path.join(here, `${b.id}.md`), md);
  full.push(md.replace(/^# /m, '## ').replace(/^## (Môi trường|Steps|Actual|Expected|Nguyên nhân|Bằng chứng)/gm, '### $1'));
}

let idx = `# Bug report – HW04 (Nguyễn Đức Phát – 23120317)\n\nTổng: **${bugs.length} bug**, mỗi bug được phát hiện bởi ít nhất một assertion fail trong bộ test tự động (fail nhất quán trên Chromium, Firefox, WebKit).\n\n| Mã | Tính năng | Mức độ | Tiêu đề | Test | Issue |\n|---|---|---|---|---|---|\n`;
for (const b of bugs) idx += `| [${b.id}](${b.id}.md) | ${b.fr} | ${b.sev} | ${b.title.replace(/\|/g, '\\|')} | ${b.tests.join(', ')} | ${issues[b.id] ? `[link](${issues[b.id]})` : '—'} |\n`;
const by = (k) => Object.entries(bugs.reduce((a, b) => ((a[b[k]] = (a[b[k]] ?? 0) + 1), a), {})).map(([x, n]) => `${x}: ${n}`).join(' · ');
idx += `\nTheo mức độ: ${by('sev')}\n\nTheo tính năng: ${by('fr')}\n\n---\n\n` + full.join('\n---\n\n');
fs.writeFileSync(path.join(here, 'BUG-REPORT.md'), idx);
console.log(`wrote ${bugs.length} bug files`);

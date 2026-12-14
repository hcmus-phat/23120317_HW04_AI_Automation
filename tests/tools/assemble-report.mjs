// Ghép report/MAIN-REPORT.md từ các phần: summary, mapping, review, kết quả, TC không tự động hóa, bug.
// Dùng (trong tests/): node tools/assemble-report.mjs  (chạy sau summarize + build-mapping + build-bugs)
import fs from 'node:fs';
import { bugs } from '../../bugs/bugs-data.mjs';

const R = '../report/';
const tpl = fs.readFileSync(R + 'MAIN-REPORT.template.md', 'utf8');
const s = JSON.parse(fs.readFileSync('results/summary.json', 'utf8'));
const runs = s.runs;
const sum = (k, f) => runs.filter((r) => !f || r.feature === f).reduce((a, r) => a + r[k], 0);
const feats = ['FR-05', 'FR-10', 'FR-18'];
const tc = Object.fromEntries(feats.map((f) => [f, runs.find((r) => r.feature === f).automated]));
const totalTc = feats.reduce((a, f) => a + tc[f], 0);

const consistent = Object.values(s.perTest).every((t) => new Set(Object.values(t.browsers)).size === 1);
let summary = `## 1. Test summary\n\n| Chỉ số | Giá trị |\n|---|---|\n| Số tính năng | 3 (FR-05, FR-10, FR-18) |\n| Test case tự động hóa | **${totalTc}** (FR-05: ${tc['FR-05']} · FR-10: ${tc['FR-10']} · FR-18: ${tc['FR-18']}) |\n| Số lần chạy trình duyệt | **${runs.length}** (3 tính năng × Chromium / Firefox / WebKit), mỗi lần 1 HTML report |\n| Lượt thực thi (test × trình duyệt) | ${sum('executed')} |\n| Passed / Failed | **${sum('passed')} / ${sum('failed')}** |\n| Số bug | **${bugs.length}** – [KTPM2026/HW04 #19–#38](https://github.com/KTPM2026/HW04/issues?q=is%3Aissue%20author%3Ahcmus-phat) |\n| Kết quả giữa 3 trình duyệt | ${consistent ? 'nhất quán – mỗi test cho cùng kết quả trên cả 3 trình duyệt' : 'có khác biệt (xem mục 5.1)'} |\n\n`;
summary += `| Tính năng | Trình duyệt | Bắt đầu (ISO) | Automated | Executed | Passed | Failed | HTML report |\n|---|---|---|---|---|---|---|---|\n`;
for (const r of runs) summary += `| ${r.feature} | ${r.browser} | ${r.startTime} | ${r.automated} | ${r.executed} | ${r.passed} | ${r.failed} | [index.html](../tests/reports/${r.feature}-${r.browser}/index.html) |\n`;
summary += `| **Tổng** | | | **${sum('automated')}** | **${sum('executed')}** | **${sum('passed')}** | **${sum('failed')}** | |\n`;

const perTest = fs.readFileSync('results/summary.md', 'utf8').split('## Kết quả từng test case')[1];
let results = `## 5. Kết quả chi tiết\n\nMọi test fail đều đã được đối chiếu ảnh chụp và code SUT: **không còn fail nào do script**; mỗi fail ứng với một bug ở mục 7 (cột Bug).\n\n### 5.1 Từng test × trình duyệt\n${perTest}\n`;

let bugSec = `## 7. Bug report\n\nChi tiết: [\`bugs/BUG-REPORT.md\`](../bugs/BUG-REPORT.md) (mỗi bug một file \`bugs/BUG-*.md\` kèm ảnh). Đăng tại [KTPM2026/HW04 Issues](https://github.com/KTPM2026/HW04/issues?q=is%3Aissue%20author%3Ahcmus-phat); ảnh chụp trang issue ở \`bugs/github-issues/\`.\n\n`;
let issues = {};
try { issues = JSON.parse(fs.readFileSync('../bugs/issues.json', 'utf8')); } catch {}
bugSec += `| Mã | Tính năng | Mức độ | Tiêu đề | Test | Issue |\n|---|---|---|---|---|---|\n`;
for (const b of bugs) bugSec += `| ${b.id} | ${b.fr} | ${b.sev} | ${b.title.replace(/\|/g, '\\|')} | ${b.tests.join(', ')} | ${issues[b.id] ? `[#${issues[b.id].split('/').pop()}](${issues[b.id]})` : '—'} |\n`;

const out = tpl
  .replace('<!-- SUMMARY -->', summary)
  .replace('<!-- MAPPING -->', fs.readFileSync('results/mapping.md', 'utf8'))
  .replace('<!-- REVIEW -->', fs.readFileSync(R + 'review-section.md', 'utf8'))
  .replace('<!-- RESULTS -->', results + '\n' + fs.readFileSync(R + 'not-automated.md', 'utf8') + '\n' + bugSec);
fs.writeFileSync(R + 'MAIN-REPORT.md', out);

// README: test summary
const readme = fs.readFileSync('../README.md', 'utf8');
const rs = `## 2. Test summary report\n\n${summary.replace('## 1. Test summary\n\n', '')}\n- **Video demo:** https://youtu.be/c8SwjgKMO9M (unlisted, 7:59, tiếng Việt – demo FR-10 trên 3 trình duyệt)\n- **Video demo Agent Skill:** không có – skill nộp kèm trong `skills/` (đã tự trừ 3 điểm mục Agent Skills)\n- Chi tiết: [report/MAIN-REPORT.md](report/MAIN-REPORT.md) · Bug: [bugs/BUG-REPORT.md](bugs/BUG-REPORT.md)\n`;
fs.writeFileSync('../README.md', readme.replace(/<!-- SUMMARY -->|## 2\. Test summary report[\s\S]*?(?=\n## 3\.)/, rs.replace(/\.\.\/tests\//g, 'tests/')));
console.log('assembled', totalTc, sum('passed'), sum('failed'));

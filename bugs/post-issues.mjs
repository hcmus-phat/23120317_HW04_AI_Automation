// Đăng bug lên GitHub Issues của nhóm (KTPM2026/HW04) theo issue template, ảnh lấy từ repo cá nhân public.
// Dùng: node bugs/post-issues.mjs <owner/repo-ảnh> <commit-sha>   (bỏ qua bug đã có trong issues.json)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { bugs, SUT } from './bugs-data.mjs';

const [imgRepo, sha] = process.argv.slice(2);
const TARGET = 'KTPM2026/HW04';
const here = import.meta.dirname;
const mapFile = path.join(here, 'issues.json');
const map = fs.existsSync(mapFile) ? JSON.parse(fs.readFileSync(mapFile, 'utf8')) : {};
const related = { 'BUG-FR18-03': '\n> Liên quan: #18 (cùng nguyên nhân gốc – role chỉ kiểm tra ở client); issue này ghi nhận tác động lên dữ liệu **đơn hàng** của FR-18.\n' };
fs.mkdirSync(path.join(here, 'issues'), { recursive: true });

for (const b of bugs) {
  if (map[b.id]) continue;
  const img = `https://raw.githubusercontent.com/${imgRepo}/${sha}/bugs/screenshots/${b.id}.png`;
  const body = `**Người báo cáo:** Nguyễn Đức Phát (\`23120317\`)
**Chức năng:** ${b.fr} (\`${b.tests.join('`, `')}\` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** ${b.sev}
**Mã nội bộ:** \`${b.id}\`
${related[b.id] ?? ''}
## Mô tả lỗi
${b.title}.

**Oracle:** ${b.oracle} ([SRS](${SUT}/README.md))
**Nguyên nhân nghi ngờ:** ${b.cause}

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit \`85af3ba\` · backend :3000, web :5173, admin :5174 · DB reset (\`node database.js\`) trước mỗi test · 12/12/2026.

## Steps to reproduce
${b.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

## Actual result
${b.actual}

## Expected result
${b.expected}

## Evidence
![${b.id}](${img})

Script: [\`tests/specs\`](https://github.com/${imgRepo}/tree/${sha}/tests/specs) · Bug report: [\`bugs/${b.id}.md\`](https://github.com/${imgRepo}/blob/${sha}/bugs/${b.id}.md)
`;
  const f = path.join(here, 'issues', `${b.id}.md`);
  fs.writeFileSync(f, body);
  const title = `[BUG][${b.fr}][${b.area}] ${b.title}`;
  const url = execFileSync('gh', ['issue', 'create', '-R', TARGET, '--title', title, '--body-file', f, '--label', 'bug'], { encoding: 'utf8' }).trim();
  map[b.id] = url;
  fs.writeFileSync(mapFile, JSON.stringify(map, null, 2));
  console.log(b.id, url);
}

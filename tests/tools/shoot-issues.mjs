// Chụp ảnh trang GitHub Issue (public) của từng bug → bugs/github-issues/<BUG>-issue-<n>.png
import fs from 'node:fs';
import { chromium } from '@playwright/test';

const map = JSON.parse(fs.readFileSync('../bugs/issues.json', 'utf8'));
fs.mkdirSync('../bugs/github-issues', { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 1400 }, locale: 'vi-VN' });
for (const [id, url] of Object.entries(map)) {
  await p.goto(url);
  await p.waitForLoadState('networkidle').catch(() => {});
  await p.waitForTimeout(1500);
  const n = url.split('/').pop();
  await p.screenshot({ path: `../bugs/github-issues/${id}-issue-${n}.png`, fullPage: true });
  console.log(id, n);
}
const list = Object.values(map)[0].replace(/\/\d+$/, '') + '?q=is%3Aissue+author%3Ahcmus-phat';
await p.goto(list);
await p.waitForTimeout(2500);
await p.screenshot({ path: '../bugs/github-issues/00-issue-list.png', fullPage: true });
await b.close();

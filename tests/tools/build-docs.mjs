// Xuất Markdown → PDF (Chromium của Playwright). Dùng (trong tests/): node tools/build-docs.mjs
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { marked } from 'marked';
import { chromium } from '@playwright/test';

const ROOT = path.resolve(import.meta.dirname, '../..');
const DOCS = [
  'report/MAIN-REPORT.md',
  'ai/AI-Audit-Report.md',
  'ai/AI-Critique.md',
  'bugs/BUG-REPORT.md',
];

const CSS = `
body{font-family:"Segoe UI",Arial,sans-serif;font-size:11.5px;line-height:1.5;color:#1b1b1b;max-width:1000px;margin:24px auto;padding:0 18px}
h1{font-size:22px;border-bottom:2px solid #333;padding-bottom:4px}h2{font-size:17px;margin-top:22px;border-bottom:1px solid #ccc}h3{font-size:14px}
table{border-collapse:collapse;width:100%;margin:8px 0;font-size:10.5px}th,td{border:1px solid #bbb;padding:3px 6px;vertical-align:top}th{background:#f0f0f0}
code{background:#f4f4f4;padding:0 3px;border-radius:3px;font-size:10.5px}pre{background:#f6f6f6;padding:8px;overflow:auto;white-space:pre-wrap;font-size:10px}
img{max-width:100%;border:1px solid #ddd}blockquote{border-left:3px solid #999;margin:6px 0;padding:2px 10px;color:#444}`;

const browser = await chromium.launch();
for (const rel of DOCS) {
  const src = path.join(ROOT, rel);
  if (!fs.existsSync(src)) { console.warn('skip', rel); continue; }
  const html = `<!doctype html><html><head><meta charset="utf-8"><base href="${pathToFileURL(path.dirname(src))}/"><style>${CSS}</style></head><body>${marked.parse(fs.readFileSync(src, 'utf8'))}</body></html>`;
  const tmp = src.replace(/\.md$/, '.tmp.html');
  fs.writeFileSync(tmp, html);
  const page = await browser.newPage();
  await page.goto(pathToFileURL(tmp).href);
  await page.waitForLoadState('networkidle');
  await page.pdf({ path: src.replace(/\.md$/, '.pdf'), format: 'A4', margin: { top: '14mm', bottom: '14mm', left: '10mm', right: '10mm' }, printBackground: true });
  await page.close();
  fs.rmSync(tmp);
  console.log('pdf', rel.replace(/\.md$/, '.pdf'));
}
await browser.close();

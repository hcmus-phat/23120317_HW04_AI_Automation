// Mở 1 HTML report và chụp ảnh header (bằng chứng "Run by: 23120317" + ISO timestamp).
import { chromium } from '@playwright/test';
import path from 'node:path';
const [dir, out] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
await p.goto('file:///' + path.resolve(dir, 'index.html').replace(/\\/g, '/'));
await p.waitForTimeout(1500);
const meta = p.getByText('Metadata');
if (await meta.count()) await meta.first().click().catch(() => {});
await p.waitForTimeout(500);
console.log((await p.locator('body').innerText()).slice(0, 600));
await p.screenshot({ path: out });
await b.close();

// Chụp trang chi tiết 1 test trong HTML report (dùng cho bug chỉ có ở tầng API, không có ảnh trình duyệt).
// Dùng: node tools/report-test-shot.mjs <reportDir> <testIdPrefix> <out.png>
import { chromium } from '@playwright/test';
import path from 'node:path';
const [dir, id, out] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1400, height: 1000 } });
await p.goto('file:///' + path.resolve(dir, 'index.html').replace(/\\/g, '/'));
await p.getByText(new RegExp(id)).first().click();
await p.waitForTimeout(1500);
await p.screenshot({ path: out, fullPage: false });
await b.close();

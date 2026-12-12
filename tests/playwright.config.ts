import { defineConfig, devices } from '@playwright/test';

/**
 * HW04 – Automation Testing (EShop) · Nguyễn Đức Phát – 23120317
 * SUT phải đang chạy: backend :3000, web :5173, admin :5174.
 */
const STUDENT_ID = '23120317';
const RUN_AT = new Date().toISOString();
const REPORT_DIR = process.env.REPORT_DIR ?? 'reports/local';

export default defineConfig({
  testDir: './specs',
  workers: 1,
  fullyParallel: false,
  timeout: 30_000,
  expect: { timeout: 5_000 },
  reporter: [
    ['list'],
    ['html', { outputFolder: REPORT_DIR, open: 'never', title: `Run by: ${STUDENT_ID} · ${RUN_AT}` }],
    ['json', { outputFile: `${REPORT_DIR}/results.json` }],
  ],
  metadata: { 'Run by': STUDENT_ID, 'Run at (ISO)': RUN_AT },
  use: {
    locale: 'vi-VN',
    screenshot: 'on',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});

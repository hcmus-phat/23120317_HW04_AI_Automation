# HW04 – Automation Testing trên EShop · Nguyễn Đức Phát – 23120317

- **SUT:** [ttbhanh/eshop-sut](https://github.com/ttbhanh/eshop-sut) commit `85af3ba`
- **Tính năng** (giữ nguyên phân công HW02): **FR-05** Xem danh sách & tìm kiếm sản phẩm (Pool A) · **FR-10** Order State Machine (Pool B) · **FR-18** Quản lý đơn hàng – Admin (Pool C)
- **Công cụ:** Playwright 1.66 + Playwright HTML reporter · Chromium / Firefox / WebKit · AI: Claude Code (Claude Opus 5.5)
- **Repo GitHub (public):** https://github.com/hcmus-phat/23120317_HW04_AI_Automation

## 1. Bảng tự đánh giá

| No. | Criteria | Grade | Self-Assessed Grade |
|---|---|---|---|
| 1 | Task 1 – Feature A (FR-05) | 25 | 25 |
| 1 | Task 1 – Feature B (FR-10) | 25 | 25 |
| 1 | Task 1 – Feature C (FR-18) | 25 | 25 |
| 2 | Task 2 – Demo video | 15 | 15 |
| 3 | Agent Skills | 10 | 7 (có skill + prompts; chưa có video demo skill) |
| | **Total** | **100** | **97** |

## 2. Test summary report

| Chỉ số | Giá trị |
|---|---|
| Số tính năng | 3 (FR-05, FR-10, FR-18) |
| Test case tự động hóa | **70** (FR-05: 27 · FR-10: 19 · FR-18: 24) |
| Số lần chạy trình duyệt | **9** (3 tính năng × Chromium / Firefox / WebKit), mỗi lần 1 HTML report |
| Lượt thực thi (test × trình duyệt) | 210 |
| Passed / Failed | **126 / 84** |
| Số bug | **20** – [KTPM2026/HW04 #19–#38](https://github.com/KTPM2026/HW04/issues?q=is%3Aissue%20author%3Ahcmus-phat) |
| Kết quả giữa 3 trình duyệt | nhất quán – mỗi test cho cùng kết quả trên cả 3 trình duyệt |

| Tính năng | Trình duyệt | Bắt đầu (ISO) | Automated | Executed | Passed | Failed | HTML report |
|---|---|---|---|---|---|---|---|
| FR-05 | chromium | 2026-12-12T11:13:16.514Z | 27 | 27 | 8 | 19 | [index.html](tests/reports/FR-05-chromium/index.html) |
| FR-05 | firefox | 2026-12-12T11:15:27.836Z | 27 | 27 | 8 | 19 | [index.html](tests/reports/FR-05-firefox/index.html) |
| FR-05 | webkit | 2026-12-12T11:19:06.923Z | 27 | 27 | 8 | 19 | [index.html](tests/reports/FR-05-webkit/index.html) |
| FR-10 | chromium | 2026-12-14T03:38:41.971Z | 19 | 19 | 15 | 4 | [index.html](tests/reports/FR-10-chromium/index.html) |
| FR-10 | firefox | 2026-12-14T03:38:59.777Z | 19 | 19 | 15 | 4 | [index.html](tests/reports/FR-10-firefox/index.html) |
| FR-10 | webkit | 2026-12-14T03:39:47.020Z | 19 | 19 | 15 | 4 | [index.html](tests/reports/FR-10-webkit/index.html) |
| FR-18 | chromium | 2026-12-12T11:22:30.106Z | 24 | 24 | 19 | 5 | [index.html](tests/reports/FR-18-chromium/index.html) |
| FR-18 | firefox | 2026-12-12T11:23:19.084Z | 24 | 24 | 19 | 5 | [index.html](tests/reports/FR-18-firefox/index.html) |
| FR-18 | webkit | 2026-12-12T11:25:12.050Z | 24 | 24 | 19 | 5 | [index.html](tests/reports/FR-18-webkit/index.html) |
| **Tổng** | | | **210** | **210** | **126** | **84** | |

- **Video demo:** https://youtu.be/c8SwjgKMO9M (unlisted, 7:59, tiếng Việt – demo FR-10 trên 3 trình duyệt)
- **Video demo Agent Skill:** không có – skill nộp kèm trong `skills/` (đã tự trừ 3 điểm mục Agent Skills)
- Chi tiết: [report/MAIN-REPORT.md](report/MAIN-REPORT.md) · Bug: [bugs/BUG-REPORT.md](bugs/BUG-REPORT.md)

## 3. Cấu trúc bài nộp

| Đường dẫn | Nội dung |
|---|---|
| `report/MAIN-REPORT.md` / `.pdf` | Báo cáo chính: quy trình, mapping TC, assertion patterns, **review/gap analysis script AI**, kết quả, TC không tự động hóa |
| `tests/specs/*.spec.ts` | 3 spec data-driven (FR-05, FR-10, FR-18) |
| `tests/data/*.json` | Dữ liệu test tách rời |
| `tests/pages/*.ts`, `tests/helpers/sut.ts` | Page object, helper API/DB |
| `tests/playwright.config.ts` | 3 trình duyệt, HTML report "Run by: 23120317 · ISO time" |
| `tests/reports/<FR>-<browser>/index.html` | **9 HTML report** (3 tính năng × 3 trình duyệt) |
| `tests/results/summary.md` | Bảng kết quả từng test × trình duyệt |
| `tests/tools/` | `run-matrix.mjs` (9 lần chạy), `summarize.mjs`, `capture-evidence.mjs`, `report-shot.mjs`, `build-docs.mjs` |
| `bugs/` | Bug report (`BUG-*.md`, `BUG-REPORT.md/.pdf`), `screenshots/`, `github-issues/` |
| `ai/AI-Critique.md` / `.pdf`, `ai/AI-Audit-Report.md` / `.pdf`, `ai/logs/` | AI Critique, AI Audit Report, nhật ký |
| `skills/playwright-ddt-automation/` | Agent Skill (SKILL.md + prompts.md); `skills/ai-audit-log/` (dùng lại từ HW02) |
| `video/demo-script.md` | Dàn ý video demo |
| `git-log.txt` | Git commit log |

## 4. Cách chạy lại

```powershell
# SUT (clone eshop-sut vào ./eshop-sut, npm install ở backend / frontend-web / frontend-admin)
cd eshop-sut/backend; node database.js; node server.js        # :3000
cd eshop-sut/frontend-web; npx vite --port 5173
cd eshop-sut/frontend-admin; npx vite --port 5174
# Test
cd tests; npm ci; npx playwright install chromium firefox webkit
node tools/run-matrix.mjs            # 9 lần chạy → tests/reports/<FR>-<browser>/
node tools/summarize.mjs             # → tests/results/summary.md
npx playwright show-report reports/FR-10-chromium
```

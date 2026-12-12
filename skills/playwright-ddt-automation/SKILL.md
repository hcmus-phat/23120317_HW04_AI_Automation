---
name: playwright-ddt-automation
description: Chuyển test case đã thiết kế (Domain/BVA/EP…) của một tính năng web thành bộ Playwright data-driven (dữ liệu ở JSON/CSV), chạy trên 3 trình duyệt, mỗi lần chạy sinh HTML report có "Run by: <MSSV>" + ISO timestamp, rồi review/sửa script AI và lập bug report. Dùng khi người dùng nói "tự động hóa test case", "viết script Playwright data-driven", "chạy multi-browser", "HW04", hoặc muốn áp dụng lại quy trình cho tính năng mới.
---

# Playwright data-driven, multi-browser automation

Quy trình 7 bước. **Dừng sau mỗi bước** để người kiểm thử duyệt, và ghi log theo skill `ai-audit-log`
(tên công cụ, ngày giờ, prompt nguyên văn, output, human review). Prompt mẫu cho từng bước: [prompts.md](prompts.md).

## Bước 0 – Ngữ cảnh

- Đọc test case nguồn (vd. `HW02/report/<FR>/03-domain-test-cases.md`, `04-bva.md`) và code giao diện liên quan.
- Ghi: URL các thành phần SUT, tài khoản, cách reset DB, các nghi ngờ bug đã biết (để chuẩn bị oracle).

## Bước 1 – Chọn test case để tự động hóa (≥ 12 / tính năng)

Bảng: `AT-ID | TC nguồn | loại (positive/negative/edge) | tầng (UI/API) | dữ liệu | oracle (yêu cầu nào)`.
Liệt kê riêng các TC **không tự động hóa** + lý do (cần tắt server, cần thiết bị thật, quan sát bằng mắt…).

## Bước 2 – Khung dự án

- `playwright.config.ts`: 3 project `chromium`/`firefox`/`webkit`; `workers: 1` nếu dùng chung DB;
  reporter `html` với `title: "Run by: <MSSV> · <ISO>"`, `metadata: { 'Run by': MSSV, 'Run at (ISO)': ... }`,
  `outputFolder` lấy từ env `REPORT_DIR`; thêm reporter `json` để tổng hợp số liệu.
- `helpers/sut.ts`: reset DB, login/checkout/setStatus qua API **có kiểm tra `res.ok()`** (precondition fail phải lộ ra).
- `tools/run-matrix.mjs`: lặp `feature × browser`, mỗi lần một `REPORT_DIR` riêng → ≥ 9 report.

## Bước 3 – Dữ liệu tách rời

- `data/<fr>-*.json`: mỗi dòng có `id`, `ref` (TC nguồn), `type`, input, expected. **Không** để mảng dữ liệu trong spec.
- Expected lấy từ **đặc tả**, không lấy từ hành vi hiện tại của SUT (tránh oracle "chụp lại bug").

## Bước 4 – Page Object

- Locator theo thứ tự ưu tiên: `getByRole` / `getByPlaceholder` / `getByText` exact → CSS cấu trúc (`div:has(> h2)`) → class (tránh).
- Ô bảng: lọc dòng theo cell **exact** (`#1` ≠ `#10`).
- Mọi hành động chờ **response mạng cụ thể** (`waitForResponse`) – cấm `waitForTimeout`.

## Bước 5 – Spec data-driven

- `for (const tc of data) test(\`${tc.id} [${tc.type}] ...\`, …)`.
- ≥ 3 pattern assertion, ví dụ: `toHaveCount`, `toHaveText([...])`, `toHaveAttribute`, `toContainText`,
  `expect.poll`, `toMatchObject`, `expect.soft`, `toBeVisible/toBeHidden`, so sánh sau chuẩn hóa NBSP.
- Assertion "rỗng" (`toHaveCount(0)`, `toHaveText([])`) **phải neo** vào một điều kiện dương trước (dòng đã render, response đã về).
- Alert/confirm: thu bằng listener + `expect.poll` (alert bắn sau khi API trả về).
- Gắn `annotations` `bug` / `observation` để report hiển thị liên kết bug.

## Bước 6 – Chạy, review, sửa (vòng lặp)

1. Chạy 1 trình duyệt → phân loại từng fail: **lỗi script** (race, selector, oracle sai) hay **lỗi SUT**.
2. Sửa script, commit riêng (`<FR>: review fixes – …`). Ghi lại *AI sai gì / vì sao* (prompt, giới hạn model, đặc thù tính năng).
3. Khi chỉ còn fail do SUT → chạy ma trận đầy đủ `node tools/run-matrix.mjs`.

## Bước 7 – Kết quả

- `tools/summarize.mjs` → bảng automated/executed/passed/failed theo feature × browser.
- Mỗi fail do SUT → `bugs/BUG-<FR>-NN.md` (steps, actual, expected, oracle, ảnh chụp từ `test-results`) → GitHub Issue có ảnh.
- README: bảng tự đánh giá + test summary + link video; `git log` → `git-log.txt`.

## Checklist chống lỗi thường gặp của AI

- [ ] Không còn `waitForTimeout` trong page object/spec.
- [ ] Không có assertion "rỗng" chưa neo.
- [ ] Mỗi precondition qua API đều `expect(res.ok())`.
- [ ] Không đọc `dialogs[0]` đồng bộ ngay sau click.
- [ ] Mọi case trong file data đều sinh ra test (đếm `data.length` = số test).
- [ ] Mã HTTP mong đợi khớp mức chi tiết của đặc tả (đặc tả nói "trả lỗi" → dải 4xx, không ép 400).
- [ ] So sánh tiền/số sau khi chuẩn hóa NBSP để chạy được trên Firefox/WebKit.

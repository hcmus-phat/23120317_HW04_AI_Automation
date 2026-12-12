# HW04 – Automation Testing trên EShop · Nguyễn Đức Phát – 23120317

- **SUT:** [ttbhanh/eshop-sut](https://github.com/ttbhanh/eshop-sut) commit `85af3ba` (backend :3000, web :5173, admin :5174)
- **Công cụ:** Playwright 1.66 (TypeScript) + Playwright HTML reporter; AI: Claude Code (Claude Opus 5.5)
- **Trình duyệt:** Chromium, Firefox, WebKit (3 project trong `tests/playwright.config.ts`)
- **Tính năng** (giữ nguyên phân công HW02, biên bản họp nhóm 06/10/2026):

| Pool | Tính năng | Spec | Dữ liệu |
|---|---|---|---|
| A | **FR-05** – Xem danh sách & tìm kiếm sản phẩm | `tests/specs/fr05-search.spec.ts` | `tests/data/fr05-search.json`, `tests/data/fr05-display.json` |
| B | **FR-10** – Order State Machine | `tests/specs/fr10-state-machine.spec.ts` | `tests/data/fr10-state-machine.json` |
| C | **FR-18** – Quản lý đơn hàng (Admin) | `tests/specs/fr18-admin-orders.spec.ts` | `tests/data/fr18-admin-orders.json` |

Pool D (mobile) không dùng trong HW04 theo đề.

<!-- SUMMARY -->

## 2. Quy trình làm việc với AI (AI-first, từng bước)

Quy trình được đóng gói thành skill [`skills/playwright-ddt-automation`](../skills/playwright-ddt-automation/SKILL.md) (prompt từng bước ở `prompts.md`). Với **mỗi** tính năng:

1. **Chọn TC** từ HW02 (`report/<FR>/03-domain-test-cases.md`, `04-bva.md`) → bảng AT-ID ↔ TC nguồn (mục 3).
2. **Khung + dữ liệu**: config 3 trình duyệt, report "Run by", helper API; dữ liệu tách ra JSON.
3. **Bản nháp AI v1** (page object + spec) → commit `"<FR>: AI draft v1"`.
4. **Chạy trên Chromium**, phân loại từng fail: lỗi script hay lỗi SUT (xem ảnh chụp, error context, code SUT).
5. **Review & sửa** → commit `"<FR>: review fixes – …"` (mục 4 liệt kê từng lỗi của AI và nguyên nhân).
6. Khi chỉ còn fail do SUT → **chạy ma trận 9 lần** (`node tools/run-matrix.mjs`) → 9 HTML report.
7. Tổng hợp (`tools/summarize.mjs`), chụp bằng chứng (`tools/capture-evidence.mjs`), lập bug report.

Toàn bộ lịch sử: [`git-log.txt`](../git-log.txt). Nhật ký AI: [`ai/AI-Audit-Report.md`](../ai/AI-Audit-Report.md).

### Data-driven & assertion patterns

- **Không có dữ liệu cứng trong spec**: mọi từ khóa, giá, trạng thái, nhãn, nút, mã HTTP mong đợi đều đọc từ JSON; spec chỉ lặp `for (const tc of data…) test(...)`. Thêm case = thêm 1 dòng JSON.
- **Assertion patterns được dùng** (≥ 3 mỗi tính năng):

| Pattern | Ví dụ | FR-05 | FR-10 | FR-18 |
|---|---|---|---|---|
| Đếm phần tử `toHaveCount` | số thẻ sản phẩm, số nút hành động = 0 (có neo) | ✔ | ✔ | ✔ |
| Danh sách text `toHaveText([...])` | tên sản phẩm theo thứ tự; danh sách nút hợp lệ | ✔ | | ✔ |
| Text ô/phần tử `toHaveText` / `toContainText` | nhãn trạng thái, echo từ khóa | ✔ | ✔ | ✔ |
| Thuộc tính `toHaveAttribute` | `alt` của ảnh | ✔ | | |
| Hiển thị `toBeVisible` / `toBeHidden` / `toBeEnabled` | empty state, nút Hủy, form login | ✔ | ✔ | ✔ |
| Giá trị chuẩn hóa `expect(norm(x)).toBe()` | giá tiền (NBSP khác nhau giữa trình duyệt) | ✔ | | ✔ |
| Polling `expect.poll` | nội dung alert bất đồng bộ, tổng tiền | | ✔ | ✔ |
| Đối tượng JSON `toMatchObject` + so sánh số | body lỗi API, dải mã HTTP 4xx | | ✔ | |
| Mảng `toEqual([])` | không có dialog XSS | ✔ | | ✔ |
| Soft assertion `expect.soft` | gom mọi vi phạm của 1 trang | ✔ | | ✔ |
| Mạng: `waitForResponse` + `URLSearchParams` | từ khóa server thực sự nhận | ✔ | | |

### Bằng chứng "Run by"

Mỗi report có tiêu đề **`Run by: 23120317 · <ISO timestamp>`** và mục **Metadata** (`Run by`, `Run at (ISO)`) – sinh bởi `reporter html { title }` + `metadata` trong config, timestamp lấy lúc chạy (`new Date().toISOString()`). Ảnh chụp tiêu đề: `report/img/report-header-*.png`.

<!-- MAPPING -->

<!-- REVIEW -->

<!-- RESULTS -->

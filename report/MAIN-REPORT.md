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

## 1. Test summary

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
| FR-05 | chromium | 2026-12-12T11:13:16.514Z | 27 | 27 | 8 | 19 | [index.html](../tests/reports/FR-05-chromium/index.html) |
| FR-05 | firefox | 2026-12-12T11:15:27.836Z | 27 | 27 | 8 | 19 | [index.html](../tests/reports/FR-05-firefox/index.html) |
| FR-05 | webkit | 2026-12-12T11:19:06.923Z | 27 | 27 | 8 | 19 | [index.html](../tests/reports/FR-05-webkit/index.html) |
| FR-10 | chromium | 2026-12-12T11:21:15.883Z | 19 | 19 | 15 | 4 | [index.html](../tests/reports/FR-10-chromium/index.html) |
| FR-10 | firefox | 2026-12-12T11:21:30.979Z | 19 | 19 | 15 | 4 | [index.html](../tests/reports/FR-10-firefox/index.html) |
| FR-10 | webkit | 2026-12-12T11:22:12.005Z | 19 | 19 | 15 | 4 | [index.html](../tests/reports/FR-10-webkit/index.html) |
| FR-18 | chromium | 2026-12-12T11:22:30.106Z | 24 | 24 | 19 | 5 | [index.html](../tests/reports/FR-18-chromium/index.html) |
| FR-18 | firefox | 2026-12-12T11:23:19.084Z | 24 | 24 | 19 | 5 | [index.html](../tests/reports/FR-18-firefox/index.html) |
| FR-18 | webkit | 2026-12-12T11:25:12.050Z | 24 | 24 | 19 | 5 | [index.html](../tests/reports/FR-18-webkit/index.html) |
| **Tổng** | | | **210** | **210** | **126** | **84** | |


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

## 3. Test case được tự động hóa (mapping với HW02)

### FR-05 – 27 test (positive 10 · negative 7 · edge 10)

| AT-ID | TC nguồn | Loại | Tầng | Dữ liệu | Kỳ vọng (theo đặc tả) |
|---|---|---|---|---|---|
| FR05-AT00 | HW02 FR05-DT01 | positive | UI | Trang chủ, 5 SP mẫu | đủ 5 thẻ, tên/giá "x.xxx ₫", alt mô tả, đúng 1 `<h1>` |
| FR05-AT01 | HW02 FR05-DT02 | positive | UI | tìm `iphone` (button) | iPhone 15 Pro Max |
| FR05-AT02 | HW02 FR05-DT03 | positive | UI | tìm `MACBOOK` (enter) | MacBook Pro M3 |
| FR05-AT03 | HW02 FR05-DT04 | positive | UI | tìm `15` (button) | iPhone 15 Pro Max |
| FR05-AT04 | HW02 FR05-DT05 | positive | UI | tìm `Bàn phím` (button) | Bàn phím cơ Keychron Q1 |
| FR05-AT05 | HW02 FR05-DT06 | edge | UI | tìm `BÀN PHÍM` (button) | Bàn phím cơ Keychron Q1 |
| FR05-AT06 | HW02 FR05-DT08 | positive | UI | tìm `Pro Max` (button) | iPhone 15 Pro Max |
| FR05-AT07 | HW02 FR05-DT12a | positive | UI | tìm `Galaxy` (button) | Samsung Galaxy S24 Ultra |
| FR05-AT08 | HW02 FR05-DT12b | positive | UI | tìm `Pro` (button) | iPhone 15 Pro Max, MacBook Pro M3, Tai nghe AirPods Pro 2 |
| FR05-AT09 | HW02 FR05-DT13 | negative | UI | tìm `Nokia` (button) | 0 SP + empty state |
| FR05-AT10 | HW02 FR05-DT14 | negative | UI | tìm `Apple` (button) | 0 SP + empty state |
| FR05-AT11 | HW02 FR05-DT31 | negative | UI | tìm `' OR '1'='1` (button) | 0 SP + empty state |
| FR05-AT12 | HW02 FR05-DT32 | edge | UI | tìm `%` (button) | 0 SP + empty state |
| FR05-AT13 | HW02 FR05-DT33 | edge | UI | tìm `Pro&Max` (button) | 0 SP + empty state |
| FR05-AT14 | HW02 FR05-DT34 | edge | UI | tìm `📱` (button) | 0 SP + empty state |
| FR05-AT15 | HW02 FR05-DT23 | edge | UI | SP giá 500 | "500 ₫" |
| FR05-AT16 | HW02 FR05-DT23 | positive | UI | SP giá 50000 | "50.000 ₫" |
| FR05-AT17 | HW02 FR05-DT23 | edge | UI | SP giá 1500000000 | "1.500.000.000 ₫" |
| FR05-AT18 | HW02 FR05-DT28 | negative | UI | tìm `<b>abc</b>` | hiển thị nguyên văn, không chèn phần tử, không alert |
| FR05-AT19 | HW02 FR05-DT29 | negative | UI | tìm `<img src=x onerror=alert(1)>` | hiển thị nguyên văn, không chèn phần tử, không alert |
| FR05-AT20 | HW02 FR05-DT15 | positive | UI | tìm `iphone` rồi xóa trống | 5 SP, dòng kết quả ẩn |
| FR05-AT21 | HW02 FR05-DT16 | edge | UI | tìm `iphone`, gõ `iphoneX` | dòng kết quả giữ từ khóa đã tìm |
| FR05-AT22 | HW02 FR05-DT30 | negative | UI | tìm `'` | không lộ lỗi DB, empty state |
| FR05-AT23 | HW02 FR05-DT21 | edge | UI+API | xóa 5 SP | empty state |
| FR05-AT24 | HW02 FR05-DT46 | negative | UI (mock) | API trả 500 + HTML | không render HTML, 1 `<h1>`, không lộ SQLITE_ERROR |
| FR05-AT26 | HW02 FR05-DT25 | edge | UI (mock delay) | API chậm 3000 ms | có chỉ báo loading |
| FR05-AT25 | HW02 FR05-DT26 | edge | UI | locale en-US | "30.000.000 ₫" |

### FR-10 – 19 test (positive 5 · negative 11 · edge 3)

| AT-ID | TC nguồn | Loại | Tầng | Dữ liệu | Kỳ vọng (theo đặc tả) |
|---|---|---|---|---|---|
| FR10-AT01 | HW02 FR10-DT04 | positive | UI (Hồ sơ) | đơn pending | có nút Hủy đơn |
| FR10-AT02 | HW02 FR10-DT05 | positive | UI (Hồ sơ) | đơn confirmed | có nút Hủy đơn |
| FR10-AT03 | HW02 FR10-DT10 | negative | UI (Hồ sơ) | đơn shipping | không có nút Hủy đơn |
| FR10-AT04 | HW02 FR10-DT10 | negative | UI (Hồ sơ) | đơn delivered | không có nút Hủy đơn |
| FR10-AT05 | HW02 FR10-DT10 | negative | UI (Hồ sơ) | đơn canceled | không có nút Hủy đơn |
| FR10-AT06 | HW02 FR10-DT04 | positive | UI (Hồ sơ) | bấm Hủy đơn ở đơn pending | alert "Hủy đơn thành công!", nhãn Đã hủy, DB canceled |
| FR10-AT07 | HW02 FR10-DT05 | positive | UI (Hồ sơ) | bấm Hủy đơn ở đơn confirmed | alert "Hủy đơn thành công!", nhãn Đã hủy, DB canceled |
| FR10-AT08 | HW02 FR10-DT01..03, DT08 | positive | UI (Admin + Hồ sơ) | Xác nhận → Giao hàng → Hoàn thành | nhãn cập nhật từng bước; user thấy "Đã giao" |
| FR10-AT09 | HW02 FR10-DT14 | edge | UI (Hồ sơ) | trang mở sẵn, đơn đã sang delivered, bấm Hủy | alert chứa "Lỗi", giữ delivered |
| FR10-AT18 | HW02 FR10-DT25 | negative | API | user-cancel, token none | HTTP 401, giữ pending |
| FR10-AT19 | HW02 FR10-DT26 | negative | API | admin-status, token Bearer abc.def.ghi | HTTP 403, giữ pending |
| FR10-AT10 | HW02 FR10-DT11 | negative | API | admin: delivered → canceled | HTTP 4xx "Invalid state transition…", giữ delivered |
| FR10-AT11 | HW02 FR10-DT12 | negative | API | admin: canceled → delivered | HTTP 4xx "Invalid state transition…", giữ canceled |
| FR10-AT12 | HW02 FR10-DT16 | negative | API | admin: pending → shipping | HTTP 4xx "Invalid state transition…", giữ pending |
| FR10-AT13 | HW02 FR10-DT17 | negative | API | admin: shipping → confirmed | HTTP 4xx "Invalid state transition…", giữ shipping |
| FR10-AT14 | HW02 FR10-DT19 | edge | API | admin: pending → pending | HTTP 4xx "Invalid state transition…", giữ pending |
| FR10-AT15 | HW02 FR10-DT20 | edge | API | admin: pending → CONFIRMED | HTTP 4xx "Invalid state transition…", giữ pending |
| FR10-AT16 | HW02 FR10-DT13 | negative | API | user-cancel: shipping → canceled | HTTP 4xx "Cannot cancel…", giữ shipping |
| FR10-AT17 | HW02 FR10-DT27 | negative | API | user-on-admin-api: pending → confirmed | HTTP 403, giữ pending |

### FR-18 – 24 test (positive 9 · negative 6 · edge 9)

| AT-ID | TC nguồn | Loại | Tầng | Dữ liệu | Kỳ vọng (theo đặc tả) |
|---|---|---|---|---|---|
| FR18-AT01 | HW02 FR18-DT01 | positive | UI (Admin) | 2 đơn của 2 user | đúng người đặt / tổng tiền / địa chỉ / nhãn từng ô |
| FR18-AT02 | HW02 FR18-DT02 | positive | UI (Admin) | đơn pending | nút: Xác nhận, Hủy |
| FR18-AT03 | HW02 FR18-DT04 | positive | UI (Admin) | đơn confirmed | nút: Giao hàng, Hủy |
| FR18-AT04 | HW02 FR18-DT06 | positive | UI (Admin) | đơn shipping | nút: Hoàn thành |
| FR18-AT05 | HW02 FR18-DT07 | edge | UI (Admin) | đơn delivered | không có nút |
| FR18-AT06 | HW02 FR18-DT08 | negative | UI (Admin) | đơn canceled | không có nút |
| FR18-AT07 | HW02 FR18-DT02 | positive | UI (Admin) | bấm "Xác nhận" ở đơn pending | "Đã xác nhận", DB confirmed |
| FR18-AT08 | HW02 FR18-DT03 | positive | UI (Admin) | bấm "Hủy" ở đơn pending | "Đã hủy", DB canceled |
| FR18-AT09 | HW02 FR18-DT04 | positive | UI (Admin) | bấm "Giao hàng" ở đơn confirmed | "Đang giao", DB shipping |
| FR18-AT10 | HW02 FR18-DT05 | positive | UI (Admin) | bấm "Hủy" ở đơn confirmed | "Đã hủy", DB canceled |
| FR18-AT11 | HW02 FR18-DT06 | positive | UI (Admin) | bấm "Hoàn thành" ở đơn shipping | "Đã giao", DB delivered |
| FR18-AT12 | HW02 FR18-BVA08 | edge | UI (Admin) | tổng tiền 1 | "1 ₫" |
| FR18-AT13 | HW02 FR18-BVA09 | edge | UI (Admin) | tổng tiền 999 | "999 ₫" |
| FR18-AT14 | HW02 FR18-BVA10 | edge | UI (Admin) | tổng tiền 1000 | "1.000 ₫" |
| FR18-AT15 | HW02 FR18-BVA14 | edge | UI (Admin) | tổng tiền 1000001 | "1.000.001 ₫" |
| FR18-AT16 | HW02 FR18-BVA04 | edge | UI (Admin) | địa chỉ `A` | "A" |
| FR18-AT17 | HW02 FR18-DT17 | negative | UI (Admin) | địa chỉ `<b>BOLD</b>` | "<b>BOLD</b>", không chèn phần tử, không alert |
| FR18-AT18 | HW02 FR18-DT18 | negative | UI (Admin) | địa chỉ `<img src=x onerror=alert('XSS')>` | "<img src=x onerror=alert('XSS')>", không chèn phần tử, không alert |
| FR18-AT19 | HW02 FR18-S09 | edge | UI (Admin) | địa chỉ (không gửi) | "Chưa cập nhật" |
| FR18-AT20 | HW02 FR18-DT11 | negative | UI (Admin) | đăng nhập bằng test@eshop.com | alert "Bạn không phải là admin!", ở lại form |
| FR18-AT21 | HW02 FR18-DT13 | negative | UI (Admin) | token user đặt vào adminToken | bị đẩy về form đăng nhập |
| FR18-AT22 | HW02 FR18-DT21 | edge | UI (Admin) | locale en-US | "30.500.000 ₫" |
| FR18-AT24 | HW02 FR18-DT23 | negative | UI (Admin) | user tên `<i>Hacker</i>` đặt hàng | "<i>Hacker</i>" nguyên văn |
| FR18-AT23 | HW02 FR18-DT16 | edge | UI (Admin) | user đã hủy, admin bấm "Xác nhận" | HTTP 400 + alert "Lỗi: …", DB canceled |



## 4. Review script AI – AI sai/thiếu gì và vì sao

Phân loại nguyên nhân: **P** = chất lượng prompt (thiếu ngữ cảnh/oracle), **M** = giới hạn của model, **F** = đặc thù tính năng/SUT.
Bằng chứng: `git diff` giữa commit "AI draft v1" và "review fixes" của từng tính năng (xem `git-log.txt`).

### 4.1 FR-05 (v1: 10 pass / 10 fail trên Chromium → v2: 26 test)

| # | Vấn đề trong bản AI v1 | Hậu quả | Cách sửa (v2) | Nguyên nhân |
|---|---|---|---|---|
| 1 | **Chờ cứng** `waitForTimeout(500)` sau khi tìm; `open()` không chờ API | Flaky trên máy chậm; assertion có thể chạy trên danh sách cũ | `waitForResponse('/api/products')` khi mở trang và khi tìm | M – mẫu code phổ biến trên mạng |
| 2 | Case "không có kết quả" chỉ `toHaveText([])` | **PASS giả**: lưới rỗng vì bất kỳ lý do gì (chưa tải, lỗi) cũng pass; bỏ qua yêu cầu empty state | Thêm `toHaveCount(0)` sau khi response về + `emptyState().toBeVisible()` (FR-24) | P – prompt không đưa FR-24 làm oracle |
| 3 | Không kiểm tra từ khóa thực sự gửi lên server | Lỗi không URL-encode (`Pro&Max` → `Pro`) bị che | Đọc `search` từ URL request và `expect.soft(sent).toBe(keyword)` | F – lỗi nằm ở tầng mạng, UI không thấy |
| 4 | AT00 dùng assertion cứng | Dừng ở vi phạm đầu tiên (giá), không thấy `alt` rỗng và 2 thẻ `<h1>` | `expect.soft` + timeout ngắn cho từng thẻ | M |
| 5 | Locator `.grid > div`, `.grid h2` | Phụ thuộc class Tailwind, vỡ khi đổi layout | `getByRole('main')`, `div:has(> h2)`, `getByRole('heading', {level: 2})` | M |
| 6 | Reset DB một lần (`beforeAll`) | Sản phẩm tạo ở test giá rò sang test sau | `beforeEach(resetDb)` | P – không nêu DB dùng chung |
| 7 | So giá bằng `toContainText("50.000 ₫")` | Firefox/WebKit có thể chèn NBSP → fail giả | `norm()` chuẩn hóa NBSP rồi `toBe` | F – khác biệt engine |
| 8 | Kiểm tra alert XSS ngay sau khi bấm | Alert từ `onerror` bắn sau khi ảnh lỗi 404 → có thể bỏ sót | Chờ `networkidle` rồi mới `expect(dialogs).toEqual([])` | M |
| 9 | Thiếu edge case | – | +6 test: xóa từ khóa, gõ chưa bấm Tìm, dấu `'`, danh mục rỗng, API trả HTML 500 (mock), locale en-US | P |
| 11 | *(phát hiện khi chạy WebKit)* AT24 mock trả 500 thiếu header CORS và assert ngay khi thấy tiêu đề | **PASS giả trên WebKit** (WebKit chặn response → trang trống → "không có h1 thừa" đúng một cách vô nghĩa); Chromium/Firefox fail | Thêm `Access-Control-Allow-Origin`, chờ response mock, neo dương "phải có thông báo lỗi" | F – khác biệt engine; M – assertion phủ định không neo |
| 10 | *(lỗi do AI tạo ra khi sửa)* `card.getByRole('img')` | "element not found": `alt=""` biến ảnh thành role *presentation* → locator bị chính bug làm hỏng | Đổi về `locator('img')` | M – không lường tương tác a11y |

### 4.2 FR-10 (v1: 10 pass / 7 fail → v2: 13 pass / 4 fail, 4 fail còn lại đều là bug SUT)

| # | Vấn đề trong bản AI v1 | Hậu quả | Cách sửa (v2) | Nguyên nhân |
|---|---|---|---|---|
| 1 | Đọc `dialogs[0]` **đồng bộ** ngay sau `click()` | **3 test fail giả** (AT06, AT07, AT09) – trông như bug "không có thông báo" | `expect.poll(() => dialogs[0]).toBe(...)` | M – bỏ qua alert gọi sau `await axios` |
| 2 | Dòng bảng `locator('tr', { hasText: '#1' })` | `#1` khớp cả `#10`, `#11`… | Lọc theo `getByRole('cell', { name: '#id', exact: true })` | M |
| 3 | `waitForTimeout(1000)` ở trang Hồ sơ và sau khi bấm nút admin | Chậm, flaky | `waitForResponse` (`/my-orders`, `PUT /admin/orders`) | M |
| 4 | Ép `status === 400` cho mọi chuyển đổi sai | Quá chặt so với đặc tả ("trả lỗi"); với phân quyền phải là 403 | Dải `[lo, hi]` lấy từ data + `toMatchObject({ error: stringContaining(...) })` | P – đặc tả mơ hồ, AI tự chọn giá trị |
| 5 | Luồng admin chỉ kiểm tra DB qua API | Không chứng minh giao diện cập nhật | Kiểm tra nhãn ô Trạng thái sau mỗi bước + trang Hồ sơ của user (context riêng) | P |
| 6 | `page.click('button')`, `'text=Đơn hàng'` | Bấm "nút đầu tiên"; text khớp cả "Tổng số đơn hàng" | `getByRole('button', {name:'Login'})`, `listitem` filter `/^Đơn hàng$/` | M |
| 7 | Gọi `setStatus` trong precondition không kiểm tra kết quả | Precondition hỏng âm thầm → kết luận sai | `expect(res.ok()).toBeTruthy()` cho mọi precondition | M |

### 4.3 FR-18 (v1: 16 pass / 5 fail → v2: 23 test)

| # | Vấn đề trong bản AI v1 | Hậu quả | Cách sửa (v2) | Nguyên nhân |
|---|---|---|---|---|
| 1 | **Lặp lại lỗi race alert** đã sửa ở FR-10 (AT20, AT23) | 2 fail giả | `expect.poll` | M – mỗi lần sinh code không mang bài học trước; P – prompt không kèm checklist → đã đưa vào skill |
| 2 | 2 case có trong JSON (`userTokenInjected`, `englishLocale`) **không được sinh test** | Bỏ sót 2 bug (BUG-FR18-03, BUG-FR18-04) | Viết thêm AT21, AT22 | M – "trôi" giữa file data và spec |
| 3 | `toHaveText([])` cho đơn không có nút, không neo | PASS giả nếu dòng chưa render | `expect(row).toBeVisible()` trước | M |
| 4 | Trường `forbiddenSelector` trong data không được dùng; dialog kiểm tra đồng bộ | Không phát hiện phần tử HTML bị chèn | Kiểm tra `cell.locator(selector)` = 0 + chờ `networkidle` | M |
| 5 | `toContainText` trên cả dòng | "6.000.000 ₫" có thể khớp nhầm ô khác | Kiểm tra từng ô (`cell(id, 'total')`…) | M |
| 6 | Test hành động chỉ xem nhãn UI | Không chứng minh backend đổi trạng thái | Thêm `getStatus` qua API + kiểm tra `PUT` 2xx | P |
| 7 | AT23 coi việc UI không tự làm mới sau lỗi là **fail** | Quá chặt: đặc tả không yêu cầu | Đổi thành annotation `observation` (giả định A-06 HW02) | P – AI không phân biệt yêu cầu với giả định |

### 4.4 Tổng hợp

| Loại lỗi của AI | Số lần | Ví dụ |
|---|---|---|
| Chờ/đồng bộ sai (flaky wait, race) | 6 | 4.1#1, 4.1#8, 4.2#1, 4.2#3, 4.3#1 (×2 test) |
| Assertion yếu / PASS giả | 7 | 4.1#2, 4.1#3, 4.1#11, 4.2#7, 4.3#3, 4.3#4, 4.3#6 |
| Selector giòn | 5 | 4.1#5, 4.1#10, 4.2#2, 4.2#6, 4.3#5 |
| Thiếu edge case / case trong data bị bỏ | 3 | 4.1#9, 4.3#2, 4.2#5 |
| Oracle sai mức độ (quá chặt) | 2 | 4.2#4, 4.3#7 |
| Cô lập dữ liệu / khác biệt trình duyệt | 2 | 4.1#6, 4.1#7 |

**Bài học** (đã đưa vào checklist của skill): mọi assertion rỗng phải neo; cấm `waitForTimeout`; alert luôn `expect.poll`; đếm `data.length` = số test; oracle lấy từ đặc tả với đúng mức độ chi tiết của đặc tả.


## 5. Kết quả chi tiết

Mọi test fail đều đã được đối chiếu ảnh chụp và code SUT: **không còn fail nào do script**; mỗi fail ứng với một bug ở mục 7 (cột Bug).

### 5.1 Từng test × trình duyệt


| ID | Test | chromium | firefox | webkit | Bug / quan sát |
|---|---|---|---|---|---|
| FR05-AT25 | [edge] locale en-US vẫn hiển thị giá kiểu Việt Nam | ❌ | ❌ | ❌ |  |
| FR05-AT00 | [positive] trang chủ hiển thị đủ sản phẩm mẫu (ảnh, tên, giá, 1 thẻ h1) | ❌ | ❌ | ❌ | bug: BUG-FR05-01 (giá "VND"), BUG-FR05-02 (alt rỗng), BUG-FR05-03 (2 thẻ h1) |
| FR05-AT01 | [positive] tìm chữ thường khớp đầu tên: "iphone" | ✅ | ✅ | ✅ |  |
| FR05-AT02 | [positive] tìm chữ HOA bằng phím Enter: "MACBOOK" | ✅ | ✅ | ✅ |  |
| FR05-AT03 | [positive] tìm chỉ gồm chữ số: "15" | ✅ | ✅ | ✅ |  |
| FR05-AT04 | [positive] tìm tiếng Việt có dấu: "Bàn phím" | ✅ | ✅ | ✅ |  |
| FR05-AT05 | [edge] tìm tiếng Việt có dấu viết HOA: "BÀN PHÍM" | ❌ | ❌ | ❌ |  |
| FR05-AT06 | [positive] từ khóa có khoảng trắng ở giữa: "Pro Max" | ✅ | ✅ | ✅ |  |
| FR05-AT07 | [positive] chuỗi con nằm giữa tên: "Galaxy" | ✅ | ✅ | ✅ |  |
| FR05-AT08 | [positive] từ khóa khớp nhiều sản phẩm: "Pro" | ✅ | ✅ | ✅ |  |
| FR05-AT09 | [negative] từ khóa không có trong dữ liệu: "Nokia" | ❌ | ❌ | ❌ |  |
| FR05-AT10 | [negative] từ khóa chỉ có trong mô tả (không tìm theo mô tả): "Apple" | ❌ | ❌ | ❌ |  |
| FR05-AT11 | [negative] payload SQL Injection: "' OR '1'='1" | ❌ | ❌ | ❌ |  |
| FR05-AT12 | [edge] ký tự đại diện LIKE %: "%" | ❌ | ❌ | ❌ |  |
| FR05-AT13 | [edge] ký tự & trong từ khóa: "Pro&Max" | ❌ | ❌ | ❌ |  |
| FR05-AT14 | [edge] emoji 4 byte: "📱" | ❌ | ❌ | ❌ |  |
| FR05-AT15 | [edge] giá 500 hiển thị "500 ₫" | ❌ | ❌ | ❌ |  |
| FR05-AT16 | [positive] giá 50000 hiển thị "50.000 ₫" | ❌ | ❌ | ❌ |  |
| FR05-AT17 | [edge] giá 1500000000 hiển thị "1.500.000.000 ₫" | ❌ | ❌ | ❌ |  |
| FR05-AT18 | [negative] từ khóa HTML phải hiển thị an toàn: <b>abc</b> | ❌ | ❌ | ❌ | bug: BUG-FR05-09 (Reflected XSS) |
| FR05-AT19 | [negative] từ khóa HTML phải hiển thị an toàn: <img src=x onerror=alert(1)> | ❌ | ❌ | ❌ |  |
| FR05-AT20 | [positive] xóa từ khóa rồi Tìm → hiện lại toàn bộ sản phẩm | ✅ | ✅ | ✅ |  |
| FR05-AT21 | [edge] gõ thêm nhưng chưa bấm Tìm → dòng kết quả giữ từ khóa đã tìm | ❌ | ❌ | ❌ |  |
| FR05-AT22 | [negative] từ khóa "'" không làm lộ lỗi CSDL | ❌ | ❌ | ❌ |  |
| FR05-AT23 | [edge] không có sản phẩm nào → empty state | ❌ | ❌ | ❌ |  |
| FR05-AT24 | [negative] API trả HTML lỗi 500 → không render HTML, không lộ lỗi DB | ❌ | ❌ | ❌ |  |
| FR05-AT26 | [edge] API chậm 3000 ms → có chỉ báo loading trong lúc chờ | ❌ | ❌ | ❌ |  |
| FR10-AT01 | [positive] đơn "pending" – nút Hủy đơn hiển thị trên trang Hồ sơ | ✅ | ✅ | ✅ |  |
| FR10-AT02 | [positive] đơn "confirmed" – nút Hủy đơn hiển thị trên trang Hồ sơ | ✅ | ✅ | ✅ |  |
| FR10-AT03 | [negative] đơn "shipping" – nút Hủy đơn KHÔNG hiển thị trên trang Hồ sơ | ❌ | ❌ | ❌ | bug: BUG-FR10-01 (web hiện nút Hủy cho đơn đang giao) |
| FR10-AT04 | [negative] đơn "delivered" – nút Hủy đơn KHÔNG hiển thị trên trang Hồ sơ | ✅ | ✅ | ✅ |  |
| FR10-AT05 | [negative] đơn "canceled" – nút Hủy đơn KHÔNG hiển thị trên trang Hồ sơ | ✅ | ✅ | ✅ |  |
| FR10-AT06 | [positive] user bấm "Hủy đơn" với đơn "pending" → đơn thành Đã hủy | ✅ | ✅ | ✅ |  |
| FR10-AT07 | [positive] user bấm "Hủy đơn" với đơn "confirmed" → đơn thành Đã hủy | ✅ | ✅ | ✅ |  |
| FR10-AT08 | [positive] admin chuyển pending → confirmed → shipping → delivered trên giao diện, user thấy "Đã giao" | ✅ | ✅ | ✅ |  |
| FR10-AT09 | [edge] trang Hồ sơ mở sẵn, đơn đã sang delivered → bấm Hủy phải báo lỗi, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT18 | [negative] user-cancel với token "none" → 401, trạng thái giữ pending | ✅ | ✅ | ✅ |  |
| FR10-AT19 | [negative] admin-status với token "Bearer abc.def.ghi" → 403, trạng thái giữ pending | ✅ | ✅ | ✅ |  |
| FR10-AT10 | [negative] admin: delivered → canceled phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT11 | [negative] admin: canceled → delivered phải bị từ chối, trạng thái giữ nguyên | ❌ | ❌ | ❌ | bug: BUG-FR10-02 (canceled → delivered được chấp nhận) |
| FR10-AT12 | [negative] admin: pending → shipping phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT13 | [negative] admin: shipping → confirmed phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT14 | [edge] admin: pending → pending phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT15 | [edge] admin: pending → CONFIRMED phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT16 | [negative] user-cancel: shipping → canceled phải bị từ chối, trạng thái giữ nguyên | ❌ | ❌ | ❌ | bug: BUG-FR10-03 (user hủy được đơn shipping) |
| FR10-AT17 | [negative] user-on-admin-api: pending → confirmed phải bị từ chối, trạng thái giữ nguyên | ❌ | ❌ | ❌ | bug: BUG-FR10-04 (API admin không kiểm tra role) |
| FR18-AT22 | [edge] locale en-US vẫn hiển thị "30.500.000 ₫" | ❌ | ❌ | ❌ | bug: BUG-FR18-04 (định dạng tiền phụ thuộc locale trình duyệt) |
| FR18-AT01 | [positive] admin xem đơn của tất cả user: người đặt, tổng tiền, địa chỉ, trạng thái | ✅ | ✅ | ✅ |  |
| FR18-AT02 | [positive] đơn "pending" chỉ có nút hợp lệ: Xác nhận, Hủy | ✅ | ✅ | ✅ |  |
| FR18-AT03 | [positive] đơn "confirmed" chỉ có nút hợp lệ: Giao hàng, Hủy | ✅ | ✅ | ✅ |  |
| FR18-AT04 | [positive] đơn "shipping" chỉ có nút hợp lệ: Hoàn thành | ✅ | ✅ | ✅ |  |
| FR18-AT05 | [edge] đơn "delivered" chỉ có nút hợp lệ: (không có nút) | ✅ | ✅ | ✅ |  |
| FR18-AT06 | [negative] đơn "canceled" chỉ có nút hợp lệ: (không có nút) | ❌ | ❌ | ❌ | bug: BUG-FR18-01 (đơn Đã hủy có nút "Đánh dấu Đã giao") |
| FR18-AT07 | [positive] bấm "Xác nhận" ở đơn "pending" → "Đã xác nhận" | ✅ | ✅ | ✅ |  |
| FR18-AT08 | [positive] bấm "Hủy" ở đơn "pending" → "Đã hủy" | ✅ | ✅ | ✅ |  |
| FR18-AT09 | [positive] bấm "Giao hàng" ở đơn "confirmed" → "Đang giao" | ✅ | ✅ | ✅ |  |
| FR18-AT10 | [positive] bấm "Hủy" ở đơn "confirmed" → "Đã hủy" | ✅ | ✅ | ✅ |  |
| FR18-AT11 | [positive] bấm "Hoàn thành" ở đơn "shipping" → "Đã giao" | ✅ | ✅ | ✅ |  |
| FR18-AT12 | [edge] BVA tổng tiền 1 hiển thị "1 ₫" | ✅ | ✅ | ✅ |  |
| FR18-AT13 | [edge] BVA tổng tiền 999 hiển thị "999 ₫" | ✅ | ✅ | ✅ |  |
| FR18-AT14 | [edge] BVA tổng tiền 1000 hiển thị "1.000 ₫" | ✅ | ✅ | ✅ |  |
| FR18-AT15 | [edge] BVA tổng tiền 1000001 hiển thị "1.000.001 ₫" | ✅ | ✅ | ✅ |  |
| FR18-AT16 | [edge] địa chỉ "A" hiển thị "A" (an toàn) | ✅ | ✅ | ✅ |  |
| FR18-AT17 | [negative] địa chỉ "<b>BOLD</b>" hiển thị "<b>BOLD</b>" (an toàn) | ❌ | ❌ | ❌ | bug: BUG-FR18-02 (Stored XSS ở cột Địa chỉ) |
| FR18-AT18 | [negative] địa chỉ "<img src=x onerror=alert('XSS')>" hiển thị "<img src=x onerror=alert('XSS')>" (an toàn) | ❌ | ❌ | ❌ | bug: BUG-FR18-02 (Stored XSS ở cột Địa chỉ) |
| FR18-AT19 | [edge] địa chỉ null hiển thị "Chưa cập nhật" (an toàn) | ✅ | ✅ | ✅ |  |
| FR18-AT20 | [negative] user thường đăng nhập Web Admin bị từ chối | ✅ | ✅ | ✅ |  |
| FR18-AT21 | [negative] token user đặt vào adminToken không được xem danh sách đơn | ❌ | ❌ | ❌ | bug: BUG-FR18-03 (role chỉ kiểm tra ở client / API admin không kiểm tra role) |
| FR18-AT24 | [negative] tên người đặt chứa HTML hiển thị nguyên văn | ✅ | ✅ | ✅ |  |
| FR18-AT23 | [edge] danh sách cũ: user đã tự hủy, admin bấm "Xác nhận" → báo lỗi, đơn hiển thị Đã hủy | ✅ | ✅ | ✅ | observation: Sau lỗi, UI vẫn hiển thị "Chờ xác nhận" thay vì "Đã hủy" (không tự làm mới) |


## 6. Test case HW02 chưa tự động hóa ở HW04 và lý do

HW04 tập trung vào **giao diện web**; các TC thuần API đã được tự động hóa trong HW02 (`HW02-Domain-Testing/tests/`) nên chỉ giữ lại những case API làm "chốt chặn" cho State Machine.

| TC HW02 | Nội dung | Lý do không tự động hóa ở HW04 |
|---|---|---|
| FR05-DT07, DT09, DT10 | `ban phim`, từ khóa có/chỉ khoảng trắng | Dựa trên giả định (A-02, A-03, A-05), đặc tả không quy định → chỉ là quan sát, không có oracle để assert |
| FR05-DT17, DT22 | Từ khóa 100 ký tự; danh mục 1 sản phẩm | Trùng lớp với AT09 / AT23 – không thêm giá trị phát hiện lỗi |
| FR05-DT18–DT20, DT35, DT36 | Gọi thẳng `GET /api/products` | Thuần API, ngoài phạm vi "web frontend"; đã có ở HW02 |
| FR05-DT24 | Ảnh 600×200 cùng tỷ lệ với lưới, tên 255 ký tự cắt gọn | Cần **đánh giá bằng mắt** (tỷ lệ ảnh, độ "vỡ" layout); snapshot so sánh pixel sẽ khác giữa 3 engine và dễ flaky |
| FR05-DT27 | Từ khóa 20.000 ký tự | Ở HW02 ca này làm sập công cụ nhiều lần; vượt giới hạn header của Node phụ thuộc môi trường – không ổn định trên 3 trình duyệt |
| FR05-DT37–DT44 | Giá 0/âm/"abc", tên rỗng/300 ký tự, ảnh 404/rỗng | Đều là **quan sát** (đặc tả không quy định cách hiển thị) hoặc cần đánh giá bằng mắt |
| FR05-DT45 | Tắt backend | Phải dừng server dùng chung giữa chừng → làm hỏng các test khác trong cùng lần chạy; cần điều khiển tiến trình ngoài Playwright |
| FR10-DT01–03, DT06, DT07 | Chuyển đổi hợp lệ qua API | Đã phủ qua **giao diện** ở FR10-AT08 và FR18-AT07…AT11 |
| FR10-DT18 | Admin hủy đơn `shipping` | Giả định A-01 còn tranh cãi; UI admin không có nút tương ứng (đã kiểm ở FR18-AT04) |
| FR10-DT21–DT23, DT24, DT28a–c | Giá trị status lạ, hủy đơn người khác, id không tồn tại | Thuần API; đại diện bằng AT15 (giá trị sai hoa/thường); đã có ở HW02 |
| FR10-DT30 | Admin và user thao tác **đồng thời** | Race condition không tất định; Playwright không đảm bảo thứ tự xen kẽ giữa 2 request → kết quả không lặp lại được |
| FR18-DT09 | Chưa có đơn nào → empty state | Chỉ là quan sát (A-03), đặc tả không yêu cầu |
| FR18-DT12, DT14, DT15 | `GET /api/admin/orders` với token user / không token / token giả | Thuần API; khía cạnh UI của cùng lỗ hổng đã có ở FR18-AT21 |
| FR18-DT19 | Địa chỉ 2.000 ký tự | Cần đánh giá bằng mắt (bảng có vỡ không) |
| FR18-DT20, BVA07 | Tổng tiền 0 / âm | Thuộc phạm vi FR-08 (checkout chấp nhận giá trị bất thường), chỉ quan sát |
| FR18-DT22 | Đơn của user đã bị xóa | Phụ thuộc FR-19 (xóa user), chỉ quan sát |
| FR18-BVA01–03, 05, 06, 11–13 | Các điểm biên còn lại của số đơn/người đặt/tổng tiền | Trùng lớp với AT01, AT12–AT16 (đã lấy điểm biên đại diện 1 / 999 / 1.000 / 1.000.001) |

## 7. Bug report

Chi tiết: [`bugs/BUG-REPORT.md`](../bugs/BUG-REPORT.md) (mỗi bug một file `bugs/BUG-*.md` kèm ảnh). Đăng tại [KTPM2026/HW04 Issues](https://github.com/KTPM2026/HW04/issues?q=is%3Aissue%20author%3Ahcmus-phat); ảnh chụp trang issue ở `bugs/github-issues/`.

| Mã | Tính năng | Mức độ | Tiêu đề | Test | Issue |
|---|---|---|---|---|---|
| BUG-FR05-01 | FR-05 | P2 – Major | Giá sản phẩm hiển thị đơn vị "VND" và dấu phân cách phụ thuộc locale trình duyệt (phải là "30.000.000 ₫") | FR05-AT00, FR05-AT15, FR05-AT16, FR05-AT17, FR05-AT25 | [#19](https://github.com/KTPM2026/HW04/issues/19) |
| BUG-FR05-02 | FR-05 | P3 – Minor | Ảnh sản phẩm ở trang chủ có alt rỗng (alt="") | FR05-AT00 | [#20](https://github.com/KTPM2026/HW04/issues/20) |
| BUG-FR05-03 | FR-05 | P3 – Minor | Trang chủ có 2 thẻ <h1> khi có sản phẩm | FR05-AT00 | [#21](https://github.com/KTPM2026/HW04/issues/21) |
| BUG-FR05-04 | FR-05 | P2 – Major | Tìm kiếm chữ HOA có dấu tiếng Việt ("BÀN PHÍM") không ra kết quả | FR05-AT05 | [#22](https://github.com/KTPM2026/HW04/issues/22) |
| BUG-FR05-05 | FR-05 | P0 – Critical | SQL Injection ở tham số search: "' OR '1'='1" trả về toàn bộ sản phẩm, "'" làm lộ lỗi CSDL | FR05-AT11, FR05-AT22 | [#23](https://github.com/KTPM2026/HW04/issues/23) |
| BUG-FR05-06 | FR-05 | P3 – Minor | Ký tự "%" trong từ khóa được hiểu là wildcard → trả về toàn bộ sản phẩm | FR05-AT12 | [#24](https://github.com/KTPM2026/HW04/issues/24) |
| BUG-FR05-07 | FR-05 | P2 – Major | Từ khóa không được URL-encode: "Pro&Max" bị cắt thành "Pro" và trả 3 sản phẩm | FR05-AT13 | [#25](https://github.com/KTPM2026/HW04/issues/25) |
| BUG-FR05-08 | FR-05 | P3 – Minor | Không có empty state khi tìm kiếm không có kết quả hoặc danh mục rỗng | FR05-AT09, FR05-AT10, FR05-AT14, FR05-AT23 | [#26](https://github.com/KTPM2026/HW04/issues/26) |
| BUG-FR05-09 | FR-05 | P0 – Critical | Reflected XSS: từ khóa tìm kiếm được render thành HTML và thực thi JavaScript | FR05-AT18, FR05-AT19 | [#27](https://github.com/KTPM2026/HW04/issues/27) |
| BUG-FR05-10 | FR-05 | P3 – Minor | Dòng "Kết quả tìm kiếm cho:" thay đổi theo ô nhập khi chưa bấm Tìm | FR05-AT21 | [#28](https://github.com/KTPM2026/HW04/issues/28) |
| BUG-FR05-11 | FR-05 | P1 – High | Trang chủ render nguyên HTML lỗi từ server (thêm <h1>, lộ chi tiết SQLITE_ERROR) | FR05-AT24 | [#29](https://github.com/KTPM2026/HW04/issues/29) |
| BUG-FR05-12 | FR-05 | P3 – Minor | Trang chủ không có trạng thái loading khi đang tải danh sách sản phẩm | FR05-AT26 | [#30](https://github.com/KTPM2026/HW04/issues/30) |
| BUG-FR10-01 | FR-10 | P1 – High | Trang Hồ sơ hiển thị nút "Hủy đơn" cho đơn đang giao (shipping) | FR10-AT03 | [#31](https://github.com/KTPM2026/HW04/issues/31) |
| BUG-FR10-02 | FR-10 | P1 – High | Admin chuyển được đơn đã hủy (canceled) sang delivered – phá vỡ trạng thái kết thúc | FR10-AT11 | [#32](https://github.com/KTPM2026/HW04/issues/32) |
| BUG-FR10-03 | FR-10 | P1 – High | User hủy được đơn đang giao (shipping) qua API | FR10-AT16 | [#33](https://github.com/KTPM2026/HW04/issues/33) |
| BUG-FR10-04 | FR-10 | P0 – Critical | API admin đổi trạng thái đơn không kiểm tra role: user thường tự xác nhận đơn | FR10-AT17 | [#34](https://github.com/KTPM2026/HW04/issues/34) |
| BUG-FR18-01 | FR-18 | P1 – High | Đơn "Đã hủy" có nút "Đánh dấu Đã giao" trong Web Admin | FR18-AT06 | [#35](https://github.com/KTPM2026/HW04/issues/35) |
| BUG-FR18-02 | FR-18 | P0 – Critical | Stored XSS ở cột Địa chỉ của trang Quản lý đơn hàng (admin) | FR18-AT17, FR18-AT18 | [#36](https://github.com/KTPM2026/HW04/issues/36) |
| BUG-FR18-03 | FR-18 | P0 – Critical | Token user thường đặt vào localStorage.adminToken mở được Web Admin và xem toàn bộ đơn hàng | FR18-AT21 | [#37](https://github.com/KTPM2026/HW04/issues/37) |
| BUG-FR18-04 | FR-18 | P3 – Minor | Tổng tiền trong Web Admin phụ thuộc locale trình duyệt ("30,500,000 ₫" với en-US) | FR18-AT22 | [#38](https://github.com/KTPM2026/HW04/issues/38) |


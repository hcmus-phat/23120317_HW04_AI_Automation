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

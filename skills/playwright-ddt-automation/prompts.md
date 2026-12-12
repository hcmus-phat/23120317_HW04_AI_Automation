# Prompt mẫu – playwright-ddt-automation

Điền `<…>`. Mỗi prompt là **một bước**; dán output vào log trước khi sang bước sau.

## P1 – Chọn test case

```
Đây là test case đã thiết kế cho <FR> (<đường dẫn file>) và code giao diện <đường dẫn>.
Chọn ít nhất 12 test case để tự động hóa trên giao diện web bằng Playwright (kết hợp positive/negative/edge).
Trả về bảng: AT-ID | TC nguồn | loại | tầng UI/API | dữ liệu | oracle (yêu cầu đặc tả).
Liệt kê riêng TC không tự động hóa được và lý do. Chưa viết code.
```

## P2 – Khung dự án

```
Tạo playwright.config.ts cho 3 trình duyệt chromium/firefox/webkit, workers=1 (DB dùng chung),
HTML reporter có title "Run by: <MSSV> · <ISO timestamp>" + metadata, outputFolder lấy từ env REPORT_DIR,
thêm json reporter. Viết helpers/sut.ts (reset DB, login, tạo dữ liệu qua API, mọi call precondition phải kiểm tra res.ok()).
```

## P3 – Dữ liệu

```
Chuyển bảng ở P1 thành data/<fr>-*.json. Mỗi dòng: id, ref, type, input, expected.
Expected lấy theo ĐẶC TẢ <trích yêu cầu>, không theo hành vi hiện tại của code.
```

## P4 – Page Object

```
Viết page object cho <màn hình>. Dùng getByRole/getByPlaceholder; không dùng class Tailwind;
dòng bảng lọc theo cell exact; mọi hành động chờ waitForResponse của API tương ứng, không dùng waitForTimeout.
```

## P5 – Spec

```
Viết spec data-driven đọc data/<fr>-*.json, tên test "<id> [<type>] <mô tả>".
Dùng ít nhất 3 pattern assertion khác nhau; assertion rỗng phải neo vào điều kiện dương;
alert thu bằng listener + expect.poll. Gắn annotation bug cho case đã biết lỗi.
```

## P6 – Review

```
Đây là kết quả chạy trên chromium: <dán list + lỗi>. Với từng test fail, phân loại: lỗi script hay lỗi SUT,
dẫn chứng (ảnh/err). Với lỗi script: chỉ ra nguyên nhân gốc và sửa. Rà thêm: assertion rỗng, selector giòn,
chờ cứng, case trong data chưa sinh test.
```

## P7 – Kết quả & bug

```
Chạy node tools/run-matrix.mjs. Tổng hợp bảng kết quả theo feature × browser.
Với mỗi fail do SUT, viết bug report (steps, actual, expected, oracle, ảnh) theo mẫu bugs/TEMPLATE.md.
```

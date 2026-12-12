**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-05 (`FR05-AT11`, `FR05-AT22` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P0 – Critical
**Mã nội bộ:** `BUG-FR05-05`

## Mô tả lỗi
SQL Injection ở tham số search: "' OR '1'='1" trả về toàn bộ sản phẩm, "'" làm lộ lỗi CSDL.

**Oracle:** SEC-05 (parameterized query), FR-05. ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `server.js:144` nối chuỗi `LIKE '%${searchQuery}%'`.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Mở trang chủ.
2. Nhập `' OR '1'='1`, bấm **Tìm**.
3. Lặp lại với từ khóa `'`.

## Actual result
Payload trả về đủ 5 sản phẩm. Với `'` trang hiển thị khối đỏ `Database Error … SQLITE_ERROR`.

## Expected result
0 sản phẩm + empty state; không lộ thông báo lỗi CSDL.

## Evidence
![BUG-FR05-05](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR05-05.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR05-05.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR05-05.md)

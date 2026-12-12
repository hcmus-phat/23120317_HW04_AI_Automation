**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-05 (`FR05-AT24` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P1 – High
**Mã nội bộ:** `BUG-FR05-11`

## Mô tả lỗi
Trang chủ render nguyên HTML lỗi từ server (thêm <h1>, lộ chi tiết SQLITE_ERROR).

**Oracle:** SEC-04, FR-24. ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `Home.jsx:71` `dangerouslySetInnerHTML={{ __html: errorHtml }}`; `server.js:148` trả HTML lỗi.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Giả lập `GET /api/products` trả 500 với body `<h1>Database Error</h1><p>SQLITE_ERROR…</p>` (Playwright `page.route`).
2. Mở trang chủ.

## Actual result
Khối đỏ render `<h1>Database Error</h1>` (trang có 2 `<h1>`) và hiển thị chuỗi `SQLITE_ERROR`.

## Expected result
Thông báo lỗi thân thiện dạng text; không render HTML từ server, không lộ lỗi kỹ thuật.

## Evidence
![BUG-FR05-11](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR05-11.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR05-11.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR05-11.md)

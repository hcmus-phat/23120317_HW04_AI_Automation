# [BUG][FR-05][Security] Trang chủ render nguyên HTML lỗi từ server (thêm <h1>, lộ chi tiết SQLITE_ERROR)

**Mã:** `BUG-FR05-11` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR05-AT24` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/29

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Giả lập `GET /api/products` trả 500 với body `<h1>Database Error</h1><p>SQLITE_ERROR…</p>` (Playwright `page.route`).
2. Mở trang chủ.

## Actual result

Khối đỏ render `<h1>Database Error</h1>` (trang có 2 `<h1>`) và hiển thị chuỗi `SQLITE_ERROR`.

## Expected result

Thông báo lỗi thân thiện dạng text; không render HTML từ server, không lộ lỗi kỹ thuật.

**Oracle (đặc tả):** SEC-04, FR-24. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:71` `dangerouslySetInnerHTML={{ __html: errorHtml }}`; `server.js:148` trả HTML lỗi.

## Bằng chứng

![BUG-FR05-11](screenshots/BUG-FR05-11.png)

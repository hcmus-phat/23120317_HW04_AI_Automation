# [BUG][FR-05][UI / SEO] Trang chủ có 2 thẻ <h1> khi có sản phẩm

**Mã:** `BUG-FR05-03` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT00` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/21

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Mở `http://localhost:5173/`.
2. Đếm số thẻ `<h1>` trên trang.

## Actual result

2 thẻ: "Danh sách sản phẩm" và "Hiển thị 5 sản phẩm".

## Expected result

Đúng 1 thẻ `<h1>`.

**Oracle (đặc tả):** README FR-05, FR-21 (mỗi trang đúng một h1). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:110` dùng `<h1>` cho dòng đếm sản phẩm.

## Bằng chứng

![BUG-FR05-03](screenshots/BUG-FR05-03.png)

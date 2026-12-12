**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-05 (`FR05-AT00` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P3 – Minor
**Mã nội bộ:** `BUG-FR05-03`

## Mô tả lỗi
Trang chủ có 2 thẻ <h1> khi có sản phẩm.

**Oracle:** README FR-05, FR-21 (mỗi trang đúng một h1). ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `Home.jsx:110` dùng `<h1>` cho dòng đếm sản phẩm.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Mở `http://localhost:5173/`.
2. Đếm số thẻ `<h1>` trên trang.

## Actual result
2 thẻ: "Danh sách sản phẩm" và "Hiển thị 5 sản phẩm".

## Expected result
Đúng 1 thẻ `<h1>`.

## Evidence
![BUG-FR05-03](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR05-03.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR05-03.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR05-03.md)

**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-18 (`FR18-AT17`, `FR18-AT18` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P0 – Critical
**Mã nội bộ:** `BUG-FR18-02`

## Mô tả lỗi
Stored XSS ở cột Địa chỉ của trang Quản lý đơn hàng (admin).

**Oracle:** README FR-18 (hiển thị địa chỉ an toàn), SEC-04. ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `App.jsx:799-803` `dangerouslySetInnerHTML`.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. User gọi `POST /api/checkout` với `shipping_address: "<img src=x onerror=alert('XSS')>"`.
2. Admin mở tab Đơn hàng.

## Actual result
Hộp thoại `alert('XSS')` bật lên trong phiên admin; ô địa chỉ chứa thẻ `<img>`. `<b>BOLD</b>` bị in đậm.

## Expected result
Địa chỉ hiển thị nguyên văn dạng text, không alert.

## Evidence
![BUG-FR18-02](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR18-02.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR18-02.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR18-02.md)

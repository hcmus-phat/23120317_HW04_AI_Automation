**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-18 (`FR18-AT22` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P3 – Minor
**Mã nội bộ:** `BUG-FR18-04`

## Mô tả lỗi
Tổng tiền trong Web Admin phụ thuộc locale trình duyệt ("30,500,000 ₫" với en-US).

**Oracle:** README FR-21. ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `App.jsx:797` `toLocaleString()` không truyền locale.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Tạo đơn 30.500.000.
2. Mở Web Admin bằng trình duyệt locale `en-US` → Đơn hàng.

## Actual result
`30,500,000 ₫`.

## Expected result
`30.500.000 ₫` ở mọi locale.

## Evidence
![BUG-FR18-04](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR18-04.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR18-04.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR18-04.md)

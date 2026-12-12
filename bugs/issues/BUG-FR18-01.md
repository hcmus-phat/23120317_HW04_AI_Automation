**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-18 (`FR18-AT06` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P1 – High
**Mã nội bộ:** `BUG-FR18-01`

## Mô tả lỗi
Đơn "Đã hủy" có nút "Đánh dấu Đã giao" trong Web Admin.

**Oracle:** README FR-18 (chuyển trạng thái đúng State Machine), FR-10. ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `App.jsx:862-868`.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Tạo đơn, admin hủy.
2. Mở `http://localhost:5174` → Đơn hàng.

## Actual result
Dòng "Đã hủy" có nút **Đánh dấu Đã giao**; bấm thì đơn thành Đã giao.

## Expected result
Không có nút hành động nào.

## Evidence
![BUG-FR18-01](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR18-01.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR18-01.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR18-01.md)

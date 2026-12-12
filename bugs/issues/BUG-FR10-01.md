**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-10 (`FR10-AT03` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P1 – High
**Mã nội bộ:** `BUG-FR10-01`

## Mô tả lỗi
Trang Hồ sơ hiển thị nút "Hủy đơn" cho đơn đang giao (shipping).

**Oracle:** README FR-10 (khi shipping, user không được hủy), FR-20. ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `Profile.jsx:199-200` chỉ ẩn nút khi delivered/canceled.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Tạo đơn của `test@eshop.com`, admin chuyển confirmed → shipping.
2. User mở `http://localhost:5173/profile`.

## Actual result
Dòng đơn "Đang giao" có nút **Hủy đơn**.

## Expected result
Không có nút Hủy khi đơn đang giao.

## Evidence
![BUG-FR10-01](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR10-01.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR10-01.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR10-01.md)

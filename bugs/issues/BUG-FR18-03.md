**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-18 (`FR18-AT21` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P0 – Critical
**Mã nội bộ:** `BUG-FR18-03`

> Liên quan: #18 (cùng nguyên nhân gốc – role chỉ kiểm tra ở client); issue này ghi nhận tác động lên dữ liệu **đơn hàng** của FR-18.

## Mô tả lỗi
Token user thường đặt vào localStorage.adminToken mở được Web Admin và xem toàn bộ đơn hàng.

**Oracle:** README FR-12, FR-18, SEC-03. ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** Role chỉ kiểm ở client khi đăng nhập (`App.jsx:65`); `GET /api/admin/orders` không kiểm role (`server.js:510`).

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Đăng nhập `test@eshop.com` lấy token.
2. Mở `http://localhost:5174`, đặt `localStorage.adminToken = <token user>`, tải lại.

## Actual result
Vào thẳng dashboard admin, tab Đơn hàng hiển thị đơn + địa chỉ của mọi người.

## Expected result
Bị đẩy về form đăng nhập; API `/api/admin/*` trả 403.

## Evidence
![BUG-FR18-03](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR18-03.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR18-03.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR18-03.md)

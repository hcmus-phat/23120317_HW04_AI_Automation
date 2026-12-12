# [BUG][FR-18][Security] Token user thường đặt vào localStorage.adminToken mở được Web Admin và xem toàn bộ đơn hàng

**Mã:** `BUG-FR18-03` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR18-AT21` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/37

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Đăng nhập `test@eshop.com` lấy token.
2. Mở `http://localhost:5174`, đặt `localStorage.adminToken = <token user>`, tải lại.

## Actual result

Vào thẳng dashboard admin, tab Đơn hàng hiển thị đơn + địa chỉ của mọi người.

## Expected result

Bị đẩy về form đăng nhập; API `/api/admin/*` trả 403.

**Oracle (đặc tả):** README FR-12, FR-18, SEC-03. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

Role chỉ kiểm ở client khi đăng nhập (`App.jsx:65`); `GET /api/admin/orders` không kiểm role (`server.js:510`).

## Bằng chứng

![BUG-FR18-03](screenshots/BUG-FR18-03.png)

# [BUG][FR-10][Security] API admin đổi trạng thái đơn không kiểm tra role: user thường tự xác nhận đơn

**Mã:** `BUG-FR10-04` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR10-AT17` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/34

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Đăng nhập `test@eshop.com` lấy token.
2. Gọi `PUT /api/admin/orders/{id}/status` `{"status":"confirmed"}` bằng token user.

## Actual result

HTTP 200, đơn thành `confirmed`.

## Expected result

403 Forbidden, đơn giữ `pending`.

**Oracle (đặc tả):** README FR-12, SEC-03 (API /api/admin/* yêu cầu role admin). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`server.js:525` chỉ dùng `authenticateToken`.

## Bằng chứng

![BUG-FR10-04](screenshots/BUG-FR10-04.png)

**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-10 (`FR10-AT17` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P0 – Critical
**Mã nội bộ:** `BUG-FR10-04`

## Mô tả lỗi
API admin đổi trạng thái đơn không kiểm tra role: user thường tự xác nhận đơn.

**Oracle:** README FR-12, SEC-03 (API /api/admin/* yêu cầu role admin). ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `server.js:525` chỉ dùng `authenticateToken`.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Đăng nhập `test@eshop.com` lấy token.
2. Gọi `PUT /api/admin/orders/{id}/status` `{"status":"confirmed"}` bằng token user.

## Actual result
HTTP 200, đơn thành `confirmed`.

## Expected result
403 Forbidden, đơn giữ `pending`.

## Evidence
![BUG-FR10-04](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR10-04.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR10-04.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR10-04.md)

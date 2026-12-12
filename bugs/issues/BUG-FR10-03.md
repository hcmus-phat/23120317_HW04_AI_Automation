**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-10 (`FR10-AT16` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P1 – High
**Mã nội bộ:** `BUG-FR10-03`

## Mô tả lỗi
User hủy được đơn đang giao (shipping) qua API.

**Oracle:** README FR-10 (shipping: user không được tự hủy). ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `server.js:328-331` chỉ chặn delivered/canceled.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Đơn của user ở trạng thái shipping.
2. User gọi `PUT /api/orders/{id}/cancel`.

## Actual result
HTTP 200 "Order canceled successfully", đơn thành `canceled`.

## Expected result
4xx, đơn giữ `shipping`.

## Evidence
![BUG-FR10-03](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR10-03.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR10-03.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR10-03.md)

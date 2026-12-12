**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-10 (`FR10-AT11` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P1 – High
**Mã nội bộ:** `BUG-FR10-02`

## Mô tả lỗi
Admin chuyển được đơn đã hủy (canceled) sang delivered – phá vỡ trạng thái kết thúc.

**Oracle:** README FR-10 (canceled là trạng thái kết thúc). ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `server.js:550-551` cho phép `canceled → delivered`.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Tạo đơn, admin hủy (pending → canceled).
2. Gọi `PUT /api/admin/orders/{id}/status` với `{"status":"delivered"}` bằng token admin.

## Actual result
HTTP 200, đơn thành `delivered`.

## Expected result
4xx "Invalid state transition", đơn giữ `canceled`.

## Evidence
![BUG-FR10-02](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR10-02.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR10-02.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR10-02.md)

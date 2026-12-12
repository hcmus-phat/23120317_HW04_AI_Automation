# [BUG][FR-10][API] Admin chuyển được đơn đã hủy (canceled) sang delivered – phá vỡ trạng thái kết thúc

**Mã:** `BUG-FR10-02` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR10-AT11` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/32

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Tạo đơn, admin hủy (pending → canceled).
2. Gọi `PUT /api/admin/orders/{id}/status` với `{"status":"delivered"}` bằng token admin.

## Actual result

HTTP 200, đơn thành `delivered`.

## Expected result

4xx "Invalid state transition", đơn giữ `canceled`.

**Oracle (đặc tả):** README FR-10 (canceled là trạng thái kết thúc). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`server.js:550-551` cho phép `canceled → delivered`.

## Bằng chứng

![BUG-FR10-02](screenshots/BUG-FR10-02.png)

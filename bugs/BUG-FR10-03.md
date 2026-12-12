# [BUG][FR-10][API] User hủy được đơn đang giao (shipping) qua API

**Mã:** `BUG-FR10-03` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR10-AT16` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/33

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Đơn của user ở trạng thái shipping.
2. User gọi `PUT /api/orders/{id}/cancel`.

## Actual result

HTTP 200 "Order canceled successfully", đơn thành `canceled`.

## Expected result

4xx, đơn giữ `shipping`.

**Oracle (đặc tả):** README FR-10 (shipping: user không được tự hủy). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`server.js:328-331` chỉ chặn delivered/canceled.

## Bằng chứng

![BUG-FR10-03](screenshots/BUG-FR10-03.png)

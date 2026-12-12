# [BUG][FR-18][UI] Tổng tiền trong Web Admin phụ thuộc locale trình duyệt ("30,500,000 ₫" với en-US)

**Mã:** `BUG-FR18-04` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR18-AT22` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/38

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Tạo đơn 30.500.000.
2. Mở Web Admin bằng trình duyệt locale `en-US` → Đơn hàng.

## Actual result

`30,500,000 ₫`.

## Expected result

`30.500.000 ₫` ở mọi locale.

**Oracle (đặc tả):** README FR-21. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`App.jsx:797` `toLocaleString()` không truyền locale.

## Bằng chứng

![BUG-FR18-04](screenshots/BUG-FR18-04.png)

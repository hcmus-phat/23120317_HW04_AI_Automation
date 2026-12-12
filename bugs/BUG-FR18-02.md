# [BUG][FR-18][Security] Stored XSS ở cột Địa chỉ của trang Quản lý đơn hàng (admin)

**Mã:** `BUG-FR18-02` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR18-AT17`, `FR18-AT18` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/36

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. User gọi `POST /api/checkout` với `shipping_address: "<img src=x onerror=alert('XSS')>"`.
2. Admin mở tab Đơn hàng.

## Actual result

Hộp thoại `alert('XSS')` bật lên trong phiên admin; ô địa chỉ chứa thẻ `<img>`. `<b>BOLD</b>` bị in đậm.

## Expected result

Địa chỉ hiển thị nguyên văn dạng text, không alert.

**Oracle (đặc tả):** README FR-18 (hiển thị địa chỉ an toàn), SEC-04. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`App.jsx:799-803` `dangerouslySetInnerHTML`.

## Bằng chứng

![BUG-FR18-02](screenshots/BUG-FR18-02.png)

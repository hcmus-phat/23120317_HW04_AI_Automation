# [BUG][FR-05][UI] Giá sản phẩm hiển thị đơn vị "VND" và dấu phân cách phụ thuộc locale trình duyệt (phải là "30.000.000 ₫")

**Mã:** `BUG-FR05-01` · **Mức độ:** P2 – Major · **Test tự động phát hiện:** `FR05-AT00`, `FR05-AT15`, `FR05-AT16`, `FR05-AT17`, `FR05-AT25` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/19

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Reset DB, mở `http://localhost:5173/` (locale vi-VN).
2. Quan sát giá của "iPhone 15 Pro Max".
3. Lặp lại với trình duyệt locale `en-US` (FR05-AT25).

## Actual result

`30.000.000 VND` (vi-VN) và `30,000,000 VND` (en-US). Sản phẩm giá 50000 hiển thị `50.000 VND`.

## Expected result

`30.000.000 ₫` ở mọi locale – đơn vị ₫, phân cách hàng nghìn bằng dấu chấm.

**Oracle (đặc tả):** README FR-05 (giá có đơn vị ₫, phân cách hàng nghìn), FR-21 (định dạng tiền thống nhất). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:87` dùng `Number(p.price).toLocaleString()` không truyền locale và nối chuỗi `" VND"`.

## Bằng chứng

![BUG-FR05-01](screenshots/BUG-FR05-01.png)

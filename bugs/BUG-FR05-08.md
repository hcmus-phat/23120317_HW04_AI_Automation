# [BUG][FR-05][UI] Không có empty state khi tìm kiếm không có kết quả hoặc danh mục rỗng

**Mã:** `BUG-FR05-08` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT09`, `FR05-AT10`, `FR05-AT14`, `FR05-AT23` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/26

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Mở trang chủ.
2. Nhập `Nokia`, bấm **Tìm**.

## Actual result

Chỉ còn dòng "Kết quả tìm kiếm cho: Nokia" và vùng trống; không có thông báo.

## Expected result

Empty state có icon/hình minh họa + thông báo thân thiện (vd. "Không tìm thấy sản phẩm").

**Oracle (đặc tả):** README FR-05, FR-24. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Home.jsx` không xử lý `products.length === 0`.

## Bằng chứng

![BUG-FR05-08](screenshots/BUG-FR05-08.png)

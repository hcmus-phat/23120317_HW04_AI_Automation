# [BUG][FR-05][UI] Trang chủ không có trạng thái loading khi đang tải danh sách sản phẩm

**Mã:** `BUG-FR05-12` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT26` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/30

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Làm chậm `GET /api/products` thêm 3 giây (Playwright `page.route`, mô phỏng mạng chậm).
2. Mở `http://localhost:5173/` và quan sát trong lúc chờ.

## Actual result

Chỉ có tiêu đề và ô tìm kiếm, vùng danh sách trống hoàn toàn trong 3 giây; không có chữ "Đang tải", spinner hay `aria-busy`.

## Expected result

Hiển thị trạng thái loading cho tới khi dữ liệu về.

**Oracle (đặc tả):** README FR-05 (khi đang tải dữ liệu hiển thị trạng thái loading). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Home.jsx` không có state loading.

## Bằng chứng

![BUG-FR05-12](screenshots/BUG-FR05-12.png)

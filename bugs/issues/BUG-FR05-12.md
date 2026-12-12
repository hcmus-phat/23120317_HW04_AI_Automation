**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-05 (`FR05-AT26` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P3 – Minor
**Mã nội bộ:** `BUG-FR05-12`

## Mô tả lỗi
Trang chủ không có trạng thái loading khi đang tải danh sách sản phẩm.

**Oracle:** README FR-05 (khi đang tải dữ liệu hiển thị trạng thái loading). ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `Home.jsx` không có state loading.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Làm chậm `GET /api/products` thêm 3 giây (Playwright `page.route`, mô phỏng mạng chậm).
2. Mở `http://localhost:5173/` và quan sát trong lúc chờ.

## Actual result
Chỉ có tiêu đề và ô tìm kiếm, vùng danh sách trống hoàn toàn trong 3 giây; không có chữ "Đang tải", spinner hay `aria-busy`.

## Expected result
Hiển thị trạng thái loading cho tới khi dữ liệu về.

## Evidence
![BUG-FR05-12](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR05-12.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR05-12.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR05-12.md)

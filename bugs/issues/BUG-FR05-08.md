**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-05 (`FR05-AT09`, `FR05-AT10`, `FR05-AT14`, `FR05-AT23` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P3 – Minor
**Mã nội bộ:** `BUG-FR05-08`

## Mô tả lỗi
Không có empty state khi tìm kiếm không có kết quả hoặc danh mục rỗng.

**Oracle:** README FR-05, FR-24. ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `Home.jsx` không xử lý `products.length === 0`.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Mở trang chủ.
2. Nhập `Nokia`, bấm **Tìm**.

## Actual result
Chỉ còn dòng "Kết quả tìm kiếm cho: Nokia" và vùng trống; không có thông báo.

## Expected result
Empty state có icon/hình minh họa + thông báo thân thiện (vd. "Không tìm thấy sản phẩm").

## Evidence
![BUG-FR05-08](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR05-08.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR05-08.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR05-08.md)

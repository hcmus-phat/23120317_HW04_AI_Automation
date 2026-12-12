**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-05 (`FR05-AT13` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P2 – Major
**Mã nội bộ:** `BUG-FR05-07`

## Mô tả lỗi
Từ khóa không được URL-encode: "Pro&Max" bị cắt thành "Pro" và trả 3 sản phẩm.

**Oracle:** README FR-05, API spec 3.1 (`?search=keyword`). ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `Home.jsx:16` ghép `?search=${query}` không `encodeURIComponent`.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Mở trang chủ.
2. Nhập `Pro&Max`, bấm **Tìm**.
3. Quan sát request `GET /api/products?search=…`.

## Actual result
Server nhận `search=Pro` → hiển thị 3 sản phẩm chứa "Pro".

## Expected result
Server nhận đúng `Pro&Max` → 0 sản phẩm.

## Evidence
![BUG-FR05-07](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR05-07.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR05-07.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR05-07.md)

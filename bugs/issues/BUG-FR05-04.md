**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-05 (`FR05-AT05` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P2 – Major
**Mã nội bộ:** `BUG-FR05-04`

## Mô tả lỗi
Tìm kiếm chữ HOA có dấu tiếng Việt ("BÀN PHÍM") không ra kết quả.

**Oracle:** README FR-05 (tìm theo tên); giả định A-01 đã chốt ở HW02 (không phân biệt hoa/thường). ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** SQLite `LIKE` chỉ không phân biệt hoa/thường với ký tự ASCII.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Mở trang chủ.
2. Nhập `BÀN PHÍM`, bấm **Tìm**.

## Actual result
0 sản phẩm (trong khi `MACBOOK` vẫn ra "MacBook Pro M3").

## Expected result
Ra "Bàn phím cơ Keychron Q1" – tìm không phân biệt hoa/thường nhất quán.

## Evidence
![BUG-FR05-04](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR05-04.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR05-04.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR05-04.md)

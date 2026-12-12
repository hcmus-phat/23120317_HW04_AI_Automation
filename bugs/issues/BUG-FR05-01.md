**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-05 (`FR05-AT00`, `FR05-AT15`, `FR05-AT16`, `FR05-AT17`, `FR05-AT25` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P2 – Major
**Mã nội bộ:** `BUG-FR05-01`

## Mô tả lỗi
Giá sản phẩm hiển thị đơn vị "VND" và dấu phân cách phụ thuộc locale trình duyệt (phải là "30.000.000 ₫").

**Oracle:** README FR-05 (giá có đơn vị ₫, phân cách hàng nghìn), FR-21 (định dạng tiền thống nhất). ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `Home.jsx:87` dùng `Number(p.price).toLocaleString()` không truyền locale và nối chuỗi `" VND"`.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Reset DB, mở `http://localhost:5173/` (locale vi-VN).
2. Quan sát giá của "iPhone 15 Pro Max".
3. Lặp lại với trình duyệt locale `en-US` (FR05-AT25).

## Actual result
`30.000.000 VND` (vi-VN) và `30,000,000 VND` (en-US). Sản phẩm giá 50000 hiển thị `50.000 VND`.

## Expected result
`30.000.000 ₫` ở mọi locale – đơn vị ₫, phân cách hàng nghìn bằng dấu chấm.

## Evidence
![BUG-FR05-01](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR05-01.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR05-01.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR05-01.md)

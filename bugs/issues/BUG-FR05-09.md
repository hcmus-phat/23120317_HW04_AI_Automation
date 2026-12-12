**Người báo cáo:** Nguyễn Đức Phát (`23120317`)
**Chức năng:** FR-05 (`FR05-AT18`, `FR05-AT19` – Playwright, fail trên Chromium / Firefox / WebKit)
**Mức độ:** P0 – Critical
**Mã nội bộ:** `BUG-FR05-09`

## Mô tả lỗi
Reflected XSS: từ khóa tìm kiếm được render thành HTML và thực thi JavaScript.

**Oracle:** README FR-05 (hiển thị từ khóa an toàn), SEC-04. ([SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md))
**Nguyên nhân nghi ngờ:** `Home.jsx:64` dùng `dangerouslySetInnerHTML`.

## Môi trường
Windows 11 · Playwright 1.66 (Chromium, Firefox, WebKit) · Node 22.19 · EShop commit `85af3ba` · backend :3000, web :5173, admin :5174 · DB reset (`node database.js`) trước mỗi test · 12/12/2026.

## Steps to reproduce
1. Mở trang chủ.
2. Nhập `<img src=x onerror=alert(1)>`, bấm **Tìm**.

## Actual result
Hộp thoại `alert(1)` bật lên; DOM có `<img src="x">`. Với `<b>abc</b>` chữ abc bị in đậm.

## Expected result
Từ khóa hiển thị nguyên văn dạng text, không có alert.

## Evidence
![BUG-FR05-09](https://raw.githubusercontent.com/hcmus-phat/23120317_HW04_AI_Automation/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/screenshots/BUG-FR05-09.png)

Script: [`tests/specs`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/tree/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/tests/specs) · Bug report: [`bugs/BUG-FR05-09.md`](https://github.com/hcmus-phat/23120317_HW04_AI_Automation/blob/37cf065d0a83e7caef47097f4ecb59ba9685f3c7/bugs/BUG-FR05-09.md)

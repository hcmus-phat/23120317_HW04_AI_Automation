# [BUG][FR-05][Search] Ký tự "%" trong từ khóa được hiểu là wildcard → trả về toàn bộ sản phẩm

**Mã:** `BUG-FR05-06` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT12` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/24

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Mở trang chủ.
2. Nhập `%`, bấm **Tìm**.

## Actual result

Hiển thị cả 5 sản phẩm.

## Expected result

0 sản phẩm (không tên nào chứa ký tự "%") + empty state.

**Oracle (đặc tả):** README FR-05 (tìm theo tên); giả định A-11 HW02. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

Không escape `%`/`_` khi dựng mẫu LIKE.

## Bằng chứng

![BUG-FR05-06](screenshots/BUG-FR05-06.png)

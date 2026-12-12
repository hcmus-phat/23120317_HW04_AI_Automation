# [BUG][FR-05][Search] Tìm kiếm chữ HOA có dấu tiếng Việt ("BÀN PHÍM") không ra kết quả

**Mã:** `BUG-FR05-04` · **Mức độ:** P2 – Major · **Test tự động phát hiện:** `FR05-AT05` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/22

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Mở trang chủ.
2. Nhập `BÀN PHÍM`, bấm **Tìm**.

## Actual result

0 sản phẩm (trong khi `MACBOOK` vẫn ra "MacBook Pro M3").

## Expected result

Ra "Bàn phím cơ Keychron Q1" – tìm không phân biệt hoa/thường nhất quán.

**Oracle (đặc tả):** README FR-05 (tìm theo tên); giả định A-01 đã chốt ở HW02 (không phân biệt hoa/thường). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

SQLite `LIKE` chỉ không phân biệt hoa/thường với ký tự ASCII.

## Bằng chứng

![BUG-FR05-04](screenshots/BUG-FR05-04.png)

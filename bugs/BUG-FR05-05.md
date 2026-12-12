# [BUG][FR-05][Security] SQL Injection ở tham số search: "' OR '1'='1" trả về toàn bộ sản phẩm, "'" làm lộ lỗi CSDL

**Mã:** `BUG-FR05-05` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR05-AT11`, `FR05-AT22` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/23

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Mở trang chủ.
2. Nhập `' OR '1'='1`, bấm **Tìm**.
3. Lặp lại với từ khóa `'`.

## Actual result

Payload trả về đủ 5 sản phẩm. Với `'` trang hiển thị khối đỏ `Database Error … SQLITE_ERROR`.

## Expected result

0 sản phẩm + empty state; không lộ thông báo lỗi CSDL.

**Oracle (đặc tả):** SEC-05 (parameterized query), FR-05. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`server.js:144` nối chuỗi `LIKE '%${searchQuery}%'`.

## Bằng chứng

![BUG-FR05-05](screenshots/BUG-FR05-05.png)

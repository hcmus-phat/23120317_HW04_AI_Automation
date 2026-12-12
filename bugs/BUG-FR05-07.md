# [BUG][FR-05][Search] Từ khóa không được URL-encode: "Pro&Max" bị cắt thành "Pro" và trả 3 sản phẩm

**Mã:** `BUG-FR05-07` · **Mức độ:** P2 – Major · **Test tự động phát hiện:** `FR05-AT13` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/25

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Mở trang chủ.
2. Nhập `Pro&Max`, bấm **Tìm**.
3. Quan sát request `GET /api/products?search=…`.

## Actual result

Server nhận `search=Pro` → hiển thị 3 sản phẩm chứa "Pro".

## Expected result

Server nhận đúng `Pro&Max` → 0 sản phẩm.

**Oracle (đặc tả):** README FR-05, API spec 3.1 (`?search=keyword`). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:16` ghép `?search=${query}` không `encodeURIComponent`.

## Bằng chứng

![BUG-FR05-07](screenshots/BUG-FR05-07.png)

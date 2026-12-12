# [BUG][FR-05][Accessibility] Ảnh sản phẩm ở trang chủ có alt rỗng (alt="")

**Mã:** `BUG-FR05-02` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT00` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/20

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Mở `http://localhost:5173/`.
2. Kiểm tra thuộc tính `alt` của ảnh trong từng thẻ sản phẩm.

## Actual result

Cả 5 ảnh có `alt=""`.

## Expected result

Mỗi ảnh có alt text mô tả (vd. tên sản phẩm).

**Oracle (đặc tả):** README FR-05 (ảnh có alt text mô tả), FR-24. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:82` gán cứng `alt=""`.

## Bằng chứng

![BUG-FR05-02](screenshots/BUG-FR05-02.png)

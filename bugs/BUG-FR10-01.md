# [BUG][FR-10][UI] Trang Hồ sơ hiển thị nút "Hủy đơn" cho đơn đang giao (shipping)

**Mã:** `BUG-FR10-01` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR10-AT03` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/31

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Tạo đơn của `test@eshop.com`, admin chuyển confirmed → shipping.
2. User mở `http://localhost:5173/profile`.

## Actual result

Dòng đơn "Đang giao" có nút **Hủy đơn**.

## Expected result

Không có nút Hủy khi đơn đang giao.

**Oracle (đặc tả):** README FR-10 (khi shipping, user không được hủy), FR-20. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Profile.jsx:199-200` chỉ ẩn nút khi delivered/canceled.

## Bằng chứng

![BUG-FR10-01](screenshots/BUG-FR10-01.png)

# [BUG][FR-18][UI] Đơn "Đã hủy" có nút "Đánh dấu Đã giao" trong Web Admin

**Mã:** `BUG-FR18-01` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR18-AT06` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/35

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Tạo đơn, admin hủy.
2. Mở `http://localhost:5174` → Đơn hàng.

## Actual result

Dòng "Đã hủy" có nút **Đánh dấu Đã giao**; bấm thì đơn thành Đã giao.

## Expected result

Không có nút hành động nào.

**Oracle (đặc tả):** README FR-18 (chuyển trạng thái đúng State Machine), FR-10. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`App.jsx:862-868`.

## Bằng chứng

![BUG-FR18-01](screenshots/BUG-FR18-01.png)

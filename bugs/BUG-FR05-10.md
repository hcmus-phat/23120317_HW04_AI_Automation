# [BUG][FR-05][UI] Dòng "Kết quả tìm kiếm cho:" thay đổi theo ô nhập khi chưa bấm Tìm

**Mã:** `BUG-FR05-10` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT21` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/28

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Tìm `iphone`.
2. Gõ thêm thành `iphoneX` nhưng **không** bấm Tìm.

## Actual result

Dòng hiển thị "Kết quả tìm kiếm cho: iphoneX" trong khi danh sách vẫn là kết quả của "iphone".

## Expected result

Dòng giữ từ khóa đã tìm ("iphone").

**Oracle (đặc tả):** README FR-05 (kết quả tìm kiếm phản ánh đúng truy vấn). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:61-64` hiển thị state `search` của ô input.

## Bằng chứng

![BUG-FR05-10](screenshots/BUG-FR05-10.png)

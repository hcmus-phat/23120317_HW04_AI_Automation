# [BUG][FR-05][Security] Reflected XSS: từ khóa tìm kiếm được render thành HTML và thực thi JavaScript

**Mã:** `BUG-FR05-09` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR05-AT18`, `FR05-AT19` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/27

## Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

## Steps to reproduce

1. Mở trang chủ.
2. Nhập `<img src=x onerror=alert(1)>`, bấm **Tìm**.

## Actual result

Hộp thoại `alert(1)` bật lên; DOM có `<img src="x">`. Với `<b>abc</b>` chữ abc bị in đậm.

## Expected result

Từ khóa hiển thị nguyên văn dạng text, không có alert.

**Oracle (đặc tả):** README FR-05 (hiển thị từ khóa an toàn), SEC-04. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

## Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:64` dùng `dangerouslySetInnerHTML`.

## Bằng chứng

![BUG-FR05-09](screenshots/BUG-FR05-09.png)

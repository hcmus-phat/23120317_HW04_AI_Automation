# Bug report – HW04 (Nguyễn Đức Phát – 23120317)

Tổng: **20 bug**, mỗi bug được phát hiện bởi ít nhất một assertion fail trong bộ test tự động (fail nhất quán trên Chromium, Firefox, WebKit).

| Mã | Tính năng | Mức độ | Tiêu đề | Test | Issue |
|---|---|---|---|---|---|
| [BUG-FR05-01](BUG-FR05-01.md) | FR-05 | P2 – Major | Giá sản phẩm hiển thị đơn vị "VND" và dấu phân cách phụ thuộc locale trình duyệt (phải là "30.000.000 ₫") | FR05-AT00, FR05-AT15, FR05-AT16, FR05-AT17, FR05-AT25 | [link](https://github.com/KTPM2026/HW04/issues/19) |
| [BUG-FR05-02](BUG-FR05-02.md) | FR-05 | P3 – Minor | Ảnh sản phẩm ở trang chủ có alt rỗng (alt="") | FR05-AT00 | [link](https://github.com/KTPM2026/HW04/issues/20) |
| [BUG-FR05-03](BUG-FR05-03.md) | FR-05 | P3 – Minor | Trang chủ có 2 thẻ <h1> khi có sản phẩm | FR05-AT00 | [link](https://github.com/KTPM2026/HW04/issues/21) |
| [BUG-FR05-04](BUG-FR05-04.md) | FR-05 | P2 – Major | Tìm kiếm chữ HOA có dấu tiếng Việt ("BÀN PHÍM") không ra kết quả | FR05-AT05 | [link](https://github.com/KTPM2026/HW04/issues/22) |
| [BUG-FR05-05](BUG-FR05-05.md) | FR-05 | P0 – Critical | SQL Injection ở tham số search: "' OR '1'='1" trả về toàn bộ sản phẩm, "'" làm lộ lỗi CSDL | FR05-AT11, FR05-AT22 | [link](https://github.com/KTPM2026/HW04/issues/23) |
| [BUG-FR05-06](BUG-FR05-06.md) | FR-05 | P3 – Minor | Ký tự "%" trong từ khóa được hiểu là wildcard → trả về toàn bộ sản phẩm | FR05-AT12 | [link](https://github.com/KTPM2026/HW04/issues/24) |
| [BUG-FR05-07](BUG-FR05-07.md) | FR-05 | P2 – Major | Từ khóa không được URL-encode: "Pro&Max" bị cắt thành "Pro" và trả 3 sản phẩm | FR05-AT13 | [link](https://github.com/KTPM2026/HW04/issues/25) |
| [BUG-FR05-08](BUG-FR05-08.md) | FR-05 | P3 – Minor | Không có empty state khi tìm kiếm không có kết quả hoặc danh mục rỗng | FR05-AT09, FR05-AT10, FR05-AT14, FR05-AT23 | [link](https://github.com/KTPM2026/HW04/issues/26) |
| [BUG-FR05-09](BUG-FR05-09.md) | FR-05 | P0 – Critical | Reflected XSS: từ khóa tìm kiếm được render thành HTML và thực thi JavaScript | FR05-AT18, FR05-AT19 | [link](https://github.com/KTPM2026/HW04/issues/27) |
| [BUG-FR05-10](BUG-FR05-10.md) | FR-05 | P3 – Minor | Dòng "Kết quả tìm kiếm cho:" thay đổi theo ô nhập khi chưa bấm Tìm | FR05-AT21 | [link](https://github.com/KTPM2026/HW04/issues/28) |
| [BUG-FR05-11](BUG-FR05-11.md) | FR-05 | P1 – High | Trang chủ render nguyên HTML lỗi từ server (thêm <h1>, lộ chi tiết SQLITE_ERROR) | FR05-AT24 | [link](https://github.com/KTPM2026/HW04/issues/29) |
| [BUG-FR05-12](BUG-FR05-12.md) | FR-05 | P3 – Minor | Trang chủ không có trạng thái loading khi đang tải danh sách sản phẩm | FR05-AT26 | [link](https://github.com/KTPM2026/HW04/issues/30) |
| [BUG-FR10-01](BUG-FR10-01.md) | FR-10 | P1 – High | Trang Hồ sơ hiển thị nút "Hủy đơn" cho đơn đang giao (shipping) | FR10-AT03 | [link](https://github.com/KTPM2026/HW04/issues/31) |
| [BUG-FR10-02](BUG-FR10-02.md) | FR-10 | P1 – High | Admin chuyển được đơn đã hủy (canceled) sang delivered – phá vỡ trạng thái kết thúc | FR10-AT11 | [link](https://github.com/KTPM2026/HW04/issues/32) |
| [BUG-FR10-03](BUG-FR10-03.md) | FR-10 | P1 – High | User hủy được đơn đang giao (shipping) qua API | FR10-AT16 | [link](https://github.com/KTPM2026/HW04/issues/33) |
| [BUG-FR10-04](BUG-FR10-04.md) | FR-10 | P0 – Critical | API admin đổi trạng thái đơn không kiểm tra role: user thường tự xác nhận đơn | FR10-AT17 | [link](https://github.com/KTPM2026/HW04/issues/34) |
| [BUG-FR18-01](BUG-FR18-01.md) | FR-18 | P1 – High | Đơn "Đã hủy" có nút "Đánh dấu Đã giao" trong Web Admin | FR18-AT06 | [link](https://github.com/KTPM2026/HW04/issues/35) |
| [BUG-FR18-02](BUG-FR18-02.md) | FR-18 | P0 – Critical | Stored XSS ở cột Địa chỉ của trang Quản lý đơn hàng (admin) | FR18-AT17, FR18-AT18 | [link](https://github.com/KTPM2026/HW04/issues/36) |
| [BUG-FR18-03](BUG-FR18-03.md) | FR-18 | P0 – Critical | Token user thường đặt vào localStorage.adminToken mở được Web Admin và xem toàn bộ đơn hàng | FR18-AT21 | [link](https://github.com/KTPM2026/HW04/issues/37) |
| [BUG-FR18-04](BUG-FR18-04.md) | FR-18 | P3 – Minor | Tổng tiền trong Web Admin phụ thuộc locale trình duyệt ("30,500,000 ₫" với en-US) | FR18-AT22 | [link](https://github.com/KTPM2026/HW04/issues/38) |

Theo mức độ: P2 – Major: 3 · P3 – Minor: 7 · P0 – Critical: 5 · P1 – High: 5

Theo tính năng: FR-05: 12 · FR-10: 4 · FR-18: 4

---

## [BUG][FR-05][UI] Giá sản phẩm hiển thị đơn vị "VND" và dấu phân cách phụ thuộc locale trình duyệt (phải là "30.000.000 ₫")

**Mã:** `BUG-FR05-01` · **Mức độ:** P2 – Major · **Test tự động phát hiện:** `FR05-AT00`, `FR05-AT15`, `FR05-AT16`, `FR05-AT17`, `FR05-AT25` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/19

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Reset DB, mở `http://localhost:5173/` (locale vi-VN).
2. Quan sát giá của "iPhone 15 Pro Max".
3. Lặp lại với trình duyệt locale `en-US` (FR05-AT25).

### Actual result

`30.000.000 VND` (vi-VN) và `30,000,000 VND` (en-US). Sản phẩm giá 50000 hiển thị `50.000 VND`.

### Expected result

`30.000.000 ₫` ở mọi locale – đơn vị ₫, phân cách hàng nghìn bằng dấu chấm.

**Oracle (đặc tả):** README FR-05 (giá có đơn vị ₫, phân cách hàng nghìn), FR-21 (định dạng tiền thống nhất). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:87` dùng `Number(p.price).toLocaleString()` không truyền locale và nối chuỗi `" VND"`.

### Bằng chứng

![BUG-FR05-01](screenshots/BUG-FR05-01.png)

---

## [BUG][FR-05][Accessibility] Ảnh sản phẩm ở trang chủ có alt rỗng (alt="")

**Mã:** `BUG-FR05-02` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT00` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/20

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Mở `http://localhost:5173/`.
2. Kiểm tra thuộc tính `alt` của ảnh trong từng thẻ sản phẩm.

### Actual result

Cả 5 ảnh có `alt=""`.

### Expected result

Mỗi ảnh có alt text mô tả (vd. tên sản phẩm).

**Oracle (đặc tả):** README FR-05 (ảnh có alt text mô tả), FR-24. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:82` gán cứng `alt=""`.

### Bằng chứng

![BUG-FR05-02](screenshots/BUG-FR05-02.png)

---

## [BUG][FR-05][UI / SEO] Trang chủ có 2 thẻ <h1> khi có sản phẩm

**Mã:** `BUG-FR05-03` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT00` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/21

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Mở `http://localhost:5173/`.
2. Đếm số thẻ `<h1>` trên trang.

### Actual result

2 thẻ: "Danh sách sản phẩm" và "Hiển thị 5 sản phẩm".

### Expected result

Đúng 1 thẻ `<h1>`.

**Oracle (đặc tả):** README FR-05, FR-21 (mỗi trang đúng một h1). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:110` dùng `<h1>` cho dòng đếm sản phẩm.

### Bằng chứng

![BUG-FR05-03](screenshots/BUG-FR05-03.png)

---

## [BUG][FR-05][Search] Tìm kiếm chữ HOA có dấu tiếng Việt ("BÀN PHÍM") không ra kết quả

**Mã:** `BUG-FR05-04` · **Mức độ:** P2 – Major · **Test tự động phát hiện:** `FR05-AT05` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/22

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Mở trang chủ.
2. Nhập `BÀN PHÍM`, bấm **Tìm**.

### Actual result

0 sản phẩm (trong khi `MACBOOK` vẫn ra "MacBook Pro M3").

### Expected result

Ra "Bàn phím cơ Keychron Q1" – tìm không phân biệt hoa/thường nhất quán.

**Oracle (đặc tả):** README FR-05 (tìm theo tên); giả định A-01 đã chốt ở HW02 (không phân biệt hoa/thường). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

SQLite `LIKE` chỉ không phân biệt hoa/thường với ký tự ASCII.

### Bằng chứng

![BUG-FR05-04](screenshots/BUG-FR05-04.png)

---

## [BUG][FR-05][Security] SQL Injection ở tham số search: "' OR '1'='1" trả về toàn bộ sản phẩm, "'" làm lộ lỗi CSDL

**Mã:** `BUG-FR05-05` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR05-AT11`, `FR05-AT22` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/23

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Mở trang chủ.
2. Nhập `' OR '1'='1`, bấm **Tìm**.
3. Lặp lại với từ khóa `'`.

### Actual result

Payload trả về đủ 5 sản phẩm. Với `'` trang hiển thị khối đỏ `Database Error … SQLITE_ERROR`.

### Expected result

0 sản phẩm + empty state; không lộ thông báo lỗi CSDL.

**Oracle (đặc tả):** SEC-05 (parameterized query), FR-05. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`server.js:144` nối chuỗi `LIKE '%${searchQuery}%'`.

### Bằng chứng

![BUG-FR05-05](screenshots/BUG-FR05-05.png)

---

## [BUG][FR-05][Search] Ký tự "%" trong từ khóa được hiểu là wildcard → trả về toàn bộ sản phẩm

**Mã:** `BUG-FR05-06` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT12` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/24

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Mở trang chủ.
2. Nhập `%`, bấm **Tìm**.

### Actual result

Hiển thị cả 5 sản phẩm.

### Expected result

0 sản phẩm (không tên nào chứa ký tự "%") + empty state.

**Oracle (đặc tả):** README FR-05 (tìm theo tên); giả định A-11 HW02. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

Không escape `%`/`_` khi dựng mẫu LIKE.

### Bằng chứng

![BUG-FR05-06](screenshots/BUG-FR05-06.png)

---

## [BUG][FR-05][Search] Từ khóa không được URL-encode: "Pro&Max" bị cắt thành "Pro" và trả 3 sản phẩm

**Mã:** `BUG-FR05-07` · **Mức độ:** P2 – Major · **Test tự động phát hiện:** `FR05-AT13` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/25

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Mở trang chủ.
2. Nhập `Pro&Max`, bấm **Tìm**.
3. Quan sát request `GET /api/products?search=…`.

### Actual result

Server nhận `search=Pro` → hiển thị 3 sản phẩm chứa "Pro".

### Expected result

Server nhận đúng `Pro&Max` → 0 sản phẩm.

**Oracle (đặc tả):** README FR-05, API spec 3.1 (`?search=keyword`). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:16` ghép `?search=${query}` không `encodeURIComponent`.

### Bằng chứng

![BUG-FR05-07](screenshots/BUG-FR05-07.png)

---

## [BUG][FR-05][UI] Không có empty state khi tìm kiếm không có kết quả hoặc danh mục rỗng

**Mã:** `BUG-FR05-08` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT09`, `FR05-AT10`, `FR05-AT14`, `FR05-AT23` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/26

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Mở trang chủ.
2. Nhập `Nokia`, bấm **Tìm**.

### Actual result

Chỉ còn dòng "Kết quả tìm kiếm cho: Nokia" và vùng trống; không có thông báo.

### Expected result

Empty state có icon/hình minh họa + thông báo thân thiện (vd. "Không tìm thấy sản phẩm").

**Oracle (đặc tả):** README FR-05, FR-24. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Home.jsx` không xử lý `products.length === 0`.

### Bằng chứng

![BUG-FR05-08](screenshots/BUG-FR05-08.png)

---

## [BUG][FR-05][Security] Reflected XSS: từ khóa tìm kiếm được render thành HTML và thực thi JavaScript

**Mã:** `BUG-FR05-09` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR05-AT18`, `FR05-AT19` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/27

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Mở trang chủ.
2. Nhập `<img src=x onerror=alert(1)>`, bấm **Tìm**.

### Actual result

Hộp thoại `alert(1)` bật lên; DOM có `<img src="x">`. Với `<b>abc</b>` chữ abc bị in đậm.

### Expected result

Từ khóa hiển thị nguyên văn dạng text, không có alert.

**Oracle (đặc tả):** README FR-05 (hiển thị từ khóa an toàn), SEC-04. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:64` dùng `dangerouslySetInnerHTML`.

### Bằng chứng

![BUG-FR05-09](screenshots/BUG-FR05-09.png)

---

## [BUG][FR-05][UI] Dòng "Kết quả tìm kiếm cho:" thay đổi theo ô nhập khi chưa bấm Tìm

**Mã:** `BUG-FR05-10` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT21` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/28

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Tìm `iphone`.
2. Gõ thêm thành `iphoneX` nhưng **không** bấm Tìm.

### Actual result

Dòng hiển thị "Kết quả tìm kiếm cho: iphoneX" trong khi danh sách vẫn là kết quả của "iphone".

### Expected result

Dòng giữ từ khóa đã tìm ("iphone").

**Oracle (đặc tả):** README FR-05 (kết quả tìm kiếm phản ánh đúng truy vấn). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:61-64` hiển thị state `search` của ô input.

### Bằng chứng

![BUG-FR05-10](screenshots/BUG-FR05-10.png)

---

## [BUG][FR-05][Security] Trang chủ render nguyên HTML lỗi từ server (thêm <h1>, lộ chi tiết SQLITE_ERROR)

**Mã:** `BUG-FR05-11` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR05-AT24` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/29

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Giả lập `GET /api/products` trả 500 với body `<h1>Database Error</h1><p>SQLITE_ERROR…</p>` (Playwright `page.route`).
2. Mở trang chủ.

### Actual result

Khối đỏ render `<h1>Database Error</h1>` (trang có 2 `<h1>`) và hiển thị chuỗi `SQLITE_ERROR`.

### Expected result

Thông báo lỗi thân thiện dạng text; không render HTML từ server, không lộ lỗi kỹ thuật.

**Oracle (đặc tả):** SEC-04, FR-24. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Home.jsx:71` `dangerouslySetInnerHTML={{ __html: errorHtml }}`; `server.js:148` trả HTML lỗi.

### Bằng chứng

![BUG-FR05-11](screenshots/BUG-FR05-11.png)

---

## [BUG][FR-05][UI] Trang chủ không có trạng thái loading khi đang tải danh sách sản phẩm

**Mã:** `BUG-FR05-12` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR05-AT26` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/30

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Làm chậm `GET /api/products` thêm 3 giây (Playwright `page.route`, mô phỏng mạng chậm).
2. Mở `http://localhost:5173/` và quan sát trong lúc chờ.

### Actual result

Chỉ có tiêu đề và ô tìm kiếm, vùng danh sách trống hoàn toàn trong 3 giây; không có chữ "Đang tải", spinner hay `aria-busy`.

### Expected result

Hiển thị trạng thái loading cho tới khi dữ liệu về.

**Oracle (đặc tả):** README FR-05 (khi đang tải dữ liệu hiển thị trạng thái loading). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Home.jsx` không có state loading.

### Bằng chứng

![BUG-FR05-12](screenshots/BUG-FR05-12.png)

---

## [BUG][FR-10][UI] Trang Hồ sơ hiển thị nút "Hủy đơn" cho đơn đang giao (shipping)

**Mã:** `BUG-FR10-01` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR10-AT03` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/31

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Tạo đơn của `test@eshop.com`, admin chuyển confirmed → shipping.
2. User mở `http://localhost:5173/profile`.

### Actual result

Dòng đơn "Đang giao" có nút **Hủy đơn**.

### Expected result

Không có nút Hủy khi đơn đang giao.

**Oracle (đặc tả):** README FR-10 (khi shipping, user không được hủy), FR-20. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`Profile.jsx:199-200` chỉ ẩn nút khi delivered/canceled.

### Bằng chứng

![BUG-FR10-01](screenshots/BUG-FR10-01.png)

---

## [BUG][FR-10][API] Admin chuyển được đơn đã hủy (canceled) sang delivered – phá vỡ trạng thái kết thúc

**Mã:** `BUG-FR10-02` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR10-AT11` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/32

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Tạo đơn, admin hủy (pending → canceled).
2. Gọi `PUT /api/admin/orders/{id}/status` với `{"status":"delivered"}` bằng token admin.

### Actual result

HTTP 200, đơn thành `delivered`.

### Expected result

4xx "Invalid state transition", đơn giữ `canceled`.

**Oracle (đặc tả):** README FR-10 (canceled là trạng thái kết thúc). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`server.js:550-551` cho phép `canceled → delivered`.

### Bằng chứng

![BUG-FR10-02](screenshots/BUG-FR10-02.png)

---

## [BUG][FR-10][API] User hủy được đơn đang giao (shipping) qua API

**Mã:** `BUG-FR10-03` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR10-AT16` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/33

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Đơn của user ở trạng thái shipping.
2. User gọi `PUT /api/orders/{id}/cancel`.

### Actual result

HTTP 200 "Order canceled successfully", đơn thành `canceled`.

### Expected result

4xx, đơn giữ `shipping`.

**Oracle (đặc tả):** README FR-10 (shipping: user không được tự hủy). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`server.js:328-331` chỉ chặn delivered/canceled.

### Bằng chứng

![BUG-FR10-03](screenshots/BUG-FR10-03.png)

---

## [BUG][FR-10][Security] API admin đổi trạng thái đơn không kiểm tra role: user thường tự xác nhận đơn

**Mã:** `BUG-FR10-04` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR10-AT17` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/34

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Đăng nhập `test@eshop.com` lấy token.
2. Gọi `PUT /api/admin/orders/{id}/status` `{"status":"confirmed"}` bằng token user.

### Actual result

HTTP 200, đơn thành `confirmed`.

### Expected result

403 Forbidden, đơn giữ `pending`.

**Oracle (đặc tả):** README FR-12, SEC-03 (API /api/admin/* yêu cầu role admin). – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`server.js:525` chỉ dùng `authenticateToken`.

### Bằng chứng

![BUG-FR10-04](screenshots/BUG-FR10-04.png)

---

## [BUG][FR-18][UI] Đơn "Đã hủy" có nút "Đánh dấu Đã giao" trong Web Admin

**Mã:** `BUG-FR18-01` · **Mức độ:** P1 – High · **Test tự động phát hiện:** `FR18-AT06` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/35

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Tạo đơn, admin hủy.
2. Mở `http://localhost:5174` → Đơn hàng.

### Actual result

Dòng "Đã hủy" có nút **Đánh dấu Đã giao**; bấm thì đơn thành Đã giao.

### Expected result

Không có nút hành động nào.

**Oracle (đặc tả):** README FR-18 (chuyển trạng thái đúng State Machine), FR-10. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`App.jsx:862-868`.

### Bằng chứng

![BUG-FR18-01](screenshots/BUG-FR18-01.png)

---

## [BUG][FR-18][Security] Stored XSS ở cột Địa chỉ của trang Quản lý đơn hàng (admin)

**Mã:** `BUG-FR18-02` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR18-AT17`, `FR18-AT18` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/36

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. User gọi `POST /api/checkout` với `shipping_address: "<img src=x onerror=alert('XSS')>"`.
2. Admin mở tab Đơn hàng.

### Actual result

Hộp thoại `alert('XSS')` bật lên trong phiên admin; ô địa chỉ chứa thẻ `<img>`. `<b>BOLD</b>` bị in đậm.

### Expected result

Địa chỉ hiển thị nguyên văn dạng text, không alert.

**Oracle (đặc tả):** README FR-18 (hiển thị địa chỉ an toàn), SEC-04. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`App.jsx:799-803` `dangerouslySetInnerHTML`.

### Bằng chứng

![BUG-FR18-02](screenshots/BUG-FR18-02.png)

---

## [BUG][FR-18][Security] Token user thường đặt vào localStorage.adminToken mở được Web Admin và xem toàn bộ đơn hàng

**Mã:** `BUG-FR18-03` · **Mức độ:** P0 – Critical · **Test tự động phát hiện:** `FR18-AT21` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/37

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Đăng nhập `test@eshop.com` lấy token.
2. Mở `http://localhost:5174`, đặt `localStorage.adminToken = <token user>`, tải lại.

### Actual result

Vào thẳng dashboard admin, tab Đơn hàng hiển thị đơn + địa chỉ của mọi người.

### Expected result

Bị đẩy về form đăng nhập; API `/api/admin/*` trả 403.

**Oracle (đặc tả):** README FR-12, FR-18, SEC-03. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

Role chỉ kiểm ở client khi đăng nhập (`App.jsx:65`); `GET /api/admin/orders` không kiểm role (`server.js:510`).

### Bằng chứng

![BUG-FR18-03](screenshots/BUG-FR18-03.png)

---

## [BUG][FR-18][UI] Tổng tiền trong Web Admin phụ thuộc locale trình duyệt ("30,500,000 ₫" với en-US)

**Mã:** `BUG-FR18-04` · **Mức độ:** P3 – Minor · **Test tự động phát hiện:** `FR18-AT22` (fail trên cả 3 trình duyệt)

**GitHub Issue:** https://github.com/KTPM2026/HW04/issues/38

### Môi trường

Windows 11; Playwright 1.66 (Chromium, Firefox, WebKit); Node 22.19; backend :3000, web :5173, admin :5174; DB reset bằng `node database.js` trước mỗi test. EShop commit `85af3ba`. Người kiểm thử: Nguyễn Đức Phát – 23120317; ngày 12/12/2026.

### Steps to reproduce

1. Tạo đơn 30.500.000.
2. Mở Web Admin bằng trình duyệt locale `en-US` → Đơn hàng.

### Actual result

`30,500,000 ₫`.

### Expected result

`30.500.000 ₫` ở mọi locale.

**Oracle (đặc tả):** README FR-21. – [README SRS](https://github.com/ttbhanh/eshop-sut/blob/85af3ba875c88283615e22cb108f13e2fccaf0e9/README.md)

### Nguyên nhân nghi ngờ (đọc code)

`App.jsx:797` `toLocaleString()` không truyền locale.

### Bằng chứng

![BUG-FR18-04](screenshots/BUG-FR18-04.png)

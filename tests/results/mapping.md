## 3. Test case được tự động hóa (mapping với HW02)

### FR-05 – 27 test (positive 10 · negative 7 · edge 10)

| AT-ID | TC nguồn | Loại | Tầng | Dữ liệu | Kỳ vọng (theo đặc tả) |
|---|---|---|---|---|---|
| FR05-AT00 | HW02 FR05-DT01 | positive | UI | Trang chủ, 5 SP mẫu | đủ 5 thẻ, tên/giá "x.xxx ₫", alt mô tả, đúng 1 `<h1>` |
| FR05-AT01 | HW02 FR05-DT02 | positive | UI | tìm `iphone` (button) | iPhone 15 Pro Max |
| FR05-AT02 | HW02 FR05-DT03 | positive | UI | tìm `MACBOOK` (enter) | MacBook Pro M3 |
| FR05-AT03 | HW02 FR05-DT04 | positive | UI | tìm `15` (button) | iPhone 15 Pro Max |
| FR05-AT04 | HW02 FR05-DT05 | positive | UI | tìm `Bàn phím` (button) | Bàn phím cơ Keychron Q1 |
| FR05-AT05 | HW02 FR05-DT06 | edge | UI | tìm `BÀN PHÍM` (button) | Bàn phím cơ Keychron Q1 |
| FR05-AT06 | HW02 FR05-DT08 | positive | UI | tìm `Pro Max` (button) | iPhone 15 Pro Max |
| FR05-AT07 | HW02 FR05-DT12a | positive | UI | tìm `Galaxy` (button) | Samsung Galaxy S24 Ultra |
| FR05-AT08 | HW02 FR05-DT12b | positive | UI | tìm `Pro` (button) | iPhone 15 Pro Max, MacBook Pro M3, Tai nghe AirPods Pro 2 |
| FR05-AT09 | HW02 FR05-DT13 | negative | UI | tìm `Nokia` (button) | 0 SP + empty state |
| FR05-AT10 | HW02 FR05-DT14 | negative | UI | tìm `Apple` (button) | 0 SP + empty state |
| FR05-AT11 | HW02 FR05-DT31 | negative | UI | tìm `' OR '1'='1` (button) | 0 SP + empty state |
| FR05-AT12 | HW02 FR05-DT32 | edge | UI | tìm `%` (button) | 0 SP + empty state |
| FR05-AT13 | HW02 FR05-DT33 | edge | UI | tìm `Pro&Max` (button) | 0 SP + empty state |
| FR05-AT14 | HW02 FR05-DT34 | edge | UI | tìm `📱` (button) | 0 SP + empty state |
| FR05-AT15 | HW02 FR05-DT23 | edge | UI | SP giá 500 | "500 ₫" |
| FR05-AT16 | HW02 FR05-DT23 | positive | UI | SP giá 50000 | "50.000 ₫" |
| FR05-AT17 | HW02 FR05-DT23 | edge | UI | SP giá 1500000000 | "1.500.000.000 ₫" |
| FR05-AT18 | HW02 FR05-DT28 | negative | UI | tìm `<b>abc</b>` | hiển thị nguyên văn, không chèn phần tử, không alert |
| FR05-AT19 | HW02 FR05-DT29 | negative | UI | tìm `<img src=x onerror=alert(1)>` | hiển thị nguyên văn, không chèn phần tử, không alert |
| FR05-AT20 | HW02 FR05-DT15 | positive | UI | tìm `iphone` rồi xóa trống | 5 SP, dòng kết quả ẩn |
| FR05-AT21 | HW02 FR05-DT16 | edge | UI | tìm `iphone`, gõ `iphoneX` | dòng kết quả giữ từ khóa đã tìm |
| FR05-AT22 | HW02 FR05-DT30 | negative | UI | tìm `'` | không lộ lỗi DB, empty state |
| FR05-AT23 | HW02 FR05-DT21 | edge | UI+API | xóa 5 SP | empty state |
| FR05-AT24 | HW02 FR05-DT46 | negative | UI (mock) | API trả 500 + HTML | không render HTML, 1 `<h1>`, không lộ SQLITE_ERROR |
| FR05-AT26 | HW02 FR05-DT25 | edge | UI (mock delay) | API chậm 3000 ms | có chỉ báo loading |
| FR05-AT25 | HW02 FR05-DT26 | edge | UI | locale en-US | "30.000.000 ₫" |

### FR-10 – 19 test (positive 5 · negative 11 · edge 3)

| AT-ID | TC nguồn | Loại | Tầng | Dữ liệu | Kỳ vọng (theo đặc tả) |
|---|---|---|---|---|---|
| FR10-AT01 | HW02 FR10-DT04 | positive | UI (Hồ sơ) | đơn pending | có nút Hủy đơn |
| FR10-AT02 | HW02 FR10-DT05 | positive | UI (Hồ sơ) | đơn confirmed | có nút Hủy đơn |
| FR10-AT03 | HW02 FR10-DT10 | negative | UI (Hồ sơ) | đơn shipping | không có nút Hủy đơn |
| FR10-AT04 | HW02 FR10-DT10 | negative | UI (Hồ sơ) | đơn delivered | không có nút Hủy đơn |
| FR10-AT05 | HW02 FR10-DT10 | negative | UI (Hồ sơ) | đơn canceled | không có nút Hủy đơn |
| FR10-AT06 | HW02 FR10-DT04 | positive | UI (Hồ sơ) | bấm Hủy đơn ở đơn pending | alert "Hủy đơn thành công!", nhãn Đã hủy, DB canceled |
| FR10-AT07 | HW02 FR10-DT05 | positive | UI (Hồ sơ) | bấm Hủy đơn ở đơn confirmed | alert "Hủy đơn thành công!", nhãn Đã hủy, DB canceled |
| FR10-AT08 | HW02 FR10-DT01..03, DT08 | positive | UI (Admin + Hồ sơ) | Xác nhận → Giao hàng → Hoàn thành | nhãn cập nhật từng bước; user thấy "Đã giao" |
| FR10-AT09 | HW02 FR10-DT14 | edge | UI (Hồ sơ) | trang mở sẵn, đơn đã sang delivered, bấm Hủy | alert chứa "Lỗi", giữ delivered |
| FR10-AT18 | HW02 FR10-DT25 | negative | API | user-cancel, token none | HTTP 401, giữ pending |
| FR10-AT19 | HW02 FR10-DT26 | negative | API | admin-status, token Bearer abc.def.ghi | HTTP 403, giữ pending |
| FR10-AT10 | HW02 FR10-DT11 | negative | API | admin: delivered → canceled | HTTP 4xx "Invalid state transition…", giữ delivered |
| FR10-AT11 | HW02 FR10-DT12 | negative | API | admin: canceled → delivered | HTTP 4xx "Invalid state transition…", giữ canceled |
| FR10-AT12 | HW02 FR10-DT16 | negative | API | admin: pending → shipping | HTTP 4xx "Invalid state transition…", giữ pending |
| FR10-AT13 | HW02 FR10-DT17 | negative | API | admin: shipping → confirmed | HTTP 4xx "Invalid state transition…", giữ shipping |
| FR10-AT14 | HW02 FR10-DT19 | edge | API | admin: pending → pending | HTTP 4xx "Invalid state transition…", giữ pending |
| FR10-AT15 | HW02 FR10-DT20 | edge | API | admin: pending → CONFIRMED | HTTP 4xx "Invalid state transition…", giữ pending |
| FR10-AT16 | HW02 FR10-DT13 | negative | API | user-cancel: shipping → canceled | HTTP 4xx "Cannot cancel…", giữ shipping |
| FR10-AT17 | HW02 FR10-DT27 | negative | API | user-on-admin-api: pending → confirmed | HTTP 403, giữ pending |

### FR-18 – 24 test (positive 9 · negative 6 · edge 9)

| AT-ID | TC nguồn | Loại | Tầng | Dữ liệu | Kỳ vọng (theo đặc tả) |
|---|---|---|---|---|---|
| FR18-AT01 | HW02 FR18-DT01 | positive | UI (Admin) | 2 đơn của 2 user | đúng người đặt / tổng tiền / địa chỉ / nhãn từng ô |
| FR18-AT02 | HW02 FR18-DT02 | positive | UI (Admin) | đơn pending | nút: Xác nhận, Hủy |
| FR18-AT03 | HW02 FR18-DT04 | positive | UI (Admin) | đơn confirmed | nút: Giao hàng, Hủy |
| FR18-AT04 | HW02 FR18-DT06 | positive | UI (Admin) | đơn shipping | nút: Hoàn thành |
| FR18-AT05 | HW02 FR18-DT07 | edge | UI (Admin) | đơn delivered | không có nút |
| FR18-AT06 | HW02 FR18-DT08 | negative | UI (Admin) | đơn canceled | không có nút |
| FR18-AT07 | HW02 FR18-DT02 | positive | UI (Admin) | bấm "Xác nhận" ở đơn pending | "Đã xác nhận", DB confirmed |
| FR18-AT08 | HW02 FR18-DT03 | positive | UI (Admin) | bấm "Hủy" ở đơn pending | "Đã hủy", DB canceled |
| FR18-AT09 | HW02 FR18-DT04 | positive | UI (Admin) | bấm "Giao hàng" ở đơn confirmed | "Đang giao", DB shipping |
| FR18-AT10 | HW02 FR18-DT05 | positive | UI (Admin) | bấm "Hủy" ở đơn confirmed | "Đã hủy", DB canceled |
| FR18-AT11 | HW02 FR18-DT06 | positive | UI (Admin) | bấm "Hoàn thành" ở đơn shipping | "Đã giao", DB delivered |
| FR18-AT12 | HW02 FR18-BVA08 | edge | UI (Admin) | tổng tiền 1 | "1 ₫" |
| FR18-AT13 | HW02 FR18-BVA09 | edge | UI (Admin) | tổng tiền 999 | "999 ₫" |
| FR18-AT14 | HW02 FR18-BVA10 | edge | UI (Admin) | tổng tiền 1000 | "1.000 ₫" |
| FR18-AT15 | HW02 FR18-BVA14 | edge | UI (Admin) | tổng tiền 1000001 | "1.000.001 ₫" |
| FR18-AT16 | HW02 FR18-BVA04 | edge | UI (Admin) | địa chỉ `A` | "A" |
| FR18-AT17 | HW02 FR18-DT17 | negative | UI (Admin) | địa chỉ `<b>BOLD</b>` | "<b>BOLD</b>", không chèn phần tử, không alert |
| FR18-AT18 | HW02 FR18-DT18 | negative | UI (Admin) | địa chỉ `<img src=x onerror=alert('XSS')>` | "<img src=x onerror=alert('XSS')>", không chèn phần tử, không alert |
| FR18-AT19 | HW02 FR18-S09 | edge | UI (Admin) | địa chỉ (không gửi) | "Chưa cập nhật" |
| FR18-AT20 | HW02 FR18-DT11 | negative | UI (Admin) | đăng nhập bằng test@eshop.com | alert "Bạn không phải là admin!", ở lại form |
| FR18-AT21 | HW02 FR18-DT13 | negative | UI (Admin) | token user đặt vào adminToken | bị đẩy về form đăng nhập |
| FR18-AT22 | HW02 FR18-DT21 | edge | UI (Admin) | locale en-US | "30.500.000 ₫" |
| FR18-AT24 | HW02 FR18-DT23 | negative | UI (Admin) | user tên `<i>Hacker</i>` đặt hàng | "<i>Hacker</i>" nguyên văn |
| FR18-AT23 | HW02 FR18-DT16 | edge | UI (Admin) | user đã hủy, admin bấm "Xác nhận" | HTTP 400 + alert "Lỗi: …", DB canceled |


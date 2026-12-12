# Kết quả chạy tự động – Run by: 23120317

| Tính năng | Trình duyệt | Bắt đầu (ISO) | Automated | Executed | Passed | Failed |
|---|---|---|---|---|---|---|
| FR-05 | chromium | 2026-12-12T11:13:16.514Z | 27 | 27 | 8 | 19 |
| FR-05 | firefox | 2026-12-12T11:15:27.836Z | 27 | 27 | 8 | 19 |
| FR-05 | webkit | 2026-12-12T11:19:06.923Z | 27 | 27 | 8 | 19 |
| FR-10 | chromium | 2026-12-12T11:21:15.883Z | 19 | 19 | 15 | 4 |
| FR-10 | firefox | 2026-12-12T11:21:30.979Z | 19 | 19 | 15 | 4 |
| FR-10 | webkit | 2026-12-12T11:22:12.005Z | 19 | 19 | 15 | 4 |
| FR-18 | chromium | 2026-12-12T11:22:30.106Z | 24 | 24 | 19 | 5 |
| FR-18 | firefox | 2026-12-12T11:23:19.084Z | 24 | 24 | 19 | 5 |
| FR-18 | webkit | 2026-12-12T11:25:12.050Z | 24 | 24 | 19 | 5 |
| **Tổng (9 lần chạy)** | | | **210** | **210** | **126** | **84** |

## Kết quả từng test case

| ID | Test | chromium | firefox | webkit | Bug / quan sát |
|---|---|---|---|---|---|
| FR05-AT25 | [edge] locale en-US vẫn hiển thị giá kiểu Việt Nam | ❌ | ❌ | ❌ |  |
| FR05-AT00 | [positive] trang chủ hiển thị đủ sản phẩm mẫu (ảnh, tên, giá, 1 thẻ h1) | ❌ | ❌ | ❌ | bug: BUG-FR05-01 (giá "VND"), BUG-FR05-02 (alt rỗng), BUG-FR05-03 (2 thẻ h1) |
| FR05-AT01 | [positive] tìm chữ thường khớp đầu tên: "iphone" | ✅ | ✅ | ✅ |  |
| FR05-AT02 | [positive] tìm chữ HOA bằng phím Enter: "MACBOOK" | ✅ | ✅ | ✅ |  |
| FR05-AT03 | [positive] tìm chỉ gồm chữ số: "15" | ✅ | ✅ | ✅ |  |
| FR05-AT04 | [positive] tìm tiếng Việt có dấu: "Bàn phím" | ✅ | ✅ | ✅ |  |
| FR05-AT05 | [edge] tìm tiếng Việt có dấu viết HOA: "BÀN PHÍM" | ❌ | ❌ | ❌ |  |
| FR05-AT06 | [positive] từ khóa có khoảng trắng ở giữa: "Pro Max" | ✅ | ✅ | ✅ |  |
| FR05-AT07 | [positive] chuỗi con nằm giữa tên: "Galaxy" | ✅ | ✅ | ✅ |  |
| FR05-AT08 | [positive] từ khóa khớp nhiều sản phẩm: "Pro" | ✅ | ✅ | ✅ |  |
| FR05-AT09 | [negative] từ khóa không có trong dữ liệu: "Nokia" | ❌ | ❌ | ❌ |  |
| FR05-AT10 | [negative] từ khóa chỉ có trong mô tả (không tìm theo mô tả): "Apple" | ❌ | ❌ | ❌ |  |
| FR05-AT11 | [negative] payload SQL Injection: "' OR '1'='1" | ❌ | ❌ | ❌ |  |
| FR05-AT12 | [edge] ký tự đại diện LIKE %: "%" | ❌ | ❌ | ❌ |  |
| FR05-AT13 | [edge] ký tự & trong từ khóa: "Pro&Max" | ❌ | ❌ | ❌ |  |
| FR05-AT14 | [edge] emoji 4 byte: "📱" | ❌ | ❌ | ❌ |  |
| FR05-AT15 | [edge] giá 500 hiển thị "500 ₫" | ❌ | ❌ | ❌ |  |
| FR05-AT16 | [positive] giá 50000 hiển thị "50.000 ₫" | ❌ | ❌ | ❌ |  |
| FR05-AT17 | [edge] giá 1500000000 hiển thị "1.500.000.000 ₫" | ❌ | ❌ | ❌ |  |
| FR05-AT18 | [negative] từ khóa HTML phải hiển thị an toàn: <b>abc</b> | ❌ | ❌ | ❌ | bug: BUG-FR05-09 (Reflected XSS) |
| FR05-AT19 | [negative] từ khóa HTML phải hiển thị an toàn: <img src=x onerror=alert(1)> | ❌ | ❌ | ❌ |  |
| FR05-AT20 | [positive] xóa từ khóa rồi Tìm → hiện lại toàn bộ sản phẩm | ✅ | ✅ | ✅ |  |
| FR05-AT21 | [edge] gõ thêm nhưng chưa bấm Tìm → dòng kết quả giữ từ khóa đã tìm | ❌ | ❌ | ❌ |  |
| FR05-AT22 | [negative] từ khóa "'" không làm lộ lỗi CSDL | ❌ | ❌ | ❌ |  |
| FR05-AT23 | [edge] không có sản phẩm nào → empty state | ❌ | ❌ | ❌ |  |
| FR05-AT24 | [negative] API trả HTML lỗi 500 → không render HTML, không lộ lỗi DB | ❌ | ❌ | ❌ |  |
| FR05-AT26 | [edge] API chậm 3000 ms → có chỉ báo loading trong lúc chờ | ❌ | ❌ | ❌ |  |
| FR10-AT01 | [positive] đơn "pending" – nút Hủy đơn hiển thị trên trang Hồ sơ | ✅ | ✅ | ✅ |  |
| FR10-AT02 | [positive] đơn "confirmed" – nút Hủy đơn hiển thị trên trang Hồ sơ | ✅ | ✅ | ✅ |  |
| FR10-AT03 | [negative] đơn "shipping" – nút Hủy đơn KHÔNG hiển thị trên trang Hồ sơ | ❌ | ❌ | ❌ | bug: BUG-FR10-01 (web hiện nút Hủy cho đơn đang giao) |
| FR10-AT04 | [negative] đơn "delivered" – nút Hủy đơn KHÔNG hiển thị trên trang Hồ sơ | ✅ | ✅ | ✅ |  |
| FR10-AT05 | [negative] đơn "canceled" – nút Hủy đơn KHÔNG hiển thị trên trang Hồ sơ | ✅ | ✅ | ✅ |  |
| FR10-AT06 | [positive] user bấm "Hủy đơn" với đơn "pending" → đơn thành Đã hủy | ✅ | ✅ | ✅ |  |
| FR10-AT07 | [positive] user bấm "Hủy đơn" với đơn "confirmed" → đơn thành Đã hủy | ✅ | ✅ | ✅ |  |
| FR10-AT08 | [positive] admin chuyển pending → confirmed → shipping → delivered trên giao diện, user thấy "Đã giao" | ✅ | ✅ | ✅ |  |
| FR10-AT09 | [edge] trang Hồ sơ mở sẵn, đơn đã sang delivered → bấm Hủy phải báo lỗi, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT18 | [negative] user-cancel với token "none" → 401, trạng thái giữ pending | ✅ | ✅ | ✅ |  |
| FR10-AT19 | [negative] admin-status với token "Bearer abc.def.ghi" → 403, trạng thái giữ pending | ✅ | ✅ | ✅ |  |
| FR10-AT10 | [negative] admin: delivered → canceled phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT11 | [negative] admin: canceled → delivered phải bị từ chối, trạng thái giữ nguyên | ❌ | ❌ | ❌ | bug: BUG-FR10-02 (canceled → delivered được chấp nhận) |
| FR10-AT12 | [negative] admin: pending → shipping phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT13 | [negative] admin: shipping → confirmed phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT14 | [edge] admin: pending → pending phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT15 | [edge] admin: pending → CONFIRMED phải bị từ chối, trạng thái giữ nguyên | ✅ | ✅ | ✅ |  |
| FR10-AT16 | [negative] user-cancel: shipping → canceled phải bị từ chối, trạng thái giữ nguyên | ❌ | ❌ | ❌ | bug: BUG-FR10-03 (user hủy được đơn shipping) |
| FR10-AT17 | [negative] user-on-admin-api: pending → confirmed phải bị từ chối, trạng thái giữ nguyên | ❌ | ❌ | ❌ | bug: BUG-FR10-04 (API admin không kiểm tra role) |
| FR18-AT22 | [edge] locale en-US vẫn hiển thị "30.500.000 ₫" | ❌ | ❌ | ❌ | bug: BUG-FR18-04 (định dạng tiền phụ thuộc locale trình duyệt) |
| FR18-AT01 | [positive] admin xem đơn của tất cả user: người đặt, tổng tiền, địa chỉ, trạng thái | ✅ | ✅ | ✅ |  |
| FR18-AT02 | [positive] đơn "pending" chỉ có nút hợp lệ: Xác nhận, Hủy | ✅ | ✅ | ✅ |  |
| FR18-AT03 | [positive] đơn "confirmed" chỉ có nút hợp lệ: Giao hàng, Hủy | ✅ | ✅ | ✅ |  |
| FR18-AT04 | [positive] đơn "shipping" chỉ có nút hợp lệ: Hoàn thành | ✅ | ✅ | ✅ |  |
| FR18-AT05 | [edge] đơn "delivered" chỉ có nút hợp lệ: (không có nút) | ✅ | ✅ | ✅ |  |
| FR18-AT06 | [negative] đơn "canceled" chỉ có nút hợp lệ: (không có nút) | ❌ | ❌ | ❌ | bug: BUG-FR18-01 (đơn Đã hủy có nút "Đánh dấu Đã giao") |
| FR18-AT07 | [positive] bấm "Xác nhận" ở đơn "pending" → "Đã xác nhận" | ✅ | ✅ | ✅ |  |
| FR18-AT08 | [positive] bấm "Hủy" ở đơn "pending" → "Đã hủy" | ✅ | ✅ | ✅ |  |
| FR18-AT09 | [positive] bấm "Giao hàng" ở đơn "confirmed" → "Đang giao" | ✅ | ✅ | ✅ |  |
| FR18-AT10 | [positive] bấm "Hủy" ở đơn "confirmed" → "Đã hủy" | ✅ | ✅ | ✅ |  |
| FR18-AT11 | [positive] bấm "Hoàn thành" ở đơn "shipping" → "Đã giao" | ✅ | ✅ | ✅ |  |
| FR18-AT12 | [edge] BVA tổng tiền 1 hiển thị "1 ₫" | ✅ | ✅ | ✅ |  |
| FR18-AT13 | [edge] BVA tổng tiền 999 hiển thị "999 ₫" | ✅ | ✅ | ✅ |  |
| FR18-AT14 | [edge] BVA tổng tiền 1000 hiển thị "1.000 ₫" | ✅ | ✅ | ✅ |  |
| FR18-AT15 | [edge] BVA tổng tiền 1000001 hiển thị "1.000.001 ₫" | ✅ | ✅ | ✅ |  |
| FR18-AT16 | [edge] địa chỉ "A" hiển thị "A" (an toàn) | ✅ | ✅ | ✅ |  |
| FR18-AT17 | [negative] địa chỉ "<b>BOLD</b>" hiển thị "<b>BOLD</b>" (an toàn) | ❌ | ❌ | ❌ | bug: BUG-FR18-02 (Stored XSS ở cột Địa chỉ) |
| FR18-AT18 | [negative] địa chỉ "<img src=x onerror=alert('XSS')>" hiển thị "<img src=x onerror=alert('XSS')>" (an toàn) | ❌ | ❌ | ❌ | bug: BUG-FR18-02 (Stored XSS ở cột Địa chỉ) |
| FR18-AT19 | [edge] địa chỉ null hiển thị "Chưa cập nhật" (an toàn) | ✅ | ✅ | ✅ |  |
| FR18-AT20 | [negative] user thường đăng nhập Web Admin bị từ chối | ✅ | ✅ | ✅ |  |
| FR18-AT21 | [negative] token user đặt vào adminToken không được xem danh sách đơn | ❌ | ❌ | ❌ | bug: BUG-FR18-03 (role chỉ kiểm tra ở client / API admin không kiểm tra role) |
| FR18-AT24 | [negative] tên người đặt chứa HTML hiển thị nguyên văn | ✅ | ✅ | ✅ |  |
| FR18-AT23 | [edge] danh sách cũ: user đã tự hủy, admin bấm "Xác nhận" → báo lỗi, đơn hiển thị Đã hủy | ✅ | ✅ | ✅ | observation: Sau lỗi, UI vẫn hiển thị "Chờ xác nhận" thay vì "Đã hủy" (không tự làm mới) |

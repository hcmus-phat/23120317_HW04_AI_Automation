## 6. Test case HW02 chưa tự động hóa ở HW04 và lý do

HW04 tập trung vào **giao diện web**; các TC thuần API đã được tự động hóa trong HW02 (`HW02-Domain-Testing/tests/`) nên chỉ giữ lại những case API làm "chốt chặn" cho State Machine.

| TC HW02 | Nội dung | Lý do không tự động hóa ở HW04 |
|---|---|---|
| FR05-DT07, DT09, DT10 | `ban phim`, từ khóa có/chỉ khoảng trắng | Dựa trên giả định (A-02, A-03, A-05), đặc tả không quy định → chỉ là quan sát, không có oracle để assert |
| FR05-DT17, DT22 | Từ khóa 100 ký tự; danh mục 1 sản phẩm | Trùng lớp với AT09 / AT23 – không thêm giá trị phát hiện lỗi |
| FR05-DT18–DT20, DT35, DT36 | Gọi thẳng `GET /api/products` | Thuần API, ngoài phạm vi "web frontend"; đã có ở HW02 |
| FR05-DT24 | Ảnh 600×200 cùng tỷ lệ với lưới, tên 255 ký tự cắt gọn | Cần **đánh giá bằng mắt** (tỷ lệ ảnh, độ "vỡ" layout); snapshot so sánh pixel sẽ khác giữa 3 engine và dễ flaky |
| FR05-DT27 | Từ khóa 20.000 ký tự | Ở HW02 ca này làm sập công cụ nhiều lần; vượt giới hạn header của Node phụ thuộc môi trường – không ổn định trên 3 trình duyệt |
| FR05-DT37–DT44 | Giá 0/âm/"abc", tên rỗng/300 ký tự, ảnh 404/rỗng | Đều là **quan sát** (đặc tả không quy định cách hiển thị) hoặc cần đánh giá bằng mắt |
| FR05-DT45 | Tắt backend | Phải dừng server dùng chung giữa chừng → làm hỏng các test khác trong cùng lần chạy; cần điều khiển tiến trình ngoài Playwright |
| FR10-DT01–03, DT06, DT07 | Chuyển đổi hợp lệ qua API | Đã phủ qua **giao diện** ở FR10-AT08 và FR18-AT07…AT11 |
| FR10-DT18 | Admin hủy đơn `shipping` | Giả định A-01 còn tranh cãi; UI admin không có nút tương ứng (đã kiểm ở FR18-AT04) |
| FR10-DT21–DT23, DT24, DT28a–c | Giá trị status lạ, hủy đơn người khác, id không tồn tại | Thuần API; đại diện bằng AT15 (giá trị sai hoa/thường); đã có ở HW02 |
| FR10-DT30 | Admin và user thao tác **đồng thời** | Race condition không tất định; Playwright không đảm bảo thứ tự xen kẽ giữa 2 request → kết quả không lặp lại được |
| FR18-DT09 | Chưa có đơn nào → empty state | Chỉ là quan sát (A-03), đặc tả không yêu cầu |
| FR18-DT12, DT14, DT15 | `GET /api/admin/orders` với token user / không token / token giả | Thuần API; khía cạnh UI của cùng lỗ hổng đã có ở FR18-AT21 |
| FR18-DT19 | Địa chỉ 2.000 ký tự | Cần đánh giá bằng mắt (bảng có vỡ không) |
| FR18-DT20, BVA07 | Tổng tiền 0 / âm | Thuộc phạm vi FR-08 (checkout chấp nhận giá trị bất thường), chỉ quan sát |
| FR18-DT22 | Đơn của user đã bị xóa | Phụ thuộc FR-19 (xóa user), chỉ quan sát |
| FR18-BVA01–03, 05, 06, 11–13 | Các điểm biên còn lại của số đơn/người đặt/tổng tiền | Trùng lớp với AT01, AT12–AT16 (đã lấy điểm biên đại diện 1 / 999 / 1.000 / 1.000.001) |

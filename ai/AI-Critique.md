# AI Critique – HW04 Automation Testing (Nguyễn Đức Phát – 23120317)

**Công cụ AI:** Claude Code (model Claude Opus 5.5).

AI dựng khung Playwright rất nhanh: cấu hình ba trình duyệt, page object, dữ liệu JSON và vòng lặp data-driven chạy được ngay. Tuy vậy, bản nháp của cả ba tính năng đều có lỗi chỉ lộ ra khi chạy thật.

Thứ nhất, AI xử lý sai bất đồng bộ: dùng `waitForTimeout` thay vì chờ response và đọc alert ngay sau cú click, khiến ba test FR-10 fail giả. AI còn lặp lại đúng lỗi này ở FR-18 dù đã sửa ở FR-10, vì nó không mang bài học sang lần sinh code sau.

Thứ hai, assertion yếu: `toHaveCount(0)` pass cả khi trang chưa tải; selector `#1` khớp nhầm `#10`; hai case có sẵn trong dữ liệu FR-18 không được sinh thành test.

Thứ ba, AI thiên về cái dễ quan sát, bỏ qua yêu cầu như empty state (FR-24) hay từ khóa có được gửi đúng lên server. Có chỗ lại ép quá chặt, đòi đúng mã 400 khi đặc tả chỉ nói "trả lỗi". Khi sửa, AI còn tạo lỗi mới: `getByRole('img')` không tìm thấy ảnh vì `alt=""` biến ảnh thành phần tử trang trí.

Nguyên nhân là AI suy luận từ mẫu quen thuộc thay vì hành vi thực tế, và prompt chưa nêu rõ oracle cùng ràng buộc bất đồng bộ.

Nguyên tắc rút ra: một test chỉ đáng tin khi nó đã từng fail đúng lý do. Mỗi kết quả, kể cả PASS, phải được đối chiếu với đặc tả và ảnh chụp. Các bài học được ghi thành checklist trong skill để không lặp lại.

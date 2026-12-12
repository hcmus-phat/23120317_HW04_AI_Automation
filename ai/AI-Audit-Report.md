# AI Audit Report – HW04 Automation Testing (Nguyễn Đức Phát – 23120317)

> **I use AI tools for the following tasks.**

## 1. Thông tin

| Trường | Giá trị |
|---|---|
| Họ tên | Nguyễn Đức Phát |
| MSSV | 23120317 |
| Môn | CS423 / CSC13003 – Software Testing |
| Bài | HW04 – Automation Testing (HW04-AI) |
| Ngày thực hiện | 2026-12-12 |
| Công cụ AI | **Claude Code** – model Claude Opus 5.5 (Anthropic), chạy trong terminal (CLI) trên Windows 11 |
| Công cụ không phải AI | Playwright 1.66 + HTML reporter, Node 22.19, Git 2.50, GitHub CLI 2.101 |
| Có dùng AI | [x] Yes  [ ] No |

## 2. Phạm vi sử dụng AI

| Việc | AI làm | Người kiểm thử làm |
|---|---|---|
| Đọc đề, template AI, chọn tính năng | Đọc PDF đề, tìm phân công trong `HW02-Domain-Testing/README.md` (FR-05/FR-10/FR-18) | Xác nhận phân công nhóm |
| Chọn TC từ HW02, viết data JSON, page object, spec | Sinh bản nháp v1 và bản sửa v2 | Duyệt danh sách TC, oracle, bản sửa |
| Chạy test, phân loại fail, sửa script | Chạy Chromium → phân tích error/screenshot → sửa | Duyệt kết luận "lỗi script" vs "lỗi SUT" |
| Chạy ma trận 9 lần, tổng hợp | Chạy `tools/run-matrix.mjs`, `tools/summarize.mjs` | Kiểm tra report có "Run by: 23120317" + ISO time |
| Bug report, tài liệu, skill | Soạn nháp | Duyệt, đăng GitHub Issues, quay video (AI **không** làm video) |

## 3. Nhật ký tương tác

Chi tiết từng interaction (prompt nguyên văn, bước, output, human review): [`ai/logs/session-2026-12-12.md`](logs/session-2026-12-12.md).

| # | Giờ | Nội dung | Output chính |
|---|---|---|---|
| 01 | 17:05 | Đọc đề, template, xác định FR-05/FR-10/FR-18 | Danh sách yêu cầu HW04 |
| 02 | 17:05–17:20 | Môi trường SUT + khung Playwright 3 trình duyệt | `playwright.config.ts`, `helpers/sut.ts` |
| 03–04 | 17:20–17:29 | FR-05 bản nháp v1 → review → v2 | 26 test, 10 lỗi của AI được sửa |
| 05–06 | 17:30–17:31 | FR-10 v1 → v2 | 17 test, 7 lỗi của AI được sửa |
| 07–08 | 17:32–17:34 | FR-18 v1 → v2 | 23 test, 7 lỗi của AI được sửa |
| 09 | 17:40– | Ma trận 9 lần chạy + tổng hợp | 9 HTML report, `results/summary.md` |
| 09b | 17:55–18:12 | Bổ sung 4 TC (AT26 loading, FR10-AT18/19, FR18-AT24); phát hiện FR05-AT24 PASS giả trên WebKit, sửa; chạy ma trận chính thức | 70 test × 3 trình duyệt |
| 10 | | Bug report + ảnh bằng chứng | 20 bug |
| 11 | | Tài liệu, skill, critique | report, skill, PDF |

> Phần **Human review** trong log để trống cho người kiểm thử tự điền; AI không tự điền thay.

## 4. Bảng audit theo artifact (mẫu AI-02)

| # | (1) Prompt + Tool | (2) AI Output | (3) Verdict | (4) Reasoning | (5) Student Fix |
|---|---|---|---|---|---|
| 1 | Claude Code, 17:20 – Interaction 03 (FR-05 v1) | `fr05-search.spec.ts` v1 + `HomePage.ts` + 2 file JSON | **INCOMPLETE** | Chờ cứng, assertion rỗng không neo (PASS giả), thiếu oracle FR-24, selector theo class. ISTQB FL 5.x – test phải có oracle rõ ràng, kết quả lặp lại được | Commit `37daf8a`: waitForResponse, empty state, kiểm tra từ khóa gửi đi, soft assert, +6 case |
| 2 | 17:30 – Interaction 05 (FR-10 v1) | `fr10-state-machine.spec.ts` v1 + 2 page object | **INCOMPLETE** | 3 fail giả do race alert; `#1` khớp `#10`; ép 400 quá chặt (đặc tả chỉ nói "trả lỗi") | Commit `3490bcd` |
| 3 | 17:32 – Interaction 07 (FR-18 v1) | `fr18-admin-orders.spec.ts` v1 | **INCOMPLETE** | Lặp lỗi race; 2 case trong data không thành test; `toHaveText([])` không neo | Commit `6372aa0` |
| 4 | Interaction 02 – config | `playwright.config.ts` (3 project, title "Run by") | **VALID** | Report hiển thị đúng `Run by: 23120317 · <ISO>` (đã mở kiểm tra) | – |
| 5 | Interaction 02 – helper | `helpers/sut.ts` v1 | **INCOMPLETE** | Precondition không kiểm tra `res.ok()` | Bổ sung `expect(res.ok())` cho mọi call |
| 6 | Interaction 09 – data FR-05 | `fr05-search.json` (14 case) | **VALID** | Expected lấy theo đặc tả, trùng HW02 | – |
| 7 | Interaction 04 – sửa FR-05 | `getByRole('img')` trong v2 | **INVALID** | `alt=""` → role presentation, locator không tìm thấy | Đổi `locator('img')` |
| 8 | Interaction 08 – runner | `tools/run-matrix.mjs` | **VALID** | Sinh đủ 9 report riêng | – |
| 9 | Interaction 10 – bug | 20 bug report | **VALID** (sau đối chiếu ảnh chụp) | Mỗi bug có test fail trên 3 trình duyệt + code nguyên nhân | – |
| 11 | Interaction 09b – FR05-AT24 (mock lỗi 500) | Mock thiếu CORS + assert phủ định không neo | **INVALID** | PASS giả trên WebKit (trang trống), chỉ phát hiện nhờ chạy đa trình duyệt | Commit "fix vacuous pass of AT24": header CORS, chờ response, neo dương |
| 10 | Interaction 11 – critique | `AI-Critique.md` bản đầu 334 từ | **INCOMPLETE** | Vượt giới hạn 300 từ | Rút gọn còn 261 từ |

### Tóm tắt độ chính xác

| Chỉ số | Số lượng | Tỷ lệ |
|---|---|---|
| Tổng artifact audit | 11 | 100% |
| VALID | 4 | 36% |
| INVALID | 2 | 18% |
| INCOMPLETE (dùng được sau khi sửa) | 5 | 46% |

### Kết luận – khi nào nên dùng AI

AI rất hiệu quả ở phần "khung": cấu hình đa trình duyệt, page object, vòng lặp data-driven, script tổng hợp và tài liệu – các phần này gần như dùng được ngay. AI yếu ở phần đòi hỏi quan sát hành vi thật: đồng bộ bất đồng bộ (alert, response), độ mạnh của assertion và oracle đúng mức đặc tả. Cả ba spec bản nháp đều có PASS giả hoặc fail giả, và lỗi race lặp lại ở tính năng thứ ba. Khuyến nghị: dùng AI để sinh nhanh, nhưng luôn chạy trên SUT thật, xem từng fail, và bắt buộc một checklist review (đã đưa vào skill) trước khi tin vào kết quả.

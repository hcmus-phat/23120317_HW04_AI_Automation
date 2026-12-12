# Kịch bản video demo (≥ 5 phút, thuyết minh tiếng Việt)

> Video phải do **chính bạn** quay và thuyết minh (Anti-AI-Cheat). File này chỉ là dàn ý gợi ý.
> Đăng YouTube ở chế độ **Unlisted**, dán link vào `README.md` (mục Test summary) và `report/MAIN-REPORT.md`.

Gợi ý demo: **FR-10 – Order State Machine** (có UI user + UI admin + API, chạy ~15 giây/trình duyệt nên dễ quay trọn).

| Thời điểm | Màn hình | Nội dung nói |
|---|---|---|
| 0:00–0:30 | Terminal: `whoami`, `hostname`, `date` (hoặc bật face-cam) | Giới thiệu: tên, MSSV 23120317, HW04, tính năng sẽ demo |
| 0:30–1:15 | VS Code: `data/fr10-state-machine.json` | Giải thích data-driven: mỗi dòng là 1 test case (id, TC nguồn HW02, loại, trạng thái, kỳ vọng); script không chứa dữ liệu cứng |
| 1:15–2:15 | `specs/fr10-state-machine.spec.ts`, `pages/ProfilePage.ts` | Vòng lặp `for (const tc of data…)`, các pattern assertion: `toHaveText`, `toHaveCount(0)` có neo, `expect.poll`, `toMatchObject`, dải status 4xx |
| 2:15–3:15 | `git show` commit "FR-10: review fixes" | **Kể 1 lỗi AI đã sửa**: v1 đọc `dialogs[0]` ngay sau click → 3 test fail giả (race với alert); sửa bằng `expect.poll`. Thêm: selector `#1` khớp nhầm `#10` → lọc cell exact |
| 3:15–4:30 | Terminal: 3 backend/web/admin đang chạy → `node tools/run-matrix.mjs FR-10` | Cho xem chạy lần lượt chromium → firefox → webkit, kết quả 13 pass / 4 fail mỗi trình duyệt |
| 4:30–5:30 | Mở `reports/FR-10-chromium/index.html` (và 1 report khác) | Chỉ tiêu đề **"Run by: 23120317 · <ISO timestamp>"**, Metadata; mở 1 test fail (FR10-AT03) → screenshot nút "Hủy đơn" ở đơn Đang giao; annotation bug |
| 5:30–6:15 | GitHub Issues của repo | Mở issue tương ứng BUG-FR10-01, ảnh chụp đính kèm |
| 6:15–6:45 | `README.md` | Bảng tự đánh giá, test summary; kết thúc |

Mẹo: tăng cỡ chữ terminal/VS Code; quay 1080p; tắt thông báo hệ thống.

## Video thứ hai (Agent Skill)

Mục 7 của đề yêu cầu video riêng cho skill: mở `skills/playwright-ddt-automation/SKILL.md`, gọi skill trong Claude Code cho một tính năng **mới** (vd. FR-07 Giỏ hàng), đi qua P1 → P7 trong `prompts.md`, cho thấy data JSON, spec, chạy 3 trình duyệt, report.

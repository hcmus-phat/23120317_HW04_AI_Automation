---
name: ai-audit-log
description: Ghi lại và tổng hợp nhật ký sử dụng AI (tên công cụ, ngày giờ, prompt, output, human review) cho bài tập kiểm thử, rồi sinh AI Audit Report. Dùng sau mỗi bước làm việc với AI, hoặc khi người dùng yêu cầu "audit report", "nhật ký AI", "AI log".
---

# AI Audit Log

## Sau mỗi lần tương tác (mỗi bước, mỗi FR)

Thêm vào cuối `ai/logs/<FR>.md` một mục theo mẫu sau:

```markdown
## Interaction NN – <Bước / Prompt>

- **AI tool:** <tên công cụ + model>
- **Date/time:** <YYYY-MM-DD>
- **Ngữ cảnh:** <trích nguyên văn câu yêu cầu của người dùng>
- **Prompt (đã fill):** <khối prompt>
- **AI output:** <đường dẫn file output + tóm tắt số liệu>
- **Human review:** _(người kiểm thử tự điền: đồng ý / đã sửa gì)_
```

Quy tắc:
- **Không** tự điền phần Human review thay người dùng. Chỉ ghi lại đúng những gì người dùng đã nói hoặc quyết định (trích nguyên văn).
- Khi AI mắc lỗi (script sai, đếm sai, PASS giả…), ghi trung thực trong log và trong Gap Analysis.
- Commit log cùng với commit của bước tương ứng.

## Sinh AI Audit Report

Chạy `node tools/build-docs.mjs`. Script ghép tất cả `ai/logs/*.md` thành `ai/AI-Audit-Report.md`, có phần tuyên bố *"I use AI tools for the following tasks"*, bảng tóm tắt các lần tương tác, rồi xuất PDF.

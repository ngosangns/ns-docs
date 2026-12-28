---
area: technology
domain: agent-memory
type: resource
title: Dewee Memory
description: "Tóm tắt bài của zuey.me về trí nhớ của nền tảng agent Dewee: các tầng nhớ, memory fact có hiệu lực theo thời gian, hoà giải mâu thuẫn, dreaming, chọn ký ức đưa vào ngữ cảnh và quyền được quên."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - agent-memory
  - knowledge-graph
  - context-engineering
  - llm
resource: https://zuey.me/articles/dewee-memory-khi-ai-khong-chi-biet-nho?lang=vi
---

# Dewee Memory

Tóm tắt bài [Dewee Memory: Khi AI không chỉ biết nhớ, mà còn phải biết suy nghĩ về những gì nó nhớ](https://zuey.me/articles/dewee-memory-khi-ai-khong-chi-biet-nho?lang=vi) trên zuey.me, đề ngày 28/10/2026. Tác giả là người làm Dewee, viết theo mã nguồn và tài liệu của dự án ở thời điểm đó. **Tôi chỉ đọc bài, chưa kiểm mã nguồn, chưa chạy thử.**

**Ý chính:** lưu thông tin là phần dễ. Phần khó là biết điều gì đáng nhớ, còn đúng không, ai được dùng, và lúc nào đưa lại cho model. Tìm bằng vector có thể thấy cả "đang làm ở công ty A" lẫn "tháng sau chuyển sang B" mà không biết câu nào đang đúng.

## Các tầng nhớ

| Tầng               | Giữ gì                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------ |
| L0 Working Memory  | Ngữ cảnh phiên hiện tại. Trước khi nén, agent được ghi lại điều bền vững (Memory Flush)                |
| L1 Episodic Memory | Chuyện đã xảy ra: tóm tắt, bản rút gọn khoảng 50 token, chủ đề, nguồn, thời gian. Giữ mặc định 90 ngày |
| L2 Semantic Memory | Thực thể, quan hệ và thay đổi của chúng trong knowledge graph                                          |
| Memory Facts       | Mệnh đề có cấu trúc, có nguồn và phiên bản                                                             |
| Knowledge Vault    | Tài liệu từ workspace                                                                                  |

Đây là vai trò logic, không phải năm database riêng.

## Memory Fact và hoà giải

Một fact gồm chủ thể, thuộc tính, giá trị, `valid_from`, `valid_until`, `observed_at`, mức xác minh, người khẳng định, độ tin, nguồn và quan hệ thay thế. `observed_at` (lúc nghe được) khác `valid_from` (lúc bắt đầu đúng).

Khi có fact mới, bộ hoà giải quyết định bằng luật cố định, không để model tự chọn: tạo mới, bổ sung bằng chứng, thay thế (giữ lịch sử), đánh dấu tranh chấp, hoặc bỏ qua.

- Thẩm quyền: operator > user > agent > extractor.
- Mới hơn chưa chắc đúng hơn: suy đoán của extractor không đè lời người dùng nói trực tiếp.
- Truy vấn `as_of` trả lời được "tháng 3 tôi làm ở đâu".

## Knowledge graph, dreaming, vault

- **Graph:** một worker trích thực thể và quan hệ, một worker khác gộp thực thể trùng. Nhờ vậy nối được nhiều mảnh (người, công ty, sản phẩm, công nghệ).
- **Dreaming:** tự tổng hợp nhiều phiên thành tri thức dài hạn. Mặc định chờ khoảng 10 phút, đủ 5 tóm tắt chưa xử lý, mỗi đợt tối đa 10. Thứ tự lưu, lập chỉ mục, rồi mới đánh dấu đã tổng hợp, để chạy lại không mất và không trùng.
- **Điểm nhớ lại:** 0,35 liên quan + 0,30 tần suất + 0,20 gần đây + 0,15 còn mới. Đây là heuristic, chưa đo.
- **Vault:** đồng bộ file, băm nội dung, wikilink, tìm lai. Tìm hợp nhất mặc định chia Vault 40%, Episodic 30%, graph 30%. Lịch sử phiên bản mới chuẩn bị schema.

## Chọn ký ức đưa vào ngữ cảnh

Tìm được không có nghĩa nên nhét vào. Luồng: tìm ứng viên được phép, lọc trùng, giới hạn số lượng, đánh giá độ hữu ích (Reflex/Jev), rồi nạp trong ngân sách token. Mặc định tối đa 10 ứng viên, khoảng 200 token, chờ 1,5 giây. Khi bộ đánh giá lỗi hoặc không chắc thì giữ đường truy xuất cũ. Lớp này **mặc định tắt**.

## Nhóm chat và quyền

- Học thụ động từ nhóm chat mặc định tắt, có duyệt tay, loại người và mẫu, che bí mật trước khi trích.
- Phạm vi theo tenant, agent, user, team, chat; kiểm ngay ở truy vấn và kiểm lại trước khi thành ứng viên.
- Soft delete giữ lịch sử để kiểm tra; Forget xoá thật những bản ghi được hỗ trợ. Không bảo đảm xoá khỏi mọi bản sao lưu.

## So với nền tảng khác

| Nền tảng    | Thế mạnh họ công bố                            |
| ----------- | ---------------------------------------------- |
| Mem0        | Trích ký ức, graph, thời gian, API             |
| Supermemory | Memory graph, hồ sơ người dùng, đa phương tiện |
| Letta       | Agent có trạng thái, tự quản ký ức             |
| Claude Code | `CLAUDE.md` và auto-memory, sát codebase       |
| ChatGPT     | Ký ức cá nhân hoá ở quy mô sản phẩm            |
| LangGraph   | Khối dựng để tự làm agent có trạng thái        |

Số của Mem0 (94,4 trên LongMemEval) và Supermemory (Recall@20 97% trên LongMemEval-S) dùng thước đo khác nhau, không so trực tiếp. Tác giả nói Dewee chưa có benchmark ngang hàng.

## Phần còn thiếu, theo tác giả

- Memory Facts mặc định ở chế độ `shadow`: ghi nhưng chưa dùng.
- Trích fact tự động phụ thuộc bộ trích graph.
- Chưa luôn suy ra được hạn hiệu lực.
- Chưa có hồ sơ người dùng luôn nạp sẵn.
- Chưa có benchmark công khai lặp lại được.

## Rút ra

Cửa sổ ngữ cảnh lớn là sức chứa, không phải trí nhớ. Một hệ nhớ cần trả lời: biết gì, từ đâu, còn đúng không, ai được xác nhận và dùng, có ích cho việc đang làm không. Đôi khi quyết định đúng là không nạp ký ức nào.

## Liên quan

- [Mem0](/Technology/AI/Tools/Memory/Mem0.md)
- [Claude Code Memory Analysis](/Technology/AI/Tools/Memory/Claude%20Code%20Memory%20Analysis.md)

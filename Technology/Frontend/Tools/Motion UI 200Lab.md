---
area: technology
domain: frontend
type: tool
title: motion-ui (200Lab)
description: "motion-ui (motion-ui.200lab.io) là thư viện thông số chuyển động giao diện của 200Lab: thời lượng, đường cong và spring kèm nguồn, cho người và cho coding agent tra cứu."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - frontend
  - animation
  - design
  - coding-agents
resource: https://motion-ui.200lab.io/
---

# motion-ui (200Lab)

[motion-ui.200lab.io](https://motion-ui.200lab.io/) của 200Lab gom thông số chuyển động giao diện mà agent hay làm sai khi chỉ được bảo "làm cho mượt". Ngày 28/12/2026 trang chủ ghi 726 bản ghi từ 125 nguồn (528 pattern, 41 nguyên tắc, 11 quy tắc trợ năng). Mới đọc trang chủ, một trang pattern và sitemap, chưa dùng MCP.

## Mỗi bản ghi có gì

- Một câu quy tắc, khi nào dùng và khi nào tránh, cách xử lý reduced motion.
- Bảng thuộc tính: từ đâu đến đâu, thời lượng, độ trễ, easing hoặc spring.
- Mỗi giá trị ghi độ tin cậy và nguồn:

| Nhãn          | Nghĩa                                            |
| ------------- | ------------------------------------------------ |
| `verified`    | Đọc từ chuẩn, đặc tả hoặc tài liệu của hãng      |
| `derived`     | Tính từ công thức, như độ vọt lố từ độ giảm chấn |
| `observed`    | Đo trong mã nguồn của thư viện đang phát hành    |
| `recommended` | Mặc định do biên tập chọn khi không có nguồn gốc |

- Mã sinh ra từ thông số (Tailwind CSS và các stack khác) và nút mở sẵn prompt trong Codex, Claude Code, ChatGPT hoặc Claude.

## Cho coding agent đọc

Thêm `.md` vào địa chỉ pattern để lấy bản Markdown, ví dụ [sheet-enter-shadcn.md](https://motion-ui.200lab.io/patterns/sheet-enter-shadcn.md). Ngoài ra có MCP server của 200Lab:

```bash
claude mcp add --transport http 200lab-ai-tutor https://mcp.200lab.io/mcp/learner
```

MCP này cần đăng nhập tài khoản 200Lab.

## Giấy phép

Trang ghi "Sources keep their own licences": mỗi giá trị theo giấy phép của nguồn (ví dụ shadcn/ui là MIT). Lúc kiểm tra không thấy trang điều khoản (`/terms` trả 404), nên chưa rõ được dùng lại cả bộ dữ liệu đến đâu.

## Lưu ý khi áp dụng

Thông số chép từ thư viện phản ánh cách thư viện đó làm, chưa chắc hợp sản phẩm của mình. Ví dụ sheet của shadcn/ui vào trong 500 ms, chính bản ghi cũng nói là chậm với sheet nhỏ mở thường xuyên.

## Xem thêm

- [Motion Animation Libraries](Technology/Frontend/Tools/Motion%20Animation%20Libraries.md)
- [Motion UI Component Libraries](Technology/Frontend/Tools/Motion%20UI%20Component%20Libraries.md)

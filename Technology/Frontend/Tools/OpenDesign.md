---
area: technology
domain: frontend
type: tool
title: OpenDesign
description: OpenDesign (nexu-io/open-design, Apache-2.0) là không gian làm thiết kế bằng agent AI, gồm app desktop hoặc bản cloud, kèm skill, plugin, mẫu, design system và MCP server.
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - frontend
  - design
  - agents
  - mcp
resource: https://github.com/nexu-io/open-design
---

# OpenDesign

[OpenDesign](https://github.com/nexu-io/open-design) ([open-design.ai](https://open-design.ai/)) biến coding agent (Claude Code, Codex, Cursor, OpenCode và nhiều agent khác) thành công cụ thiết kế: đưa yêu cầu, agent dựng prototype, dashboard, slide, ảnh hoặc video theo một design system. Giấy phép Apache-2.0. Ngày 28/12/2026: khoảng 114 nghìn sao, bản ổn định mới nhất 0.27.4 (09/12/2026), bản 1.0 đang ở beta. Mới đọc README, kho mã và GitHub API, chưa chạy app.

## Gồm những gì

| Phần             | Vai trò                                                         |
| ---------------- | --------------------------------------------------------------- |
| Skill            | Cách làm việc dạy cho agent                                     |
| Mẫu thiết kế     | Khung sẵn để dựng ra sản phẩm                                   |
| Design system    | Màu, chữ, component của một phong cách, mô tả trong `DESIGN.md` |
| Plugin           | Luồng việc chạy được                                            |
| App và lệnh `od` | Giao diện, tiến trình nền và MCP server                         |

Skill, mẫu và design system là thư mục thường nên lấy dùng riêng được. MCP cần app đang cài hoặc chạy từ mã nguồn.

## Cài

- macOS và Windows có app desktop. Linux chưa có bản dựng sẵn, chạy từ mã nguồn hoặc Docker (giao diện web).
- Nối vào agent bằng `od mcp install <tên-agent>`. Trên macOS, lệnh `od` dễ trùng với `/usr/bin/od` của hệ thống; dùng đoạn cấu hình trong **Settings → MCP server** của app.

## Lưu ý

- Dữ liệu dự án có thể giữ trên máy, nhưng yêu cầu gửi tới mô hình cloud hoặc OpenDesign Cloud thì đi tới dịch vụ đó.
- Theo README, số liệu sản phẩm chỉ gửi khi đồng ý, còn dữ liệu an toàn và độ ổn định đã lọc thì luôn gửi.
- Một số design system mô phỏng phong cách của thương hiệu có thật; đừng dùng để làm sản phẩm trông như của hãng đó.
- Bản cloud và một số mô hình là trả phí.

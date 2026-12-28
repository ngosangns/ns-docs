---
area: technology
domain: frontend
type: tool
title: Tahoe UI
description: "Tahoe UI (bravohenry/tahoeui, MIT) là bộ component React 19 và Tailwind CSS 4 cài bằng CLI vào mã nguồn của bạn, để cả người và agent cùng điều khiển một giao diện."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - frontend
  - react
  - components
  - agents
resource: https://github.com/bravohenry/tahoeui
---

# Tahoe UI

[Tahoe UI](https://github.com/bravohenry/tahoeui) ([tài liệu](https://www.z1han.com/tahoeui), [demo](https://www.z1han.com/tahoeui/board)) là bộ component React mà người dùng và agent cùng thao tác: agent đổi biểu đồ hay bộ lọc, người dùng sửa tiếp trên chính các nút đó.

Đọc README và GitHub API ngày 28/12/2026, **không cài, không chạy**. Repo mới tạo ngày 26/12/2026.

- **Cần:** React 19, Tailwind CSS 4, Node.js 20.11 trở lên.
- **Cài:** `npx tahoeui init`, rồi `npx tahoeui add <tên>`. Mã component được chép vào dự án để sửa.
- **Số component:** 26.
- **Cho agent:** UI SDK để agent điều khiển đúng các nút người dùng thấy, AI SDK để nối tin nhắn và tool call với model. Chỉ cài component thì chưa nối model nào.
- **Giấy phép:** MIT, có ghi công phần của bên thứ ba trong `NOTICE.md`.

Demo dùng dữ liệu mẫu và câu trả lời viết sẵn; mẫu dashboard chưa cài về được.

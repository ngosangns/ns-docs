---
area: technology
domain: coding-agents
type: tool
title: Context Mode
description: "Context Mode (mksglu/context-mode, Elastic License 2.0) là plugin local cho 11 coding agent, giữ output lớn của tool khỏi context window bằng sandbox, SQLite FTS5 và 9 MCP tool; kiểm tra ngày 29/12/2026."
timestamp: "2026-12-29T00:00:00.000Z"
tags:
  - technology
  - coding-agents
  - agents
  - context-window
  - mcp
  - plugin
resource: https://github.com/mksglu/context-mode
---

# Context Mode

[Context Mode](https://github.com/mksglu/context-mode) ([contextmode.ai](https://contextmode.ai/engine)) là plugin miễn phí, chạy local cho 11 coding agent: Claude Code, Codex, Gemini CLI, Qwen Code, Pi, OMP, OpenCode, Copilot CLI, Kiro, VS Code (Copilot) và ZCode. Plugin giữ output lớn của tool (đọc file, log, trang web, kết quả lệnh) khỏi context window: hook chặn các lệnh đọc/fetch lớn và chuyển sang sandbox local, toàn bộ output nằm trong SQLite của từng project tại `~/.context-mode/context.db`, còn agent chỉ nhận phần nó hỏi hoặc kết quả script in ra.

Kiểm tra ngày 29/12/2026 bằng GitHub API (`gh api`), README, `package.json`, `CONTRIBUTING.md`, `LICENSE` và npm registry; chưa cài hay chạy plugin. Các số tiết kiệm byte là benchmark của tác giả, chưa đo lại.

| Mục       | Thông tin                                                                                                                                                                                                                                                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Giấy phép | Elastic License 2.0 (ELv2), giấy phép source-available, không phải OSI. `package.json` ghi `Elastic-2.0`, npm ghi `Elastic-2.0`, GitHub API báo `Other` (`NOASSERTION`). Miễn phí dùng tại nhà và nơi làm việc, nhưng cấm cung cấp lại thành dịch vụ hosted/managed, cấm vượt qua chức năng license key và cấm xoá thông báo bản quyền/giấy phép. |
| Ngôn ngữ  | GitHub xếp **JavaScript** (12,1 MB) rồi TypeScript (1,8 MB); mã nguồn chính là TypeScript (139 file `.ts`), build ra `.mjs`. Cần Node >= 24.15.0.                                                                                                                                                                                                 |
| Quy mô    | 45.097 sao, 2.966 fork, 53 issue mở (29/12/2026); repo tạo 23/02/2026.                                                                                                                                                                                                                                                                            |
| Bảo trì   | Active, chưa lưu trữ: commit gần nhất 29/12/2026; release v2.2.25 ngày 25/12/2026, trùng version trên npm và `package.json`.                                                                                                                                                                                                                      |
| Đóng góp  | `CONTRIBUTING.md` ghi repo chỉ nhận issue, không nhận pull request; người dùng nhờ agent report kèm `/ctx-doctor`.                                                                                                                                                                                                                                |

## Cách hoạt động

- **Hook và MCP.** Mỗi agent cài plugin theo cách riêng (marketplace, extension hoặc `npm i -g context-mode` rồi `context-mode setup`). Hook `PreToolUse` chặn `Read` toàn bộ file lớn hơn 16.384 B, `WebFetch`, `curl`/`wget`, lệnh build hoặc shell dump một file, rồi chỉ đúng lệnh `ctx_*` cần gọi. `PostToolUse` thay output lớn hơn 4.096 B bằng các đoạn khớp và một dòng gợi ý `ctx_search`.
- **Sandbox và Code Mode.** `ctx_execute` chạy script hoặc lệnh trong thư mục tạm với timeout mặc định/tối đa 600.000 ms; chỉ những gì script in ra (tối đa `OUTPUT_CAP`, mặc định 16.384 B) vào context. Agent viết script xử lý dữ liệu thay vì đọc toàn bộ dữ liệu.
- **Chỉ mục.** Output được chia chunk tối đa 4.096 B, lưu vào SQLite (Node `node:sqlite`, chế độ WAL) với hai bảng FTS5: Porter cho từ và trigram cho đường dẫn/tên. `ctx_search` xếp hạng BM25 rồi gộp bằng Reciprocal Rank Fusion.
- **Sau compaction.** Snapshot trạng thái tối đa 2.048 B; `ctx_resume` đọc lại snapshot hoặc một dòng cũ theo `seq`; journal ghi prompt, edit, lệnh và lỗi để tìm lại bằng BM25.
- **9 MCP tool:** `ctx_execute`, `ctx_batch`, `ctx_index`, `ctx_search`, `ctx_resume`, `ctx_stats`, `ctx_doctor`, `ctx_upgrade`, `ctx_purge`. Lệnh trong agent gồm `/ctx-stats`, `/ctx-doctor`, `/ctx-upgrade`.

## Benchmark của tác giả

- Trên 36 dòng benchmark có output thô từ 10 KB trở lên, median 99,4% byte output được giữ khỏi context; một phiên debug đầy đủ giảm 281.261 B còn 3.266 B (98,8%), một transcript 442.893 B sau compaction còn khối `ctx_resume` 2.019 B. Bench chạy trên 2.0.0-next.23 ngày 01/11/2026, macOS arm64, median 5 lần.
- Hook mất 7,5–12,3 ms mỗi lần; `ctx_search` 20 truy vấn trên 8 file có median 1,62 ms; `ctx_index` khoảng 150 ms mỗi MB.
- README ghi 45K sao và 1,4 triệu lượt tải npm (đọc 29/12/2026); sao khớp GitHub API, lượt tải npm chưa kiểm lại.

## Lưu ý

- **"Sandbox" không phải cách ly hệ điều hành.** README nói rõ code trong `ctx_execute` chạy trên máy với quyền user, thấy file, mạng và biến môi trường (trừ biến preload); "sandbox" ở đây nghĩa là output nằm ngoài context. Nên giữ permission prompt của agent. Quy tắc Bash deny/ask của Claude Code khớp trên văn bản code agent gửi, nên lệnh được ghép chuỗi lúc chạy có thể lọt khỏi khớp tĩnh; hệ điều hành mới là lớp quyết định quyền đọc file.
- **Dữ liệu và mạng.** README nói zero telemetry, dữ liệu ở `~/.context-mode`, xoá bằng `ctx_purge`; plugin chỉ gọi mạng khi agent yêu cầu fetch URL cho `ctx_index`, khi chạy `context-mode doctor` để kiểm tra bản npm mới, và khi cài/nâng cấp hoặc gửi issue. Chưa kiểm toán mạng độc lập.
- **Plugin và Gateway là hai thứ khác nhau.** Plugin local miễn phí là đủ cho một project trên một máy. Context Mode Gateway là dịch vụ hosted trả phí riêng: request đi qua server của họ, có Recall/Memory/Search xuyên session và agent. Đọc trang privacy trước khi bật Gateway.
- **Giấy phép.** ELv2 là source-available chứ không phải mã nguồn mở theo OSI: dùng nội bộ thì miễn phí, nhưng không được dựng thành dịch vụ hosted/managed bán cho người khác. Repo mới từ 02/2026 nhưng phát triển rất nhanh, nhiều issue mở.

> **See also:** [AI Coding Productivity Tools](/Technology/AI/Tools/Agents/AI%20Coding%20Productivity%20Tools) · [Coding Agents](/Technology/AI/Tools/Agents/Coding%20Agents) · [Agents Overview](/Technology/AI/Tools/Agents/Agents%20Overview)

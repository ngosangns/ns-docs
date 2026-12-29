---
area: technology
domain: agent-infrastructure
type: tool
title: OpenMausBot
description: "OpenMausBot (milind-soni/OpenMausBot, Apache-2.0 trừ thư mục enterprise) là app chat desktop và server local-first chạy đội bot agent trên Claude/Codex CLI hoặc Grok Build; kiểm tra lại 30/12/2026: 33.547 sao, release v0.1.227, npm 0.1.225."
timestamp: "2026-12-30T00:00:00.000Z"
tags:
  - technology
  - agent-infrastructure
  - agents
  - desktop
  - open-source
resource: https://github.com/milind-soni/OpenMausBot
---

# OpenMausBot

[OpenMausBot](https://github.com/milind-soni/OpenMausBot) (còn gọi MausBot, trước là OpenGrokBot) là app chat dạng desktop và server để chạy một đội bot AI agent. README nói dự án lấy cảm hứng từ Grok Bot và không liên kết với xAI, Meta, OpenAI hay Manus. Mỗi bot trong sidebar là một agent thật, dùng `claude` hoặc `codex` CLI cài sẵn trên máy (hoặc Grok Build đi kèm app), có model, bộ nhớ luồng chat, máy tính riêng và ứng dụng kết nối riêng.

Kiểm tra lại ngày 30/12/2026 qua README, GitHub API, release, `package.json` trên `main`, npm registry và trang chủ; chưa cài, chưa tải app hay chạy agent.

| Mục         | Thông tin                                                                                                                                                                                                                                                                                            |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Giấy phép   | Apache-2.0, trừ thư mục `enterprise/` là mã nguồn công khai theo giấy phép riêng, dùng thử miễn phí nhưng dùng thương mại cần license key; xoá thư mục đó thì phần còn lại là bản mã nguồn mở. Thành phần Cua Driver đóng gói kèm và avatar engine giữ giấy phép riêng (MIT, SIL OFL 1.1, MPL-2.0…). |
| Hoạt động   | GitHub 30/12/2026: 33.547 sao, 4.873 fork, 457 issue mở; repo tạo 11/08/2026, push gần nhất 29/12/2026, ngôn ngữ TypeScript. Release mới nhất `v0.1.227` ngày 29/12/2026; `package.json` trên `main` và release cùng 0.1.227; npm `openmausbot` mới nhất 0.1.225 (29/12/2026).                       |
| Nền tảng    | Desktop: macOS Apple silicon và Intel (dmg ký số, notarized), Windows x64 (installer chưa ký số), Ubuntu 24.04 x64 (`.deb`, AppImage beta), Fedora x64 (`.rpm`, cộng đồng). Yêu cầu Node 24+ nếu chạy từ nguồn hoặc npm.                                                                             |
| Quy mô repo | Cấu trúc Electron + React cho app, harness server Node ở `server/`, driver agent ở `server/drivers/`, tài liệu trong `docs/`, thư mục `enterprise/` riêng.                                                                                                                                           |

## Dùng thế nào

- **Desktop:** tải bản ở trang [Releases](https://github.com/milind-soni/OpenMausBot/releases/latest). Harness server được nhúng sẵn trong app nên không cần chạy server riêng.
- **CLI/server:** `npm install -g openmausbot` rồi `openmausbot`, hoặc `npx openmausbot`; có `openmausbot chat` để chat trong terminal, `openmausbot serve` để chạy trên server/VPS, và chế độ headless `openmausbot team apply` / `openmausbot run` cho script và CI (xuất JSON). Cũng có MCP server stdio và TypeScript SDK nhúng vào ứng dụng khác.
- **Máy tính cho bot:** mỗi bot có thể dùng desktop Linux trên cloud qua Boat (trả phí sau thời gian dùng thử), Local VM cô lập, hoặc chính máy đang chạy nếu nền tảng được xác nhận an toàn. Host control: macOS và Windows x64 hỗ trợ; Ubuntu 24.04 Xorg là beta, phải tự bật; Ubuntu Wayland bị tắt.
- **Kết nối và mở rộng:** hơn 500 app qua Composio (Gmail, Slack, GitHub, Notion, Linear…); channels, nhập team từ file Markdown, chia sẻ bộ bot, triggers (lịch chạy 5–1.440 phút và webhook), voice (ElevenLabs, Fish Audio, xAI, giọng macOS, Chatterbox local). Một harness server ở `127.0.0.1` (README vẽ cổng 8799) sở hữu tiến trình agent; transcript, key và sự kiện nằm trong `~/.openmausbot`.

## Lưu ý

- **Trạng thái:** README tự ghi "early but real"; kết nối mobile/hosted vẫn đang làm, webhook hiện là receiver local (`127.0.0.1:8800` hoặc cổng theo `OMB_PORT`) nên app phải đang chạy và cần proxy/relay nếu muốn nhận từ Internet.
- **Khoá và quyền riêng tư:** bản CLI/server lưu API key dạng plaintext, không mã hoá, trong `config.json` với quyền `0600` trên Unix. Bản desktop mã hoá key nhà cung cấp/dịch vụ bằng hệ điều hành, nhưng `config.json` vẫn chứa plaintext key OpenCode, key theo engine và header MCP. Mục Privacy mặc định "Off the grid" đang tắt; hai công tắc gửi dữ liệu dùng và check-in hằng ngày bật mặc định, có thể tắt bằng công tắc hoặc biến `OMB_TELEMETRY=0` / `DO_NOT_TRACK=1` và `OMB_DAILY_CHECKIN=0`. Chưa kiểm chứng lưu lượng mạng.
- **Địa chỉ trang chủ:** API GitHub ghi homepage `https://www.mausbot.com/`; README vẫn dẫn `openmausbot.com`, địa chỉ này trả redirect 308 sang `mausbot.com`, còn `package.json` ghi homepage là URL repo GitHub. Chưa mở được trang đích để đối chiếu nội dung.
- **Chưa cài chạy:** chưa tải installer, chưa kiểm chứng chữ ký/notarization, chưa chạy agent hay cloud computer; Windows installer chưa ký số theo README.

> **See also:** [Agent Infrastructure And Platforms](/Technology/AI/Tools/Agents/Agent%20Infrastructure%20And%20Platforms) · [DeskDive](/Technology/AI/Tools/Agents/DeskDive) · [Awesome Skydive Alternatives](/Technology/AI/Tools/Agents/Awesome%20Skydive%20Alternatives)

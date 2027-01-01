---
area: technology
domain: programming-languages
type: tool
title: LaraDumps App
description: "LaraDumps App (laradumps/app, MIT) là ứng dụng desktop Electron nhận dump, log và request từ gói PHP LaraDumps qua cổng 9191 trên 127.0.0.1, hiển thị ngoài trình duyệt và terminal. Bản ổn định 4.21.0 ngày 07/12/2026; bản 5.0.0 RC 2 ngày 29/12/2026."
timestamp: "2027-01-02T00:00:00.000Z"
tags:
  - technology
  - programming-languages
  - php
  - laravel
  - debugging
  - electron
  - mcp
resource: https://github.com/laradumps/app
---

# LaraDumps App

[LaraDumps App](https://github.com/laradumps/app) là phần giao diện của LaraDumps: một ứng dụng desktop để xem kết quả `dump()`, `dd()` và các loại debug khác của PHP/Laravel. Gói PHP nằm ở repo `laradumps/laradumps`, không đọc trong note này. Tài liệu ở [laradumps.dev](https://laradumps.dev).

Ngày 02/01/2027: repo tạo ngày 17/06/2022, 269 sao, mã chủ yếu TypeScript, giấy phép MIT (bản quyền 2025 Luan Freitas). Bản ổn định mới nhất 4.21.0 ngày 07/12/2026. `package.json` đang ở `5.0.0-beta.rc.2`, một bản pre-release ngày 29/12/2026. Commit cuối ngày 31/12/2026.

Đã đọc README, `package.json`, `LICENSE`, workflow build, `src/main/http-server.ts`, `src/main/main.ts`, `src/shared/server-ports.ts`, `src/mcp-server/index.ts` và cấu trúc `src/`. **Chưa cài, chưa build, chưa chạy app**.

## Cách hoạt động

- Ứng dụng mở một HTTP server (Express 5) trên `127.0.0.1`, cổng mặc định `9191`. Có thể dùng tối đa 10 cổng, chọn trong Settings → Integrations hoặc đặt `app.port` trong `laradumps.yaml` của dự án (`src/shared/server-ports.ts`).
- Các endpoint đọc được từ mã: `POST /v5/ingest` và `POST /api/dumps` nhận dump; `GET /v5/locks/:id` trả trạng thái khoá tạm dừng; `/api/mcp` là một MCP server chỉ nhận kết nối từ máy cục bộ.
- Khi cửa sổ chưa sẵn sàng, dump được giữ trong bộ đệm tối đa 500 mục, rồi gửi vào giao diện khi cửa sổ mở.
- Process chính là Electron (`src/main`), giao diện là Vue 3 (`src/renderer`), một phần giao diện theo dõi request (Ajax, Inertia, Livewire) nằm trong `src/lens`.
- Một instance duy nhất sở hữu các cổng dump và liên kết `laradumps://`; lần mở thứ hai chuyển liên kết cho instance đầu rồi thoát.

## Tính năng (theo README)

- Ngoài `dump()` và `dd()`: kiểm tra JSON, tìm chuỗi con, đo thời gian chạy, xem `phpinfo()`.
- Debug Livewire và Volt; xem Eloquent model, Collection, Stringable.
- Tích hợp Pest để hỗ trợ viết test.
- Theo dõi SQL và truy vấn chậm, log, exception, mail, job, gate, lệnh Artisan, lệnh theo lịch, cache.

## Stack

- Electron (`electron` 45, `electron-builder` 26, `electron-updater` 6) cho Windows, macOS và Linux.
- Vue 3.5, Vite 8, Pinia, vue-i18n, Tailwind 4 và daisyUI.
- Express 5 cho HTTP, `@modelcontextprotocol/sdk` cho MCP, `zod` để kiểm tra dữ liệu, `ssh2` trong dependency.
- Test bằng `node --test` với TypeScript strip-types, file test nằm cạnh mã (ví dụ `src/shared/*.test.ts`).
- Workflow build chạy trên GitHub Actions.

## Dùng khi nào

- Dev Laravel muốn xem dump và truy vấn trong cửa sổ riêng, không làm gián đoạn trang web hay terminal.
- Dùng MCP để agent AI đọc các bản ghi của request cục bộ (theo mô tả `INSTRUCTIONS` trong `src/mcp-server`).
- Ứng dụng phải đang chạy để nhận dump. Không có bản ghi lưu trữ lâu dài trong note này.

## Giấy phép

MIT, bản quyền 2025 Luan Freitas. Logo theo README là của một người đóng góp khác.

## Chưa kiểm chứng

- Chưa build, chưa chạy ứng dụng, chưa thử gửi dump từ một project Laravel thật.
- Chưa đọc gói PHP `laradumps/laradumps` để xác nhận định dạng gửi đi và phiên bản tương thích.
- Chưa đọc hết `src/mcp-server/tools` và `src/main/server-auth`, nên không nói gì về cơ chế xác thực và danh sách tool MCP.
- Số sao và ngày commit là tại thời điểm đọc.

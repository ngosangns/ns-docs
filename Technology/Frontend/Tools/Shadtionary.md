---
area: technology
domain: frontend
type: tool
title: Shadtionary
description: "Shadtionary (shadtionary.com, alibey-10/shadtionary) là từ điển hình ảnh cho web UI: tra tên component, style và chuyển cảnh rồi chép prompt cho agent; repo công khai nhưng không có file giấy phép; kiểm tra 30/12/2026."
timestamp: "2026-12-30T00:00:00.000Z"
tags:
  - technology
  - frontend
  - ui
  - shadcn
  - design
resource: https://github.com/alibey-10/shadtionary
---

# Shadtionary

[Shadtionary](https://shadtionary.com) ([kho mã](https://github.com/alibey-10/shadtionary), tác giả [@alibey_10](https://x.com/alibey_10)) là "từ điển hình ảnh cho web UI": nhìn thấy một thứ trên trang, biết nó và các phần của nó tên gì, rồi nhờ lập trình viên hoặc agent AI làm đúng thứ đó. Đây là công cụ tra tên và viết yêu cầu, không phải thư viện component để cài.

Kiểm tra ngày 30/12/2026 qua README, `CONTEXT.md`, mã nguồn và GitHub API, `shadtionary.com` và `sitemap.xml`; chưa chạy dự án, chưa thử AI search.

## Có gì

- **237 component và block**, vẽ trên 29 trang trong bốn nhóm: E-commerce, Marketing, App UI, Charts. Mỗi mục có trang `/content/<slug>` gồm định nghĩa, tên gọi khác, bảng các phần, khi nào dùng.
- **18 trang so sánh** các thứ dễ nhầm (drawer và sheet; tooltip, popover và hover card).
- **97 style hình ảnh** (`/styles`), mỗi cái có prompt cho trang web và cho video.
- **26 kiểu chuyển cảnh** (`/transitions`), xem chậm, kéo tay và chép prompt.

## Dùng thế nào

- Mở [shadtionary.com](https://shadtionary.com), nhấn `/` và mô tả thứ đang thấy (ví dụ "box that pops up" ra Dialog); tên khác như "modal" cũng tìm được.
- Bấm vào một phần trên trang mẫu để phóng to và xem tên từng phần, rồi dùng nút chép prompt và dán vào công cụ AI. Prompt gồm định nghĩa, các phần, hành vi và yêu cầu trợ năng.
- Nút "See … examples" dẫn sang [Shoogle](https://shoogle.dev) để xem bản component thật.
- **Chạy tại chỗ:** cần [Bun](https://bun.sh): `bun install` rồi `bun run dev`. Search chạy được không cần cấu hình; muốn bật AI search thì thêm `OPENROUTER_API_KEY` vào `.env` (README khuyên đặt hạn mức chi tiêu theo ngày).

## Giấy phép và lưu ý

- **Không có giấy phép:** repo không có file `LICENSE`, GitHub API trả `license: null`. Đọc và dùng site thì được, nhưng không nên chép mã, bài viết hay hình vẽ của nó vào dự án khi tác giả chưa cấp phép.
- **Không có registry:** `/r/registry.json`, `/registry.json` và `/llms.txt` đều trả 404, nên không cài bằng shadcn CLI được.
- **Dữ liệu gửi đi:** trang chủ nạp script Ahrefs Analytics. Khi bật AI search, mô tả bạn gõ có thể được gửi tới OpenRouter.
- **Hoạt động:** repo tạo 18/07/2026, push gần nhất 30/12/2026, 89 sao, 7 fork, chưa có release.

## Trong catalog

Nguồn `shadtionary` trong [frontend-sources-mcp](https://github.com/ngosangns/frontend-sources-mcp) là record trang (nhóm inspiration), không liệt kê từng mục vì site không phát hành component.

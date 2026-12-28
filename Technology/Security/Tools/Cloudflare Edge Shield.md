---
area: technology
domain: security
type: tool
title: Cloudflare Edge Shield
description: Cloudflare Edge Shield (pluginmd/cloudflare-edge-shield, MIT) là bộ phòng thủ chống thu thập dữ liệu và giả mạo bot ở biên cho Cloudflare Workers, kết hợp Durable Objects, honeypot và Turnstile/PoW.
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - security
  - cloudflare
  - workers
  - bot-detection
  - edge-security
resource: https://github.com/pluginmd/cloudflare-edge-shield
---

# Cloudflare Edge Shield

[Cloudflare Edge Shield](https://github.com/pluginmd/cloudflare-edge-shield) là thư viện TypeScript chặn bot ở biên cho Cloudflare Workers. Tác giả dựng nó cho một site thư mục nội dung lớn (trang demo là [smedeals.com](https://smedeals.com)) sau khi traffic thu thập dữ liệu làm tăng chi phí Workers, D1/KV và băng thông. Kiểm tra ngày 28/12/2026 với README, README tiếng Việt, `LICENSE`, `package.json`, `wrangler.example.jsonc`, `.env.example`, `docs/ARCHITECTURE.md`, `docs/INTEGRATION.md`, GitHub API và tài liệu Cloudflare. Không cài, không chạy, không thử trang demo; mọi con số về chặn traffic hay tiết kiệm chi phí là của tác giả.

Repo MIT, viết bằng TypeScript, phát hành v1.0.0 cùng ngày 28/12/2026. Kho mới tạo cùng ngày, 13 sao, 7 commit, một người đóng góp.

## Cách hoạt động

Thư viện được gọi trong `fetch()` của Worker, trước framework hoặc origin, qua `createEdgeShield()` hoặc `enforceShield()`.

1. **Fast-path**: bỏ qua kiểm tra với localhost, asset tĩnh, manifest công khai (`/robots.txt`, `/sitemap*.xml`, `/llms.txt`, `/llms-full.txt`, `/agents.md`, `/openapi.json`, `/.well-known/*`), request có khóa bypass, bot đã được Cloudflare xác minh và trình xem trước link.
2. **Chặn cứng theo User-Agent**: trả `403` cho `curl`, `python-requests`, `Scrapy`, `node`, `undici`, trình duyệt headless (`Playwright`, `Puppeteer`, `HeadlessChrome`), các bot SEO/training (`Bytespider`, `CCBot`, `Diffbot`, `AhrefsBot`, `SemrushBot`, `MJ12bot`, `DotBot`, `DataForSeoBot`) và scanner (`sqlmap`, `nuclei`). Ai tự xưng Googlebot/GPTBot/ClaudeBot mà không có tín hiệu xác minh của Cloudflare cũng bị `403`.
3. **Phân loại mạng và chấm rủi ro**: dựa vào ASN, tổ chức, header proxy rò rỉ và dấu hiệu trình duyệt giả; có ngoại lệ cho Apple iCloud Private Relay.
4. **Bảo vệ Read API**: API JSON như `/api/directory` hay `/api/search` phải qua cùng-origin hoặc cookie hợp lệ, không có cache ở tầng CDN; dữ liệu được giữ trong RAM của isolate (tác giả nói trả `2–4ms`, `0` truy vấn DB).
5. **Honeypot im lặng**: đường dẫn `/r/*` bị cấm trong `robots.txt`; bot mù chạm vào nhận `404` và IP cùng subnet `/24` bị đánh dấu trong SQLite của Durable Object 26 giờ, các request sau phải qua `/__shield`.
6. **Bộ đếm và thử thách**: 64 Durable Object `ShieldCounter` (SQLite) chia theo FNV-1a, gom nhiều chỉ số vào một RPC mỗi request, giữ bộ đếm trong RAM DO, chỉ ghi SQLite khi có honeypot. `/__shield` dùng Turnstile khi có key, không thì tự sinh proof-of-work SHA-256; cookie HMAC-SHA256 gắn `IP + User-Agent + JTI` và một hạn mức theo lô. RPC có timeout fail-open `150ms`, fallback về bộ đếm RAM tại isolate.

Hạn mức mặc định trong README:

| Nhóm mạng     | HTML miễn phí/ngày | HTML/phút | Sau `/__shield`          | Read API/phút | Read API/ngày |
| ------------- | -----------------: | --------: | ------------------------ | ------------: | ------------: |
| `residential` |                200 |        45 | +150/lô, cứng 1.500/ngày |            60 |           300 |
| `datacenter`  |                 25 |        15 | +80/lô, cứng 400/ngày    |            10 |            30 |
| `proxy_farm`  | 0 (thử thách ngay) |         6 | +30/lô, cứng 150/ngày    |     0 (`403`) |     0 (`403`) |

Subnet `/24` IPv4 hoặc `/48` IPv6 có thêm trần 1.500 HTML/ngày và 1.000 Read API/ngày. Các mốc này chỉnh được trong `SHIELD_LIMITS`.

## Kiểm chứng với tài liệu Cloudflare

| Lời trong README                                                                                     | Tài liệu Cloudflare ngày 28/12/2026                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request.cf.verifiedBotCategory` có trên Free, Pro, Business và Enterprise, không cần Bot Management | [Bot Management variables](https://developers.cloudflare.com/bots/reference/bot-management-variables/) liệt kê biến này. [Request](https://developers.cloudflare.com/workers/runtime-apis/request/) chỉ ghi `botManagement` khi dùng Bot Management và không nêu rõ `verifiedBotCategory` thuộc gói nào. Chưa có bằng chứng biến này luôn có trên gói Free; nên tự kiểm tra trên zone Free trước khi dựa vào nó.                                                                                      |
| `0ms` cho fast-path và chặn bot giả                                                                  | Là cách nói marketing. Fast-path không gọi Durable Object hay ký HMAC, nhưng vẫn chạy code Worker và vẫn tính request; không có số đo độ trễ công khai.                                                                                                                                                                                                                                                                                                                                               |
| "CDN hits bypass Workers", nên không cache Read API ở CDN                                            | Trái với tài liệu hiện tại. Worker chạy trước cache Cloudflare; với [Workers Cache](https://developers.cloudflare.com/workers/cache/) hoặc cờ tương thích, cache mới được kiểm tra trước Worker. Request trúng cache vẫn tính phí và tính hạn mức, chỉ không tính CPU khi Worker không chạy ([Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/), [Workers và Cache Rules](https://developers.cloudflare.com/cache/interaction-cloudflare-products/workers-cache-rules/)). |
| Chạy được trên gói Free                                                                              | Các mảnh đều có bản Free: Workers, Durable Object SQLite và Turnstile. Nhưng hạn mức Free khá chặt, xem bảng dưới.                                                                                                                                                                                                                                                                                                                                                                                    |
| Giảm chi phí Cloudflare mạnh, chặn 80–90% traffic rác                                                | Tác giả báo cáo, chưa có bảng đo độc lập; không kiểm chứng.                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Danh mục bot xác minh `Search Engine Crawler`, `AI Search`, `AI Assistant`, `AI Crawler`, `AI Agent` | [Verified bots](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/) vẫn giữ các giá trị cũ để tương thích, nhưng từ 01/07/2026 dùng phân loại mới (Search, Agent, Training) và bot tìm kiếm mới mang nhãn Search. Nên ghi lại giá trị `verifiedBotCategory` thực tế nhận được.                                                                                                                                                                                                        |

## Giới hạn gói Free và rủi ro cần biết

- **Workers Free**: 100.000 request/ngày, 10ms CPU mỗi lần gọi, 128 MB bộ nhớ. Gói trả phí tối thiểu 5 USD/tháng, gồm 10 triệu request ([Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)).
- **Durable Objects Free**: chỉ hỗ trợ backend SQLite; 100.000 request/ngày, 13.000 GB-s/ngày, 5 triệu dòng đọc/ngày, 100.000 dòng ghi/ngày, 5 GB lưu trữ. Mỗi request được bảo vệ có gọi DO nên trần 100.000 request/ngày của DO có thể dễ cạn hơn trần Workers; vượt hạn mức thì object không khởi động được, code sẽ dựa vào fallback RAM và timeout fail-open ([DO limits](https://developers.cloudflare.com/durable-objects/platform/limits/), [DO pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/)). Một DO đơn có soft limit 1.000 request/giây; 64 shard chia tải nhưng chưa có phép đo shard nóng.
- **Turnstile Free**: miễn phí, tối đa 20 widget, 10 hostname mỗi widget, không giới hạn thử thách. Siteverify bắt buộc kiểm tra phía server, token hết hạn sau 300 giây và dùng một lần ([Turnstile plans](https://developers.cloudflare.com/turnstile/plans/), [Validate the token](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)).
- **Chặn nhầm người dùng thật**: ba bot AI thường dùng để tìm kiếm và trả lời được cho phép mặc định, kể cả `AI Crawler` (`GPTBot`, `ClaudeBot`, `Google-Extended`); muốn chặn training thì đặt `allowAiTrainingCrawlers: false` hoặc bỏ `AI Crawler` khỏi danh sách cho phép. Ngược lại, CLI, agent tự viết, `curl` và công cụ kiểm tra SEO như Ahrefs/Semrush bị chặn trừ khi gửi header `X-Edge-Shield-Bypass` hoặc sửa danh sách.
- **NAT dùng chung và IP động**: trần theo `/24` có thể chạm bởi văn phòng, quán cà phê, mạng di động CGNAT hoặc nhà cung cấp proxy dùng chung. Cookie gắn IP cũng khiến người dùng đổi IP hoặc User-Agent phải xác minh lại.
- **Bí mật và công tắc**: `SHIELD_BYPASS_KEY` là chìa khóa mở toàn bộ lớp chặn, phải giữ kín và xoay vòng; `SHIELD_DISABLED=1` tắt khẩn cấp. Thiếu key Turnstile thì chuyển sang proof-of-work, nhẹ hơn nhưng vẫn là một bước ma sát với người dùng thật.
- **Độ trưởng thành**: repo mới một ngày, một người đóng góp, chưa có kiểm toán bảo mật độc lập. Đọc `src/shield.ts`, test và tự thử trên zone staging trước khi đặt trước site thật.

## Khi nào nên dùng

- Site trên Cloudflare Workers bị bot thu thập dữ liệu hoặc quét API JSON, muốn giữ traffic tìm kiếm và bot AI hợp lệ mà không phải trả gói Bot Management Enterprise.
- Có người theo dõi log và sẵn sàng chỉnh danh sách chặn, hạn mức, chính sách AI bot cho phù hợp; không dùng như giải pháp bật-là-xong.

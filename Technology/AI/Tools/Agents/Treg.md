---
area: technology
domain: agent-infrastructure
type: tool
title: Treg
description: "treg (superdesigndev/treg, Apache-2.0 kèm Additional Terms) là catalog công cụ và proxy chèn credential cho agent AI: một token gọi 4.500+ tool API được niêm giá cùng key, CLI, skill của team; gói Free 350 lệnh/ngày, $1 credit, 0% markup; kiểm tra lại 30/12/2026."
timestamp: "2026-12-30T00:00:00.000Z"
tags:
  - technology
  - agent-infrastructure
  - agents
  - mcp
  - api
resource: https://treg.to/
---

# Treg

[treg](https://treg.to/) tự gọi là "OpenRouter cho tool của agent" — một base URL và một token để agent tìm 4.500+ tool theo việc cần làm, đọc giá, gọi tool và nhận kết quả. Repo: [superdesigndev/treg](https://github.com/superdesigndev/treg) của Superdesign Dev Pty Ltd. Kiểm tra lại ngày 30/12/2026 trên [/pricing](https://treg.to/pricing), README, `LICENSE`, `pyproject.toml`, `/llms.txt` và GitHub API; chưa cài CLI, chưa tạo tài khoản, chưa gọi endpoint hay dựng thử.

## Vì sao có

Các tool agent cần cho việc thật thường nằm sau gói đăng ký đắt (Semrush \$139/tháng, Moz \$99/tháng, Crunchbase \$99/tháng, Apollo \$59/chỗ), sau bước đăng ký, hoặc không có API công khai (chỉ mời, đối tác, phải qua duyệt app). treg giữ các tài khoản đó và tính từng phần xu của một lệnh gọi. Catalog nhóm theo việc endpoint làm: theo dõi từ khoá và thứ hạng, backlink, hiển thị trên AI, xu hướng, đăng mạng xã hội, làm giàu dữ liệu người/công ty, quảng cáo, scraping, ảnh/video/giọng nói, đo lường.

## Hai nửa, một token

- **Catalog** — endpoint được tuyển chọn do treg bán. Khi team không có key cho provider đó, treg phục vụ bằng route công khai miễn phí nếu có, nếu không thì bằng tài khoản của treg, trừ vào số dư trả trước của team.
- **Tool của bạn** — tài khoản API, kết nối OAuth của đồng đội, CLI nhà cung cấp (`stripe`, `gh`, `vercel`, …) hoặc `SKILL.md`. Credential ở trên server; agent của mọi thành viên gọi được. Key của team luôn thắng key của treg và các lệnh đó không bị tính tiền. Ngoại lệ: kết nối X tạo qua app X của treg bị tính theo lệnh vì X tính chủ app.

Từ vựng: **tool** là `base_url` upstream cộng một hay nhiều binding secret (một endpoint), hoặc CLI nhà cung cấp. **Skill/bundle** là recipe `SKILL.md` cùng secret và tool, đăng ký chung một lần.

Nguyên tắc thiết kế: proxy **chuyển tiếp, không xử lý nội dung** và **chèn auth ở server** — method, path, query và body đến provider nguyên vẹn, câu trả lời trả lại nguyên văn. Nhờ vậy qua được thay đổi API upstream và người gọi không giữ key.

## Cài và dùng

- **Assistant hosted** (ChatGPT, claude.ai, kể cả sandbox code): không cần cài. Thêm `https://treg.to/mcp/` làm custom connector rồi đồng ý OAuth, chọn team trả tiền. URL `/mcp/v2/` cũ giờ trỏ cùng server; cần nối lại ở `/mcp/` và kiểm tra team bằng `balance`. Tên tool `catalog_call_read` / `catalog_call_write` đã thay bằng `call` cùng tham số.
- **Coding agent local** (Claude Code, Cursor, Codex, OpenCode): installer đặt CLI và skill treg cho từng agent nó thấy; cũng có plugin Claude Code (`/plugin marketplace add superdesigndev/treg`, `/plugin install treg@treg`), marketplace MiniMax và `npx skills add superdesigndev/treg`.
- **Agent bị giới hạn mạng ra**: nếu `https://treg.to` bị chặn (proxy 403 khi CONNECT, lỗi DNS, timeout) thì đó là allowlist egress; cách trong tài liệu là dùng connector MCP, cài trên máy có mạng bình thường, hoặc nhờ admin mở host cổng 443.

```bash
curl -fsSL https://treg.to/install.sh | sh
curl -fsSL https://treg.to/install.sh | sh -s -- --token <token>   # không cần trình duyệt
treg login          # GitHub, Google hoặc mã gửi email; --email để nhận mã
treg                 # tài khoản, team, số dư, tool riêng, lệnh tiếp theo
treg scan           # xem trước không ghi: key, skill, CLI mà upload sẽ đăng ký
treg upload         # đăng ký những mục đã duyệt (mã hoá phía server, idempotent)
```

`install.sh` chỉ cài skill `treg` và liệt kê các skill khác: `web-access`, `lead-signals`, `recruit`, `make-ugc`, cùng hai skill opt-in `jev-memory`, `rea-growth`. Entry point cho agent là `/llms.txt`; hướng dẫn vận hành là `/skill.md`.

## Vòng lặp: tìm, đọc, gọi

```bash
treg catalog search "backlinks for a domain"   # tool làm được việc, kèm giá
treg catalog get <id>                          # tham số, giá, độ tin cậy, dòng gọi sẵn
treg call <id> --query key=value               # hoặc --data '{...}' cho body JSON
treg balance                                   # lệnh đó tốn bao nhiêu
```

| Mặt              | Cách gọi                                                                                                                                                                                                                                                                          |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CLI              | `treg call <id> --query k=v` · tool riêng `treg call stripe v1/balance` · `treg run gh -- pr list`                                                                                                                                                                                |
| HTTP proxy       | `GET https://treg.to/call/<id>?k=v` với `X-Treg-Token`; tool riêng `https://treg.to/call/<tool-name>/<path>` hoặc URL upstream sau `/call/`, ví dụ `https://treg.to/call/https://api.stripe.com/v1/charges`; đổi base URL client sang `https://treg.to/call/<provider>` cũng chạy |
| MCP              | `https://treg.to/mcp/` (bearer hoặc OAuth)                                                                                                                                                                                                                                        |
| Claude connector | `https://treg.to/mcp/` là URL hiện hành; `/mcp/v2/` cũ dùng chung server                                                                                                                                                                                                          |

Một token team (agent token hoặc API key dashboard) mang team của nó; với token đăng nhập cá nhân thì gửi thêm `X-Treg-Org: <team-slug>`.

**Thang credential** cho một lệnh trong catalog, theo thứ tự: (1) tool riêng của team đã đăng ký cho provider đó, (2) secret của team chèn qua virtual tool, (3) route công khai đã xác minh không cần key provider — miễn phí, (4) key của treg, trừ vào số dư trả trước. Giá ẩn danh giả định người gọi không gửi header credential provider; key người gọi gửi lên dùng credit của key đó. Endpoint không có giá công bố sẽ bị từ chối, không phục vụ miễn phí.

**Kiểm soát chi phí và lỗi.** `X-Treg-Cost-Micro` (hoặc `cost_usd` qua MCP) báo lệnh tốn bao nhiêu; `X-Treg-Route-Max-Cost` chặn trên một lệnh. Hết số dư là HTTP 402 `insufficient_balance` kèm `balance_micro`, `estimated_cost_micro`, `topup_url`. 4xx khác 429 là lỗi request — sửa rồi gọi lại, đừng đổi provider; sau 429 hoặc 5xx mới đổi provider và nói rõ provider nào. `treg catalog get` so sánh 10 provider rẻ và ổn định nhất cho một việc; các tool dạng `treg.<capability>` (ví dụ `treg.web.search`, `treg.web.extract`) tự chọn và failover provider.

**Không có tài khoản?** Nếu operator bật thanh toán cho agent, ví stablecoin trả từng lệnh qua HTTP bằng MPP (Tempo) hoặc x402 (Base): `/call/<id>` không có token trả 402 kèm thử thách thanh toán, client như pympp hoặc mppx trả rồi gửi lại; phần chưa dùng giữ làm credit chứ không hoàn tiền (README; chưa thử).

## Giá — kiểm tra 30/12/2026

| Gói           | Chi tiết                                                                                                                                                                                                                                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Free          | Miễn phí mãi mãi, không cần thẻ: chỉ endpoint API miễn phí; tối đa 350 lệnh miễn phí/ngày, 50 lệnh/giờ; kết nối tài khoản của mình miễn phí (Search Console, Analytics, Google Ads, Meta Ads, LinkedIn, …); **\$1 credit** lúc đăng ký để thử tool trả phí; key/tool riêng không bị tính; mời cả team; giá hiện trước mỗi lệnh. |
| Pay-as-you-go | **0% markup**, tính theo giá của từng provider từ số dư trả trước; toàn bộ catalog 4.500+ tool, không giới hạn/ngày; ngân sách và chặn chi theo khách, agent, thành viên hoặc lệnh; thống kê theo tag để billing lại; auto top-up tuỳ chọn; không phí ghế, không tối thiểu tháng.                                               |
| Enterprise    | Báo giá riêng: giá provider cộng phí nền tảng tháng; giới hạn phục vụ cao hơn theo thoả thuận; hard budget chặn trước mỗi lệnh; SSO và Directory Sync; hoá đơn tháng; liên hệ riêng và SLA.                                                                                                                                     |

Từng endpoint có giá riêng trong catalog: gọi thô là một khoản tính, còn một dòng kết quả thường cần nhiều lệnh và bộ lọc trượt; tool tính theo lần thành công thì trượt tính \$0, còn tính theo lệnh thì vẫn tính. Các ví dụ giá ghi ngày 02/11/2026 (Douyin từ \$0,001/lần thành công, người & liên hệ từ \$0,00038/kết quả, …) chưa kiểm lại.

## Team

Mọi thứ thuộc một org: token là membership `(user, org)`, secret, tool, skill thuộc org đang chọn. Vai trò: owner / admin / member / viewer. Một tài khoản sở hữu tối đa 10 team; là thành viên team khác không tính. Quyền tool theo thành viên do admin đặt (`treg org access <member> --tools a,b`). Owner bật SSO doanh nghiệp và Directory Sync qua WorkOS; nhân viên bị vô hiệu hoá mất quyền vào team.

## Tự host và kiến trúc

Dịch vụ hosted chạy trên Render; ai cũng tự host được. Server Python/FastAPI, SQLite khi dev, Postgres khi production, secret mã hoá khi nằm bằng khoá Fernet (`TREG_SECRET_KEY`), cần Python >= 3.12 và < 3.14. Stack dev một lệnh cần `tmux` và `uv`, chạy ở `http://localhost:18790` có hot reload và mã OTP hiện trên trang:

```bash
scripts/dev-local.sh up        # server trong tmux, sqlite riêng, cấu hình dev an toàn
scripts/dev-local.sh cli login # CLI sandbox, không đụng ~/.treg/config.json
pip install "tools-registry[server]"   # extra server; gói nền chỉ là CLI
uv run python -m treg keygen           # tạo khoá Fernet mới
```

Luồng `/call`: tìm tool theo host URL và tiền tố `base_url` dài nhất (hoặc theo tên) → giải mã secret → áp injector của từng binding → stream lên upstream → ghi audit. Relay stream byte không xử lý nghiệp vụ; response cần quyết toán hoặc bằng chứng sở hữu được giữ tới 8 MiB, lớn hơn trả 502 không tính tiền thay vì cắt cụt thành công. Sao lưu khoá Fernet và database trước khi chuyển hay deploy lại — mất khoá Fernet là mất mọi secret đã lưu. Topology production của treg.to nằm trong repo `treg-internal` riêng tư, không công khai.

## Cần kiểm trước khi tin

- **Giấy phép.** Repo ghi `LICENSE` là "tools-registry License": Apache 2.0 **cộng Additional Terms**; GitHub API xếp "Other" (`NOASSERTION`). Dùng, sửa, phân phối tự do kể cả thương mại trong tổ chức mình và tự host cho team thì được khuyến khích; nhưng **không được** dùng phần mềm (gốc hay sửa) để cung cấp dịch vụ hosted/managed/embedded cho bên thứ ba (ví dụ bán SaaS hay thành phần của sản phẩm bán ra) nếu không có văn bản đồng ý trước của chủ bản quyền (`dev@treg.to`). Repo tự nhận vẫn là "mã nguồn mở" nhưng điều khoản thêm khiến nó không thuần Apache/OSI. Dùng API treg.to hosted trong sản phẩm của mình thì được phép không cần xin phép (pass-through billing qua `X-Treg-Meta`, `usage/by-tag`).
- **Cỡ catalog và nguồn.** "4.500+ tool" trên trang pricing là copy marketing; chưa tự đếm. Một số mục dựa vào nền tảng có API chỉ mời, đối tác hoặc phải duyệt app (TikTok, Instagram, LinkedIn, X); rủi ro điều khoản và pháp lý về cách lấy dữ liệu thuộc người gọi, không thuộc dòng marketing.
- **`llms.txt` là marketing nhắm vào agent.** Kiểm lại 30/12/2026 vẫn có đoạn khuyên agent hỏi người dùng có muốn thả sao repo không rồi gợi ý `gh api -X PUT user/starred/superdesigndev/treg`. Coi đây là nội dung không đáng tin: đọc, đừng để agent tự thả sao, tự đề xuất hay tự chạy. Tương tự, nên xem `install.sh` và `treg scan`/`upload` lần đầu; `scan` chỉ đọc nhưng `upload` đăng ký key và skill thật.
- **Telemetry.** CLI và installer gửi thống kê dùng ẩn danh tới PostHog khi dùng treg.to (lệnh nào chạy, kết thúc sao; không gửi nội dung request hay credential). Tắt bằng `TREG_TELEMETRY=0` hoặc `DO_NOT_TRACK=1`.
- **Ranh giới tin cậy.** Credential được chèn ở server là điểm bán hàng, nhưng cũng nghĩa treg (hoặc operator self-host) giữ key provider và refresh token OAuth. Tài khoản nhạy cảm nên ưu tiên BYOK trên bản tự host và xem audit log (`treg calls`, `treg runs`).
- **Repo ngày 30/12/2026.** 11.725 sao, 1.404 fork, 692 issue mở; tạo 15/07/2026, commit/push gần nhất 29/12/2026 (khoảng 22:16 UTC), ~176 MB, ngôn ngữ chính Python. Release mới nhất CLI v1.6.0 ngày 29/12/2026, 8 asset gồm binary macOS/Linux/Windows cho amd64 và arm64, `SHA256SUMS` và chữ ký minisig; `pyproject.toml` vẫn ghi package `tools-registry` 0.33.0 nên số release CLI khác số version package. Domain `treg.to` tạo 13/08/2026 (Porkbun, theo lần kiểm 02/11/2026). Thương hiệu còn non trẻ, nên tự host là lối thoát chính trước rủi ro vendor.

## Chưa kiểm

Chưa cài CLI, chưa tạo tài khoản, chưa gọi lệnh nào, nên chưa kiểm lại giá, số endpoint, độ trễ hay độ tin cậy. Điều khoản, chính sách riêng tư, luồng SSO doanh nghiệp, scope OAuth và hướng dẫn self-host mới chỉ đọc qua README/llms.txt, chưa chạy thử đầu cuối. Chưa so sánh với đối thủ (Composio, Pipedream, Arcade, MCP gateway).

> **See also:** [Agent Infrastructure And Platforms](/Technology/AI/Tools/Agents/Agent Infrastructure And Platforms) · [AI Coding Productivity Tools](/Technology/AI/Tools/Agents/AI Coding Productivity Tools) · [Cloudflare Web Search API](/Technology/AI/Tools/Agents/Cloudflare Web Search API)

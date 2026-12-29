---
area: technology
domain: tools-and-utilities
type: tool
title: Cap
description: "Cap (CapSoftware/Cap, AGPL-3.0 cho phần lớn mã, crate camera MIT) là app quay màn hình mã nguồn mở thay Loom: Instant, Studio, Screenshot, Cap Notes và CLI/MCP; bản desktop miễn phí cho dùng cá nhân, Desktop License $29/năm hoặc $58 một lần, Pro $12/người/tháng; kiểm tra 30/12/2026."
timestamp: "2026-12-30T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - screen-recording
  - video
  - open-source
resource: https://cap.so
---

# Cap

[Cap](https://cap.so) ([CapSoftware/Cap](https://github.com/CapSoftware/Cap)) là app quay màn hình và chia sẻ video mã nguồn mở, hướng tới thay thế Loom. App có ba chế độ: Instant (vừa quay vừa tải, dừng là có link), Studio (quay local rồi dựng: zoom tự động, phụ đề, che mờ, nền, track camera/màn hình/mic riêng, xuất 4K 60fps hoặc MP4/GIF) và Screenshot. Cap Notes ghi chú họp không cần bot vào phòng, dùng mic và âm thanh máy; transcription offline miễn phí. Bản desktop chạy macOS 13.1+, Windows 10+ và Linux, kèm Chrome extension, CLI và MCP server (76 tool theo trang chủ).

Kiểm tra ngày 30/12/2026 qua trang chủ, `/pricing`, `/download`, `/self-hosting`, `/about`, GitHub API, `LICENSE` và README; chưa tải app, chưa cài hay dựng thử. Trang tài liệu `cap.so/docs` timeout khi kiểm nên phần self-host chỉ đọc từ README và trang `/self-hosting`.

| Mục        | Thông tin                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Giấy phép  | `LICENSE` ghi phần lớn mã theo AGPLv3; riêng họ crate `cap-camera*` và `scap-*` theo MIT; thành phần bên thứ ba theo giấy phép gốc. GitHub API xếp license là "Other" (`NOASSERTION`). Trang pricing ghi bản miễn phí chỉ cho dùng cá nhân, dùng thương mại cần gói trả phí; đây là điều khoản của sản phẩm, chưa đối chiếu với quyền AGPLv3 của mã nguồn.                                                                                                                                                           |
| Giá        | Free \$0 cho dùng cá nhân: Studio Mode không giới hạn bản ghi local, 25 link/tháng (tối đa 5 phút/link), AI ghi chú họp cho 3 cuộc đầu. Desktop License \$29/năm mỗi license hoặc \$58 một lần: quyền thương mại, ghi và dựng local không giới hạn. Cap Pro \$12/người/tháng, trả năm còn \$8,16/tháng: link và lưu trữ không giới hạn, AI đầy đủ, tên miền riêng, mật khẩu, S3/Google Drive, analytics. Enterprise tự phục vụ theo giá Pro, cộng SAML SSO \$199/tháng, SCIM \$200/tháng (cần SAML), BAA \$99/tháng. |
| Quy mô     | GitHub API ngày 30/12/2026: 27.266 sao, 2.743 fork, 1.311 issue mở; repo tạo 17/11/2023, commit gần nhất 29/12/2026; release mới nhất v0.7.1 (13/12/2026). Monorepo Rust/Next.js, ngôn ngữ chính theo GitHub là Rust.                                                                                                                                                                                                                                                                                                |
| Nền tảng   | macOS Apple silicon và Intel (macOS 13.1+), Windows 10+, Linux (`.deb`, AppImage, RPM, Arch; cần glibc 2.39+, tức Ubuntu 24.04+; Ubuntu 22.04 không được hỗ trợ), Chrome extension.                                                                                                                                                                                                                                                                                                                                  |
| Tự lưu trữ | Dùng Cap Cloud, bucket S3 tương thích, Google Drive, hoặc self-host. README: `docker compose up -d` chạy Cap Web ở `http://localhost:3000`, link đăng nhập in trong log `cap-web`; có Railway, Coolify; Cap Desktop trỏ vào server tự dựng qua `Settings > Cap Server URL`. Trang `/self-hosting` nhấn mạnh chủ quyền dữ liệu, white-label, dùng cho doanh nghiệp.                                                                                                                                                   |

## Dùng thế nào

- **Desktop:** tải app ở [cap.so/download](https://cap.so/download); quay Instant để gửi link ngay, hoặc Studio rồi dựng và xuất/chia sẻ.
- **Chia sẻ:** mỗi bản ghi có trang xem trên trình duyệt, không cần tài khoản người xem; bình luận theo mốc thời gian, cảm xúc, transcript, chương; có thể đặt mật khẩu.
- **Cho agent:** cài CLI bằng `curl -fsSL https://cap.so/install-cli.sh | sh`, kèm skill và MCP server; lệnh có output JSON và MCP có 76 tool (quay/upload vẫn qua CLI).
- **Từ Loom:** nhập link hoặc CSV thư viện Loom (chỉ có ở Cap Pro).

## Lưu ý

- **Chưa kiểm chứng:** chưa tải app, chưa quay hay dựng thử, chưa dựng thử self-host; các chứng nhận SOC 2 Type II, ISO 27001, HIPAA và "không theo dõi" là tuyên bố trên trang, chưa kiểm toán độc lập.
- **Trang `/self-hosting` ghi hỗ trợ macOS và Windows** cho bản self-host, còn trang chủ ghi desktop có cả Linux; README nói bản desktop là app native GPUI.
- **Giá có thể đổi hoặc có mã giảm** (trang chủ đang hiện mã `MIGRATE20` cho Cap Pro); số trên là giá niêm yết trên `/pricing` lúc kiểm 30/12/2026.

> **See also:** [Media Editors](Technology/Tools%20And%20Utilities/Tools/Media%20Editors.md) · [Native Screen](Technology/Tools%20And%20Utilities/Tools/Native%20Screen.md)

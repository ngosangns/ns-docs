---
area: technology
domain: tools-and-utilities
type: tool
title: Diagram Design
description: "Diagram Design (cathrynlavery/diagram-design, MIT, bản release v2.6.286) là agent skill vẽ 54 loại sơ đồ thành một file HTML + SVG tự chứa, có 3 biến thể, nhập draw.io/Mermaid/Excalidraw/PlantUML và xuất SVG/PNG; kiểm tra 30/12/2026."
timestamp: "2026-12-30T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - diagrams
  - agents
  - svg
resource: https://github.com/cathrynlavery/diagram-design
---

# Diagram Design

[Diagram Design](https://github.com/cathrynlavery/diagram-design) ([diagramdesign.dev](https://diagramdesign.dev)) là agent skill của Cathryn Lavery (LittleMight) để biến mô tả bằng lời thành sơ đồ kiểu biên tập. Mỗi sơ đồ là một file HTML tự chứa với SVG inline, 54 loại sơ đồ, mỗi loại có ba biến thể tĩnh (minimal light, minimal dark, full-editorial). README nhấn mạnh không đổ bóng, lưới 4px, không cần bước build, JavaScript hay ảnh ngoài; SVG có `role="img"`, `<title>`/`<desc>` cho trợ năng. Có thêm chế độ motion tùy chọn (mặc định tắt) và bước onboard thương hiệu để lấy màu, font từ website.

Kiểm tra ngày 30/12/2026 qua README, `LICENSE`, `PRIVACY.md`, GitHub API, release và trang `diagramdesign.dev`; chưa cài skill, chưa chạy lệnh hay xuất sơ đồ.

| Mục       | Thông tin                                                                                                                                                                                                                                                     |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Giấy phép | MIT cho repo. Bộ icon dùng Tabler Icons (MIT) và Simple Icons (CC0); giấy phép bên thứ ba ghi trong `THIRD_PARTY_LICENSES.md`.                                                                                                                                |
| Hoạt động | GitHub 30/12/2026: 84.714 sao, 5.725 fork, 34 issue mở; repo tạo 16/04/2026, push gần nhất 29/12/2026, ngôn ngữ HTML. Release mới nhất `v2.6.286` ngày 26/12/2026; commit ngày 29/12/2026 đã bump manifest plugin lên `2.6.295`, tức `main` đi trước release. |

## Dùng thế nào

- **Cài cho agent:** `npx skills add cathrynlavery/diagram-design` cho các host đọc Agent Skills (Cursor, Claude Code, Codex, Copilot, Cline, Windsurf, Amp, Pi…). Claude Code có marketplace `/plugin marketplace add cathrynlavery/diagram-design`; Codex, Copilot, Factory Droid có lệnh marketplace riêng; Pi dùng `pi install https://github.com/cathrynlavery/diagram-design`. OpenCode phải copy/symlink thủ công `skills/diagram-design/`.
- **Claude Desktop:** tải file ZIP ở release rồi upload làm plugin/skill. Nếu tự build từ checkout, phải chạy `python3 scripts/build-claude-skill-zip.py` vì Claude Desktop từ chối ZIP quá 200 file.
- **Gọi agent:** yêu cầu bằng lời, ví dụ "vẽ architecture diagram của app…" hoặc "sequence diagram cho luồng bearer token"; agent chọn loại, nêu kế hoạch và viết file `.html` mở bằng double-click.
- **Nhập/xuất:** có lệnh nhập `.drawio`, Mermaid, `.excalidraw`/`.excalidraw.json`, PlantUML (chỉ sequence và class) và lệnh xuất `/export-diagram` ra SVG hoặc PNG (PNG cần Python + Playwright + Chromium). Có GitHub Action kiểm tra sơ đồ commit trong CI và MCP server stdio chỉ thao tác trên file đã có.

## Lưu ý

- **Không phải định dạng nguồn sửa tay được:** README tự nói đầu ra không có văn bản để diff trong pull request hay canvas để kéo hộp; chất lượng phụ thuộc model và cùng một prompt có thể ra bố cục khác nhau. Với tài liệu đổi mỗi sprint thì Mermaid hợp hơn; Diagram Design nhắm sơ đồ để xuất bản.
- **Mạng và font:** mặc định file HTML tải font Instrument Serif, Geist, Geist Mono từ Google Fonts — theo README là request mạng duy nhất; chọn system fonts thì không còn request nào. Xuất SVG cũng chèn Google Fonts trừ khi dùng `--system-fonts`. `PRIVACY.md` (hiệu lực 21/12/2026) nói plugin không có server, tài khoản, analytics hay telemetry; tuy nhiên Google Fonts nhận IP và chi tiết trình duyệt khi mở file/tải font, còn prompt và file do agent provider xử lý theo chính sách của provider đó. Chưa tự kiểm chứng mạng.
- **Cài đặt khác nhau:** bản cài `npx skills add` chỉ có skill, không có các lệnh import/export/profile/doctor như gói marketplace; bản marketplace tự cập nhật khác nhau tùy host. Chưa cài thử nên chưa kiểm chứng các lệnh này.

> **See also:** [Diagram Tools](/Technology/Tools%20And%20Utilities/Tools/Diagram%20Tools) · [Pele](/Technology/Tools%20And%20Utilities/Tools/Pele) · [Ondine](/Technology/Tools%20And%20Utilities/Tools/Ondine)

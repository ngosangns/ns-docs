---
area: technology
domain: security
type: tool
title: OASM
description: "OASM (Open Attack Surface Management, AGPL-3.0) là nền tảng mã nguồn mở tự host bằng Docker để theo dõi những dịch vụ lộ ra Internet. Có lịch quét, cảnh báo và lịch sử xử lý lỗ hổng, kể cả khi lỗi đã sửa xuất hiện lại."
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - security
  - attack-surface-management
  - self-hosted
  - docker
resource: https://github.com/oasm-platform/open-asm
---

# OASM

[OASM](https://oasm.io/) (Open Attack Surface Management) là nền tảng mã nguồn mở tự host bằng Docker, giúp một nhóm theo dõi những gì người ngoài có thể truy cập qua Internet. Chẳng hạn, một trang thử nghiệm đã ngừng dùng nhưng vẫn còn chạy. Ai phụ trách trang đó, chứng chỉ TLS còn hạn bao lâu, lỗi đã sửa tháng trước có xuất hiện lại sau lần deploy mới nhất không?

Đọc [README](https://github.com/oasm-platform/open-asm), LICENSE, tài liệu kiến trúc, file Docker Compose và GitHub API ngày 27/12/2026. **Chưa cài OASM, chưa quét hệ thống nào.** Các tính năng và yêu cầu máy dưới đây theo tài liệu của dự án.

|               |                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------- |
| Bản phát hành | [v0.15.0](https://github.com/oasm-platform/open-asm/releases/tag/v0.15.0), ngày 16/12/2026                    |
| Giấy phép     | [AGPL-3.0](https://github.com/oasm-platform/open-asm/blob/main/LICENSE)                                       |
| Cộng đồng     | 347 sao, 81 fork (27/12/2026)                                                                                 |
| Yêu cầu       | Docker Engine 24 trở lên, Compose v2, Make. Tối thiểu 4 lõi CPU, 4 GB RAM (khuyên dùng 8 GB), 20 GB đĩa trống |

## Theo dõi được gì

**Chỉ quét hệ thống mình sở hữu hoặc được phép kiểm tra.** OASM chủ động kết nối tới các dịch vụ tìm được. Cần kiểm tra cả phạm vi cho phép đối với tên miền con do bên thứ ba vận hành.

- [Danh sách tài sản](https://docs.oasm.io/asset) gồm tên miền con, IP, cổng mở, dịch vụ, công nghệ đang dùng và chứng chỉ TLS. Có thể xem chứng chỉ nào sắp hết hạn trước.
- Quét lỗ hổng là bước riêng. OASM lưu bằng chứng, mức độ nghiêm trọng và lịch sử của từng [phát hiện](https://docs.oasm.io/vulnerability). Có thể gom nhiều phát hiện vào một [issue](https://docs.oasm.io/issue), giao người xử lý và đặt hạn.
- Đặt lịch quét theo dự án và nhận cảnh báo qua Slack, Telegram hoặc webhook. Nếu một lỗi đã sửa xuất hiện lại, OASM mở lại issue xử lý lỗi đó.

## Các thành phần

Theo [sơ đồ kiến trúc](https://docs.oasm.io/architecture/overview), giao diện web gọi REST API của Core API (NestJS). PostgreSQL lưu dữ liệu, Redis và BullMQ quản lý hàng đợi, RustFS lưu file kết quả và báo cáo.

[Edge worker](https://docs.oasm.io/worker) viết bằng Go, nhận việc qua gRPC và gửi kết quả về Core API. Có thể chạy nhiều worker trên các máy khác nhau. Mỗi [connector](https://docs.oasm.io/tools) đóng gói một công cụ như subfinder hoặc Nuclei trong container riêng, nên có thể cập nhật công cụ độc lập với OASM.

[AI Studio](https://docs.oasm.io/ai-studio/connect-a-model) cho phép hỏi về dữ liệu trong workspace và nhờ agent phân tích kết quả. Người dùng tự chọn model, dùng API key của mình hoặc kết nối tới máy chủ tương thích API của OpenAI. Nếu chọn nhà cung cấp bên ngoài, nội dung gửi cho model sẽ rời máy chủ OASM. Dự án cũng có [MCP server](https://docs.oasm.io/settings/mcp) để ứng dụng AI khác truy cập dữ liệu OASM.

## Cài bằng Docker

[Quickstart](https://docs.oasm.io/quickstart) dùng repo [oasm-docker](https://github.com/oasm-platform/oasm-docker) có sẵn cấu hình triển khai. Repo `open-asm` dành cho người muốn build từ mã nguồn.

1. Tải `oasm-docker`, vào thư mục đó và chép `.env.example` thành `.env`.
2. Tạo ba giá trị ngẫu nhiên riêng cho `ENCRYPTION_KEYS`, `BETTER_AUTH_SECRET` và `OASM_CLOUD_APIKEY`. Sao lưu `ENCRYPTION_KEYS` để còn giải mã được thông tin đăng nhập đã lưu. Thay thông tin đăng nhập mặc định của PostgreSQL, Redis và RustFS theo [hướng dẫn triển khai](https://docs.oasm.io/deployment).
3. Chạy `make`, mở `http://localhost:6276/init-admin` để tạo tài khoản quản trị đầu tiên, đăng nhập rồi tạo workspace.

## Khi nào nên dùng

- **Dùng OASM** khi nhiều người cùng phụ trách các dịch vụ thay đổi thường xuyên, cần biết lần đầu phát hiện lỗi, ai đang sửa và lần quét nào còn thấy lỗi.
- **Dùng dòng lệnh là đủ** nếu chỉ cần danh sách tên miền con từ các nguồn thụ động ([subfinder](https://docs.projectdiscovery.io/opensource/subfinder/overview)) hoặc kiểm tra một lần theo mẫu có sẵn ([Nuclei](https://docs.projectdiscovery.io/opensource/nuclei/overview)).

## Giới hạn

Trong [file Compose](https://github.com/oasm-platform/oasm-docker/blob/main/docker-compose.yml), worker có quyền truy cập Docker socket, tương đương quyền root trên máy chủ. Chỉ nên dùng image đáng tin cậy.

Theo [tài liệu về vòng đời lỗ hổng](https://docs.oasm.io/vulnerability), bấm **Mark fixed** chỉ ghi nhận có người báo đã sửa. OASM chờ lần quét tiếp theo có kiểm tra phần liên quan. Nếu công cụ không còn báo lỗi, OASM mới đóng phát hiện đó. Với lỗi quan trọng, vẫn nên kiểm tra lại bản sửa.

## Liên quan

- [Security Tools](/Technology/Security/Tools/Security%20Tools.md) tổng hợp các công cụ quét mã nguồn, thư viện và container.
- [RedAmon](/Technology/Security/Tools/RedAmon.md) tập trung vào kiểm thử xâm nhập có uỷ quyền.

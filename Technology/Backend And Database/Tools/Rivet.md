---
area: technology
domain: backend-and-database
type: tool
title: Rivet
description: "Rivet (rivet-dev/rivet, Apache-2.0, v3.1.7) là nền tảng actor và workflow tự host cho workload agent: Rivet Actors giữ state trong bộ nhớ, SQLite trên S3, WebSocket và tự ngủ khi rảnh; kiểm tra 30/12/2026."
timestamp: "2026-12-30T00:00:00.000Z"
tags:
  - technology
  - backend-and-database
  - agents
  - actors
  - workflow
  - self-hosted
resource: https://github.com/rivet-dev/rivet
---

# Rivet

[Rivet](https://github.com/rivet-dev/rivet) ([rivet.dev](https://www.rivet.dev)) là nền tảng điều phối cho workload agent và ứng dụng nhiều người dùng. Lõi của nó là một actor platform tổng quát, không riêng cho agent: mỗi **Rivet Actor** là tiến trình sống lâu, có state trong bộ nhớ, database SQLite riêng, server WebSocket và lịch chạy; actor dùng chung tiến trình Node thay vì mỗi cái một VM, ngủ khi rảnh và tỉnh lại khi có request. Trên Actors có các thư viện Agents (chạy Pi Durable), Workflows (replay thay vì chạy lại từ đầu), agentOS (sandbox JS/Python bằng V8/WASM) và Dynamic Apps (xem trước).

Kiểm tra ngày 30/12/2026 qua README, `LICENSE`, GitHub API, npm `rivetkit` và các trang `rivet.dev`; chưa cài, chưa chạy actor hay dựng control plane.

| Mục        | Thông tin                                                                                                                                                                                                                                                                                                              |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Giấy phép  | Apache-2.0.                                                                                                                                                                                                                                                                                                            |
| Hoạt động  | GitHub 30/12/2026: 7.112 sao, 356 fork, 380 issue mở; repo tạo 16/06/2023, push gần nhất 29/12/2026, ngôn ngữ Rust. Release mới nhất `v3.1.7` ngày 28/12/2026, npm `rivetkit` cũng 3.1.7 (28/12/2026); commit `main` ngày 29/12/2026 đã lên `3.1.8-rc.1`.                                                              |
| Thành phần | Control plane viết bằng Rust (engine), SDK TypeScript và Rust, client Python và Swift ở mức thử nghiệm; chạy trên Node.js hoặc Bun, không cần runtime V8 tùy biến. Có CLI/skill cho coding agent (`npx skills add rivet-dev/skills`).                                                                                  |
| Triển khai | Tự host control plane bằng Docker Compose, Kubernetes, VM hoặc bare metal; object storage tương thích S3 là phụ thuộc duy nhất (S3, GCS, Azure Blob, MinIO, Cloudflare R2, Hetzner…), có backend filesystem cho một máy. Ngoài ra có Rivet Cloud và BYOC (chạy trong VPC của mình); giá hai dịch vụ này chưa kiểm tra. |

## Dùng thế nào

- **Từ coding agent:** dán prompt `Run npx skills add rivet-dev/skills, then ask me what to build and run it locally.` hoặc đọc quickstart trên `rivet.dev/docs`.
- **Viết actor:** khai báo `actor({ db, ... })` bằng `rivetkit`, client gọi `getOrCreate(["agent-123"]).connect()` để mở WebSocket; actor có thể gọi actor khác theo key, đặt cron, nhận JWT scope theo actor, xuất OpenTelemetry.
- **Agent không cần sandbox:** actor giữ state và vòng lặp agent ("phần đầu"), sandbox chỉ là "phần tay" gọi qua tool khi cần chạy mã.

## Lưu ý

- **Số benchmark là của công ty:** README ghi cold start p99 4,99 ms, 72,4 KB bộ nhớ mỗi Actor, SQLite trên S3 ghi bền 1,07 ms/đọc 1,36 ms p99 và rẻ hơn khoảng 10,4 lần so với lưu trữ SSD nhân bản. Các số này lấy từ repo benchmark của Rivet, chạy trên Rivet 3.0.3; số sandbox đối chiếu lấy từ tài liệu E2B và benchmark của ComputeSDK ngày 30/10/2026, giá lưu trữ theo list price AWS. Chưa có tái lập độc lập trong lần kiểm này.
- **Tuyên bố quy mô chưa kiểm chứng:** "hàng tỷ Actor", "không giới hạn 128 MB như Durable Objects" là so sánh trong README, chưa dựng thử.
- **Chưa cài chạy:** chưa cài `rivetkit`, chưa dựng control plane, chưa kiểm tra SDK Python/Swift thử nghiệm hay chất lượng agentOS.

> **See also:** [Agent Infrastructure And Platforms](/Technology/AI/Tools/Agents/Agent%20Infrastructure%20And%20Platforms) · [Workflow Orchestration](/Technology/Cloud%20And%20DevOps/Tools/Workflow%20Orchestration) · [Pi Durable](/Technology/AI/Tools/Agents/Pi%20Durable)

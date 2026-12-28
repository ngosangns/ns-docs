---
area: technology
domain: backend-and-database
type: tool
title: Valkey
description: Valkey (valkey-io/valkey, BSD-3-Clause) là kho dữ liệu key/value trong bộ nhớ, tách ra từ Redis ngay trước khi Redis đổi giấy phép.
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - database
  - caching
  - redis
resource: https://github.com/valkey-io/valkey
---

# Valkey

[Valkey](https://github.com/valkey-io/valkey) ([valkey.io](https://valkey.io/)) là kho dữ liệu key/value hiệu năng cao trong bộ nhớ, dùng cho cache và các việc thời gian thực. Dự án tách ra từ [Redis](Redis.md) ngay trước khi Redis chuyển sang giấy phép không còn mã nguồn mở, và giữ giấy phép BSD 3-Clause. Ngày 28/12/2026: khoảng 28 nghìn sao, viết bằng C, đang bảo trì song song các nhánh 9.2.2, 9.1.5 và 9.0.9 (phát hành 09/12/2026). Mới đọc README, giấy phép và GitHub API, chưa cài, chưa đo.

## Có gì

- Nhiều kiểu dữ liệu dựng sẵn và hệ module để thêm kiểu mới.
- Có Cluster, Sentinel, TLS và RDMA (thử nghiệm). Sentinel không dùng được TLS dạng module.
- Chạy trên Linux, macOS và các hệ BSD.

## Đổi từ Redis

`make install` tạo sẵn liên kết tên cũ (`redis-server`, `redis-cli`) trỏ sang chương trình của Valkey, tắt bằng `USE_REDIS_SYMLINKS=no`. Điều này không bảo đảm tương thích với tính năng Redis thêm sau khi tách, nên kiểm tra lệnh và thư viện client đang dùng trước khi chuyển.

---
area: technology
domain: ai
type: tool
title: Cloudflare Computer
description: "Cloudflare Computer (cloudflare/computer, MIT) là hệ thống file ảo bền vững đặt trong Durable Object (SQLite), cho agent đọc, ghi file và chạy lệnh hoặc code qua nhiều backend: container FUSE, shell trong Worker, codemode. @cloudflare/computer 0.11.6 ngày 16/12/2026; repo có 10.773 sao."
timestamp: "2027-01-02T00:00:00.000Z"
tags:
  - technology
  - ai
  - agents
  - cloudflare
  - durable-objects
  - sqlite
  - virtual-filesystem
  - sandbox
  - typescript
resource: https://github.com/cloudflare/computer
---

# Cloudflare Computer

[Cloudflare Computer](https://github.com/cloudflare/computer) ("Give your agent a computer") là thư viện TypeScript cho Cloudflare Workers. Mỗi agent có một thư mục làm việc bền, giữ trong SQLite của một Durable Object, và có thể chạy lệnh hoặc code trên chính các file đó qua một trong ba backend. Gói npm là `@cloudflare/computer`, bản mới nhất 0.11.6 ngày 16/12/2026.

Ngày 02/01/2027: repo tạo ngày 05/06/2026, 10.773 sao, 649 fork, giấy phép MIT, mã chủ yếu TypeScript, push gần nhất ngày 30/12/2026.

Đã đọc README gốc, README của `packages/computer` (bảng trạng thái, ví dụ, giới hạn), `docs/README.md` và danh sách package, examples. **Chưa cài, chưa chạy ví dụ nào**.

## Tính năng

- **File trong Durable Object.** `workspace.fs` có dạng `node:fs/promises`: `readFile`, `writeFile`, `mkdir`, `readdir`, `rm`, `grep`. Dữ liệu còn sau khi DO khởi động lại.
- **Một điểm chạy lệnh cho nhiều backend.** `workspace.runtime.exec(source, { backend })` chạy lệnh shell hoặc một module ECMAScript, tuỳ backend được chọn. Các backend kết nối lúc dùng lần đầu.
- **Công cụ cho agent.** Bộ tool dựng sẵn cho AI SDK: `read`, `ls`, `find`, `grep`, `write`, `edit`, `delete`, và `exec` tuỳ chọn. Có thêm adapter cho pi và TanStack AI.
- **Git, Artifacts, Assets.** Client git; đẩy file lên Cloudflare Artifacts thành repo clone được; sinh file qua Workers AI rồi trả link.
- **Mount chỉ đọc.** R2 bucket và `WorkerBundle` (gói skill đi kèm Worker qua Vite plugin).
- **Quan sát.** Hook observability, có adapter cho Cloudflare.

## Các backend

| Backend                                | Trạng thái (README) | Ghi chú                                                                                                                                                                |
| -------------------------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codemode (`backends/codemode`)         | Stable              | Chạy module ECMAScript trong Dynamic Worker, có module host `codemode:git`, `codemode:artifacts`, `codemode:assets`, `codemode:tools`.                                 |
| Worker shell (`backends/worker-shell`) | Experimental        | Chạy [just-bash](https://github.com/vercel-labs/just-bash) trong Dynamic Worker, không cần container. Có nhiều nhóm lệnh tuỳ chọn (curl, jq, python, sqlite, yq, ...). |
| Container (`backends/container`)       | Experimental        | Gắn file của DO vào container Linux qua FUSE, chạy daemon `computerd`. Đủ userland và mạng thật.                                                                       |

Bản legacy của container backend đã bị đánh dấu deprecated. Remote exec, `workspace.push()`/`pull()`, và RPC giữa DO với `computerd` đều là experimental.

## Dùng làm gì

- **Agent chat có thư mục làm việc riêng cho từng người dùng.** Một DO cho mỗi người dùng, file ghi ở lượt này còn ở lượt sau. Examples `think` và `think-compare-runtimes` minh hoạ.
- **Agent chạy lệnh nhẹ trên file.** Grep, sửa file, chạy `jq` hoặc `sqlite` với worker-shell. Không cần Docker, khởi động nhanh.
- **Tác vụ cần Linux đầy đủ.** Container backend cho `npm install`, `pandoc` như trong `examples/tutorial` (sinh PDF từ markdown).
- **Agent viết code rồi chạy.** Codemode để model viết module ECMAScript, gọi git hoặc publish artifact qua module host.
- **Xử lý ngữ cảnh dài.** `examples/rlm` cho JS đọc file lớn trong workspace, gọi các worker model nhỏ và gộp kết quả bằng code.
- **Xuất sản phẩm.** Sinh một Worker project trong workspace rồi publish lên Artifacts (`examples/artifacts`); sinh ảnh với Workers AI và trả link (`examples/assets`).
- **Chạy các agent theo cách khác nhau.** MCP (`examples/mcp`), one-shot agent qua pi hoặc TanStack AI, chat agent có `@cloudflare/think`.

## Không hợp với

- Workspace lớn như monorepo: giới hạn khoảng 10 GB mỗi workspace, và bộ file phía container giữ trong bộ nhớ (theo README, nên nhắm tới kích thước "agent-scale").
- Việc I/O nặng như cài `node_modules` lớn hay giải nén tarball lớn trong container: FUSE chậm hơn đĩa thật ở các tác vụ này (`docs/19_performance.md`; README ghi chậm hơn ở I/O tuần tự lớn).
- Sản xuất trên container, worker-shell hoặc RPC `computerd`: README ghi rõ chúng experimental và có thể đổi hoặc bỏ trong bất kỳ bản nào.

## Cài đặt (tối thiểu)

```sh
npm install @cloudflare/computer
```

Worker cần cờ tương thích `nodejs_compat`. Backend worker-shell và codemode cần binding Worker Loader; worker-shell cần thêm cờ `experimental`.

## Đóng góp

Repo nhận báo lỗi, đề xuất sửa và yêu cầu tính năng qua issue và discussion. Theo `README`, repo không nhận pull request không được mời. `CONTRIBUTING.md` và `COLLABORATORS.md` mô tả thêm.

## Chưa kiểm chứng

- Chưa cài, chưa chạy ví dụ nào, chưa đo benchmark. Số liệu hiệu năng là trong `docs/19_performance.md` và `packages/computerd/bench-results.md`, chưa kiểm lại.
- Chưa đọc kỹ `docs/` (đặc tả, README của repo ghi là hướng tới tương lai, không phải mô tả mã hiện tại).
- Không rõ chi phí Cloudflare khi chạy DO, Dynamic Worker, container và Workers AI; chưa kiểm tra trang giá.

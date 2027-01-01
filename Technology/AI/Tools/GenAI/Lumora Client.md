---
area: technology
domain: ai
type: tool
title: Lumora Client
description: "Lumora Client là mã nguồn desktop Rust của Lumora Studio 2.0, công cụ Windows tạo phụ đề và lồng tiếng Việt cho video; máy chủ Lumora và credit được vận hành riêng, và kho không có file LICENSE."
timestamp: "2027-01-02T00:00:00.000Z"
tags:
  - technology
  - ai
  - video
  - subtitles
  - dubbing
  - vietnamese
resource: https://github.com/teachernguyenluan-beep/lumora-client
---

# Lumora Client

[Lumora Client](https://github.com/teachernguyenluan-beep/lumora-client) là mã nguồn phần desktop của Lumora Studio 2.0 cho Windows x64. Ứng dụng nhận video, đường dẫn hoặc SRT có sẵn, rồi tạo phụ đề và lồng tiếng Việt. Kho này công khai mã nguồn desktop (Rust, WebView2); máy chủ Lumora là dịch vụ riêng và không nằm trong kho.

Đọc ngày 02/01/2027: README, bản phát hành v2.0.0 (công bố 01/01/2027), cấu trúc file trên nhánh mặc định, và các file `src/api.rs`, `src/encoder.rs`, `Cargo.toml`. Không kiểm chứng: file ZIP phát hành và mã SHA-256 của nó, chất lượng dịch và giọng nói, cách tính credit, hoạt động của máy chủ. Không cài, không chạy. Số sao (1) là tại thời điểm đọc.

## Điều kiện và giấy phép

- README nói cần kết nối Internet và license key 32 ký tự để mở ứng dụng, kể cả khi tự biên dịch.
- Kho không có file LICENSE (API trả 404 và không có trong danh sách file), nên điều kiện sử dụng hay biên dịch lại chưa rõ từ kho.

## Cách hoạt động

- **Trên máy:** FFmpeg tách âm thanh, ghép giọng, ghi phụ đề và làm mờ phụ đề gốc. Khi mã hóa hình, `src/encoder.rs` thử h264_nvenc, h264_qsv, h264_amf rồi mới dùng libx264 trên CPU.
- **Qua mạng:** theo README, nhận diện gửi âm thanh M4A theo đoạn tối đa 5 phút; dịch và tạo giọng gửi văn bản qua Lumora API, có thể dùng dịch vụ bên thứ ba. `src/api.rs` gửi khóa trong header `Authorization: Bearer` và gửi SHA-256 của nội dung tải lên trong header `X-Content-SHA256`.
- **Lưu cục bộ:** theo README, Windows DPAPI bảo vệ khóa theo tài khoản Windows; `%LOCALAPPDATA%\Lumora\studio.db` lưu cấu hình và lịch sử; video đã tải nằm trong `%LOCALAPPDATA%\Lumora\sources`.

## Cách dùng

1. Kéo video vào **Tạo video** hoặc chọn tệp; với liên kết, bấm **Tải để xem** trước khi chỉnh.
2. Chọn chế độ: xuất SRT, ghi phụ đề lên video, chỉ thuyết minh, hoặc chỉ tải video.
3. Nghe thử các mẫu giọng, chỉnh vị trí chữ, rồi kiểm tra chi phí và số dư trước khi xuất.

Biến môi trường `LUMORA_API_URL` đổi địa chỉ máy chủ API. `src/api.rs` có kiểm thử chỉ chấp nhận HTTPS hoặc 127.0.0.1; README vẫn khuyên chỉ dùng địa chỉ HTTPS đáng tin vì ứng dụng gửi khóa tới máy chủ này.

Xem thêm [Content And Multimedia Tools](/Technology/AI/Tools/GenAI/Content And Multimedia Tools).

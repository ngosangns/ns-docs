---
area: technology
domain: speech-recognition
type: tool
title: TinyASR
description: "TinyASR (TelegramMessenger/TinyASR, GPL-3.0) là thư viện và bộ model nhận dạng giọng nói lượng tử hoá, mỗi gói khoảng 30–38 MiB, chạy ngay trên máy, có tiếng Việt."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - speech-recognition
  - asr
  - vietnamese
  - on-device
resource: https://huggingface.co/TelegramMessenger/TinyASR
---

# TinyASR

[TinyASR](https://huggingface.co/TelegramMessenger/TinyASR) chuyển giọng nói thành chữ ngay trên điện thoại, máy tính hoặc trình duyệt, không cần gửi âm thanh lên máy chủ. Model nằm trên Hugging Face của Telegram, mã nguồn ở [dkaraush/tinyasr](https://github.com/dkaraush/tinyasr) (Rust, có C API và WebAssembly).

Đọc model card và GitHub API ngày 28/12/2026, **không cài, không chạy**. Mọi số đo là của tác giả.

- **Dung lượng:** mỗi gói khoảng 30–38 MiB khi nén, khoảng 46 MB trong RAM; 75 ngôn ngữ và biến thể chữ. Gói tiếng Việt `vi.tzf.gz` 35,1 MiB.
- **Tốc độ:** khoảng 39 lần thời gian thực trên Galaxy Z Fold7, 120 lần trên Apple M5 Pro.
- **Đầu ra:** có dấu câu, viết hoa, mốc thời gian từng từ, tự chia đoạn; nhận trực tiếp rồi chạy lượt hai chính xác hơn.
- **Đi kèm:** nhận diện ngôn ngữ (`tinylid`), phát hiện tiếng nói (Silero VAD).
- **Giấy phép:** GPL-3.0. Đưa vào ứng dụng đóng thì phải xem kỹ điều kiện này.

## Tiếng Việt

Tỷ lệ lỗi theo từ / theo ký tự (thấp hơn là tốt hơn):

| Bộ đo           | TinyASR   | ML Kit     | Apple Dictation |
| --------------- | --------- | ---------- | --------------- |
| FLEURS          | 6,8 / 4,0 | 9,9 / 6,2  | 10,8 / 6,3      |
| Common Voice 17 | 6,2 / 2,9 | 13,2 / 7,7 | 7,7 / 4,5       |

[Bảng đo đầy đủ](https://dkaraush.github.io/tinyasr/benchmark.html) · [Demo trên web](https://dkaraush.github.io/tinyasr/web/)

## Liên quan

- [VieNeu TTS](/Technology/AI/Tools/Voice%20Cloning/VieNeu%20TTS.md): chiều ngược lại, chữ thành giọng nói.
- [Speech Recognition Tools](/Technology/AI/Tools/Speech%20Recognition%20Tools.md)

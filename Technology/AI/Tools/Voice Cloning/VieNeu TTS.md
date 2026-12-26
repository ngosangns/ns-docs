---
area: technology
domain: voice-cloning
type: tool
title: VieNeu-TTS
description: "VieNeu-TTS (pnnbao97/VieNeu-TTS, Apache-2.0, vieneu 3.9.2) là bộ đọc văn bản tiếng Việt chạy ngay trên máy, có 25 giọng sẵn, nhân bản giọng từ clip 3–8 giây và API kiểu OpenAI. Bản v4 mới hơn chỉ dùng qua dịch vụ của tác giả."
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - voice-cloning
  - tts
  - vietnamese
  - self-hosted
resource: https://github.com/pnnbao97/VieNeu-TTS
---

# VieNeu-TTS

[VieNeu-TTS](https://github.com/pnnbao97/VieNeu-TTS) chuyển văn bản tiếng Việt, kể cả câu xen tiếng Anh, thành giọng nói ngay trên máy của bạn. Tác giả là Phạm Nguyễn Ngọc Bảo. Model mặc định, v3 Turbo, chạy được trên CPU không cần PyTorch hoặc trên GPU NVIDIA.

Đọc README, tài liệu streaming, một phần mã nguồn, trang model, thông tin PyPI và cảnh báo bảo mật ngày 27/12/2026. **Chưa cài, chưa nghe thử**: số đo dưới đây do tác giả công bố.

|              |                                                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------ |
| Phiên bản    | PyPI `vieneu` 3.9.2, ngày 26/12/2026                                                                         |
| Giấy phép    | Apache-2.0 cho cả mã nguồn và model v1, v2, v3 Turbo, v3 Nano. v4 không mở                                   |
| Tuổi         | Repo tạo ngày 28/10/2025                                                                                     |
| Cộng đồng    | 4.044 sao, 1.181 fork (27/12/2026). Khoảng 121.600 lượt tải PyPI trong tháng gần nhất                        |
| Yêu cầu      | Python 3.10+. Cài tối thiểu dùng ONNX Runtime; bản GPU cần CUDA và PyTorch 2.8                               |
| Dữ liệu      | Theo tác giả, v3 Turbo được huấn luyện từ đầu trên khoảng 10.000 giờ Anh–Việt. Tập dữ liệu này chưa xem được |
| Bộ mã hóa âm | [MOSS-Audio-Tokenizer-Nano](https://huggingface.co/OpenMOSS-Team/MOSS-Audio-Tokenizer-Nano) (Apache-2.0)     |
| Xử lý chữ    | [sea-g2p](https://github.com/pnnbao97/sea-g2p), cùng tác giả (Apache-2.0)                                    |

## Chọn bản nào

| Bản      | Chạy ở đâu                  | Âm thanh | Dùng khi                                                                     |
| -------- | --------------------------- | -------- | ---------------------------------------------------------------------------- |
| v3 Turbo | Máy của bạn, CPU hoặc GPU   | 48 kHz   | Mặc định: văn bản riêng tư, không giới hạn lượt, muốn huấn luyện thêm        |
| v3 Nano  | Máy của bạn, CPU yếu        | 24 kHz   | Turbo quá chậm. Bản xem trước, kém hơn rõ ở tiếng Anh và câu xen Anh–Việt    |
| v4       | Máy chủ của VieNeu, qua API | —        | Cần kết quả nhanh, không cài. Văn bản gửi lên máy chủ của họ, có gói trả phí |

Tác giả nói không mở v4 vì khả năng nhân bản giọng quá sát, dễ bị lạm dụng. v1 và v2 đã ngừng cập nhật.

## Làm được gì

- **25 giọng sẵn** cho ba miền, chọn bằng tên.
- **Nhân bản giọng** từ clip 3–8 giây, tự lọc ồn trước khi dùng. Chạy được cả trên CPU, lưu giọng lại để dùng sau.
- **Hội thoại nhiều người**, gom cả kịch bản để chạy một lượt trên GPU.
- **Phát dần khi đang tạo**, qua `infer_stream` hoặc API `POST /v1/audio/speech` kiểu OpenAI.
- **Chỉnh cách đọc** từ viết tắt bằng `text_overrides`, ví dụ `BTC` là "ban tổ chức" hay "bitcoin".
- **Đọc công thức toán** khi bật `math_mode`.
- **Chèn cảm xúc** `[cười]`, `[thở dài]`, `[hắng giọng]` (thử nghiệm). Tham số `style` không còn tác dụng.
- **Huấn luyện thêm một giọng (LoRA)** từ 10–30 phút âm thanh sạch, cần GPU khoảng 6 GB.

## Bắt đầu

```bash
pip install vieneu
```

```python
from vieneu import Vieneu

tts = Vieneu()  # v3 Turbo; có CUDA thì dùng GPU, không thì CPU
audio = tts.infer("Xin chào, đây là giọng đọc tiếng Việt.", voice="Hải Đăng")
tts.save(audio, "output.wav")
```

Lần đầu chạy sẽ tải model. Riêng phần chính cho CPU khoảng 415 MB ở `fp32`, 104 MB ở `int8`.

Giao diện web và API chạy từ repo:

```bash
git clone https://github.com/pnnbao97/VieNeu-TTS.git && cd VieNeu-TTS
uv sync
uv run vieneu-web                    # http://127.0.0.1:7860
uv run python -m apps.openai_speech  # http://127.0.0.1:8000/v1/audio/speech
```

Trên macOS dùng cách `uv sync` ở trên. Trang model ghi rằng với Apple Silicon, đường ONNX/CPU nhanh hơn MPS/PyTorch, nhưng không có số đo cụ thể cho Mac.

## Tốc độ do tác giả đo

Máy đo: RTX 3060 12 GB, Core i5 đời 12. RTF là thời gian tạo chia cho độ dài âm thanh, dưới 1 là nhanh hơn thời gian thực.

| Cách chạy          | RTF        | Tiếng đầu tiên khi phát dần | Luồng cùng lúc |
| ------------------ | ---------- | --------------------------- | -------------- |
| GPU, gom nhiều câu | 0,011–0,02 | —                           | —              |
| GPU, phát dần      | 0,49–0,59  | khoảng 115–185 ms           | 16             |
| CPU, Turbo `fp32`  | 0,55–0,62  | 260–400 ms                  | 1              |
| CPU, Turbo `int8`  | 0,35–0,37  | 140–195 ms                  | 2              |
| CPU, Nano          | 0,11–0,22  | không phát từng khung       | —              |

`int8` cần CPU có VNNI. Trên CPU cũ hơn, âm thanh có thể bị méo.

## Cần chú ý

- **Dùng từ 3.9.2 trở lên.** [Một lỗi mức cao](https://github.com/pnnbao97/VieNeu-TTS/security/advisories/GHSA-v89x-433c-4w5r) cho phép model tùy chỉnh vượt qua cài đặt chặn chạy mã lạ, sửa ở 3.8.6. [Một lỗi khác](https://github.com/pnnbao97/VieNeu-TTS/security/advisories/GHSA-7wm8-5x93-wwm9) làm cạn bộ nhớ qua file SRT trong giao diện web, sửa ở 3.9.2. Chỉ nạp model từ nguồn tin được.
- **API mặc định không có mật khẩu.** Chạy trực tiếp thì chỉ máy đó gọi được. Các cấu hình Docker mở cho máy khác, nên phải đặt `VIENEU_API_KEY`.
- **Dấu chìm chống giả mạo không tự có.** Phải cài thêm `vieneu[watermark]`; thiếu gói này thì âm thanh tạo ra không có dấu.
- **Chỉ nhân bản giọng khi người đó đồng ý**, và nên nói rõ âm thanh do AI tạo.
- **API miễn phí của v4** không cần tài khoản nhưng gửi văn bản ra ngoài: 1.000 ký tự mỗi lần, 3.000 ký tự và 20 lần mỗi ngày cho mỗi mạng, xem ngày 27/12/2026. Nhân bản giọng v4 chỉ làm được trên web.
- Số tốc độ ở trên đo trên máy của tác giả. Nên đo lại trên máy định dùng.

## Khi nào nên dùng

Hợp để đọc bài, làm sách nói, lồng tiếng thử hoặc làm trợ lý giọng nói tiếng Việt mà không muốn gửi văn bản ra ngoài. Giấy phép Apache-2.0 cho phép dùng thương mại, còn quyền với giọng được nhân bản thì phải tự xin.

Nếu cần nhiều ngôn ngữ và điều khoản thương mại rõ ràng trên dịch vụ có sẵn, xem [ElevenLabs](/Technology/AI/Tools/Voice Cloning/ElevenLabs). Muốn app desktop có giao diện đầy đủ, xem [VoiceStudio](/Technology/AI/Tools/Voice Cloning/VoiceStudio). So sánh chung ở [Voice Cloning Comparison](/Technology/AI/Tools/Voice Cloning/Voice Cloning Comparison).

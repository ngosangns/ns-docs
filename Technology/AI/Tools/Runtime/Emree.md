---
area: technology
domain: local-runtime
type: tool
title: Emree
description: "Emree - Local AI (viettranx/emree-app, Apache-2.0, v0.1.1) là app desktop chạy AI ngay trên máy cho người làm văn phòng: chat với tệp, dịch, biên bản họp, báo cáo từ Excel và 18 quy trình có sẵn. Có tiếng Việt, mới ra ngày 25/12/2026."
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - local-runtime
  - llm
  - desktop
  - vietnamese
  - self-hosted
resource: https://github.com/viettranx/emree-app
---

# Emree

[Emree - Local AI](https://github.com/viettranx/emree-app) ([emree.app](https://emree.app)) là app desktop miễn phí, chạy model AI trên chính máy của người dùng. Tác giả là Việt Trần (viettranx). App nhắm tới người làm văn phòng không rành kỹ thuật: tự xem cấu hình máy, gợi ý model vừa sức, tải về rồi chạy không cần mạng.

Đọc README, tài liệu trong repo, danh mục model, script cài, một phần mã nguồn và GitHub API ngày 27/12/2026. **Chưa cài, chưa chạy**: tính năng dưới đây là theo repo.

|           |                                                                                                |
| --------- | ---------------------------------------------------------------------------------------------- |
| Phiên bản | v0.1.1, ngày 26/12/2026                                                                        |
| Giấy phép | Apache-2.0 cho app. Mỗi model có giấy phép riêng                                               |
| Tuổi      | Repo tạo ngày 25/12/2026, bản đầu tiên ra cùng ngày                                            |
| Cộng đồng | 33 sao, 16 fork, chưa có issue nào (27/12/2026)                                                |
| Hệ máy    | macOS 13.3+ chip Apple, Windows 10/11 64-bit, Ubuntu 24.04+ 64-bit. Không có bản cho Mac Intel |
| Gói tải   | 31–51 MB, chưa gồm model                                                                       |
| Công nghệ | Go, Wails 3, React, Tailwind, SQLite. Chạy model bằng llama.cpp, transcribe.cpp và ComfyUI     |

## Làm được gì

- **Chat với tệp:** đọc PDF, Word, Excel, CSV, text, Markdown. Muốn sửa tệp thì app cho xem thay đổi, chờ đồng ý và giữ bản cũ. Tìm web chỉ khi bật, mỗi trang mới đều hỏi trước.
- **Báo cáo từ Excel/CSV:** doanh thu, công nợ, tồn kho, chấm công và các bảng khác, xuất ra trang web hoặc PDF. Model chỉ ghép cột, còn con số do code tính.
- **18 quy trình có sẵn:** biên bản họp, phụ đề video, tóm tắt và dịch nhiều tài liệu, so hai phiên bản, chuyển giấy tờ thành bảng, viết bài cho nhiều kênh. Có thể sao chép rồi kéo thả các bước để sửa, xuất và nhập bằng tệp.
- **Khác:** dịch file Word giữ bố cục, kho kiến thức từ tài liệu riêng, nói thay cho gõ, đọc câu trả lời bằng tiếng Việt, tạo và sửa ảnh, ghép trang phục lên người mẫu AI.

## Cài đặt

Tải ở [trang phát hành](https://github.com/viettranx/emree-app/releases/latest), hoặc chạy một lệnh:

```sh
curl -fsSL https://emree.app/install.sh | sh   # macOS, Ubuntu
```

```powershell
irm https://emree.app/install.ps1 | iex        # Windows
```

Script cho macOS và Ubuntu trong repo tải gói từ GitHub và đối chiếu SHA-256 trước khi cài. Quy trình phát hành có bước ký và gửi Apple kiểm duyệt bản Mac. Bộ cài Windows **chưa ký**, nên SmartScreen sẽ cảnh báo. Muốn kiểm tra nguồn gốc gói:

```sh
gh attestation verify emree-local-ai-mac-arm64.dmg --repo viettranx/emree-app
```

## Model và cấu hình máy

Dung lượng tải lấy từ [danh mục model](https://github.com/viettranx/emree-app/blob/main/catalogue/catalogue.json), bản nén nhỏ nhất của mỗi model, gồm cả phần đọc ảnh nếu có:

| Việc                    | Model                                    |        Tải về |
| ----------------------- | ---------------------------------------- | ------------: |
| Chat, máy yếu           | Gemma 3 4B, Qwen3.5 4B, Gemma 4 E2B      |    3,3–4,3 GB |
| Chat, máy vừa           | Gemma 4 E4B, SEA-LION 9B, Gemma 4 12B    |    6,1–7,2 GB |
| Chat, máy mạnh          | Gemma 4 26B, Gemma 4 31B, Qwen4 35B      |  15,6–29,6 GB |
| Dịch                    | Hy-MT3 1.8B, 7B                          | 1,3 và 5,1 GB |
| Chuyển giọng nói ra chữ | Whisper large-v3 Turbo, Whisper large-v3 | 0,9 và 1,7 GB |

Ngoài ra có PaddleOCR-VL để đọc bản scan, [VieNeu-TTS](/Technology/AI/Tools/Voice%20Cloning/VieNeu%20TTS.md) v3 Turbo để đọc tiếng Việt, Z-Image Turbo và MiniMax H3 cho ảnh và clip. Máy không có mạng có thể nhập model từ thư mục hoặc USB.

Phải còn bộ nhớ cho ngữ cảnh và vùng làm việc, nên RAM cần nhiều hơn dung lượng tải. Từ v0.1.1, Qwen4 và Gemma 4 26B có thể nằm một phần trên card, một phần trong RAM. Tạo ảnh và clip cần card NVIDIA.

## Riêng tư

Theo repo, app không có tài khoản, không đo đạc người dùng. App chỉ ra mạng để tải thứ người dùng yêu cầu, xem bản mới (tắt được) và tìm web khi được bật. Quy tắc của dự án là mọi kết nối phải đi qua gói `internal/netgate`, có test chặn chỗ đi vòng. Tôi chưa đo lưu lượng mạng để kiểm lại điều này.

## Giới hạn

- Mới vài ngày tuổi, chưa có đánh giá độc lập. Tác giả nói tốc độ của Qwen4 và cách chia model giữa card với RAM chưa được đo trên nhiều máy.
- Cả 41 mục trong danh mục model đều ghi `provisional`, phần kiểm chất lượng ghi `not_run`. Mức bộ nhớ của 25 mục là số tính ra, 12 mục là số đo.
- Gói tải sẵn dùng Vulkan cho card đồ hoạ. Muốn llama.cpp chạy bằng CUDA thì phải tự build, gói khi đó khoảng 660 MB.
- MiniMax H3 không được dùng ở EU, Anh, Hàn Quốc và Mỹ. Gemma 3 theo điều khoản riêng của Google.
- Model nhỏ vẫn trả lời sai. Tài liệu của app cũng nhắc điều này.

## Khi nào nên dùng

- **Đáng thử:** người dùng Việt cần xử lý hợp đồng, bảng tính, bản ghi âm mà không muốn đưa lên dịch vụ ngoài, và không muốn tự cấu hình model.
- **Chưa hợp:** cần API để ghép vào phần mềm khác thì [LM Studio hoặc Ollama](/Technology/AI/Tools/Runtime/Local%20Runtime%20Tools.md) đúng việc hơn. Cần độ ổn định lâu dài thì nên chờ thêm vài bản.

## Liên quan

- [Local Runtime Tools](/Technology/AI/Tools/Runtime/Local%20Runtime%20Tools.md)
- [VieNeu-TTS](/Technology/AI/Tools/Voice%20Cloning/VieNeu%20TTS.md)

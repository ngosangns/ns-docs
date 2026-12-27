---
area: technology
domain: coding-agents
type: tool
title: shorts-kit
description: "shorts-kit (howznguyen/shorts-kit, MIT) là bộ skill cho coding agent cùng thư viện Remotion để làm video ngắn có lời đọc và video quảng cáo, có giọng tiếng Việt chạy trên máy."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - coding-agents
  - skills
  - video
  - remotion
  - tts
resource: https://github.com/howznguyen/shorts-kit
---

# shorts-kit

[howznguyen/shorts-kit](https://github.com/howznguyen/shorts-kit) ([trang dự án](https://howznguyen.dev/projects/shorts-kit)) giúp làm video dọc cho TikTok, YouTube Shorts, Reels và video quảng cáo 9:16 hoặc 16:9, bằng cách nói chuyện với coding agent. Agent đi theo các skill: kiểm chứng dữ kiện, chọn mạch kể, viết kịch bản, tạo giọng, dựng cảnh, xem ảnh tĩnh, render, làm ảnh bìa và chú thích. Bạn duyệt rồi **tự đăng**, bộ kit không đăng gì.

Ngày 28/12/2026: khoảng 252 sao, MIT, bản v2.2.0 (26/11/2026). Mới đọc README, chưa cài, chưa dựng thử.

## Có gì

- 10 skill (`sk-*`) cho Claude Code và agent đọc `AGENTS.md` như Codex, OpenCode.
- `SOUL.md`: bộ luật của kênh (giọng văn, vùng an toàn, phụ đề, âm thanh, dữ kiện).
- 20 mạch kể chuyện và hơn 160 công thức chuyển động.
- Sổ dữ kiện: mỗi câu trong kịch bản phải có nguồn đã kiểm, linter bắt buộc.
- Thư viện Remotion: phụ đề theo từng từ, chữ động, bản đồ vệ tinh, quả địa cầu 3D, biểu đồ, Three.js, 8 hiệu ứng âm thanh CC0.
- Dùng được giọng hoặc video tự quay: Whisper chép lời và đề xuất cắt từ đệm, đoạn lặng.
- Trang xem trước chạy trên máy.

## Cần gì

Bun 1.3 trở lên, ffmpeg, một coding agent và một giọng đọc:

| Giọng      | Dùng khi                | Ghi chú                                                                                                                                              |
| ---------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `edge`     | Mặc định cho tiếng Anh  | Miễn phí, không cần khoá, đôi khi không phản hồi                                                                                                     |
| `vieneu`   | Mặc định cho tiếng Việt | [VieNeu-TTS](Technology/AI/Tools/Voice%20Cloning/VieNeu%20TTS.md), chạy offline trên CPU, model khoảng 600 MB; chỉ nhân bản giọng mình có quyền dùng |
| ElevenLabs | Cần chất lượng cao      | Trả phí, cần API key                                                                                                                                 |

```bash
git clone https://github.com/howznguyen/shorts-kit.git
cd shorts-kit && bun install
```

Sau đó mở agent trong thư mục và nói `set up the kit for my channel`, rồi `make a video about <chủ đề>`.

## Lưu ý giấy phép

- Mã của kit là MIT, nhưng [Remotion](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) có giấy phép riêng: miễn phí cho cá nhân, tổ chức phi lợi nhuận và công ty tối đa 3 nhân viên; công ty lớn hơn phải mua.
- GSAP dùng giấy phép miễn phí riêng của Webflow, không phải MIT.
- Ảnh vệ tinh EOX (CC BY 4.0) phải ghi nguồn.
- Kit không kèm nhạc.

## Về số lượt xem

Tác giả nói bộ luật lấy từ một kênh đạt khoảng 120 nghìn lượt xem ở video tốt nhất sau hai tháng, cũng có video chỉ vài trăm. Đây là số của tác giả; chính họ viết rằng việc chọn chủ đề quyết định lượt xem nhiều hơn bộ kit.

## Xem thêm

- [Remotion Agent Skills](Technology/AI/Tools/Agents/Remotion%20Agent%20Skills.md)
- [Stickman Video Director](Technology/AI/Tools/Agents/Stickman%20Video%20Director.md)

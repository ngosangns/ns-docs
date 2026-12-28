---
area: technology
domain: agents
type: tool
title: Infinitary
description: Infinitary (infinitary-labs/infinitary-apps, MIT) là app desktop miễn phí điều phối nhiều coding agent, người dùng nói chuyện với một "first mate" và nhận lại thẻ quyết định hoặc kết quả.
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - agents
  - coding-agents
  - orchestration
resource: https://github.com/infinitary-labs/infinitary-apps
---

# Infinitary

[infinitary-labs/infinitary-apps](https://github.com/infinitary-labs/infinitary-apps) ([getinfinitary.com](https://getinfinitary.com/)) là app desktop điều phối coding agent: bạn gõ hoặc nói yêu cầu với một "first mate", nó lập kế hoạch và giao từng việc cho một "crewmate" làm trong bản sao làm việc riêng. Kết quả trở về dạng thẻ, mỗi thẻ là một quyết định cần chọn hoặc một kết quả kèm ảnh, bản ghi, kết quả test. Của Infinitary Labs, Inc., cùng tác giả dự án [firstmate](https://github.com/kunchenguid/firstmate). Giấy phép MIT, có phần thành phần giấy phép riêng ghi trong `NOTICE`.

Ngày 28/12/2026: khoảng 2 nghìn sao, repo tạo tháng 11/2026, bản mới nhất v0.8.23-alpha.288, ra vài bản mỗi ngày. Mới đọc README và GitHub API, chưa cài, chưa chạy; các tính năng dưới đây theo mô tả của tác giả.

## Có gì

- Dùng gói hoặc API key sẵn có: Claude (qua Claude Code đã cài), Codex, Grok, Copilot, Kimi Code, OpenRouter, Amazon Bedrock, API tự cấu hình. Tự chọn model theo từng việc.
- Crewmate tự chạy test của dự án, có thể được review độc lập; mặc định hỏi trước khi merge.
- Chạy việc theo lịch, lưu cách bạn thích làm thành trí nhớ, tự làm widget.
- Nối thêm máy Mac, Linux, Windows qua mạng riêng.

## Cài

macOS (Apple silicon, Intel), Linux (x64, ARM64), Windows 11 x64 còn thử nghiệm và bộ cài chưa ký. Có app iPhone, iPad. Trên Mac còn cài được bằng `brew install --cask infinitary-labs/tap/infinitary`. Máy chạy first mate cần thức để việc chạy tiếp.

## Lưu ý

- Theo README, nội dung làm việc đi thẳng tới nhà cung cấp model và GitHub hoặc GitLab của dự án, không qua Infinitary.
- Bản cài đặt gửi số liệu sử dụng ẩn danh kèm mã cài đặt ngẫu nhiên, tắt ở **Settings → General → Sharing**. Lần kiểm tra cập nhật đầu mỗi ngày và mỗi tháng vẫn được đếm, không kèm mã.
- Chạy nhiều agent tự động bằng gói thuê bao cá nhân cần đối chiếu điều khoản của nhà cung cấp.
- Vẫn là bản alpha, thay đổi rất nhanh.

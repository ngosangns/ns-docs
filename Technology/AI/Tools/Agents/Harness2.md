---
area: technology
domain: agent-infrastructure
type: tool
title: Harness2
description: "Harness² (google-research/harness2, Apache-2.0) là framework của Google Research cho recursive agent harnessing trên JobBench, LAB và WorkBuddy-Bench; kiểm tra 30/12/2026, kết quả benchmark là số tự công bố, chưa thấy tái lập độc lập."
timestamp: "2026-12-30T00:00:00.000Z"
tags:
  - technology
  - agent-infrastructure
  - agents
  - harness
  - benchmark
resource: https://github.com/google-research/harness2
---

# Harness²

[Harness²](https://github.com/google-research/harness2) ([harness2.github.io](https://harness2.github.io)) là framework của Google Research cho "recursive agent harnessing" trong môi trường mở, giữ nguyên trọng số model. Framework có hai tầng đệ quy:

- **Tầng task:** với mỗi task, vòng Propose–Probe–Compose đề xuất sửa harness, dò tác động trên cùng task rồi ghép harness mới từ khác biệt hành vi, không dùng feedback đáp án đúng.
- **Tầng harnessing:** sau mỗi task, cập nhật một "improvement harness" bền vững bằng các harness đã nhận và bài học có bằng chứng để dẫn đường cho task sau.

README mô tả 8 thành phần harness sửa được: system prompt, guardrails, memory, tool guidance, subagents, skills, scripts và plugins. Bài báo là arXiv `2610.14224`.

## Dùng thế nào

- **Cài:** yêu cầu Linux, Python 3.12 và `uv`. Chạy `uv venv --python 3.12 .venv`, kích hoạt, `uv pip install -e '.[render]'`. Demo local `harness2-demo --output runs/demo --k 2` chạy được không cần credential model.
- **Benchmark cần model:** cài thêm Node.js 20+, Google Cloud CLI, cấu hình Vertex AI trong `.env` (và đăng nhập `gcloud`); LAB cần Pandoc và Poppler, WorkBuddy-Bench cần Docker. Chạy ví dụ `harness2-setup lab`, `harness2 --bench lab --k 1 --mode parallel ...`, rồi `harness2-judge` và `harness2-report`. Có thể chọn `--mode sequential`, `--substrate cx` để dùng Codex thay executor OpenCode mặc định.
- **Benchmark hỗ trợ:** JobBench (việc chuyên môn), LAB (pháp lý), WorkBuddy-Bench (văn phòng, web và code). Chạy model tốn phí API.

Kiểm tra ngày 30/12/2026 qua README, `LICENSE`, GitHub API, trang web và thread Hacker News; chưa cài, chưa chạy demo hay benchmark.

| Mục       | Thông tin                                                                                                                                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Giấy phép | Apache-2.0. Mã bên thứ ba, benchmark và dataset trong repo giữ giấy phép gốc. README ghi rõ đây không phải sản phẩm được Google hỗ trợ chính thức và không thuộc chương trình Google OSS VRP.                                        |
| Hoạt động | GitHub 30/12/2026: 34.001 sao, 3.325 fork, 253 issue mở; repo tạo 06/10/2026, push gần nhất 02/11/2026, ngôn ngữ Python, chưa lưu trữ, không có GitHub release.                                                                      |
| Kết quả   | README nói một bước Harness² cải thiện GLM-5 và Gemini 3.5 Flash so với harness gốc, tối đa 11,5 điểm trên WorkBuddy-Bench, 4,5 điểm trên JobBench và 11,8 điểm phần trăm ở partial pass rate của LAB. Đây là số do tác giả công bố. |

## Lưu ý

- **Chưa có tái lập độc lập:** đã kiểm tra cùng ngày 30/12/2026, chưa tìm thấy bản tái lập độc lập nào cho các số benchmark; chỉ có số của tác giả. Thread Hacker News ngày 19/10/2026 đạt 81 điểm, 19 bình luận, phản hồi không nồng nhiệt.
- **Chạy agent tự do mạng:** README ghi executor có mạng không giới hạn và Codex chạy với sandbox tắt. Rubric benchmark công khai có thể truy cập online, nên README yêu cầu cấu hình giới hạn mạng trước khi đánh giá để tránh lộ đáp án/tiêu chí chấm.
- **Chưa cài chạy:** chưa kiểm chứng thời gian, chi phí API, độ ổn định hay chất lượng harness sinh ra; repo đã gần hai tháng không có push mới tính từ lúc kiểm tra.

> **See also:** [Agent Infrastructure And Platforms](/Technology/AI/Tools/Agents/Agent%20Infrastructure%20And%20Platforms) · [Learn Harness Engineering](/Technology/AI/Write%20Ups/Learn%20Harness%20Engineering) · [OpenMausBot](/Technology/AI/Tools/Agents/OpenMausBot)

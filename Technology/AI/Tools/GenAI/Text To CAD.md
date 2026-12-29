---
area: technology
domain: genai
type: tool
title: text-to-cad
description: "text-to-cad (earthtojake/text-to-cad, MIT, v0.11.31) là plugin cho coding agent viết model CAD bằng Python (build123d/OpenCASCADE), xuất STEP/STL/3MF/GLB/DXF, kèm kiểm tra gia công, FEA, mạch KiCad và render; kiểm tra 30/12/2026."
timestamp: "2026-12-30T00:00:00.000Z"
tags:
  - technology
  - genai
  - cad
  - agents
  - 3d
resource: https://github.com/earthtojake/text-to-cad
---

# text-to-cad

[text-to-cad](https://github.com/earthtojake/text-to-cad) ([texttocad.dev](https://www.texttocad.dev)) là bộ plugin và skill cho coding agent để thiết kế sản phẩm vật lý bằng AI. Người dùng mô tả chi tiết hoặc cụm lắp; agent viết model thành script Python dùng `build123d` và `OpenCASCADE`, chạy script để dựng model rồi mở trong viewer. Model xuất được STEP, STL, 3MF, GLB và DXF cho cắt laser/waterjet. Ngoài chi tiết và cụm lắp, repo còn có skill cho model SDF (implicit), mạch KiCad (ERC/DRC), kiểm tra chế tạo, kiểm tra ứng suất bằng CalculiX, bản vẽ kỹ thuật PDF, render bằng Blender, gửi dịch vụ cắt/in 3D và mô tả robot cho ROS/MoveIt/MuJoCo.

Kiểm tra ngày 30/12/2026 qua README, GitHub API, PyPI `cad`, file `VERSION` và trang `texttocad.dev`; chưa chạy script cài, chưa cài `cad` và chưa thử sinh model.

## Dùng thế nào

- **Cài tự động:** macOS/Linux chạy `curl -fsSL https://texttocad.dev/install.sh | sh`; Windows PowerShell chạy `irm https://www.texttocad.dev/install.ps1 | iex`. Script cài `uv` nếu thiếu, cài CLI `cad`, rồi cài plugin vào từng app agent tìm thấy và bật tự cập nhật. Chưa đọc nội dung script.
- **Agent hỗ trợ:** README liệt kê Claude Code, Codex, Cursor, Gemini CLI, Grok Build, Antigravity, Devin CLI, Factory Droid, GitHub Copilot CLI, Kimi Code, Muse, Pi, Qwen Code, Amp, Cline, Goose, Hermes Agent, Kilo Code, Kiro CLI, OpenClaw, OpenCode, Roo Code, Trae và Windsurf; có hướng dẫn cài tay từng app trong `docs/install.md`.
- **Gói Python:** PyPI `cad` bản 0.11.31, yêu cầu Python >=3.11, theo mô tả là thư viện model CAD dạng Python kèm lệnh `cad`, server và viewer. Repo có `VERSION` là `0.11.31`.

| Mục       | Thông tin                                                                                                                                                                                                                    |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Giấy phép | MIT cho mã dự án. Các thư viện/công cụ đi kèm (`build123d`, `OpenCASCADE`, KiCad, CalculiX, Blender…) theo giấy phép riêng; chưa đối chiếu từng cái.                                                                         |
| Hoạt động | GitHub 30/12/2026: 29.569 sao, 2.835 fork, 54 issue mở; repo tạo 22/04/2026, push gần nhất 29/12/2026, ngôn ngữ Python. Release mới nhất `v0.11.31` ngày 29/12/2026, trùng `VERSION` và PyPI. Repo rất active, nhiều commit. |

## Lưu ý

- **Telemetry bật mặc định:** README ghi mặc định gửi thống kê dùng và báo lỗi kèm ID ngẫu nhiên, không gửi file, đường dẫn hay prompt; có trang privacy policy hướng dẫn tắt. Chưa kiểm tra lưu lượng mạng thực tế.
- **Phụ thuộc ngoài:** các tính năng kiểm tra gia công, FEA, render, PCB và gửi xưởng dùng thêm công cụ ngoài; chưa cài hay chạy thử nên chưa biết mức độ hoạt động thực tế. Chất lượng model do agent sinh chưa được đo.
- **Phạm vi:** repo cung cấp skill/plugin và CLI, không phải CAD desktop; README có nêu một app Studio của cộng đồng nhưng không thuộc repo này.

> **See also:** [3D Models](/Technology/AI/Tools/GenAI/3D%20Models) · [SolveSpace](/Technology/Tools%20And%20Utilities/Tools/SolveSpace)

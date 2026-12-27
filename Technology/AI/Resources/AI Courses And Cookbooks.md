---
area: technology
domain: ai
type: resource
title: Khoá học và cookbook AI trên GitHub
description: Tám repo GitHub để học và tra cứu khi làm ứng dụng AI, từ mạng nơ-ron viết tay đến agent, kèm giấy phép, tình trạng cập nhật và thứ tự học gợi ý.
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - ai
  - course
resource: https://github.com/microsoft/generative-ai-for-beginners
---

# Khoá học và cookbook AI trên GitHub

Tám repo chia hai loại: **khoá học** đi theo thứ tự từ đầu, và **cookbook** là kho ví dụ để tra khi cần. Số sao, giấy phép và ngày cập nhật lấy từ GitHub ngày 28/12/2026. Mới đọc README và danh sách thư mục, chưa chạy ví dụ nào.

## Khoá học

| Repo                                                                                                        | Nội dung                                                                                                                                                                             | Cần gì để chạy                                                                 | Sao, giấy phép, cập nhật                            |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------- |
| [karpathy/nn-zero-to-hero](https://github.com/karpathy/nn-zero-to-hero)                                     | Loạt video viết mạng nơ-ron từ đầu: backpropagation (micrograd), rồi mô hình ngôn ngữ (makemore) tiến dần đến GPT; notebook và bài tập đi kèm                                        | Python, nhớ chút giải tích phổ thông                                           | 26,8 nghìn, MIT, 08/2024                            |
| [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners)           | 21 bài: LLM, viết prompt, chat, tìm kiếm, function calling, RAG, fine-tuning, bảo mật; bài "Build" có Python và TypeScript                                                           | Azure OpenAI, Microsoft Foundry, OpenAI API hoặc Foundry Local (chạy trên máy) | 126 nghìn, MIT, 12/2026                             |
| [microsoft/ai-agents-for-beginners](https://github.com/microsoft/ai-agents-for-beginners)                   | 18 bài về agent: tool use, agentic RAG, lập kế hoạch, nhiều agent, giao thức, context và memory, triển khai, bảo mật                                                                 | Microsoft Agent Framework; ví dụ trên cloud cần gói Azure                      | 84,2 nghìn, MIT, 12/2026                            |
| [huggingface/agents-course](https://github.com/huggingface/agents-course)                                   | Khoá miễn phí 4 phần về agent: khái niệm, `smolagents`, LlamaIndex, LangGraph, có đánh giá và bài cuối chấm theo benchmark. Đọc tại [hf.co/learn](https://hf.co/learn/agents-course) | Tài khoản Hugging Face                                                         | 37,3 nghìn, Apache-2.0, 12/2026                     |
| [anthropics/prompt-eng-interactive-tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) | 9 chương viết prompt cho Claude, có bài tập và đáp án, thêm phụ lục về nối chuỗi prompt và tool use                                                                                  | Claude API hoặc Amazon Bedrock                                                 | 41 nghìn, không ghi giấy phép, **đã ngừng bảo trì** |

## Cookbook

| Repo                                                                                      | Nội dung                                                                                                                       | Sao, giấy phép, cập nhật        |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------- |
| [anthropics/claude-cookbooks](https://github.com/anthropics/claude-cookbooks)             | Công thức cho Claude: phân loại, RAG, tóm tắt, tool use, ảnh, sub-agent, đánh giá, giảm chi phí và độ trễ, Agent SDK           | 56,9 nghìn, MIT, 12/2026        |
| [openai/openai-cookbook](https://github.com/openai/openai-cookbook)                       | Ví dụ chạy được cho OpenAI API, phần lớn bằng Python; công thức cũ nằm trong kho lưu trữ riêng và có thể dùng model, API đã cũ | 78,8 nghìn, MIT, 12/2026        |
| [GoogleCloudPlatform/generative-ai](https://github.com/GoogleCloudPlatform/generative-ai) | Notebook và app mẫu trên Google Cloud: Gemini, agent (ADK), embedding, RAG, tạo ảnh và video, triển khai model mở              | 18,2 nghìn, Apache-2.0, 12/2026 |

## Thứ tự học gợi ý

Đây là gợi ý của người ghi, không phải của các tác giả.

1. Muốn **làm ứng dụng**: `generative-ai-for-beginners`, rồi một trong hai khoá agent (`ai-agents-for-beginners` nếu dùng hệ Microsoft, `agents-course` nếu muốn mã nguồn mở).
2. Muốn **hiểu model bên trong**: `nn-zero-to-hero`.
3. Khi đang làm một tính năng cụ thể: tra cookbook của đúng nhà cung cấp đang dùng.

## Lưu ý

- `prompt-eng-interactive-tutorial` viết cho các model đã nghỉ (dùng Claude 3 Haiku). README nói repo sẽ được lưu trữ từ ngày 21/12/2026 và chỉ sang tài liệu prompting của Anthropic và Claude Academy. Lúc kiểm tra, GitHub chưa đánh dấu lưu trữ.
- Repo này không ghi giấy phép, nên đừng chép nội dung vào sản phẩm của mình.
- Phần lớn ví dụ gọi API trả phí.

## Xem thêm

- [Learning Resources](Technology/AI/Resources/Learning%20Resources.md)
- [LLM Learning Resources](Technology/AI/Resources/LLM%20Learning%20Resources.md)

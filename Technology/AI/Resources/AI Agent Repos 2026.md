---
area: technology
domain: ai
type: resource
title: Mười sáu repo agent AI trên GitHub
description: "Mười sáu repo agent AI chia bốn nhóm (điều phối đa agent, coding agent, trí nhớ và suy luận, công cụ và quan sát): việc chính, giấy phép, ngôn ngữ, tình trạng bảo trì và các repo đã đổi tên hoặc chuyển nhà, kiểm tra ngày 29/12/2026."
timestamp: "2026-12-29T00:00:00.000Z"
tags:
  - technology
  - ai
  - agents
  - multi-agent
  - coding-agents
  - memory
  - observability
resource: https://github.com/camel-ai/camel
---

# Mười sáu repo agent AI trên GitHub

Mười sáu repo trong danh sách chủ nhà, xếp theo bốn nhóm. Ngày 29/12/2026, kiểm tra từng repo bằng GitHub API (`gh api`), đọc README và file giấy phép; chưa cài hay chạy repo nào. Số sao làm tròn theo thời điểm kiểm tra.

## Bốn nhóm trong một cái nhìn

| Nhóm                | Repo                                          | Giải quyết việc gì                                                                           | Đặc điểm chung                                   | Tình trạng 29/12/2026                                                                                                   |
| ------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Điều phối đa agent  | CAMEL, MetaGPT, Atomic Agents, GPTSwarm, Burr | Dựng hệ nhiều agent, phân vai hoặc mô hình hoá luồng chạy thành đồ thị, máy trạng thái       | Chủ yếu Python; toàn bộ Apache-2.0 hoặc MIT      | CAMEL, Atomic Agents, Burr còn active; MetaGPT chững lại từ 01/2026; GPTSwarm thưa từ 02/2026                           |
| Coding agent        | SWE-agent, OpenHands, Agent Zero              | Agent sửa issue, điều phối coding agent hoặc tự làm việc trong máy Linux                     | Đều MIT; Python hoặc TypeScript                  | SWE-agent đã bị `mini-swe-agent` thay thế; OpenHands rất active và đổi hướng sang Agent Canvas; Agent Zero còn cập nhật |
| Trí nhớ và suy luận | DSPy, Mem0, Letta, STORM                      | Tối ưu cách gọi model, nhớ dài hạn, agent có trạng thái, viết báo cáo có trích dẫn           | MIT hoặc Apache-2.0; chủ yếu Python              | DSPy, Mem0, Letta Code active; STORM dừng từ 09/2025; repo Letta cũ giờ chỉ còn tài liệu                                |
| Công cụ và quan sát | Skyvern, E2B, AgentOps, Composio              | Tự động hoá trình duyệt, sandbox chạy mã, theo dõi/đánh giá agent, tích hợp tool và xác thực | Python và/hoặc TypeScript; Skyvern dùng AGPL-3.0 | Skyvern, E2B, Composio active; AgentOps chững lại từ giữa 2026                                                          |

Bốn nhóm không cùng tầng: nhóm điều phối là framework để tự dựng hệ agent; nhóm coding agent là sản phẩm dùng được ngay; nhóm trí nhớ và suy luận gồm cả thư viện, lớp lưu trữ lẫn mã nghiên cứu; nhóm công cụ và quan sát là hạ tầng lắp vào agent khác. Vì vậy nên chọn theo tầng đang thiếu chứ không so thẳng theo số sao.

## Điều phối đa agent

| Repo                                                                    | Làm gì                                                                                                                                                               | Giấy phép  | Ngôn ngữ                 |        Sao | Tình trạng 29/12/2026                                                                                                                   |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ------------------------ | ---------: | --------------------------------------------------------------------------------------------------------------------------------------- |
| [camel-ai/camel](https://github.com/camel-ai/camel)                     | Framework đa agent: dựng hệ agent cộng tác, vai, công cụ và bộ nhớ; tác giả hướng tới nghiên cứu "scaling law of agents"                                             | Apache-2.0 | Python                   | 18,2 nghìn | Active: commit 21/12/2026; release v0.2.90 (22/03/2026)                                                                                 |
| [FoundationAgents/MetaGPT](https://github.com/FoundationAgents/MetaGPT) | Mô phỏng công ty phần mềm nhiều agent (quản lý sản phẩm, kiến trúc sư, kỹ sư), biến yêu cầu một dòng thành user story, thiết kế, API và mã; nay gắn với sản phẩm MGX | MIT        | Python                   | 71,9 nghìn | Chững lại: commit cuối 21/01/2026; release cuối v0.8.1 (22/04/2024); chưa lưu trữ                                                       |
| [Eigenwise/atomic-agents](https://github.com/Eigenwise/atomic-agents)   | Framework nhẹ, ghép pipeline agent từ các khối một nhiệm vụ (agent, tool, context provider), dễ thay và tái dùng                                                     | MIT        | Python                   |  6,4 nghìn | Active: commit 26/12/2026; release v2.17.0 (22/12/2026). Tổ chức đổi tên từ BrainBlend-AI sang Eigenwise                                |
| [metauto-ai/GPTSwarm](https://github.com/metauto-ai/GPTSwarm)           | Framework dạng đồ thị cho agent LLM: agent là node, tối ưu cấu trúc bằng RL hoặc prompt optimization, hướng self-improving swarm                                     | MIT        | Python                   |  1,1 nghìn | Ít hoạt động: commit cuối 05/02/2026; không có release trên GitHub; đã tắt issue                                                        |
| [apache/burr](https://github.com/apache/burr)                           | Framework Python xây ứng dụng và agent có trạng thái dưới dạng máy trạng thái/đồ thị, kèm trace, lưu trạng thái và chạy trên hạ tầng của mình                        | Apache-2.0 | Python (thêm TypeScript) |  2,6 nghìn | Active: commit 24/12/2026; release v0.43.0-incubating (29/08/2026). Đã chuyển từ DAGWorks-Inc sang apache, tên Apache Burr (incubating) |

## Coding agent

| Repo                                                          | Làm gì                                                                                                                                                                                       | Giấy phép                                            | Ngôn ngữ   |        Sao | Tình trạng 29/12/2026                                                                                                                                          |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- | ---------- | ---------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [SWE-agent/SWE-agent](https://github.com/SWE-agent/SWE-agent) | Agent nhận issue GitHub và tự sửa bằng LM; nghiên cứu của Princeton/Stanford (NeurIPS 2024)                                                                                                  | MIT                                                  | Python     | 21,1 nghìn | Bị thay thế: README khuyên chuyển sang [mini-swe-agent](https://github.com/SWE-agent/mini-swe-agent); commit cuối 16/07/2026; release cuối v1.1.0 (22/05/2025) |
| [OpenHands/OpenHands](https://github.com/OpenHands/OpenHands) | README hiện giới thiệu **Agent Canvas**, bảng điều khiển tự host để chạy OpenHands, Claude Code, Codex, Gemini, Pi, OpenCode hoặc agent tương thích ACP trên backend local, remote hay cloud | MIT                                                  | TypeScript | 96,6 nghìn | Rất active: commit 28/12/2026; release v1.60.0 (24/12/2026). Tổ chức đổi tên từ All-Hands-AI sang OpenHands                                                    |
| [agent0ai/agent-zero](https://github.com/agent0ai/agent-zero) | Agent AI có môi trường Linux riêng (terminal, trình duyệt, desktop XFCE), chạy trong sandbox và có thể nối tới file trên máy; kèm A0 Launcher                                                | MIT (file LICENSE); GitHub API ghi Other/NOASSERTION | Python     | 20,3 nghìn | Còn cập nhật: release v2.16 (17/11/2026); commit main 20/11/2026; có push tháng 12/2026                                                                        |

## Trí nhớ và suy luận

| Repo                                                          | Làm gì                                                                                                                                                                                       | Giấy phép  | Ngôn ngữ                                                    |                                        Sao | Tình trạng 29/12/2026                                                                                                                          |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------- | -----------------------------------------: | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy)       | Framework "lập trình thay vì viết prompt" cho LLM: viết module Python, optimizer biên dịch và tối ưu prompt/trọng số cho classifier, RAG hay vòng lặp agent                                  | MIT        | Python                                                      |                                 39,7 nghìn | Active: commit 28/12/2026; release 3.5.1 (18/12/2026)                                                                                          |
| [mem0ai/mem0](https://github.com/mem0ai/mem0)                 | Lớp trí nhớ cho agent: lưu và trích ký ức theo user, session, agent; SDK Python/Node.js/CLI, có bản managed                                                                                  | Apache-2.0 | Python (thêm TypeScript)                                    |                                 71,1 nghìn | Active: commit 16/12/2026; release Python v2.2.1 và TypeScript ts-v3.3.1 (25/09/2026). Có note riêng: [Mem0](/Technology/AI/Tools/Memory/Mem0) |
| [letta-ai/letta](https://github.com/letta-ai/letta)           | Agent có trạng thái, tự viết lại bộ nhớ (trước là MemGPT). Repo `letta` giờ chỉ còn tài liệu trên `main`; mã đang phát triển ở [letta-ai/letta-code](https://github.com/letta-ai/letta-code) | Apache-2.0 | `letta`: không còn mã trên `main`; `letta-code`: TypeScript | 25,9 nghìn (letta), 4,1 nghìn (letta-code) | Chuyển nhà: `letta` push cuối 18/10/2026, V1 API server cũ nằm ở nhánh `archive`; `letta-code` active, release v0.34.128 (29/12/2026)          |
| [stanford-oval/storm](https://github.com/stanford-oval/storm) | Hệ thống nghiên cứu chủ đề rồi viết báo cáo dài có trích dẫn; kèm Co-STORM (người và AI cùng dựng dàn ý). Của Stanford OVAL                                                                  | MIT        | Python                                                      |                                 32,1 nghìn | Gần như dừng: commit cuối 30/09/2025; release cuối v1.1.0 (23/01/2025); chưa lưu trữ                                                           |

## Công cụ và quan sát

| Repo                                                            | Làm gì                                                                                                                                                                                    | Giấy phép  | Ngôn ngữ                     |        Sao | Tình trạng 29/12/2026                                                                           |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- | ---------------------------- | ---------: | ----------------------------------------------------------------------------------------------- |
| [Skyvern-AI/skyvern](https://github.com/Skyvern-AI/skyvern)     | Tự động hoá quy trình trên trình duyệt bằng LLM và thị giác máy tính; SDK tương thích Playwright và trình dựng workflow không cần mã                                                      | AGPL-3.0   | Python (thêm TypeScript)     | 23,8 nghìn | Rất active: commit 29/12/2026; release v1.0.59 (19/12/2026)                                     |
| [e2b-dev/E2B](https://github.com/e2b-dev/E2B)                   | Hạ tầng sandbox cô lập chạy mã do AI sinh, có SDK Python và JavaScript/TypeScript                                                                                                         | Apache-2.0 | Python (thêm TypeScript)     | 15,4 nghìn | Active: commit 23/12/2026; các tag SDK mới nhất ngày 23/12/2026, gồm `@e2b/python-sdk@2.68.1`   |
| [AgentOps-AI/agentops](https://github.com/AgentOps-AI/agentops) | Nền tảng quan sát và devtool cho agent: theo dõi lượt chạy, chi phí, benchmark, đánh giá; SDK tích hợp CrewAI, Agno, OpenAI Agents SDK, LangChain, AutoGen, CAMEL và nhiều framework khác | MIT        | Python (thêm TypeScript)     |  6,1 nghìn | Chậm lại: commit cuối 25/06/2026; release mới nhất 0.4.21 (29/08/2025); chưa lưu trữ            |
| [ComposioHQ/composio](https://github.com/ComposioHQ/composio)   | Lớp tích hợp tool cho agent: hơn 2.000 toolkit có xác thực sẵn (README ghi vậy, mô tả GitHub ghi 2.500+), session theo người dùng, trigger, tool search và sandbox thực thi               | MIT        | TypeScript (thêm Python SDK) | 31,8 nghìn | Active: commit 28/12/2026; nhánh mặc định là `next`; release `@composio/cli@0.6.9` (20/12/2026) |

## Link rút gọn, đổi tên và giấy phép đáng chú ý

- **Link rút gọn `t.co`:** cả 16 link đều mở tới GitHub; 13 link tới đúng repo được ghi, 3 link tới repo khác vì đổi tên:
  - `t.co/yT2Uq9woWD` tới `Eigenwise/atomic-agents`, không phải `BrainBlend-AI/atomic-agents` như danh sách ghi (tổ chức đổi tên).
  - `t.co/mWIE5EhSgX` tới `apache/burr`, không phải `DAGWorks-Inc/burr` (repo đã chuyển về Apache).
  - `t.co/QjFUX4oi8E` tới `OpenHands/OpenHands`, không phải `All-Hands-AI/OpenHands` (tổ chức đổi tên).
- **E2B:** `t.co/ZcCsMlzg78` mở `e2b-dev/e2b`; GitHub API trả tên chuẩn `e2b-dev/E2B`, cùng một repo (khác hoa thường).
- **Chưa repo nào bị GitHub đánh dấu archived** nhưng năm repo đang chững hoặc đã bị thay thế: MetaGPT (commit cuối 01/2026, release cuối 2024), GPTSwarm (commit cuối 02/2026, không release, tắt issue), SWE-agent (README nói `mini-swe-agent` đã thay thế và khuyên dùng nó), STORM (commit cuối 09/2025) và AgentOps (commit cuối 06/2026, release cuối 08/2025).
- **Letta:** `letta-ai/letta` không còn mã trên nhánh `main` từ 18/10/2026; V1 API server cũ nằm ở nhánh `archive`, mã hiện tại ở `letta-ai/letta-code`. Link trong danh sách vẫn đúng repo nhưng không còn là nơi code đang phát triển.
- **Giấy phép:** Skyvern là **AGPL-3.0**, copyleft mạnh theo mạng nên cần xem kỹ nếu dùng trong sản phẩm đóng. Repo Agent Zero có file `LICENSE` theo mẫu MIT nhưng GitHub API xếp vào "Other" (`NOASSERTION`), nên đọc file gốc thay vì chỉ tin nhãn tự động. Còn lại 10 repo MIT (MetaGPT, Atomic Agents, GPTSwarm, SWE-agent, OpenHands, Agent Zero, DSPy, STORM, AgentOps, Composio) và 5 repo Apache-2.0 (CAMEL, Burr, Mem0, Letta, E2B).

## Xem thêm

- [Multi Agent Systems](/Technology/AI/Tools/Agents/Multi%20Agent%20Systems)
- [Agent Frameworks](/Technology/AI/Tools/Agents/Agent%20Frameworks)
- [Coding Agents](/Technology/AI/Tools/Agents/Coding%20Agents)
- [Memory Tool Comparison](/Technology/AI/Tools/Memory/Memory%20Tool%20Comparison)
- [Mem0](/Technology/AI/Tools/Memory/Mem0)

---
area: technology
domain: career
type: resource
title: Lộ trình Forward Deployed Engineer (FDE)
description: Lộ trình 15 bước của Amit Shekhar để thành kỹ sư đưa sản phẩm AI vào hệ thống của khách hàng, kèm bài đọc miễn phí cho từng chủ đề và cách ôn phỏng vấn.
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - career
  - ai
  - llm
  - interview
resource: https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap
---

# Lộ trình Forward Deployed Engineer (FDE)

Ghi lại từ bản PDF tiếng Việt 13 trang của [Forward Deployed Engineer Roadmap](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap), tác giả Amit Shekhar, nhà sáng lập [Outcome School](https://outcomeschool.com/). Bản gốc tiếng Anh dùng giấy phép Apache-2.0 và vẫn được cập nhật. Phần mô tả dưới đây đã rút gọn, danh sách bài đọc giữ đủ như PDF.

Đã đối chiếu với bản gốc và mở thử mọi link ngày 27/12/2026. Chưa đọc hết các bài được dẫn tới.

## FDE làm gì

Forward Deployed Engineer là kỹ sư phần mềm làm việc trực tiếp với khách hàng để đưa một sản phẩm AI từ bản demo vào vận hành, trên đúng hệ thống, dữ liệu và quy trình của khách. Kỹ sư AI chủ yếu xây sản phẩm. FDE làm cho sản phẩm chạy được ở từng doanh nghiệp, rồi mang những gì học được về cho đội sản phẩm.

Một FDE giữ ba vai cùng lúc:

- **Kỹ sư phần mềm:** viết mã chạy thật, dựng RAG và agent, tích hợp API, triển khai.
- **Người tìm đúng vấn đề:** ngồi cùng khách hàng, biến yêu cầu mơ hồ thành tiêu chí cụ thể để hai bên biết khi nào là xong.
- **Người tạo niềm tin:** chứng minh bằng kết quả đánh giá và số liệu, giữ hệ thống an toàn, giải thích đánh đổi cho cả kỹ sư lẫn lãnh đạo.

Vì vậy FDE cần biết rộng hơn là biết sâu: đủ về LLM, RAG, agent, đánh giá, suy luận, bảo mật và thiết kế hệ thống để quyết định nhanh ngay trước mặt khách.

## Các giai đoạn làm việc với khách hàng

Bản PDF có mục này nhưng thiếu bảng. Bảng dưới lấy từ bản gốc.

| Giai đoạn          | FDE làm gì                                              | Bước       |
| ------------------ | ------------------------------------------------------- | ---------- |
| Tìm hiểu           | Hiểu vấn đề của khách, định nghĩa thế nào là thành công | 0          |
| Nắm bộ công cụ     | Biết AI làm được gì, không làm được gì và vì sao        | 1, 2, 3    |
| Làm bản mẫu        | Dựng demo chạy trên dữ liệu của khách trong vài ngày    | 4, 5, 6, 7 |
| Chứng minh giá trị | Đo chất lượng, đưa số liệu cho khách xem                | 8          |
| Gia cố             | Làm cho hệ thống an toàn, nhanh và vừa túi tiền         | 9, 10, 11  |
| Triển khai         | Thiết kế toàn hệ thống, chọn nơi chạy                   | 12         |
| Làm một ca thật    | Ghép mọi thứ vào một hệ thống vận hành thật             | 13         |

## Cách học

1. Học theo thứ tự, vì bước sau dựa trên bước trước. Không cần nền tảng AI.
2. Đọc lần lượt các bài trong mỗi bước. Mỗi bài giải thích một khái niệm, có ví dụ.
3. Video (nếu có) nằm ngay dưới bài cùng chủ đề. Xem trước hay đọc trước đều được.
4. Sau mỗi bước, tự hỏi: "Nếu ngày mai khách hàng hỏi về chủ đề này, mình có giải thích và quyết định được không?" Được thì đi tiếp.

## Bước 0. Sáu khái niệm cần biết trước

- **LLM** (Large Language Model): mô hình ngôn ngữ lớn.
- **RAG** (Retrieval-Augmented Generation): tìm thông tin liên quan để AI dựa vào đó trả lời.
- **MCP** (Model Context Protocol): giao thức nối ứng dụng AI với dữ liệu và công cụ.
- **AI Agent**: AI tự làm nhiều bước để hoàn thành nhiệm vụ.
- **Fine-tuning**: huấn luyện thêm một mô hình có sẵn cho yêu cầu cụ thể.
- **Quantization**: dùng ít bit hơn để biểu diễn các giá trị số của mô hình.

Video giới thiệu cả sáu: [AI Engineering Explained: LLM, RAG, MCP, Agent, Fine-Tuning, Quantization](https://www.youtube.com/watch?v=lnfWvX66FUk).

Ngay buổi đầu, khách có thể hỏi "Nên dùng RAG hay fine-tuning?", "Agent làm việc này được không?", "Chạy mô hình trên máy chủ riêng được không?".

## Bước 1. Nền tảng AI và học máy

Đủ để nói chuyện với đội dữ liệu, hiểu dữ liệu của khách và biết một mô hình tốt hay kém.

**Dữ liệu và cách huấn luyện mô hình**

- [Học máy (Machine Learning) là gì?](https://outcomeschool.com/blog/machine-learning)
- [Học có giám sát và học không giám sát khác nhau thế nào?](https://outcomeschool.com/blog/supervised-vs-unsupervised-learning)
- [Kỹ thuật xây dựng đặc trưng (Feature Engineering) trong học máy là gì?](https://outcomeschool.com/blog/feature-engineering)
  - [Video: Kỹ thuật xây dựng đặc trưng trong học máy](https://www.youtube.com/watch?v=QLlywrWuXag)
- [Mã hóa one-hot (One-hot Encoding) là gì?](https://outcomeschool.com/blog/one-hot-encoding)
  - [Video: Cách mã hóa one-hot trong học máy](https://www.youtube.com/watch?v=6AmedU5i9go)
- [Vì sao cần chia dữ liệu thành tập huấn luyện, tập xác thực và tập kiểm thử?](https://outcomeschool.com/blog/train-validation-test-split)
- [Sự đánh đổi giữa độ chệch và phương sai (Bias–Variance Tradeoff) diễn ra thế nào?](https://outcomeschool.com/blog/bias-variance-tradeoff)
- [Epoch, batch, batch size và iteration trong quá trình huấn luyện là gì?](https://outcomeschool.com/blog/epoch-batch-and-iteration)
  - [Video: Phân biệt epoch, batch, batch size và iteration](https://www.youtube.com/watch?v=NFLlXE-6vno)

**Đánh giá mô hình và tìm hiểu mạng nơ-ron**

- [Ma trận nhầm lẫn (Confusion Matrix) hoạt động như thế nào?](https://outcomeschool.com/blog/confusion-matrix)
- [Precision và recall khác nhau thế nào?](https://outcomeschool.com/blog/precision-vs-recall)
- [Mạng nơ-ron là gì và hoạt động ra sao?](https://outcomeschool.com/blog/neural-network)
- [Hàm kích hoạt trong mạng nơ-ron là gì? Tìm hiểu Sigmoid, Tanh, ReLU và Softmax](https://outcomeschool.com/blog/activation-functions)
- [Hàm Softmax là gì và hoạt động thế nào?](https://outcomeschool.com/blog/softmax-function)
  - [Video: Hàm kích hoạt Softmax trong học máy](https://www.youtube.com/watch?v=2Zx6x01WwWM)
- [Logits trong học máy là gì?](https://outcomeschool.com/blog/logits-in-machine-learning)
- [Thuật toán hạ gradient (Gradient Descent) hoạt động thế nào?](https://outcomeschool.com/blog/math-behind-gradient-descent)
- [Học tăng cường (Reinforcement Learning) là gì?](https://outcomeschool.com/blog/reinforcement-learning)

## Bước 2. LLM hoạt động thế nào

Để giải thích được cho khách vì sao mô hình bịa thông tin, bỏ sót chi tiết trong tài liệu dài hoặc trả lời chậm.

**Từ dữ liệu huấn luyện đến token**

- [AI tạo sinh (Generative AI) là gì?](https://outcomeschool.com/blog/what-is-generative-ai)
- [Một mô hình ngôn ngữ lớn hoạt động thế nào?](https://outcomeschool.com/blog/large-language-model-llm)
- [Giải thích cách ChatGPT hoạt động bằng ngôn ngữ dễ hiểu](https://outcomeschool.com/blog/chatgpt)
- [Mô hình tự hồi quy (Autoregressive Model) là gì?](https://outcomeschool.com/blog/autoregressive-models)
- [Quá trình tiền huấn luyện (Pretraining) diễn ra thế nào?](https://outcomeschool.com/blog/llm-pretraining)
- [Cách LLM chia văn bản thành các đơn vị nhỏ gọi là token (Tokenization)](https://outcomeschool.com/blog/tokenization-in-llms)
  - [Video: Cách mô hình ngôn ngữ lớn tách văn bản thành token](https://www.youtube.com/watch?v=sK2s9I84EVI)
- [Mã hóa cặp byte (Byte Pair Encoding, BPE) trong LLM là gì?](https://outcomeschool.com/blog/bpe-in-llms)

**Biểu diễn dữ liệu và kiến trúc mô hình**

- [Embedding là gì? Cách biểu diễn dữ liệu dưới dạng vector](https://outcomeschool.com/blog/what-are-embeddings)
  - [Video: Embedding trong học máy](https://www.youtube.com/watch?v=LedXW6xl21s)
- [Embedding và vector khác nhau ở điểm nào?](https://outcomeschool.com/blog/embeddings-vs-vectors)
- [Cách đo độ tương đồng cosin (Cosine Similarity)](https://outcomeschool.com/blog/cosine-similarity)
- [Kiến trúc Transformer hoạt động ra sao?](https://outcomeschool.com/blog/decoding-transformer-architecture)
- [Cơ chế tự chú ý (Self-Attention) trong Transformer là gì?](https://outcomeschool.com/blog/self-attention-in-transformers)
- [Kiến trúc LLM đã thay đổi như thế nào qua các thế hệ?](https://outcomeschool.com/blog/evolution-of-llm-architecture)

**Cách mô hình tạo câu trả lời và những giới hạn thường gặp**

- [Hai cách giải mã Greedy Decoding và Beam Search khác nhau ở đâu?](https://outcomeschool.com/blog/greedy-decoding-vs-beam-search)
- [Tham số temperature ảnh hưởng thế nào đến câu trả lời của LLM?](https://outcomeschool.com/blog/how-does-temperature-control-llm-output)
- [Hai phương pháp lấy mẫu Top-k và Top-p hoạt động thế nào?](https://outcomeschool.com/blog/how-do-top-k-and-top-p-sampling-work)
- [Token báo hiệu dừng (Stop Token) trong LLM](https://outcomeschool.com/blog/stop-tokens-in-llms)
- [Logarit của xác suất (Logprobs) trong LLM là gì?](https://outcomeschool.com/blog/logprobs-in-llms)
- [Cách LLM trả dần từng token (Token Streaming)](https://outcomeschool.com/blog/how-does-token-streaming-work)
- [Cửa sổ ngữ cảnh (Context Window) hoạt động ra sao?](https://outcomeschool.com/blog/context-window)
  - [Video: Vì sao cửa sổ ngữ cảnh của LLM có giới hạn?](https://www.youtube.com/watch?v=CGIhxIaOg3M)
- [Vì sao LLM dễ bỏ sót thông tin nằm giữa văn bản dài (Lost in the Middle)?](https://outcomeschool.com/blog/lost-in-the-middle-problem-in-llms)
- [Vì sao LLM có thể bịa ra thông tin? Lý giải từ cách mô hình chọn từng token](https://outcomeschool.com/blog/why-do-llms-hallucinate-the-token-level-explanation)

## Bước 3. Chọn mô hình cho khách hàng

Không có mô hình tốt nhất cho mọi việc. Lựa chọn tùy vào bài toán, ngân sách, tốc độ phản hồi và nơi dữ liệu được phép đi tới.

- [LLM mã nguồn mở và LLM mã nguồn đóng khác nhau thế nào?](https://outcomeschool.com/blog/open-source-llm-vs-closed-llm)
- [Mô hình ngôn ngữ nhỏ (Small Language Model, SLM) là gì?](https://outcomeschool.com/blog/small-language-models-slms)
- [Mô hình suy luận lớn (Large Reasoning Model, LRM) là gì?](https://outcomeschool.com/blog/large-reasoning-models)
- [Test-Time Compute là gì? Vì sao dành thêm tài nguyên tính toán khi trả lời có thể giúp LLM đưa ra kết quả tốt hơn?](https://outcomeschool.com/blog/test-time-compute)
- [Kiến trúc kết hợp nhiều mô hình chuyên gia (Mixture of Experts, MoE) là gì?](https://outcomeschool.com/blog/mixture-of-experts)
- [AI đa phương thức (Multimodal AI) là gì?](https://outcomeschool.com/blog/multimodal-ai)
- [CLIP kết nối hình ảnh với văn bản như thế nào?](https://outcomeschool.com/blog/contrastive-language-image-pretraining-clip)
- [Mô hình thị giác – ngôn ngữ (Vision-Language Model, VLM) hoạt động ra sao?](https://outcomeschool.com/blog/vision-language-model-vlm)
- [Điều phối yêu cầu giữa các LLM (LLM Routing) là gì? Làm sao để chuyển từng câu hỏi đến đúng mô hình?](https://outcomeschool.com/blog/llm-routing)

## Bước 4. Thiết kế prompt và ngữ cảnh

Cách nhanh và rẻ nhất để cải thiện kết quả. Theo tác giả, phần lớn dự án FDE có kết quả rõ rệt đầu tiên từ đây.

- [Kỹ thuật thiết kế prompt (Prompt Engineering) hoạt động thế nào?](https://outcomeschool.com/blog/prompt-engineering)
- [Prompt hệ thống (System Prompt) có vai trò gì?](https://outcomeschool.com/blog/system-prompt)
- [Mô hình học từ các ví dụ trong ngữ cảnh như thế nào (In-Context Learning)?](https://outcomeschool.com/blog/in-context-learning)
- [Kỹ thuật đặt prompt theo chuỗi suy luận (Chain-of-Thought, CoT) hoạt động ra sao?](https://outcomeschool.com/blog/how-does-chain-of-thought-prompting-work)
- [Kỹ thuật Self-Consistency khai thác sự nhất quán giữa nhiều lời giải như thế nào?](https://outcomeschool.com/blog/self-consistency-prompting)
- [Cách nối nhiều prompt thành một chuỗi (Prompt Chaining)](https://outcomeschool.com/blog/how-does-prompt-chaining-work)
- [Phương pháp suy luận theo nhiều nhánh (Tree of Thoughts) hoạt động ra sao?](https://outcomeschool.com/blog/how-does-tree-of-thoughts-work)
- [Thiết kế ngữ cảnh (Context Engineering) là gì?](https://outcomeschool.com/blog/context-engineering)
- [Thiết kế prompt và thiết kế ngữ cảnh khác nhau thế nào?](https://outcomeschool.com/blog/prompt-engineering-vs-context-engineering)
- [Cách rút gọn ngữ cảnh (Context Compaction)](https://outcomeschool.com/blog/how-does-context-compaction-work)
- [Cách lưu prompt vào bộ nhớ đệm để tái sử dụng (Prompt Caching)](https://outcomeschool.com/blog/how-does-prompt-caching-work)

Trong kho này: [Prompt Guide](/Technology/AI/Concepts/LLM And Generative AI/Prompt Engineering/Prompt Guide).

## Bước 5. RAG trên dữ liệu của khách hàng

Cho LLM trả lời dựa trên tài liệu, phiếu hỗ trợ, wiki và cơ sở dữ liệu của khách. Đây là thứ FDE dựng thường xuyên nhất. Muốn nắm nhanh thì xem lại video ở bước 0.

**Tìm kiếm và xếp hạng**

- [RAG hoạt động như thế nào?](https://outcomeschool.com/blog/retrieval-augmented-generation-rag)
- [Mô hình embedding chuyển dữ liệu thành vector ra sao?](https://outcomeschool.com/blog/embedding-model)
- [Cơ sở dữ liệu vector hoạt động thế nào?](https://outcomeschool.com/blog/how-does-a-vector-database-work)
- [Cơ sở dữ liệu vector và cơ sở dữ liệu quan hệ khác nhau ở đâu?](https://outcomeschool.com/blog/vector-database-vs-relational-database)
- [Tìm kiếm láng giềng gần nhất theo phương pháp xấp xỉ (ANN) hoạt động ra sao?](https://outcomeschool.com/blog/how-does-approximate-nearest-neighbor-ann-search-work)
- [Thuật toán HNSW hoạt động như thế nào?](https://outcomeschool.com/blog/hierarchical-navigable-small-world-hnsw)
- [Cách tìm kiếm theo ngữ nghĩa (Semantic Search)](https://outcomeschool.com/blog/how-does-semantic-search-work)
- [Chỉ mục đảo (Inverted Index) hoạt động thế nào?](https://outcomeschool.com/blog/inverted-index)
- [Thuật toán BM25 xếp hạng kết quả tìm kiếm ra sao?](https://outcomeschool.com/blog/bm25)
- [Embedding thưa (sparse) và embedding đặc (dense) khác nhau thế nào?](https://outcomeschool.com/blog/sparse-vs-dense-embeddings)
- [Tìm kiếm kết hợp (Hybrid Search) hoạt động ra sao?](https://outcomeschool.com/blog/how-does-hybrid-search-work)
- [Mô hình xếp hạng lại kết quả (Reranker) hoạt động thế nào?](https://outcomeschool.com/blog/how-does-a-reranker-work)

**Xử lý tài liệu và truy xuất nâng cao**

- [Học sâu giúp nhận dạng ký tự quang học (OCR) như thế nào?](https://outcomeschool.com/blog/optical-character-recognition-ocr)
- [Chia tài liệu thành các đoạn cho RAG như thế nào? Các chiến lược chia đoạn (chunking)](https://outcomeschool.com/blog/chunking-strategies-for-rag)
- [Truy xuất có xét đến ngữ cảnh (Contextual Retrieval) hoạt động ra sao?](https://outcomeschool.com/blog/how-does-contextual-retrieval-work)
- [HyDE hoạt động thế nào trong hệ thống RAG?](https://outcomeschool.com/blog/how-does-hyde-work)
- [Cách viết lại truy vấn (Query Rewriting) và truy xuất đa truy vấn (Multi-Query Retrieval)](https://outcomeschool.com/blog/how-do-query-rewriting-and-multi-query-retrieval-work)
- [ColBERT là gì? Tìm hiểu cơ chế truy xuất dựa trên tương tác muộn (Late Interaction)](https://outcomeschool.com/blog/decoding-colbert)
- [Cách biểu diễn hình ảnh dưới dạng vector (Image Embeddings)](https://outcomeschool.com/blog/how-do-image-embeddings-work)

**Bộ nhớ đệm và các phương pháp RAG khác**

- [Bộ nhớ đệm cho embedding (Embedding Cache) hoạt động thế nào?](https://outcomeschool.com/blog/how-does-an-embedding-cache-work)
- [Cách lưu và tìm lại kết quả theo ngữ nghĩa (Semantic Caching)](https://outcomeschool.com/blog/how-does-semantic-caching-work)
- [RAG và CAG khác nhau thế nào?](https://outcomeschool.com/blog/rag-vs-cag)
- [Agentic RAG là gì?](https://outcomeschool.com/blog/agentic-rag)
  - [Video: Giải thích cách Agentic RAG hoạt động](https://www.youtube.com/watch?v=6nSegpuWJVw)
- [GraphRAG là gì? Đồ thị tri thức giúp cải thiện RAG như thế nào?](https://outcomeschool.com/blog/graphrag)
- [Vectorless RAG là gì? Làm sao dùng RAG mà không cần embedding hay cơ sở dữ liệu vector?](https://outcomeschool.com/blog/vectorless-rag)
- [LLM chuyển câu hỏi thành truy vấn SQL như thế nào (Text-to-SQL)?](https://outcomeschool.com/blog/text-to-sql)

Trong kho này: [RAG Overview](/Technology/AI/Concepts/LLM And Generative AI/RAG/RAG Overview), [Chunking Strategies](/Technology/AI/Concepts/LLM And Generative AI/RAG/Chunking Strategies).

## Bước 6. AI Agent và kết nối công cụ

Đi từ một LLM biết trả lời đến agent gọi được API, đọc công cụ của khách và làm việc nhiều bước. Bắt đầu với một agent rồi tới nhiều agent phối hợp.

**Agent và quy trình làm việc**

- [AI Agent là gì và hoạt động ra sao?](https://outcomeschool.com/blog/ai-agent)
- [Agentic AI là gì? Agentic AI khác AI tạo sinh như thế nào?](https://outcomeschool.com/blog/agentic-ai-vs-generative-ai)
- [LLM và AI Agent khác nhau ở đâu?](https://outcomeschool.com/blog/llm-vs-ai-agent)
- [AI Agent khác chatbot như thế nào?](https://outcomeschool.com/blog/ai-agent-vs-chatbot)
- [Hai khái niệm AI Agent và Agentic AI khác nhau ra sao?](https://outcomeschool.com/blog/ai-agent-vs-agentic-ai)
- [Quy trình có agent (Agentic Workflow) là gì? Phân biệt agent và quy trình làm việc](https://outcomeschool.com/blog/agentic-workflow)

**Cách agent hành động và ghi nhớ**

- [Cơ chế gọi hàm (Function Calling) trong LLM hoạt động thế nào?](https://outcomeschool.com/blog/how-does-function-calling-work-in-llms)
- [Giải mã có ràng buộc (Constrained Decoding) hoạt động ra sao?](https://outcomeschool.com/blog/constrained-decoding)
- [Vòng lặp hoạt động của AI Agent (Agent Loop) là gì?](https://outcomeschool.com/blog/ai-agent-loop)
- [Agent kết hợp suy luận với hành động (ReAct Agent) là gì?](https://outcomeschool.com/blog/react-agent)
- [Agent lập kế hoạch rồi thực thi (Plan-and-Execute Agent) là gì?](https://outcomeschool.com/blog/plan-and-execute-agent)
- [Agent tự xem xét lại kết quả (Reflection Agent) là gì?](https://outcomeschool.com/blog/reflection-agent)
- [Agent có sự tham gia của con người (Human-in-the-Loop) hoạt động ra sao?](https://outcomeschool.com/blog/human-in-the-loop-agents)
- [Bộ nhớ của AI Agent hoạt động như thế nào?](https://outcomeschool.com/blog/ai-agent-memory)
- [ChatGPT ghi nhớ thông tin về bạn bằng cách nào?](https://outcomeschool.com/blog/how-does-chatgpt-remember-you)

**Kết nối công cụ và tri thức**

- [MCP (Model Context Protocol) là gì?](https://outcomeschool.com/blog/what-is-mcp-model-context-protocol)
- [MCP và API khác nhau thế nào?](https://outcomeschool.com/blog/mcp-vs-api)
- [MCP Server là gì? Làm thế nào để xây dựng một MCP Server?](https://outcomeschool.com/blog/mcp-server)
- [MCP khác giao diện dòng lệnh (CLI) ở điểm nào?](https://outcomeschool.com/blog/mcp-vs-cli)
- [Agent Skills là gì?](https://outcomeschool.com/blog/what-are-agent-skills)
- [Phân biệt MCP và Agent Skills](https://outcomeschool.com/blog/mcp-vs-agent-skills)
- [Định dạng tri thức mở (Open Knowledge Format, OKF) là gì?](https://outcomeschool.com/blog/what-is-okf-open-knowledge-format)

**Phối hợp nhiều agent và thực hiện nhiệm vụ**

- [Hệ thống đa tác nhân (Multi-Agent System) là gì?](https://outcomeschool.com/blog/multi-agent-systems)
- [Agent phụ (Subagent) là gì?](https://outcomeschool.com/blog/ai-subagents)
- [Các AI Agent giao tiếp với nhau như thế nào?](https://outcomeschool.com/blog/how-ai-agents-communicate)
- [Giao thức Agent-to-Agent (A2A) hoạt động ra sao?](https://outcomeschool.com/blog/agent-to-agent-protocol-a2a)
- [MCP và A2A khác nhau thế nào?](https://outcomeschool.com/blog/mcp-vs-a2a)
- [Điều phối AI (AI Orchestration) là gì?](https://outcomeschool.com/blog/ai-orchestration)
- [Agent thao tác trên máy tính (Computer-Use Agent) hoạt động ra sao?](https://outcomeschool.com/blog/how-do-computer-use-agents-work)
- [Agent thao tác trên trình duyệt (Browser Agent) hoạt động thế nào?](https://outcomeschool.com/blog/how-do-browser-agents-work)
- [Agent nghiên cứu chuyên sâu (Deep Research Agent) làm việc như thế nào?](https://outcomeschool.com/blog/deep-research-agent)

Trong kho này: [Agents Overview](/Technology/AI/Tools/Agents/Agents Overview), [Multi Agent Systems](/Technology/AI/Tools/Agents/Multi Agent Systems).

## Bước 7. Agent đáng tin cậy và lập trình nhanh với AI

Khách thường chờ một bản mẫu chạy được trong vài ngày. Bước này nói về cách làm agent chạy ổn định, các framework hay gặp ở doanh nghiệp và cách coding agent làm việc.

- [Thiết kế môi trường và công cụ hỗ trợ agent (Harness Engineering) là gì?](https://outcomeschool.com/blog/harness-engineering-in-ai)
- [Thiết kế vòng lặp hoạt động của agent (Loop Engineering) là gì?](https://outcomeschool.com/blog/what-is-loop-engineering)
- [Thiết kế luồng xử lý dưới dạng đồ thị (Graph Engineering) là gì?](https://outcomeschool.com/blog/what-is-graph-engineering)
- [LangChain hoạt động thế nào?](https://outcomeschool.com/blog/how-does-langchain-work)
- [LangGraph hoạt động thế nào?](https://outcomeschool.com/blog/how-does-langgraph-work)
- [Phân biệt LangChain, LangGraph và LangSmith](https://outcomeschool.com/blog/langchain-vs-langgraph-vs-langsmith)
- [Claude Code hoạt động ra sao?](https://outcomeschool.com/blog/how-does-claude-code-work)
- [Cursor hoạt động ra sao?](https://outcomeschool.com/blog/how-does-cursor-work)

Trong kho này: [Agent Frameworks](/Technology/AI/Tools/Agents/Agent Frameworks), [Coding Agents](/Technology/AI/Tools/Agents/Coding Agents).

## Bước 8. Đánh giá và theo dõi hệ thống

Với FDE, đánh giá (evals) là việc bắt buộc: chứng minh giá trị, phát hiện khi hệ thống kém đi và thuyết phục khách cho chạy chính thức.

- [Đánh giá LLM là gì? Các chỉ số, bộ kiểm chuẩn và phương pháp đánh giá](https://outcomeschool.com/blog/llm-evaluation)
- [Dùng LLM làm giám khảo (LLM as a Judge) là gì?](https://outcomeschool.com/blog/llm-as-a-judge)
- [Đánh giá một hệ thống RAG như thế nào?](https://outcomeschool.com/blog/rag-evaluation)
- [Cách đánh giá AI Agent, từ chỉ số và phương pháp đến kinh nghiệm thực hành](https://outcomeschool.com/blog/ai-agent-evaluation)
- [Làm sao theo dõi hoạt động của AI Agent (Observability)? Tìm hiểu dấu vết thực thi (trace), từng chặng xử lý (span) và các chỉ số (metrics)](https://outcomeschool.com/blog/ai-agent-observability)
- [Phân biệt sự thay đổi trong phân bố dữ liệu (Data Drift) và sự thay đổi trong mối quan hệ giữa đầu vào và kết quả cần dự đoán (Concept Drift)](https://outcomeschool.com/blog/data-drift-vs-concept-drift)

## Bước 9. An toàn, bảo mật và niềm tin

Doanh nghiệp quan tâm mô hình được nói gì, được làm gì và kẻ tấn công có thể vượt qua giới hạn đó ra sao.

- [Các cơ chế kiểm soát đầu vào và đầu ra của LLM (Guardrails) hoạt động ra sao?](https://outcomeschool.com/blog/how-do-llm-guardrails-work)
- [Tấn công bằng cách chèn chỉ dẫn vào prompt (Prompt Injection) là gì và phòng ngừa ra sao?](https://outcomeschool.com/blog/prompt-injection-in-llms)
- [Jailbreak, tức tìm cách vượt qua các giới hạn đặt ra cho LLM, là gì?](https://outcomeschool.com/blog/jailbreaking-in-llms)
- [Làm thế nào để bảo vệ AI Agent? Tìm hiểu nguy cơ công cụ bị cài chỉ dẫn độc hại (Tool Poisoning), môi trường cách ly (Sandboxing) và nguyên tắc cấp quyền tối thiểu](https://outcomeschool.com/blog/ai-agent-security)
- [Đầu độc dữ liệu (Data Poisoning) trong AI là gì?](https://outcomeschool.com/blog/data-poisoning)
- [Kỹ thuật gắn dấu nhận diện vào nội dung do LLM tạo ra (Watermarking) hoạt động thế nào?](https://outcomeschool.com/blog/how-does-llm-watermarking-work)

## Bước 10. Giảm độ trễ và chi phí

Bản demo mất 10 giây mỗi câu trả lời, hoặc quá đắt trên mỗi người dùng, sẽ không lên được bản chạy thật.

**Tốc độ phản hồi và bộ nhớ**

- [Tối ưu quá trình suy luận của LLM (LLM Inference Optimization)](https://outcomeschool.com/blog/llm-inference-optimization)
  - [Video: Tối ưu quá trình suy luận của LLM](https://www.youtube.com/watch?v=jV2sCj4lHYk)
- [Phân biệt xử lý đầu vào (prefill) và sinh token (decode) khi tối ưu suy luận](https://outcomeschool.com/blog/prefill-vs-decode-llm-inference-optimization)
  - [Video: Độ trễ khi chờ LLM trả về token đầu tiên](https://www.youtube.com/watch?v=XD8DD4cEHu0)
- [LLM sử dụng bộ nhớ GPU như thế nào?](https://outcomeschool.com/blog/llm-gpu-memory)
- [Mô hình 70 tỷ tham số (70B) cần bao nhiêu bộ nhớ GPU?](https://outcomeschool.com/blog/gpu-memory-for-70b-model)
- [KV Cache trong LLM là gì?](https://outcomeschool.com/blog/kv-cache-in-llms)
- [Cơ chế chú ý phân trang (PagedAttention) là gì?](https://outcomeschool.com/blog/paged-attention-in-llms)
- [Kỹ thuật gom các yêu cầu thành lô liên tục (Continuous Batching) là gì?](https://outcomeschool.com/blog/continuous-batching-in-llms)
- [Giải mã suy đoán (Speculative Decoding) là gì?](https://outcomeschool.com/blog/speculative-decoding)
- [Tách riêng hai giai đoạn prefill và decode khi chạy LLM nghĩa là gì?](https://outcomeschool.com/blog/prefill-decode-disaggregation)

**Nén mô hình và công cụ triển khai**

- [Lượng tử hóa mô hình (Model Quantization) hoạt động như thế nào?](https://outcomeschool.com/blog/how-does-model-quantization-work)
- [Định dạng GGUF hoạt động ra sao?](https://outcomeschool.com/blog/how-does-gguf-work)
- [llama.cpp giúp chạy LLM trên phần cứng phổ thông bằng cách nào?](https://outcomeschool.com/blog/how-does-llama-cpp-run-llms-on-everyday-hardware)
- [Ollama hoạt động như thế nào?](https://outcomeschool.com/blog/how-does-ollama-work)
- [vLLM hoạt động như thế nào?](https://outcomeschool.com/blog/how-does-vllm-work)
- [SGLang hoạt động như thế nào?](https://outcomeschool.com/blog/how-does-sglang-work)
- [TensorRT-LLM hoạt động như thế nào?](https://outcomeschool.com/blog/how-does-tensorrt-llm-work)

Bản gốc có thêm ba bài không có trong PDF:

- [Số người dùng đồng thời của vLLM](https://outcomeschool.com/blog/vllm-concurrent-users)
- [Lỗi hết bộ nhớ CUDA trong vLLM](https://outcomeschool.com/blog/cuda-out-of-memory-in-vllm)
- [So sánh lượng tử hóa Q4, Q5 và Q8](https://outcomeschool.com/blog/q4-vs-q5-vs-q8-quantization)

## Bước 11. Tinh chỉnh mô hình

Dành cho lúc prompt và RAG chưa đủ: cần đúng văn phong, định dạng, nghiệp vụ riêng của ngành, hoặc cần mô hình nhỏ và rẻ hơn mà vẫn ngang mô hình lớn ở việc cần làm. FDE phải biết cả khi nào không nên tinh chỉnh.

- [Quá trình tinh chỉnh mô hình (Fine-tuning) diễn ra thế nào?](https://outcomeschool.com/blog/how-does-fine-tuning-work)
- [Khi nào nên dùng RAG, khi nào nên tinh chỉnh mô hình?](https://outcomeschool.com/blog/rag-vs-fine-tuning)
- [Cách tinh chỉnh mô hình để làm theo chỉ dẫn (Instruction Tuning)](https://outcomeschool.com/blog/instruction-tuning)
- [LoRA (Low-Rank Adaptation) là gì?](https://outcomeschool.com/blog/lora-low-rank-adaptation-of-llms)
- [QLoRA giúp tinh chỉnh mô hình trên một GPU như thế nào?](https://outcomeschool.com/blog/quantized-low-rank-adaptation-qlora)
- [Kỹ thuật Prefix Tuning hoạt động ra sao?](https://outcomeschool.com/blog/how-does-prefix-tuning-work)
- [Chưng cất tri thức (Knowledge Distillation) hoạt động thế nào?](https://outcomeschool.com/blog/how-does-knowledge-distillation-work)
- [Dữ liệu tổng hợp (Synthetic Data) được dùng để huấn luyện LLM ra sao?](https://outcomeschool.com/blog/synthetic-data-for-llms)
- [Học liên tục (Continual Learning) là gì? Cách hạn chế hiện tượng mô hình học kiến thức mới rồi quên kiến thức cũ (Catastrophic Forgetting)](https://outcomeschool.com/blog/continual-learning-in-llms)
- [Học tăng cường từ phản hồi của con người (RLHF) là gì?](https://outcomeschool.com/blog/reinforcement-learning-from-human-feedback-rlhf)
- [Tối ưu hóa trực tiếp theo sở thích (Direct Preference Optimization, DPO) là gì?](https://outcomeschool.com/blog/direct-preference-optimization-dpo)

Trong kho này: [RAG Fine Tuning](/Technology/AI/Concepts/LLM And Generative AI/Fine Tuning/RAG Fine Tuning).

## Bước 12. Thiết kế hệ thống AI và hạ tầng

Vẽ được toàn bộ kiến trúc cùng kiến trúc sư của khách và tư vấn nên chạy trên đám mây, GPU riêng hay thiết bị của người dùng. Tài liệu học từng bước: [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design).

- [Cách đưa mô hình vào phục vụ các yêu cầu của ứng dụng (Model Serving)](https://outcomeschool.com/blog/model-serving)
- [Cổng kết nối LLM (LLM Gateway) hoạt động ra sao?](https://outcomeschool.com/blog/llm-gateway)
- [Làm thế nào để đưa LLM vào vận hành thực tế?](https://outcomeschool.com/blog/llm-deployment-in-production)
- [GPU hoạt động thế nào khi xử lý các tác vụ học sâu?](https://outcomeschool.com/blog/how-does-a-gpu-work-for-deep-learning)
- [Các hàm chạy trên GPU (CUDA Kernels) hoạt động như thế nào?](https://outcomeschool.com/blog/how-do-cuda-kernels-work)
- [Bộ xử lý TPU của Google hoạt động ra sao?](https://outcomeschool.com/blog/how-does-a-google-tpu-work)
- [Bộ xử lý LPU hoạt động như thế nào?](https://outcomeschool.com/blog/how-does-an-lpu-work)
- [Bộ xử lý NPU hoạt động như thế nào?](https://outcomeschool.com/blog/neural-processing-unit-npu)
- [Triển khai mô hình trên đám mây và trên thiết bị khác nhau ở đâu?](https://outcomeschool.com/blog/cloud-vs-on-device-model-deployment)
- [Cách chạy thử phiên bản mới song song với hệ thống đang hoạt động (Shadow Deployment)](https://outcomeschool.com/blog/shadow-deployment)
- [LLMOps và MLOps khác nhau như thế nào?](https://outcomeschool.com/blog/llmops-vs-mlops)

## Bước 13. Dự án: agent đàm thoại theo thời gian thực

Agent nói chuyện bằng giọng nói để chăm sóc khách hàng, bán hàng hoặc đặt lịch. Dự án này dùng tới mô hình, agent, công cụ, độ trễ, truyền dữ liệu liên tục và thiết kế hệ thống cùng lúc.

**Kiến trúc và giao thức truyền dữ liệu**

- [Thiết kế AI Agent đàm thoại bằng giọng nói theo thời gian thực](https://outcomeschool.com/blog/design-a-real-time-voice-ai-agent)
- [Nên chọn kiến trúc xử lý qua nhiều công đoạn (Cascaded) hay chuyển trực tiếp từ giọng nói sang giọng nói (Speech-to-Speech)?](https://outcomeschool.com/blog/cascaded-vs-speech-to-speech)
- [Agent đàm thoại bán song công (half-duplex) và song công toàn phần (full-duplex) khác nhau ở điểm nào?](https://outcomeschool.com/blog/half-duplex-vs-full-duplex-voice-agents)
- [WebRTC và WebSocket khác nhau ở đâu khi dùng cho AI đàm thoại?](https://outcomeschool.com/blog/webrtc-vs-websocket-for-voice-ai)

**Xác định khi nào đến lượt agent trả lời**

- [Cơ chế luân phiên lượt nói (Turn-Taking) là gì?](https://outcomeschool.com/blog/what-is-turn-taking-in-a-voice-ai-agent)
- [Agent xác định người dùng đã nói xong bằng cách nào (Endpointing)?](https://outcomeschool.com/blog/endpointing-in-voice-agents)
- [Dùng khoảng lặng để nhận biết lượt nói khác gì với dùng mô hình?](https://outcomeschool.com/blog/silence-vs-model-based-turn-detection)
- [Cơ chế xác định điểm kết thúc linh hoạt (Dynamic Endpointing) thích ứng thế nào với tốc độ nói của từng người?](https://outcomeschool.com/blog/dynamic-endpointing)
- [Vì sao agent đôi khi ngắt lời khi người dùng mới nói được nửa câu?](https://outcomeschool.com/blog/voice-agents-cutting-users-off)
- [Khi người dùng ngừng nói khá lâu để suy nghĩ, agent xử lý ra sao?](https://outcomeschool.com/blog/long-pauses-in-voice-agents)
- [Làm sao để agent biết người dùng vẫn chưa đọc hết số điện thoại hoặc địa chỉ email?](https://outcomeschool.com/blog/unfinished-input-in-voice-agents)

**Khi người dùng ngắt lời**

- [Trong một cuộc trò chuyện với agent, ngắt lời (Barge-In) nghĩa là gì?](https://outcomeschool.com/blog/what-is-barge-in-in-a-voice-ai-agent)
- [Làm sao phân biệt người dùng thực sự muốn ngắt lời với tiếng ho hoặc tiếng ồn xung quanh?](https://outcomeschool.com/blog/interruption-vs-background-noise)
- [Những tiếng đệm như “ừm”, “ừ hử” (backchannels) có ý nghĩa gì? Vì sao agent nên tiếp tục nói khi nghe thấy những âm thanh này?](https://outcomeschool.com/blog/backchannels-in-voice-agents)
- [Làm sao để agent ngừng nói ngay khi người dùng ngắt lời?](https://outcomeschool.com/blog/stopping-speech-on-interruption)
- [Agent cập nhật bộ nhớ thế nào để chỉ giữ phần trả lời mà người dùng thực sự đã nghe?](https://outcomeschool.com/blog/truncating-context-on-interruption)
- [Nếu tưởng nhầm mình bị ngắt lời, agent tiếp tục cuộc trò chuyện ra sao?](https://outcomeschool.com/blog/false-interruption-recovery)

**Rút ngắn thời gian chờ phản hồi**

- [Nên phân bổ thời gian cho từng khâu ra sao để tổng độ trễ không vượt mức cho phép (Latency Budget)?](https://outcomeschool.com/blog/voice-agent-latency-budget)
- [Đo độ trễ từ lúc người dùng nói xong đến lúc agent cất tiếng trả lời như thế nào?](https://outcomeschool.com/blog/voice-to-voice-latency)
- [Vì sao thời gian chờ đến khi nghe thấy giọng của agent lại quan trọng hơn tổng thời gian phản hồi?](https://outcomeschool.com/blog/time-to-first-audio)
- [Chia câu thành các cụm ngắn giúp chuyển đầu ra của LLM sang hệ thống tổng hợp giọng nói (TTS) nhanh hơn thế nào?](https://outcomeschool.com/blog/sentence-chunking-for-tts)
- [Làm sao để mô hình TTS bắt đầu phát tiếng trước khi nhận được trọn câu?](https://outcomeschool.com/blog/streaming-tts)
- [LLM dự đoán và bắt đầu soạn câu trả lời khi người dùng chưa nói xong như thế nào?](https://outcomeschool.com/blog/speculative-generation-in-voice-agents)
- [Agent có thể dùng các cụm từ đệm như thế nào để người nghe bớt cảm thấy phải chờ?](https://outcomeschool.com/blog/filler-phrases-in-voice-agents)
- [Khi một công cụ trả kết quả chậm, agent làm gì để cuộc trò chuyện không bị ngắt quãng?](https://outcomeschool.com/blog/slow-tool-calls-in-voice-agents)

**Điều khiển cuộc hội thoại và sử dụng công cụ**

- [Khi viết prompt hệ thống cho agent đàm thoại, cần lưu ý gì khác so với chatbot văn bản?](https://outcomeschool.com/blog/voice-agent-system-prompt)
- [Cơ chế gọi hàm (Function Calling) hoạt động như thế nào trong một cuộc gọi?](https://outcomeschool.com/blog/function-calling-in-voice-agents)
- [Agent xử lý thông tin có cấu trúc như ngày tháng, số và địa chỉ ra sao?](https://outcomeschool.com/blog/structured-inputs-in-voice-agents)
- [Agent xác nhận lại và sửa thông tin nghe nhầm bằng cách nào?](https://outcomeschool.com/blog/confirm-and-correct-in-voice-agents)
- [Làm thế nào để agent theo sát diễn biến của một cuộc gọi dài?](https://outcomeschool.com/blog/conversation-state-in-voice-agents)
- [Trong hệ thống có nhiều agent, việc bàn giao cuộc hội thoại diễn ra như thế nào?](https://outcomeschool.com/blog/multi-agent-handoffs-in-voice-ai)
- [Agent dựa vào đâu để quyết định kết thúc cuộc gọi?](https://outcomeschool.com/blog/call-ending-in-voice-agents)

**Phát âm, nhận dạng giọng nói và chuyển ngôn ngữ**

- [Từ điển phát âm giúp TTS đọc đúng tên người và thương hiệu như thế nào?](https://outcomeschool.com/blog/pronunciation-dictionaries-for-tts)
- [Kỹ thuật tăng trọng số cho từ khóa (Keyword Boosting) giúp hệ thống nhận dạng giọng nói tự động (ASR) nhận ra thuật ngữ chuyên ngành ra sao?](https://outcomeschool.com/blog/keyword-boosting-in-asr)
- [Agent xử lý các giọng vùng miền và môi trường nhiều tiếng ồn như thế nào?](https://outcomeschool.com/blog/accents-and-noise-in-voice-agents)
- [Làm sao để agent nhận ra người dùng đổi ngôn ngữ giữa cuộc gọi và chuyển sang ngôn ngữ tương ứng?](https://outcomeschool.com/blog/language-switching-in-voice-agents)

**Kết nối điện thoại và chuyển cuộc gọi**

- [AI Agent tiếp nhận một cuộc gọi điện thoại như thế nào?](https://outcomeschool.com/blog/phone-calls-in-voice-agents)
- [Hai giao thức SIP và RTP phối hợp ra sao để kết nối và truyền âm thanh cuộc gọi đến agent?](https://outcomeschool.com/blog/sip-and-rtp)
- [Agent tiếp nhận tín hiệu từ bàn phím điện thoại (DTMF) như thế nào?](https://outcomeschool.com/blog/dtmf-in-voice-agents)
- [Làm sao để nhận biết cuộc gọi được chuyển vào hộp thư thoại hoặc được máy trả lời tự động tiếp nhận?](https://outcomeschool.com/blog/answering-machine-detection)
- [AI Agent thực hiện cuộc gọi đi như thế nào?](https://outcomeschool.com/blog/outbound-calling-voice-agent)
- [Làm thế nào để chuyển cuộc gọi cho nhân viên kèm theo nội dung đã trao đổi?](https://outcomeschool.com/blog/call-transfer-with-context)

**Đánh giá, vận hành và mở rộng hệ thống**

- [Đánh giá chất lượng AI Agent đàm thoại bằng giọng nói như thế nào?](https://outcomeschool.com/blog/voice-agent-evaluation)
- [Làm sao mô phỏng người gọi để tự động kiểm thử agent?](https://outcomeschool.com/blog/simulated-caller-testing)
- [Khi hệ thống đã đi vào vận hành, những chỉ số nào cần được theo dõi?](https://outcomeschool.com/blog/voice-agent-metrics)
- [Khi một cuộc gọi gặp sự cố, làm sao tìm nguyên nhân từ dấu vết xử lý và bản ghi âm?](https://outcomeschool.com/blog/debugging-voice-agent-calls)
- [Các cơ chế kiểm soát (guardrails) giúp agent hoạt động an toàn trong cuộc gọi thực tế ra sao?](https://outcomeschool.com/blog/voice-agent-guardrails)
- [Làm thế nào để hệ thống xử lý hàng nghìn cuộc gọi cùng lúc?](https://outcomeschool.com/blog/scaling-voice-agents)
- [Những yếu tố nào quyết định chi phí cho mỗi phút gọi?](https://outcomeschool.com/blog/voice-agent-cost-per-minute)

## Bước 14. Chuẩn bị phỏng vấn

Phỏng vấn FDE thường kiểm tra ba nhóm năng lực:

1. **Lập trình cùng coding agent:** giải một bài thực tế, dùng agent để xây tính năng, tìm và sửa lỗi rồi đưa vào sử dụng.
2. **Thiết kế hệ thống AI:** thiết kế RAG, agent hoặc agent giọng nói cho một bài toán cụ thể, giải thích cách cân giữa chất lượng, độ trễ, chi phí và bảo mật. Ôn bước 5–13 và [AI System Design](https://github.com/amitshekhariitbhu/ai-system-design).
3. **Tình huống với khách hàng:** nhận một bài toán kinh doanh mơ hồ, đặt đúng câu hỏi, định nghĩa thành công, chọn cách làm và giải thích dễ hiểu. Ôn bước 0 và bước 8.

## Lưu ý

- Phần mở đầu PDF hứa phân tích một bài toán thực tế từ đầu đến cuối, nhưng trong PDF chỉ có danh sách bài đọc ở bước 13.
- Gần như mọi bài đọc đều của Outcome School, nơi bán [khóa học AI và học máy](https://outcomeschool.com/program/ai-and-machine-learning). Nên đọc thêm tài liệu chính thức của từng công cụ.

## Liên quan

- [Interview Preparation Checklist](/Technology/Career/Concepts/Interview Preparation Checklist)
- [Ôn phỏng vấn Backend Golang và Cloud](/Technology/Career/Practices/Backend Golang And Cloud Interview)

---
area: technology
domain: tools-and-utilities
type: tool
title: Webxtract
description: "Webxtract (taehnkim/webxtract, npm webxtract 0.0.7, MIT) là thư viện JavaScript dùng mô hình cây quyết định nhỏ để lấy tiêu đề, tác giả, ngày đăng và nội dung chính từ HTML thô, chạy tại chỗ trên Node và trình duyệt. Vài ngày tuổi, số benchmark do chính tác giả đo."
timestamp: "2026-12-26T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - content-extraction
  - html
  - markdown
  - machine-learning
resource: https://github.com/taehnkim/webxtract
---

# Webxtract

[Webxtract](https://github.com/taehnkim/webxtract) ([demo](https://webxtract.taekim.dev)) là thư viện JavaScript/TypeScript nhận vào chuỗi HTML và trả về thông tin bài viết: tiêu đề, tác giả, ngày đăng, nội dung chính dạng text, Markdown hoặc HTML đã làm sạch. Nó không tự tải trang và không chạy script trong trang.

Đọc README, docs, ví dụ, một phần mã nguồn và dữ liệu benchmark, release, issue, GitHub API và npm ngày 26/12/2026. **Chưa cài, chưa chạy gì**: mọi output và số đo dưới đây lấy từ repo hoặc dự án được nêu tên.

|            |                                                                                                       |
| ---------- | ----------------------------------------------------------------------------------------------------- |
| Phiên bản  | npm `webxtract` 0.0.7, ngày 24/12/2026. Bản Python trong repo chưa phát hành                          |
| Giấy phép  | MIT                                                                                                   |
| Tuổi       | Repo tạo ngày 21/12/2026, từ v0.0.4 đến v0.0.7 ra trong hai ngày 23–24/12                             |
| Cộng đồng  | 954 sao, 63 fork (26/12/2026). 3.489 lượt tải npm trong tuần 19–25/12/2026                            |
| Yêu cầu    | Node 20+ (ES module), hoặc bundler trình duyệt hỗ trợ top-level await và `DecompressionStream`        |
| Kích thước | Không có dependency lúc chạy. Bundle Node 99,1 KB, trình duyệt 99,8 KB (gzip mức 9, repo đo)          |
| Độ chín    | Rất mới, còn ở 0.0.x. v0.0.5 đã bỏ tuỳ chọn `mode` của v0.0.4. Chế độ Markdown/HTML ghi là thử nghiệm |

## Vấn đề muốn giải quyết

Trang web trộn nội dung chính với menu, sidebar, quảng cáo và bài liên quan. Crawler, công cụ lưu bài hay pipeline đưa trang vào LLM cần tách riêng phần bài viết và metadata. Các công cụ quen dùng phần lớn dựa vào luật viết tay. Webxtract thay phần chọn trường bằng mô hình đã huấn luyện, đủ nhỏ để đóng gói luôn vào thư viện.

## Cách hoạt động

1. Parser dạng streaming đọc HTML thành cây.
2. Các cây quyết định gradient boosting đã lượng tử hoá dự đoán khối nào là tiêu đề, tác giả, ngày và thân bài. Đầu vào không dùng hostname hay tên class thô.
3. Một mô hình đoạn văn nhặt lại đoạn bị sót, một bộ phân loại trang quyết định `isArticle`.
4. Phần dọn HTML, định dạng và một số quyết định định tuyến vẫn là code viết tay.

Chỉ xin `text` thì đi đường nhanh. Xin `markdown` hoặc `html` thì bật chế độ trích xuất giàu (ảnh, code block, công thức, footnote), có thể chọn vùng khác nên `bodyText` cũng có thể đổi theo.

## Ví dụ tối thiểu

Rút từ README:

```js
import { extract } from "webxtract"

const html = `<article>
  <h1>Why we batched our writes</h1>
  <a rel="author">Tae Kim</a>
  <time datetime="2026-05-04">May 4, 2026</time>
  <p>Our crawler used to write one row per request. Most of its time went into waiting for the database to reply.</p>
  <p>We grouped the rows into batches of <strong>100</strong>. Each worker could now save a hundred articles in a single round trip.</p>
</article>`

const article = await extract(html)
console.log(article.title) // "Why we batched our writes"
console.log(article.authors) // ["Tae Kim"]
console.log(article.publishedAt) // "2026-05-04"

const post = await extract(html, { formats: ["markdown"] })
console.log(post.markdown) // có **100**
```

Nên truyền thêm `{ url }` để giải link tương đối. Có `extractMany` cho nhiều trang, và `webxtract/batch` chạy bằng worker pool trên Node.

## So với Readability, Defuddle, Trafilatura

|             | Ngôn ngữ   | Giấy phép  | Sao (26/12/2026) |
| ----------- | ---------- | ---------- | ---------------- |
| Webxtract   | JavaScript | MIT        | 954              |
| Readability | JavaScript | Apache-2.0 | 11.596           |
| Defuddle    | JavaScript | MIT        | 10.590           |
| Trafilatura | Python     | Apache-2.0 | 7.381            |

**Do tác giả Webxtract đo** (chạy lại tại máy của họ, không phải số của ba dự án kia). F1 trung bình của text thân bài, bản passage model trước v0.0.7, theo [README của model](https://github.com/taehnkim/webxtract/blob/main/packages/dom-extractor/research/v10/README.md#body-results):

| Bộ dữ liệu (số trang) | Webxtract | Readability | Trafilatura |
| --------------------- | --------: | ----------: | ----------: |
| Ba bộ gộp lại (2.151) |    90,02% |      89,07% |      85,38% |
| WCXB, bài test (256)  |    95,32% |      93,87% |      94,61% |
| Newspaper (141)       |    77,73% |      79,85% |      78,86% |

Trong bảng blind 710 trang blog của [bản 0.0.4](https://github.com/taehnkim/webxtract/blob/main/docs/benchmarks.md), cũng do tác giả đo, tỷ lệ trang đạt cả bốn trường là 75,67% (Webxtract rich), 50,67% (Defuddle), 48,32% (Trafilatura), 31,54% (Readability). Thân bài thì sát nhau: 93,80 / 91,41 / 91,97 / 92,25%. Khoảng cách chủ yếu nằm ở tác giả, ngày và tiêu đề.

Về tốc độ, cùng bảng đó ghi p50 mỗi trang: Webxtract text 4,23 ms, Readability + linkedom 11,73 ms, Trafilatura 18,48 ms, Defuddle 120,07 ms.

**Số do dự án khác công bố:** [Trafilatura tự đo](https://github.com/adbar/trafilatura/blob/master/docs/evaluation.rst) F-score 0,926 (chế độ standard, v2.3.0) và 0,853 cho `readability-lxml`, trên 990 tài liệu chủ yếu tiếng Đức, ngày 02/10/2026. `readability-lxml` là bản Python, không phải Readability của Mozilla, và bảng không có Webxtract hay Defuddle nên không ghép được với số ở trên. README của Readability và Defuddle tôi đọc lướt không thấy số độ chính xác tương đương.

## Trang tiếng Việt

Repo có **một mẫu rất nhỏ**: nhóm `vi` của [NewsXLM](https://huggingface.co/datasets/ispras-crawlers/newsxlm) trong dữ liệu benchmark trên trang demo, **32 trang từ 2 site**, do tác giả Webxtract đo. Số trang đạt với đầu ra text:

| Trường   | Số trang có nhãn | Webxtract | Readability | Defuddle | Trafilatura |
| -------- | ---------------: | --------: | ----------: | -------: | ----------: |
| Tiêu đề  |               32 |        32 |          30 |       31 |          31 |
| Ngày     |               26 |        26 |           0 |       16 |           0 |
| Thân bài |               32 |        16 |          16 |       14 |          16 |

Không trang nào có nhãn tác giả. Thân bài chỉ đạt một nửa và không hơn Readability hay Trafilatura. NewsXLM bỏ meta tag và JSON-LD, nên cột ngày không phản ánh trang thật. Hai site quá ít để kết luận, và repo không có kiểm thử hay số đo riêng nào khác cho tiếng Việt mà tôi tìm thấy. Muốn dùng thì phải tự đo trên trang đích.

## Giới hạn

- Mọi số so sánh đều do tác giả tự đo, chưa thấy ai độc lập kiểm lại. Nhãn của bộ 710 trang lấy từ RSS/Atom, có thể bị cắt cụt, và mẫu nghiêng về blog.
- Trọng số, dữ liệu huấn luyện và corpus là riêng tư. Script train công khai, nhưng không build lại hay huấn luyện lại đúng model đã phát hành được.
- Nhận diện "không phải bài viết" còn yếu: 466/986 trang sản phẩm vẫn bị gắn nhãn bài viết, trang listing và dịch vụ còn tệ hơn. `isArticleConfidence` không phải xác suất đã hiệu chỉnh.
- Markdown không trùng khớp Defuddle dù tên trường giống: v0.0.7 khớp nguyên văn 236/250 fixture.
- Không chạy JavaScript, nên không thấy nội dung render phía client. HTML đầu vào tối đa 10 MiB.
- Đầu ra từ trang lạ phải coi là không tin cậy, cần sanitize trước khi render.
- Chưa có bản Python. Các issue đang mở còn có trang WeChat trích chưa đủ và trang quy định tiếng Trung bị sót.

## Khi nào nên dùng

- Đáng thử: pipeline Node, trình duyệt hoặc extension cần cả metadata (nhất là tác giả, ngày) lẫn nội dung, cần nhẹ và nhanh, và chịu được việc ghim phiên bản rồi tự đo lại.
- Chưa nên: dùng Python (chọn Trafilatura), cần độ ổn định lâu dài hoặc Markdown giống hệt Defuddle, cần phân biệt chắc chắn trang bài viết, hoặc cần huấn luyện lại model trên dữ liệu của mình mà không có corpus gán nhãn.
- Chỉ cần thân bài và đã dùng Readability: chênh lệch nhỏ, chưa đủ lý do để đổi.

## Liên quan

- [Speech And Content Extraction Tools](/Technology/AI/Tools/Speech%20And%20Content%20Extraction%20Tools.md): có ghi Defuddle.

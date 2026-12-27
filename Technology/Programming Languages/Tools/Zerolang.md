---
area: technology
domain: programming-languages
type: tool
title: zerolang
description: "zerolang (vercel-labs/zerolang) là thử nghiệm của Vercel Labs: agent viết thẳng byte mã máy x86-64, AArch64 hoặc WebAssembly, còn lệnh `zero` kiểm tra tĩnh, chạy cách ly và test các byte đó mà không qua compiler hay assembler. Apache-2.0, v0.18.2 ngày 26/12/2026, API còn đổi nhanh."
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - programming-languages
  - machine-code
  - ai-agents
  - static-analysis
  - webassembly
resource: https://github.com/vercel-labs/zerolang
---

# zerolang

[zerolang](https://github.com/vercel-labs/zerolang) ([docs](https://zerolang.ai/docs)) tự giới thiệu là "toolchain cho mã máy do agent viết". Đây **không phải ngôn ngữ lập trình**: người mô tả hành vi trong `intent.md`, agent viết thẳng byte mã máy vào file `.hex`, lệnh `zero` kiểm tra và chạy các byte đó. Không có compiler, assembler hay linker cho phần chương trình.

Đọc README, docs, ví dụ, CHANGELOG, release và GitHub API ngày 26/12/2026, xem lại bản 0.18.2 ngày 27/12/2026. **Chưa cài, chưa chạy gì**: mọi output và số đo dưới đây lấy từ repo.

|           |                                                                                                                    |
| --------- | ------------------------------------------------------------------------------------------------------------------ |
| Phiên bản | v0.18.2, ngày 26/12/2026                                                                                           |
| Giấy phép | Apache-2.0                                                                                                         |
| Tuổi      | Repo tạo ngày 15/05/2026                                                                                           |
| Cộng đồng | 6.074 sao, 381 fork, 19 issue và pull request đang mở (26/12/2026). Gần như toàn bộ commit của một người (`ctate`) |
| Mã nguồn  | TypeScript (biên dịch thành binary bằng `scriptc`), thêm helper C `guest-exec` để cách ly trên Linux               |
| Chạy trên | Linux x64 và arm64, macOS, Windows x64. Chạy native x86-64 cần Linux (hoặc WSL2)                                   |
| Độ chín   | Gắn nhãn thử nghiệm của Vercel Labs. Từ 14/12 đến 25/12/2026 ra hơn mười bản                                       |

Tên repo dễ gây hiểu nhầm vì dự án đã đổi hướng. Các bản 0.1 đến 0.3 (tháng 5–6/2026) là một ngôn ngữ lập trình "graph-native" cho agent. Từ 0.10.0 (14/12/2026) nó là bộ công cụ cho mã máy viết tay, nên bài viết cũ về "ngôn ngữ Zero" không còn đúng.

Bản 0.18.2 mở rộng catalog routine cho cả x86-64, AArch64 và wasm32, thêm các lệnh `zero disassemble`, `zero trace-elf`, `zero verify-elf`, `zero test --diff`, và lưu lại kết quả kiểm tra để lần sau chạy nhanh hơn.

## Vấn đề muốn giải quyết

Khi agent viết được mã máy, câu hỏi là làm sao tin được mấy trăm byte mà con người khó đọc. Câu trả lời của zerolang gồm ba lớp:

- Người review `intent.md` và test, là hai thứ đọc được.
- Công cụ từ chối mọi byte nó không chứng minh được là an toàn.
- Byte chưa tin được thì chạy trong sandbox.

## Cách hoạt động

1. `intent.md` mô tả input, output, giới hạn và các trường hợp biên. `zero` không đọc hiểu văn bản này.
2. Agent viết byte vào file `.hex`, mỗi lệnh một dòng kèm chú thích, hoặc lấy nguyên routine trong catalog đã kiểm.
3. `zero verify` kiểm tra tĩnh theo kiểu fail-closed: hai bộ giải mã độc lập phải đồng ý về từng lệnh, control flow phải reducible, vòng lặp phải chứng minh được là kết thúc, truy cập bộ nhớ phải nằm trong biên, syscall phải nằm trong danh sách cho phép.
4. `zero run-leaf`, `run-elf`, `fuzz` chạy mã trong guest cách ly (namespace, Landlock, seccomp) hoặc trong emulator AArch64 và interpreter WebAssembly có sẵn.
5. `zero write` chỉ nhận một revision khi mọi test đều đạt. Revision được lưu bất biến, kèm receipt ký HMAC và rollback được.

Phần dành riêng cho agent: output JSON, mã lỗi chỉ đúng offset và bất biến bị vi phạm, skill đi kèm (`zero skills get zerolang`) và MCP server `zero mcp` với bảy tool chỉ đọc.

Tuỳ chọn `--experimental=prove` dùng SMT solver để chứng minh một routine đúng với spec hình thức.

## Ví dụ tối thiểu

Đếm số ký tự xuống dòng, rút từ trang [Write a program](https://zerolang.ai/docs/writing-a-program). `intent.md`:

```markdown
# Count line feeds

Read up to `4096` bytes from standard input. Print the count in decimal followed by a newline.

- Count each line feed (`\n`) once.
- Ignore a final line without a line feed.
- Print `0` for empty input.
```

`cases.json`:

```json
{
  "cases": [
    { "name": "empty", "stdin_hex": "", "stdout": "0\n", "exit": 0 },
    { "name": "partial", "stdin_hex": "610a62", "stdout": "1\n", "exit": 0 }
  ]
}
```

Agent viết `count.hex` (40 byte AArch64, có bản mẫu ở [`test/fixtures/arm64/count-newlines.hex`](https://github.com/vercel-labs/zerolang/blob/main/test/fixtures/arm64/count-newlines.hex)), rồi:

```sh
zero new counter --template elf64-pie-arm64
zero write --project counter --range leaf_main --leaf-file count.hex \
  --intent-file intent.md --tests-file cases.json
zero test --project counter --compact
```

Output theo docs:

```json
{ "ok": true, "code": "verified", "range": "leaf_main", "executed": true, "cases": 2, "passed": 2 }
```

## Thay một hàm nóng

Cách dùng thực tế hơn viết cả chương trình: giữ ứng dụng bằng C hay Rust, thay một hàm thuần tính toán bằng routine đã kiểm, gọi qua C ABI. Ví dụ [`examples/hot-loop`](https://github.com/vercel-labs/zerolang/tree/main/examples/hot-loop) là Adler-32 AVX2 dài 474 byte, repo ghi nhanh hơn 7,40 lần (host C) và 6,98 lần (host Rust) trên một máy Xeon.

Đọc con số này cẩn thận: baseline là vòng lặp Adler-32 **scalar**, nên phần lớn chênh lệch đến từ SIMD. Nó không cho thấy mã viết tay nhanh hơn intrinsics hay một thư viện đã tối ưu bằng SIMD.

## Giới hạn

- Verifier chứng minh an toàn (control flow, bộ nhớ, kết thúc), **không chứng minh chương trình đúng**. Đúng hay sai dựa vào test, hoặc vào `prove` còn thử nghiệm.
- Profile leaf cơ bản rất hẹp: tối đa 128 byte mã, 4096 byte input, 64 byte stack, không syscall. Chương trình lớn hơn dùng project và các profile mở rộng.
- Chỉ nhắm ELF64 Linux (x86-64, AArch64) và WebAssembly. Lệnh project chưa nhận target wasm. Không có đích native cho macOS hay Windows.
- Mã viết theo từng kiến trúc, không mang sang kiến trúc khác được.
- Phần kiểm tra chỉ có nghĩa khi đi qua `zero`. Binary đã `pack` chạy thẳng trên máy thì không được sandbox. Verifier còn mới, riêng bản 0.18.2 ghi đã sửa 24 lỗi bảo mật ở verifier, sandbox và phần WASI.
- Repo có định nghĩa bốn "gate" benchmark đo tỷ lệ agent viết đúng và chi phí, nhưng **không công bố kết quả nào**. Chưa có số liệu cho thấy cách làm này rẻ hơn hay đúng hơn việc để agent viết C hay Rust.
- `install.sh` tải về rồi pipe thẳng vào shell. Script có kiểm SHA-256 của binary, nhưng nên đọc trước hoặc ghim `ZEROLANG_VERSION`.

## Khi nào nên dùng

- Đáng thử: nghiên cứu cách kiểm chứng mã do agent sinh, hoặc thay một kernel nhỏ, thuần tính toán đã đo là nóng, khi vẫn giữ hàm gốc làm oracle và fallback.
- Đáng tham khảo dù không dùng: quy trình duyệt diff `intent.md` trước, verifier fail-closed, lỗi JSON để agent tự sửa.
- Không nên: viết ứng dụng thông thường, cần chạy đa nền tảng, cần người bảo trì đọc được mã, hoặc đưa vào production lúc này. Compiler cùng intrinsics vẫn là lựa chọn mặc định.

## Liên quan

- [Rul](Rul.md): cũng để agent phát ra dạng nhị phân rồi kiểm tra trước khi chạy, nhưng là IR dataflow theo cột chứ không phải mã máy.

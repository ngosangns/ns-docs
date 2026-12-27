---
area: technology
domain: payments
type: tool
title: Mypay
description: "Mypay (NamHuynh208/Mypay-qr-payment-checker, Apache-2.0, v0.2.3) là công cụ tự chạy bằng Rust: đăng nhập tài khoản ngân hàng của bạn, đọc lịch sử giao dịch, khớp với đơn VietQR rồi báo website qua webhook hoặc API. Không dùng API chính thức của ngân hàng và lưu mật khẩu không mã hoá."
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - payments
  - vietqr
  - webhook
  - rust
  - mcp
  - self-hosted
resource: https://github.com/NamHuynh208/Mypay-qr-payment-checker
---

# Mypay

[Mypay](https://github.com/NamHuynh208/Mypay-qr-payment-checker) ([tài liệu](https://namhuynh208.github.io/Mypay-qr-payment-checker/vi/), [bản xem thử](https://namhuynh208.github.io/Mypay-qr-payment-checker/demo/)) giải quyết câu hỏi: khách chuyển khoản xong thì website biết bằng cách nào. Nó hiện mã VietQR, đăng nhập vào tài khoản ngân hàng của chính bạn để đọc lịch sử, tìm khoản khớp với đơn rồi gọi webhook. Tiền vào thẳng tài khoản của bạn. Tác giả đặt nó làm lựa chọn tự vận hành thay cho SePay, Casso, Pay2S và ApiPay.

Viết lại từ bài giới thiệu của tác giả, có đối chiếu với README, tài liệu, nhật ký thay đổi, issue và GitHub API ngày 27/12/2026. **Chưa cài, chưa thử với tiền thật**. Số đo là của tác giả.

> **Rủi ro lớn nhất:** Mypay không dùng API chính thức. Việc này có thể trái điều khoản ngân hàng và khiến tài khoản bị khoá đăng nhập. Mật khẩu ngân hàng nằm trong `config/config.yml` ở dạng chữ thường. Chỉ nên dùng tài khoản phụ, để ít tiền, chỉ để nhận thanh toán.

|           |                                                                                       |
| --------- | ------------------------------------------------------------------------------------- |
| Phiên bản | v0.2.3, ngày 26/12/2026                                                               |
| Giấy phép | Apache-2.0                                                                            |
| Tuổi      | Repo tạo ngày 25/12/2026. Bản NestJS đầu tiên từ 12/12, viết lại bằng Rust ngày 25/12 |
| Cộng đồng | 54 sao, 38 fork, 2 issue đang mở (27/12/2026)                                         |
| Hệ máy    | Windows, macOS, Linux; Docker amd64 và arm64                                          |
| Lưu trữ   | SQLite có sẵn, không cần Redis hay hàng đợi                                           |

## Cách hoạt động

1. Backend gọi `POST /api/payment-requests` với số tiền và tài khoản nhận, lấy về mã QR và nội dung chuyển khoản.
2. Khi đơn chưa được trả, Mypay đọc lịch sử ngân hàng mỗi 5 giây.
3. Đơn thành công khi khớp cả bốn: tài khoản nhận, số tiền, nội dung và thời gian. Mỗi giao dịch chỉ trả cho một đơn.
4. Mypay gửi webhook. Gửi lỗi thì thử lại, tổng cộng 9 lần trong khoảng một ngày.

```bash
curl -X POST http://localhost:3001/api/payment-requests \
  -H "Authorization: Bearer $GATEWAY_API_TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"amount":50000,"gatewayName":"test_bank"}'
```

Website trên Internet không gọi được vào Mypay chạy ở máy nhà, nhưng chiều ngược lại thì được. Khi đó website tự sinh mã đơn, tự dựng ảnh QR và chỉ chờ webhook.

## Ba cách chạy

| Cách              | Hợp với                            | Lưu ý                                                                    |
| ----------------- | ---------------------------------- | ------------------------------------------------------------------------ |
| App trên máy      | Cá nhân, cửa hàng nhỏ              | Cài bằng một lệnh, tự chạy nền, có dashboard tiếng Việt                  |
| Docker            | Website có server                  | Nối qua REST API và webhook, dùng ngôn ngữ nào cũng được                 |
| Nhúng vào Node.js | Ứng dụng Node 20.12+ chạy liên tục | `createMypay()`, không mở cổng; không có dashboard, webhook, bot hay MCP |

App có thể báo tiền về qua Telegram, Discord và email. MCP server cho Claude, Cursor và công cụ tương tự đọc giao dịch, tạo mã QR. Repo có shop mẫu cho Express, Next.js, PHP và câu lệnh soạn sẵn cho người làm web bằng AI.

## Ngân hàng

| Ngân hàng                   | Đã thử tới đâu        | Cần gì                                             |
| --------------------------- | --------------------- | -------------------------------------------------- |
| Vietcombank                 | Tiền thật tới webhook | Trình duyệt đã xác thực; captcha đọc ngay trên máy |
| Techcombank                 | Tiền thật tới webhook | Duyệt lại trong app **mỗi 30 phút**                |
| TPBank                      | Dữ liệu mẫu           | Thiết bị đã xác thực                               |
| ACB, MB Bank                | Dữ liệu mẫu           | Tự nhập captcha hoặc có dịch vụ giải captcha       |
| VPBank                      | Dữ liệu mẫu           | Mã chia sẻ biến động số dư, không cần mật khẩu     |
| VietinBank, BIDV, OCB, Timo | Dữ liệu mẫu           | Captcha, OTP hoặc duyệt trong app                  |

ACB, MB Bank và Techcombank cần Chrome, tốn thêm khoảng 300–400 MB RAM theo tác giả. Đang có [issue báo lỗi với VPBank](https://github.com/NamHuynh208/Mypay-qr-payment-checker/issues/2).

## Số đo của tác giả

- **Độ trễ với tiền thật:** webhook tới sau 3 giây (Techcombank) và 5 giây (Vietcombank).
- **Tải:** 1.000 giao dịch giả lập cùng lúc, nhận đủ webhook sau khoảng 8 giây, không mất, không trùng.
- **Rust so với bản NestJS cũ:** RAM từ 202 MB xuống 10 MB; CPU cho 10.000 yêu cầu API từ 5,9 giây xuống 0,5 giây.
- **Kiểm thử:** hơn 200 test tự động. Tôi đếm được 205 hàm test trong mã Rust, chưa chạy.
- **Chi phí:** miễn phí. Tác giả nói các dịch vụ kia miễn phí 50–60 giao dịch mỗi tháng, gói trả phí thấp nhất khoảng 70.000–150.000đ. Tôi chưa kiểm lại các mức giá này.

## So với công cụ đọc thông báo điện thoại

Cách đọc thông báo cần một máy Android bật liên tục. Thông báo đến trễ, bị gộp hoặc bị hệ điều hành chặn thì sót giao dịch. Mypay đọc lịch sử ngân hàng, nên sau khi mất mạng hay khởi động lại, lần quét sau vẫn thấy khoản bị lỡ. Đổi lại, bạn phải giao mật khẩu ngân hàng cho phần mềm, trừ VPBank.

## Cần biết trước khi dùng

- **Đơn đang chờ nằm trong bộ nhớ:** khởi động lại Mypay là mất, và đơn hết hạn sau 15 phút. Website phải tự lưu đơn và đối chiếu bằng webhook.
- **Webhook có thể đến lặp hoặc thuộc đơn khác:** phải kiểm `token`, số tiền, mã đơn và bỏ qua `transaction_id` đã xử lý.
- **Không mở cổng 3001 ra Internet.** Tài liệu yêu cầu dùng HTTPS qua tunnel hoặc reverse proxy.
- **Giữ kín `config/` và `.browser-data/`:** hai thư mục này chứa mật khẩu, token và phiên đăng nhập.
- **Ngân hàng đổi trang web là có thể ngừng chạy.** Cần sẵn cách xác nhận bằng tay.
- **Dự án còn rất mới:** bốn bản phát hành trong một ngày, có cả bản sửa lỗi bảo mật.

## Pháp lý

Tác giả cho rằng tự chạy cho tài khoản của chính mình không vi phạm Nghị định 52/2024/NĐ-CP (Điều 8), Bộ luật Hình sự (Điều 289, 291) và Luật Bảo vệ dữ liệu cá nhân 2025. Lý do: Mypay không giữ hay chuyển tiền, không phục vụ bên thứ ba, chỉ đọc tài khoản của người dùng và lưu dữ liệu tại máy họ. **Đây là ý kiến của tác giả, tôi chưa đối chiếu văn bản luật và không phải tư vấn pháp lý.**

Hai giới hạn tác giả nêu rõ:

- Không làm thành SaaS hoặc thu hộ cho người khác, vì có thể cần giấy phép của Ngân hàng Nhà nước.
- Hợp pháp không có nghĩa là đúng điều khoản ngân hàng. README dẫn ví dụ Vietcombank không cho nhập thông tin đăng nhập vào ứng dụng không chính thức.

## Khi nào nên dùng

- **Đáng thử:** dự án cá nhân, đơn ít, có tài khoản Vietcombank phụ và chấp nhận rủi ro bị khoá đăng nhập.
- **Không nên:** cửa hàng sống nhờ luồng thanh toán này, tài khoản chính của doanh nghiệp, hoặc hệ thống thu tiền cho nhiều người bán. Các trường hợp đó nên dùng dịch vụ có kết nối chính thức với ngân hàng.

## Liên quan

- [Bank Transfer Payment](/Technology/System%20Design/Practices/Bank%20Transfer%20Payment.md)
- [VietQR Core](/Technology/System%20Design/Tools/VietQR%20Core.md)

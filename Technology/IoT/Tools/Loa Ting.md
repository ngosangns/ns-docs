---
area: technology
domain: iot
type: tool
title: Loa Ting
description: Loa Ting (tinggg.app) là loa thông minh để bàn trên ESP32-S3 của Việt Nam, đọc tiền chuyển khoản, có trợ lý giọng nói, nhạc và radio. Firmware miễn phí nhưng mã nguồn đóng.
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - iot
  - esp32
  - smart-speaker
resource: https://tinggg.app/
---

# Loa Ting

[Loa Ting](https://tinggg.app/) là loa kiêm màn hình để bàn chạy trên board ESP32-S3 cảm ứng, do viennv.dev làm, tự lắp hoặc mua sẵn. Ngày 28/12/2026 mới đọc trang chủ, tài liệu, trang đặt hàng, trang quyền riêng tư và repo phát hành; chưa mua, chưa nạp firmware.

## Có gì

- **Đọc tiền chuyển khoản:** app Ting chuyển thông báo của các app ngân hàng bạn chọn lên máy chủ, loa đọc số tiền.
- **Trợ lý giọng nói** gọi bằng "Hey Ivy" (mặc định qua xiaozhi.me), nhạc, hơn 40 đài FM, podcast, khung ảnh, giá vàng, xăng, ngoại tệ, lịch âm.
- **Firmware cho ô tô:** hắt chỉ đường Waze lên kính lái, đọc OBD II và áp suất lốp.
- **Bản Lite** chạy trên board CYD không có micro.

## Phần cứng và cài đặt

Board LCDWIKI ES3C28P (2,8 inch), ES3C35P (3,5 inch) hoặc ES3C40P (4 inch). Nạp firmware bằng Chrome hoặc Edge ngay trên trang web, cài đặt tại my.tinggg.app bằng mã 6 số. App chuyển thông báo có trên Google Play (Android 9 trở lên); trên iPhone phải tự cài file `.ipa`, dùng Apple ID miễn phí thì 7 ngày phải ký lại.

## Giá

Ghi ngày 28/12/2026:

| Khoản                             | Giá                                              |
| --------------------------------- | ------------------------------------------------ |
| Firmware                          | Miễn phí, nhận ủng hộ tuỳ tâm                    |
| Kích hoạt loa mới 3,5 hoặc 4 inch | 20.000 đ một lần (bản 2,8 inch và Lite miễn phí) |
| Vỏ in 3D                          | Từ 50.000 đ                                      |
| Loa lắp sẵn                       | Từ 1.200.000 đ, chưa gồm phí gửi                 |

## Điểm cần cân nhắc

- **Mã nguồn đóng.** [Repo phát hành](https://github.com/esp32-project-tinggg/loa-ting-releases) chỉ có bản tải về, ghi rõ mã nguồn để riêng, không có giấy phép.
- **Máy chủ đọc được giao dịch.** Theo trang quyền riêng tư (đề ngày 22/11/2026), máy chủ nhận nội dung thông báo ngân hàng và tách số tiền, số tài khoản che một phần, nội dung chuyển khoản, số dư. Lịch sử giao dịch được giữ, muốn xoá phải gửi email. Trang nói không bán dữ liệu, không quảng cáo, không theo dõi của bên thứ ba; chưa thấy bên nào kiểm chứng.
- **Có đường tự chủ hơn:** gửi thẳng tới loa trong mạng LAN hoặc tự dựng máy chủ (có mẫu Python). Nhạc mặc định đi qua máy chủ cộng đồng.
- **Chưa rõ** đơn vị đứng tên bán hàng, bảo hành và đổi trả (chưa đọc trang điều khoản).

---
area: technology
domain: tools-and-utilities
type: tool
title: Atlas
description: "Atlas (Atlas-OS/Atlas, GPL-3.0, 0.6.2) là bộ chỉnh sửa Windows 11 mã nguồn mở: giảm telemetry, tiến trình nền và ứng dụng cài sẵn, cài qua app Atlas Manager trên Windows sạch. Mặc định tắt VBS và chế độ tiết kiệm điện; muốn gỡ phải cài lại Windows."
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - windows
  - privacy
  - performance
resource: https://github.com/Atlas-OS/Atlas
---

# Atlas

[Atlas](https://github.com/Atlas-OS/Atlas) ([trang chủ](https://atlasos.net), hay gọi là AtlasOS) là bộ chỉnh sửa Windows 11, nhắm tới hiệu năng, quyền riêng tư và dễ dùng. Nó không phải hệ điều hành riêng và không phát hành sẵn file ISO Windows: app Atlas Manager áp các thay đổi lên một bản Windows chính gốc mới cài. Người dùng vẫn cần giấy phép Windows của mình.

Đọc README, tài liệu trên trang chủ, ghi chú phát hành và GitHub API ngày 27/12/2026. **Chưa cài, chưa chạy, chưa đọc mã nguồn.**

|           |                                                                          |
| --------- | ------------------------------------------------------------------------ |
| Phiên bản | 0.6.2, ngày 27/11/2026                                                   |
| Giấy phép | GPL-3.0                                                                  |
| Tuổi      | Repo tạo ngày 08/02/2021, commit gần nhất 19/12/2026                     |
| Cộng đồng | 22.861 sao, 815 fork (27/12/2026)                                        |
| Ngôn ngữ  | Chủ yếu PowerShell                                                       |
| Hỗ trợ    | Windows 11 25H2 và 26H2, x64 hoặc Arm64. Không hỗ trợ Home, LTSC, Server |
| Phần cứng | TPM 2.0, UEFI                                                            |

## Thay đổi những gì

| Mảng      | Atlas làm gì                                                                                   |
| --------- | ---------------------------------------------------------------------------------------------- |
| Riêng tư  | Gỡ thành phần telemetry của Windows, đặt policy giảm thu thập dữ liệu                          |
| Hiệu năng | Giảm hoạt động nền, chỉnh service và nguồn điện                                                |
| Bảo mật   | Cho chọn giữ hay bỏ Defender và SmartScreen, bản vá lỗ hổng CPU, core isolation                |
| Dễ dùng   | Đổi mặc định giao diện, bỏ quảng cáo, OneDrive và một số app. Edge, Snipping Tool thì được hỏi |

Danh sách đầy đủ nằm trong [catalog lúc cài](https://github.com/Atlas-OS/Atlas/blob/main/docs/catalog/tweaks.md) và [catalog bật tắt](https://github.com/Atlas-OS/Atlas/blob/main/docs/catalog/toggles.md). Sau khi cài, thư mục `AtlasDesktop` có script để đổi lại từng lựa chọn, và `Check Atlas Health.cmd` để xem gì đã khác đi mà không sửa gì.

## Cài đặt

1. Sao lưu dữ liệu, tải `AtlasManager.exe` từ [trang phát hành](https://github.com/Atlas-OS/Atlas/releases/latest).
2. Chọn **Create an Atlas ISO**. App tải Windows 11 từ Microsoft, hoặc dùng ISO gốc có sẵn.
3. Cài lại Windows bằng ISO đó. Sau lần đăng nhập đầu, Atlas Manager cập nhật Windows, hỏi vài lựa chọn rồi cài Atlas. Riêng bước cài Atlas khoảng 15 phút theo tài liệu.

Từ bản 0.6, Atlas Manager thay cho AME Wizard và file Playbook `.apbx`. Hướng dẫn hay video nào còn bảo tải hai thứ đó là đã cũ.

Atlas không hỗ trợ cài lên máy đang dùng: app và thiết lập cũ có thể hỏng. Cài trong máy ảo thì được, hợp để xem thử nhưng không cho biết hiệu năng thật.

## Rủi ro cần biết

- **VBS bị tắt theo mặc định.** Ô "Turn off virtualisation-based security" được chọn sẵn, tức tắt luôn memory integrity, một lớp bảo vệ của Windows. Một số game dùng Riot Vanguard hay FACEIT có thể không chạy cho đến khi bật lại.
- **Tiết kiệm điện cũng bị tắt theo mặc định** từ 0.6.2. Trên laptop nên xem lại ô này trước khi cài.
- **Defender và bản vá CPU:** tài liệu khuyên giữ cả hai. Bỏ Defender thì mất luôn SmartScreen và máy không còn antivirus. Tắt bản vá CPU làm giảm bảo mật, và còn làm chậm một số CPU mới như AMD Zen 4.
- **Luôn bị tắt dù chọn gì:** Smart App Control, Enhanced Phishing Protection, Find my device. Hộp thoại UAC cũng không còn hiện trên secure desktop.
- **Phải tắt bốn công tắc của Windows Security trong lúc cài.** Nếu giữ Defender thì nhớ bật lại sau đó.
- **Không có nút gỡ.** Xoá Atlas Manager hay thư mục Atlas không hoàn tác thay đổi, muốn bỏ thì cài lại Windows.
- **Hiệu năng không được hứa trước.** README chỉ ghi kết quả tuỳ phần cứng và công việc. Tôi không thấy số đo nào trong các trang đã đọc.

## Khi nào nên dùng

- Đáng thử: máy cá nhân chuyên chơi game hoặc máy phụ, sắp cài lại Windows, và người dùng tự xử lý được khi có trục trặc.
- Không nên: máy công ty hoặc trường (tài khoản Entra ID không cài được), máy chứa dữ liệu quan trọng mà không có bản sao lưu, Windows 11 Home, hoặc người cần OneDrive.
- Chỉ muốn giảm theo dõi mà không cài lại máy: công cụ áp từng mục và hoàn tác được, như Privacy.sexy, nhẹ nhàng hơn.

## Liên quan

- [Online Tools](/Technology/Tools%20And%20Utilities/Tools/Online%20Tools.md): có ghi Privacy.sexy, TechBench và các công cụ Windows khác.

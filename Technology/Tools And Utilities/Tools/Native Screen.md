---
area: technology
domain: tools-and-utilities
type: tool
title: Native Screen
description: Native Screen (maitrungduc1410/NativeScreen, MIT) là app quay màn hình và dựng video demo miễn phí cho macOS và Windows, chạy trên máy, cho agent AI điều khiển qua MCP.
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - screen-recording
  - video
resource: https://github.com/maitrungduc1410/NativeScreen
---

# Native Screen

[maitrungduc1410/NativeScreen](https://github.com/maitrungduc1410/NativeScreen) ([nativescreen.app](https://nativescreen.app/)) là app quay màn hình và dựng video giới thiệu sản phẩm, miễn phí và mã nguồn mở (MIT), cho macOS và Windows. Ngày 28/12/2026: khoảng 55 sao, bản mới nhất v1.0.14 (13/12/2026), repo tạo tháng 11/2026. Mới đọc README và GitHub API, chưa cài, chưa quay thử; các tính năng dưới đây theo mô tả của tác giả.

## Có gì

- **Quay:** cả màn hình, một cửa sổ hoặc một vùng, tối đa 60 fps; camera, mic và âm thanh hệ thống thành các track riêng; vẽ lên màn hình khi đang quay; ghi từng đoạn nhỏ nên khôi phục được nếu app lỗi.
- **Dựng:** timeline nhiều track; tự phóng to theo chỗ bấm và gõ, con trỏ mượt; che mờ, tự phát hiện email, khoá và khuôn mặt; hiện phím tắt; nền, khung thiết bị, khung an toàn cho Reels, TikTok, Shorts.
- **Phụ đề:** tạo ngay trên máy, sửa video bằng cách sửa bản chép lời, bỏ từ đệm, xuất `.srt`.
- **Xuất:** MP4, ProRes, GIF, 720p đến 4K.
- **Giao diện:** 15 ngôn ngữ, có tiếng Việt.

## Agent AI điều khiển

Bật `Settings > AI Agents`, app đưa ra lệnh thêm MCP server cho Claude, Codex, Cursor hoặc client MCP khác. Agent có thể quay, dựng và xuất video, mọi thay đổi hiện trong trình dựng và hoàn tác được. Tính năng này **chỉ có ở bản DMG**, bản Mac App Store không có vì sandbox.

## Cài đặt

| Hệ điều hành | Yêu cầu                              | Tải                                                                                                                                                                                              |
| ------------ | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| macOS        | 14 trở lên, Apple silicon hoặc Intel | [Mac App Store](https://apps.apple.com/app/native-screen/id6834245341) hoặc [DMG](https://github.com/maitrungduc1410/NativeScreen/releases/latest/download/NativeScreen.dmg) (đã ký và notarize) |
| Windows      | Windows 10 hoặc 11, x64              | [Microsoft Store](https://apps.microsoft.com/detail/9nxxndrd06wq) hoặc [bộ cài](https://github.com/maitrungduc1410/NativeScreen/releases/latest/download/NativeScreen-win-Setup.exe)             |

Bộ cài Windows tải từ GitHub **chưa được ký**, SmartScreen sẽ cảnh báo; có thể đối chiếu SHA-256 ở trang release, hoặc dùng bản Microsoft Store.

## Riêng tư

Tác giả nói quay, phụ đề, phát hiện dữ liệu nhạy cảm và xuất video đều chạy trên máy, không tài khoản, không quảng cáo, không theo dõi. App vẫn vào mạng để tải model từ Hugging Face khi dùng phụ đề hoặc xoá nền, và bản cài từ GitHub kiểm tra cập nhật. Trên Windows, app gắn hook bàn phím và chuột trong lúc quay để tự phóng to và hiện phím tắt.

## Xem thêm

- [Media Editors](Technology/Tools%20And%20Utilities/Tools/Media%20Editors.md)

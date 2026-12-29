---
area: technology
domain: tools-and-utilities
type: tool
title: DarkRoom
description: "DarkRoom (Nhatkhongbuon/DarkRoom-app) là app chỉnh màu ảnh cho Android 8+ và Windows 10/11, mở được RAW, chạy trên máy, miễn phí và không thương mại; repo chỉ có bản cài .apk/.msi và script model AI, không có mã nguồn app; kiểm tra 30/12/2026."
timestamp: "2026-12-30T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - photo-editing
  - android
  - windows
resource: https://github.com/Nhatkhongbuon/DarkRoom-app
---

# DarkRoom

[Nhatkhongbuon/DarkRoom-app](https://github.com/Nhatkhongbuon/DarkRoom-app) là app chỉnh màu ảnh cho Android và Windows, mở được cả ảnh RAW. README nói app chạy hoàn toàn trên máy, không cần tài khoản, miễn phí và không thương mại; repo chỉ chứa bản cài (release) chứ không có mã nguồn app. Ngoài bản cài, repo có thư mục `models/` với 5 script Python để chuyển đổi và thu gọn các model AI (chọn chủ thể, khử nhiễu, xoá vật thể, tìm khuôn mặt, vùng da/tóc/môi/răng) mà app tải về ở lần dùng đầu.

Kiểm tra ngày 30/12/2026 qua GitHub API, trang repo, release, README, NOTICE.md và các file trong `models/`; chưa tải hay cài app, chưa quét file cài, chưa chạy script nào. App đóng nên không kiểm chứng được mã nguồn hay hành vi mạng.

| Mục        | Thông tin                                                                                                                                                                                                                                                                                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nền tảng   | Android 8 trở lên (điện thoại 64 bit); Windows 10 và 11. Repo không có bản macOS hay Linux.                                                                                                                                                                                                                                                                          |
| Giấy phép  | Repo không có file `LICENSE`; `NOTICE.md` rỗng (1 byte). README ghi app miễn phí và không thương mại, không nêu giấy phép mã nguồn vì app không mở mã. Các model AI có giấy phép riêng ghi trong release `models-1`: BiRefNet_lite và YuNet MIT; SAM 2.1 Hiera Tiny, Big-LaMa, MediaPipe Face Landmarker/Selfie Segmenter Apache-2.0; UNet của nind-denoise GPL-3.0. |
| Giá        | Miễn phí, không thấy gói trả phí hay tài khoản. App có nút Donate và mã QR `DONATE DARKROOM` từ bản 0.21.5.                                                                                                                                                                                                                                                          |
| Hoạt động  | GitHub API ngày 30/12/2026: 74 sao, 8 fork, 0 issue mở; repo tạo 26/12/2026, commit gần nhất 29/12/2026 (nhánh `main` có 5 commit, tác giả Nhatkhongbuon). 4 release, mới nhất v0.21.5 ngày 29/12/2026; trước đó v0.21.4 và release `models-1` (prerelease) chứa model AI.                                                                                           |
| Dung lượng | v0.21.5: `DarkRoom-0.21.5.apk` 28,9 MB, `DarkRoom-0.21.5.msi` 112,9 MB, nằm ở hai release khác nhau (`v0.21.5` cho Android, `0.21.5` cho Windows). Bản 0.21.4 có cả `.apk` và `.msi` trong cùng release. Model AI trong `models-1`: 8 file `.onnx`, tổng khoảng 314 MB, nặng nhất `remove.onnx` 103,4 MB và `subject.onnx` 91,8 MB.                                  |

## Cài và dùng

- **Tải:** vào trang [Releases](https://github.com/Nhatkhongbuon/DarkRoom-app/releases), lấy file ở bản trên cùng: `.apk` cho Android, `.msi` cho Windows. Bản mới nhất có thể chỉ có file cho một nền tảng; khi đó lấy bản gần nhất bên dưới có file cho máy của mình (ví dụ 0.21.4 có cả hai).
- **Android:** mở `.apk`, cho phép cài từ nguồn này. README lưu ý máy Galaxy có thể chặn, khi đó tạm tắt _Tự động chặn_ trong Cài đặt > Bảo mật và riêng tư rồi bật lại sau khi cài.
- **Windows:** mở `.msi`, chọn thư mục cài rồi bấm _Cài đặt_. Bộ cài chưa có chữ ký số nên Windows có thể cảnh báo; chọn _Thông tin thêm_ rồi _Vẫn chạy_.
- **Cập nhật:** sau lần đầu, app tự tìm bản mới ở trang release và hỏi trước khi cài. Bản 0.21.5 thêm chuông báo tin nhắn tác giả và bản mới, và công tắc nhận bản thử sớm trong menu (mặc định tắt).
- **Model AI:** không tải release `models-1`; đó là nơi chứa model để app tải khi cần. Trọng số lưu dạng float16 cho nhẹ, khi chạy tính float32 (`models/half.py`).
- **Mạng và đồng bộ:** README nói app chỉ dùng mạng để tìm bản mới, tải model AI khi cần và đồng bộ giữa hai máy của chính bạn nếu bật; ảnh không gửi cho người làm app. Mỗi người có mã ghép đôi riêng, ghép đôi là dùng chung thư viện giữa các máy của mình chứ không phải chia sẻ ảnh cho bạn bè.

## Lưu ý

- **App đóng, không có mã nguồn:** không kiểm được tuyên bố riêng tư, cách dùng mạng hay nội dung thực của app; chỉ đọc tài liệu và file cài công khai. Chưa quét virus hay chữ ký số của `.apk`/`.msi`.
- **Giấy phép chưa đầy đủ:** ngoài README ghi "miễn phí và không thương mại", không có điều khoản giấy phép cho app. Lịch sử commit có lần "Remove color data sources and licensing details" ngày 28/12/2026; hiện không còn ghi nguồn dữ liệu màu hay chi tiết giấy phép. Giấy phép của model AI chỉ là thông tin trong release, chưa đối chiếu với repo gốc.
- **Bản Windows chưa ký số** theo README; bản Galaxy có thể bị chặn cài. Số sao, lượt tải và nội dung release có thể đổi nhanh vì repo mới vài ngày tuổi.

> **See also:** [Media Editors](Technology/Tools%20And%20Utilities/Tools/Media%20Editors.md) · [Native Screen](Technology/Tools%20And%20Utilities/Tools/Native%20Screen.md) · [Cap](Technology/Tools%20And%20Utilities/Tools/Cap.md)

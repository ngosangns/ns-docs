---
area: technology
domain: iot
type: tool
title: Dự án kính thông minh mã nguồn mở
description: Ba dự án kính thông minh tự làm (Project Telescope, omi và omiGlass, GLARE), so sánh phần cứng, giấy phép, tình trạng và điểm cần lưu ý.
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - iot
  - hardware
  - smart-glasses
resource: https://github.com/BasedHardware/omi
---

# Dự án kính thông minh mã nguồn mở

Số sao, giấy phép và ngày cập nhật lấy từ GitHub ngày 28/12/2026. Mới đọc README và một phần tài liệu, chưa lắp hay chạy thử dự án nào.

|                          | [Project Telescope](https://github.com/aisraelov/Wearables-Telescope) | [omi / omiGlass](https://github.com/BasedHardware/omi)                | [GLARE](https://github.com/RR-CREATOR/GLARE)             |
| ------------------------ | --------------------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------- |
| Làm gì                   | Hiện giờ, thông báo điện thoại, chạy chữ nhắc lời                     | Ghi hội thoại và ảnh góc nhìn thứ nhất, chép lời, tóm tắt, hỏi đáp AI | Hướng tới AR: dịch chữ nhìn thấy, hiện lời nói trực tiếp |
| Màn hình trên kính       | Có, microdisplay 0,24" và lăng kính chia tia                          | Tài liệu omiGlass không liệt kê màn hình                              | Có, 0,39", quang học birdbath một bên mắt                |
| Vi điều khiển            | TinyPICO (ESP32 gốc)                                                  | XIAO ESP32 S3 Sense                                                   | ESP32-S3 N16R8 trên PCB riêng                            |
| Kèm theo                 | Mô hình in 3D, code Arduino, APK Android                              | App điện thoại và máy tính, backend, firmware, thiết kế phần cứng     | PCB, CAD, BOM, firmware PlatformIO, nhật ký làm          |
| Sao, giấy phép, cập nhật | 39, không ghi giấy phép, 05/2023                                      | khoảng 14,3 nghìn, MIT, 12/2026                                       | 11, MIT, 11/2026                                         |

## Project Telescope

- Cách dựng gọn nhất trong ba: in ba khối, nối màn hình composite với TinyPICO, nạp code.
- README dặn mua đúng TinyPICO bản gốc: ESP32-S2 và S3 không có DAC để xuất video composite.
- Không có giấy phép, nên chỉ tham khảo, đừng chép code hay mô hình vào sản phẩm.
- Không cập nhật từ 2023.

## omi và omiGlass

- Là cả một nền tảng, sản phẩm chính là vòng cổ và app; kính (thư mục `omiGlass`) là bộ kit cho người phát triển.
- Tài liệu omiGlass nói tính năng còn thử nghiệm, chưa kiểm chứng pin và độ ổn định.
- Mã mở theo MIT, còn Omi Cloud và các gói trả phí là dịch vụ riêng. Lệnh chạy nhanh của app desktop nối vào backend cloud của họ.
- Thiết bị ghi âm và chụp ảnh người xung quanh: cần xin phép và tuân theo luật ghi âm nơi dùng.

## GLARE

- Dự án cá nhân, thiết kế PCB có hai micro, camera, gyro, GPS và đo pin.
- README nói phần điện thoại sẽ thêm sau khi thử PCB; không thấy chỗ nào xác nhận mạch thật đã chạy.

## Nên bắt đầu từ đâu

Đây là gợi ý của người ghi. Muốn hiểu quang học và màn hình: xem Telescope. Muốn camera và mic nối AI: omiGlass. Muốn tham khảo cách thiết kế mạch riêng cho kính AR: GLARE.

## Xem thêm

- [OpenIPC FPV](Technology/IoT/Tools/OpenIPC%20FPV.md): camera Wi-Fi giá rẻ, chạy firmware mở.

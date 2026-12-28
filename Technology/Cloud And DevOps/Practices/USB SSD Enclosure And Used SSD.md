---
area: technology
domain: storage
type: guide
title: USB SSD Enclosure And Used SSD
description: "Kiểm tra hộp SSD USB 10 Gbps và SSD cũ mua lại: tốc độ thực tế, cổng USB của N5100, cách đọc SMART bằng CrystalDiskInfo và smartctl, vì sao health 99-100% chưa đủ, rủi ro ổ fake và độ tin cậy khi dùng cho server tại nhà."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - storage
  - ssd
  - homelab
  - backup
---

# USB SSD Enclosure And Used SSD

Trong cuộc bàn về máy chủ tại nhà, có ý kiến nói nên mua hộp gắn SSD (enclosure) của Ugreen, Lexar hoặc Orico giá khoảng 200 đến 400 nghìn đồng, chuẩn 10 Gbps, và để tiết kiệm thì mua SSD cũ dùng lướt tháo từ máy mới, ít giờ bật, health 99 đến 100% là ổn. Bài này kiểm tra từng ý: 10 Gbps thực chất là gì, N5100 có dùng được không, đọc SMART thế nào, vì sao không nên tin mỗi con số health, và dùng USB SSD cho server có đáng tin không. Giá 200 đến 400 nghìn đồng là con số được nhắc trong cuộc bàn, tôi chưa tìm được nguồn giá hiện hành đủ tin cậy để xác nhận nên không chốt giá.

## 10 Gbps USB thực chất cho bao nhiêu tốc độ?

USB 3.2 Gen 2 có tốc độ tín hiệu 10 Gbps, tương đương khoảng 1,25 GB/s trước khi trừ mã hoá đường truyền và overhead. Thực tế một hộp SSD NVMe tốt cắm vào cổng 10 Gbps thường đạt khoảng 900 MB/s đến 1 GB/s khi đọc tuần tự, còn ghi tuỳ ổ và nhiệt độ. Các mức tên gọi dễ lẫn:

- USB 3.2 Gen 1: 5 Gbps, thực tế khoảng 400 đến 500 MB/s.
- USB 3.2 Gen 2: 10 Gbps, thực tế khoảng 900 MB/s đến 1 GB/s.
- USB 3.2 Gen 2x2: 20 Gbps, thực tế khoảng 1,5 đến 2 GB/s nếu cả hai đầu hỗ trợ.
- USB4 và Thunderbolt 3/4: 20 đến 40 Gbps hoặc hơn, tuỳ chuẩn và thiết bị.

Hộp 10 Gbps chỉ đạt 10 Gbps khi tất cả các mắt xích đều hỗ trợ: cổng USB trên máy chủ, cáp đúng chuẩn, chip cầu nối trong hộp, ổ SSD bên trong và cả cổng cắm. Nếu cắm vào cổng 5 Gbps hoặc cổng USB 2.0, hộp tự thương lượng xuống tốc độ thấp hơn. Với mạng LAN 2,5G, tốc độ truyền qua mạng tối đa khoảng 280 đến 300 MB/s, nên hộp 10 Gbps dư sức cho NAS nhỏ qua mạng; lợi ích của 10 Gbps chủ yếu khi cắm trực tiếp để sao chép hoặc backup.

## Cổng USB của mini PC N5100

Theo Intel ARK, Celeron N5100 có USB revision 2.0/3.2 nhưng trang thông số không ghi rõ từng cổng là Gen 1 (5 Gbps) hay Gen 2 (10 Gbps). Ảnh mini PC N5100 trong cuộc bàn cho thấy hai cổng USB: một cổng màu xanh (thường là USB 3.x) và một cổng màu đen (thường USB 2.0), nhưng màu cổng không đủ để khẳng định tốc độ 10 Gbps. Phải xem model mainboard, manual hoặc chạy lệnh kiểm tra:

```bash
lsusb -t          # xem tốc độ từng cổng đang thương lượng (480M, 5000M, 10000M)
lsusb -v 2>/dev/null | grep -i "bcdUSB\|Speed"
```

Trên Linux có thể xem `dmesg` khi cắm ổ để biết cổng chạy 5000 Mbps hay 10000 Mbps. Nếu cổng chỉ 5 Gbps, hộp 10 Gbps vẫn dùng được nhưng tốc độ tối đa khoảng 400 đến 500 MB/s. Nếu cắm nhầm cổng USB 2.0, tốc độ chỉ khoảng vài chục MB/s. Cũng cần kiểm tra nguồn: ổ NVMe qua hộp USB có thể ăn dòng cao khi ghi liên tục; dùng hub USB rẻ hoặc cổng yếu có thể làm ổ ngắt kết nối.

## Đọc SMART: giờ bật, dữ liệu đã ghi và lỗi

Với ổ SSD, công cụ phổ biến trên Windows là CrystalDiskInfo; trên Linux và macOS là `smartctl` thuộc bộ smartmontools. Một số hộp USB không chuyển tiếp lệnh SMART, khi đó cần thử `smartctl -d sat -a /dev/sdX` hoặc `-d sntrealtek` tuỳ chip cầu nối; ổ NVMe lắp trực tiếp thì dùng `smartctl -a /dev/nvme0`. Nên xem các chỉ số sau thay vì chỉ nhìn phần trăm health:

- **Power-On Hours (POH):** tổng số giờ ổ đã bật.
- **Power Cycles:** số lần bật/tắt; quá cao so với giờ bật có thể là ổ bị dùng trong môi trường khắc nghiệt.
- **Data Units Written / Total Host Writes / Bytes Written:** tổng dữ liệu đã ghi, so với định mức TBW của ổ.
- **Percentage Used (với NVMe):** mức hao mòn do ghi, do nhà sản xuất ước lượng.
- **Available Spare / Spare Threshold:** kho dự phòng còn lại và ngưỡng cảnh báo.
- **Media and Data Integrity Errors, Unsafe Shutdowns:** lỗi dữ liệu và số lần mất điện đột ngột; càng nhiều càng đáng lo.
- **Reallocated Sectors, Pending Sectors, Offline Uncorrectable ( với SSD SATA):** các sector bị thay thế hoặc lỗi không sửa được.
- **CRC Error Count:** lỗi đường truyền, thường do cáp hoặc hộp USB kém chứ chưa chắc do ổ.

Ví dụ lệnh kiểm tra nhanh trên Linux:

```bash
smartctl -a /dev/sdX
# hoặc với ổ NVMe gắn trực tiếp:
smartctl -a /dev/nvme0
# chạy tự kiểm tra ngắn nếu ổ và hộp hỗ trợ:
smartctl -t short /dev/sdX
```

Với CrystalDiskInfo, xem cả mục "Health Status" và bảng thuộc tính bên dưới, đặc biệt Total Host Writes, Power On Hours, Power On Count và các mục lỗi. Ảnh chụp màn hình chỉ có phần trăm health là chưa đủ để đánh giá.

## Vì sao "health 99 đến 100%" chưa đủ

Phần trăm health thường là ước lượng của firmware dựa trên các khối dự phòng hoặc mức hao mòn, không phải xác suất ổ sẽ chết trong bao lâu. Một ổ báo 100% vẫn có thể:

- **Đã ghi quá nhiều so với tuổi thọ TBW** nếu firmware tính health theo cách khác hoặc dữ liệu SMART bị reset.
- **Bị làm mới thông tin:** một số ổ hoặc tool có thể reset SMART, sửa giờ bật; ổ mua lại không có nguồn gốc rõ ràng rất khó tin con số.
- **Là ổ giả hoặc ổ tái chế:** controller rẻ, dung lượng khai báo ảo, flash loại kém, firmware bị sửa; heal 100% không phát hiện ra. Cần kiểm tra mã model, serial, firmware, dung lượng thực, và ghi thử toàn bộ dung lượng rồi đọc lại để so sánh (ví dụ dùng công cụ kiểm tra dung lượng thực hoặc ghi file lớn có checksum).
- **Lỗi tiềm ẩn chưa lộ:** ổ mới trượt nhẹ có thể chết đột ngột do firmware, mất điện đột ngột hoặc nhiệt độ; ngoài ra ổ tháo từ máy mới có thể là hàng OEM, không được bảo hành cho người dùng lẻ hoặc bảo hành chỉ còn vài tháng.

Với ổ được quảng cáo là "hàng tháo máy mới, ít giờ bật", điều quan trọng là có kiểm tra được: hoá đơn, bảo hành, chính sách đổi trả và thời gian chạy thử. Nếu tiền tiết kiệm không nhiều, mua ổ mới có bảo hành thường đáng tin hơn cho dữ liệu quan trọng. Với dữ liệu không thể mất, dùng thêm ổ dự phòng và sao lưu theo quy tắc [3 2 1 Backup Strategy](/Technology/System Design/Practices/3 2 1 Backup Strategy).

## Độ tin cậy của USB SSD khi làm server

USB SSD tiện và nhanh nhưng không được thiết kế cho vai trò ổ lưu trữ chính của server chạy 24/7 nếu chỉ có một ổ:

- **Kết nối USB dễ ngắt:** cáp lỏng, hộp nóng, hub kém hoặc quản lý nguồn USB có thể làm ổ ngắt giữa lúc đang ghi; với filesystem không chịu được mất điện hoặc đang chạy database, dữ liệu có thể hỏng.
- **Không có redundancy:** một ổ duy nhất chết là mất dữ liệu; phần mềm không tự cứu được. Nếu dùng làm NAS, cần ít nhất hai ổ và cơ chế mirror/RAID hoặc sao lưu định kỳ; RAID cũng không thay thế backup.
- **Nhiệt và nguồn:** hộp nhựa nhỏ không tản nhiệt tốt, ổ NVMe có thể nóng và giảm tốc khi ghi lâu; nên chọn hộp nhôm, có tản nhiệt, dùng nguồn USB đủ dòng.
- **TRIM và UASP:** kiểm tra hộp có hỗ trợ UASP (giao thức truyền nhanh hơn) hay không; một số hộp không chuyển tiếp TRIM, lâu dài ảnh hưởng hiệu năng và tuổi thọ. Có thể xem `lsusb -t` có chữ `uas` hay không.
- **Backup:** luôn có bản sao thứ hai ở nơi khác cho dữ liệu quan trọng; nếu chỉ có một ổ USB gắn N5100, coi đó là bản làm việc, không phải bản duy nhất.

Tóm lại, hộp USB 10 Gbps và SSD cũ dùng lướt có thể là lựa chọn tiết kiệm cho dữ liệu ít quan trọng, học tập hoặc backup tạm, miễn là kiểm tra kỹ SMART, tốc độ cổng thực tế, xuất xứ và có sao lưu. Với server tại nhà phục vụ người khác hoặc dữ liệu không thể mất, nên dùng ổ mới có bảo hành, có redundancy và backup độc lập; đừng để mỗi con số "health 99%" quyết định.

## Liên hệ trong vault

Bài này là phần mở rộng của [Home Server Combo](/Technology/Cloud And DevOps/Practices/Home Server Combo) và [Home Network Multi WAN And Firewall](/Technology/Cloud And DevOps/Practices/Home Network Multi WAN And Firewall). Xem thêm [3 2 1 Backup Strategy](/Technology/System Design/Practices/3 2 1 Backup Strategy).

## Nguồn tham khảo

- [Intel ARK: Intel Celeron N5100 specifications (USB revision 2.0/3.2)](https://www.intel.com/content/www/us/en/products/sku/212329/intel-celeron-processor-n5100-4m-cache-up-to-2-80-ghz/specifications.html)
- [smartmontools: công cụ đọc SMART cho ổ SATA/NVMe](https://www.smartmontools.org/)
- [CrystalDiskInfo: công cụ đọc SMART trên Windows](https://crystalmark.info/en/software/crystaldiskinfo/)
- [USB Implementers Forum: USB 3.2 và cách đặt tên tốc độ](https://www.usb.org/usb-3-2)
- [3 2 1 Backup Strategy](/Technology/System Design/Practices/3%202%201%20Backup%20Strategy)

> **See also:** [Home Server Combo](/Technology/Cloud And DevOps/Practices/Home Server Combo) · [3 2 1 Backup Strategy](/Technology/System Design/Practices/3 2 1 Backup Strategy)

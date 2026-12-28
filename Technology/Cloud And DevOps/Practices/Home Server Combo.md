---
area: technology
domain: homelab
type: guide
title: Home Server Combo
description: "Bộ combo máy chủ tại nhà gồm ONU GPON HSGQ Z110, mini PC N5100, switch Mercury SE106, router Xiaomi BE5000 và card RTL8125B: công dụng, sơ đồ nối, kiểm tra thông số, giới hạn ISP, điện nguồn và phạm vi sử dụng."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - homelab
  - networking
  - home-server
  - hardware
---

# Home Server Combo

Một combo máy chủ tại nhà được gợi ý gồm năm món: bộ chuyển đổi quang GPON HSGQ Z110, mini PC N5100 bốn cổng mạng, switch Mercury SE106, router Wi-Fi 7 Xiaomi BE5000 và card mạng PCIe Realtek RTL8125B. Bài này giải thích từng món làm gì, nối với nhau ra sao, kiểm tra thông số nào và combo này hợp, không hợp với việc gì. Đây không phải bộ máy chủ để đạt 10k req/s hay phục vụ hàng nghìn khách đồng thời; phần cuối giải thích vì sao.

## Từng món làm gì

**HSGQ Z110: bộ chuyển đổi tín hiệu quang GPON (ONT/ONU).** Đây là thiết bị nối sợi quang của nhà mạng vào mạng trong nhà. Mặt máy trong ảnh có cổng PON, hai cổng LAN, nút reset, nguồn và nút bật tắt. Nhãn "GPON 2.5Gbps" trên ảnh cần hiểu cẩn thận: GPON có tốc độ đường quang tối đa khoảng 2,5 Gbps chiều xuống và 1,25 Gbps chiều lên, dùng chung trên sợi quang theo tỉ lệ chia của nhà mạng; đây là tốc độ đường quang, không có nghĩa mỗi cổng LAN đều 2,5 Gbps. Ảnh không ghi tốc độ hai cổng LAN, nên phải xem đúng manual hoặc tem model của lô hàng; nếu cổng LAN chỉ 1 Gbps thì cả chuỗi phía sau bị chặn ở 1 Gbps. Trang chính thức của HSGQ có mô tả GPON không đối xứng 2,5 Gbps xuống và 1,25 Gbps lên, nhưng tôi không tìm thấy trang riêng cho model Z110 trong sitemap chính thức đã kiểm tra.

**Mini PC N5100: máy tính nhỏ chạy router/firewall hoặc server.** Ảnh cho thấy bốn cổng RJ45 (ETH0 đến ETH3), cổng COM, nguồn DC 12V, HDMI, DisplayPort, hai cổng USB (một cổng màu xanh), khe SIM và hai lỗ ăng-ten Wi-Fi. CPU Intel Celeron N5100 có 4 nhân 4 luồng, xung nhịp cơ bản 1,1 GHz, tăng tối đa 2,8 GHz, TDP 6 W, RAM tối đa 16 GB, 8 làn PCIe Gen 3, USB 2.0/3.2 và không tích hợp LAN sẵn trong CPU. Bốn cổng RJ45 trên ảnh không có nghĩa chúng đều là 2,5 Gbps: tuỳ nhà sản xuất lắp bốn controller 2,5 GbE (ví dụ Intel I225/I226) hay bốn cổng 1 GbE. Phải xem model cụ thể hoặc chạy `lspci`/`ethtool` để biết. Cùng một mẫu máy có thể dùng làm router (pfSense, OPNsense, OpenWrt), firewall, NAS nhỏ hoặc server dịch vụ nhẹ.

**Mercury SE106: switch mạng 2,5 GbE không quản lý.** Ảnh sản phẩm ghi 5 cổng 2,5G RJ45 và 1 cổng 10G SFP+, cắm là chạy (unmanaged), không có giao diện quản trị, VLAN hay QoS cấu hình được. Năm cổng RJ45 tự thương lượng 10/100/1000/2500 Mbps; cổng SFP+ dùng để nối 10G với thiết bị khác (NAS, switch khác, router) bằng module quang hoặc DAC tương thích. Cổng SFP+ không tự biến mạng nhà thành 10G nếu đầu bên kia và ổ đĩa không đủ nhanh. Trang chủ của hãng không truy cập được từ mạng kiểm tra, nên thông số này dựa trên ảnh sản phẩm và cần đối chiếu manual khi mua.

**Xiaomi BE5000: router Wi-Fi 7 hai băng tần.** Trang thông số chính thức của Xiaomi (bản Trung Quốc) ghi: CPU hai nhân, RAM 512 MB, Wi-Fi 2,4 GHz 2x2 đạt lý thuyết 688 Mbps, Wi-Fi 5 GHz 3x3 kênh 160 MHz đạt lý thuyết 4.323 Mbps, 5 ăng-ten, và quan trọng nhất là cổng mạng gồm **1 cổng 2,5G tự động WAN/LAN và 3 cổng 1G tự động WAN/LAN**. Như vậy chỉ có một cổng 2,5G; nếu dùng nó làm WAN nối với ONU 2,5G thì ba cổng LAN còn lại chỉ 1G. Nếu dùng BE5000 làm access point, có thể dùng cổng 2,5G làm uplink xuống switch 2,5G để Wi-Fi và thiết bị có dây không bị cổng 1G chặn. Máy bán tại thị trường Trung Quốc niêm yết 279 nhân dân tệ trên mi.com khi kiểm tra ngày 28/12/2026; đây không phải giá Việt Nam. Cần kiểm tra bản firmware khu vực, bảo hành và chức năng access point khi mua.

**Card RTL8125B/8125BG: card mạng 2,5 GbE gắn khe PCIe.** Realtek mô tả đây là controller Ethernet 10/100/1000/2.5G dùng bus PCI Express 2.1 một làn, hỗ trợ IEEE 802.3bz (2.5GBASE-T) và chạy trên cáp CAT5e trở lên. Card này chỉ cần khi tự lắp một máy x86 không có cổng 2,5G sẵn; nó không tăng tốc Internet nếu switch, ONU hoặc gói cước thấp hơn. Card chỉ dùng được nếu mainboard còn khe PCIe phù hợp; driver trên Linux thường có trong kernel mới, còn FreeBSD/pfSense/OPNsense cần kiểm tra phiên bản có hỗ trợ chip tương ứng.

## Sơ đồ nối dây

Cách nối phổ thông nhất, dùng BE5000 làm router Wi-Fi và N5100 làm server:

```text
Sợi quang ISP
   |
   v
[ONU: HSGQ Z110 hoặc ONU của ISP] --LAN (1G hay 2.5G tuỳ máy)--> [Xiaomi BE5000: cổng WAN 2.5G]
                                                                          |
                                             LAN: 1x 2.5G + 3x 1G (tuỳ cổng dùng)
                                                                          |
                                                                          v
                                                              [Mercury SE106: switch 2.5G]
                                                                          |
                                              +---------------------------+---------------------------+
                                              |                                                       |
                                      [N5100 mini PC: server/NAS]                            [PC, TV, NAS có dây]
                                              |
                                        (tuỳ chọn) RTL8125B nếu máy tự lắp thiếu cổng 2.5G

Điện thoại, laptop, thiết bị IoT --Wi-Fi 7--> Xiaomi BE5000
```

Nếu muốn N5100 làm router/firewall (pfSense, OPNsense hoặc OpenWrt), đổi vai trò:

```text
ISP -> ONU -> [N5100: WAN 2.5G] -> [N5100: LAN 2.5G] -> [Mercury SE106 switch] -> [thiết bị có dây]
                                                                              \-> [Xiaomi BE5000 ở chế độ AP] -> Wi-Fi
```

Khi đó BE5000 chỉ làm access point (tắt DHCP, nối cổng LAN của BE5000 vào switch), còn N5100 làm cổng mạng, firewall, cân bằng tải hoặc VPN. Card RTL8125B dùng cho phương án tự lắp máy x86 làm router thay cho N5100, không cần nếu N5100 đã có đủ cổng 2,5G.

## Điểm cần kiểm tra trước khi mua

**Tốc độ từng cổng, không chỉ tên máy.** Cả ba chỗ có thể chặn về 1 Gbps: cổng LAN của ONU, cổng LAN 1G của BE5000, hoặc bốn cổng của N5100 nếu bản mua là bản 1G. Muốn đi end-to-end 2,5G thì ONU, router/firewall, switch, card mạng của máy đích, dây cáp và gói cước đều phải đạt 2,5G. Kiểm tra bằng `ethtool eth0 | grep Speed` trên Linux hoặc xem tốc độ thương lượng trong giao diện router. Với Internet gia đình Việt Nam, gói phổ biến thường 150 Mbps đến 1 Gbps; gói 2,5G hiếm và upload thường thấp hơn download.

**ONU của ISP và chuyện đăng ký thiết bị.** Thay ONU của nhà mạng bằng HSGQ Z110 không phải cắm vào là chạy. GPON thường xác thực bằng số serial, LOID, mật khẩu hoặc VLAN do ISP cấp; nhiều ISP khoá thiết bị, không cho tự thay, hoặc không hỗ trợ cấu hình VoIP/IPTV trên ONU lạ. Nếu ISP cho bridge mode, cách an toàn hơn là giữ ONU của ISP ở chế độ bridge rồi dùng router của mình quay PPPoE hoặc nhận IP. Cũng cần kiểm tra đầu nối quang (SC/APC hay SC/UPC), công suất quang và không nhìn trực tiếp vào sợi quang. Nếu không chắc, nhờ kỹ thuật viên ISP kiểm tra trước khi thay.

**CGNAT, IP công khai và tường lửa.** Nhiều gói Internet gia đình dùng CGNAT, tức khách hàng dùng chung một IP công cộng và không mở cổng vào được từ Internet. Hãy so IP trên WAN của router với IP công khai; nếu WAN nằm trong dải 100.64.0.0/10 hoặc địa chỉ riêng thì nhiều khả năng đang bị CGNAT. Muốn tự mở cổng vào server cần IP công cộng tĩnh (thường trả phí) hoặc IPv6/đường hầm riêng; ngay cả có IP tĩnh, nhiều ISP chặn cổng 80/443 hoặc cấm chạy server trong điều khoản dịch vụ. Không nên mở thẳng cổng server ra Internet; dùng VPN, reverse proxy có xác thực, cập nhật bảo mật và chỉ mở cổng thật cần.

**Điện, nhiệt và lưu trữ.** ONU, router, switch và mini PC chạy liên tục 24/7. Ước lượng thô cả bộ có thể tốn vài chục watt tuỳ tải và ổ đĩa, tức hàng trăm kWh mỗi năm; nên cắm vào ổn áp hoặc UPS nhỏ để không hỏng file khi mất điện. N5100 thường là máy fanless, đặt trong tủ kín hoặc chồng đồ sẽ nóng và tự giảm xung; để nơi thoáng, tránh bụi. Nếu dùng làm NAS, nên xem bài [USB SSD Enclosure And Used SSD](/Technology/Cloud And DevOps/Practices/USB SSD Enclosure And Used SSD) về ổ cứng và sao lưu; một ổ SSD duy nhất không phải bản sao lưu.

## Combo này hợp và không hợp với việc gì

Hợp: nâng cấp mạng gia đình lên 2,5G nội bộ, Wi-Fi 7, dựng NAS nhỏ, học pfSense/OPNsense/OpenWrt, chạy VPN về nhà, vài website cá nhân hoặc dashboard nội bộ cho gia đình, tiết kiệm điện, ồn thấp. Nếu chỉ có Internet 1 Gbps và vài thiết bị, switch 2,5G và card RTL8125B là dư thừa; một router tốt và dây CAT6 là đủ.

Không hợp: làm máy chủ production cho 10k req/s hoặc bảo đảm phục vụ hàng nghìn khách đồng thời. Một máy N5100 với một đường Internet gia đình là một điểm chết đơn lẻ: mất điện, rớt mạng, ISP bảo trì, IP động đổi, upload thấp, DDoS hoặc hàng xóm dùng chung đường quang đều làm dịch vụ dừng. Bài [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS) đã tính rằng ngay cả 8 máy 4 core cũng cần đo kỹ mới nói chuyện 10k; một máy mini PC tại nhà không thể thay thế hạ tầng đó. Con số "5.6k khách hàng" được nhắc trong cuộc bàn là chưa kiểm chứng và là số tài khoản, không phải số request mỗi giây; xem thêm [Home Network Multi WAN And Firewall](/Technology/Cloud And DevOps/Practices/Home Network Multi WAN And Firewall) để biết giới hạn của hai đường Internet và IP tĩnh.

## Giá tham khảo

Chỉ tìm được một nguồn giá trong lúc kiểm tra là Xiaomi BE5000 niêm yết 279 CNY trên mi.com Trung Quốc, chưa phải giá bán tại Việt Nam. Với HSGQ Z110, mini PC N5100, Mercury SE106 và RTL8125B, tôi không tìm được nguồn giá Việt Nam đủ tin cậy trong thời gian kiểm tra nên không đưa số; cần hỏi trực tiếp nhà bán kèm đúng model, phụ kiện và bảo hành.

## Nguồn tham khảo

- [Intel ARK: Intel Celeron N5100 specifications](https://www.intel.com/content/www/us/en/products/sku/212329/intel-celeron-processor-n5100-4m-cache-up-to-2-80-ghz/specifications.html)
- [Realtek: RTL8125BG(S)-CG 10/100/1000M/2.5G Ethernet controller](https://www.realtek.com/Product/Index?id=3962)
- [Xiaomi Router BE5000 product page](https://www.mi.com/xiaomi-routers/be-5000) và trang thông số cùng domain
- [HSGQ: GPON](https://www.hsgq.com/gpon) và [HSGQ: XGS-PON](https://www.hsgq.com/xgs-pon.html)
- [ITU-T G.984 series](https://www.itu.int/rec/T-REC-G.984) cho chuẩn GPON

> **See also:** [Home Network Multi WAN And Firewall](/Technology/Cloud And DevOps/Practices/Home Network Multi WAN And Firewall) · [USB SSD Enclosure And Used SSD](/Technology/Cloud And DevOps/Practices/USB SSD Enclosure And Used SSD) · [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS)

---
area: technology
domain: networking
type: guide
title: Home Network Multi WAN And Firewall
description: "Kiểm tra các ý trong cuộc bàn về mạng gia đình: CAT7/CAT8 với cổng 2.5G, hai đường Internet và hai IP tĩnh, failover/load balancing, DNS, con số 5.6k khách hàng, và so sánh pfSense, OPNsense, OpenWrt."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - networking
  - homelab
  - pfsense
  - opnsense
  - openwrt
---

# Home Network Multi WAN And Firewall

Trong cuộc bàn về máy chủ tại nhà có hai ý đáng kiểm tra: dùng cáp CAT8 40 Gbps (hoặc CAT7 10 Gbps) và gộp hai đường Internet với hai IP tĩnh để tự dựng mạng server; và so sánh pfSense với OPNsense, OpenWrt cho vai trò firewall kiêm cân bằng tải. Có ý kiến còn nhắc tới một hệ thống mini phục vụ 5,6 nghìn khách hàng trong nước và nước ngoài. Bài này tách từng ý, đối chiếu tài liệu và chỉ ra chỗ đúng, chỗ quá mức.

## CAT7, CAT8 và cổng 2.5G: cáp nào thực sự dùng được?

Câu chuyện thường nghe là dùng cáp CAT8 đạt 40 Gbps, còn CAT7 10 Gbps là đủ. Cần tách chuẩn cáp khỏi tốc độ thiết bị:

- **CAT5e** đã hỗ trợ 2.5GBASE-T (IEEE 802.3bz) ở khoảng cách tối đa 100 m trong điều kiện hợp chuẩn. Realtek cũng ghi controller RTL8125B hỗ trợ 2.5G trên cáp CAT5e trở lên. Vậy với cổng 2,5G trong combo, CAT5e chất lượng tốt hoặc CAT6 là đủ.
- **CAT6A** là chuẩn phổ biến cho 10GBASE-T tới 100 m, dễ mua, đầu nối RJ45 phổ thông.
- **CAT7** theo ISO/IEC 11801 (Class F, 600 MHz) hỗ trợ 10GBASE-T tới 100 m, nhưng CAT7 không phải chuẩn được TIA công nhận chính thức cho cáp xoắn đôi kiểu RJ45 và đòi hỏi che chắn, nối đất đầu cuối cẩn thận; đầu nối thường cồng kềnh, khó thi công.
- **CAT8** theo ISO/IEC 11801 (Class I/II, 2000 MHz) và IEEE 802.3bq hỗ trợ 25GBASE-T/40GBASE-T nhưng chỉ tới khoảng 30 m, dùng chủ yếu trong phòng máy, kết nối rack ngắn. Nó cần che chắn và đầu nối đặc biệt; không phải loại cáp nên kéo khắp nhà.

Điểm cốt lõi: cáp CAT7/CAT8 không làm cổng 2,5G nhanh hơn 2,5G. Tốc độ thực tế của combo bị chặn bởi thiết bị chậm nhất: ONU có thể chỉ 1G, router BE5000 chỉ có một cổng 2,5G và ba cổng 1G, N5100 có thể là bản 1G, switch chỉ 2,5G (trừ một cổng SFP+ 10G). Muốn đạt 10G thật phải có card 10G, switch 10G, dây CAT6A/CAT7 ngắn, ổ lưu trữ đủ nhanh và đầu kia cũng 10G. Với mục tiêu 2,5G nội bộ, mua cáp CAT6/CAT6A có tem kiểm định và thi công đầu nối đúng còn quan trọng hơn mua CAT8. Nếu đã có sẵn CAT7/CAT8 và đầu nối đúng chuẩn, dùng vẫn được, chỉ là dư thừa và dễ gặp lỗi nối đất.

Cổng 10G SFP+ trên switch Mercury SE106 chỉ hữu ích khi nối với một thiết bị 10G (NAS, PC có card 10G, switch khác) bằng module quang hoặc DAC tương thích. Cổng này không tự nâng tốc độ Internet hay tốc độ của năm cổng 2,5G còn lại. Card RTL8125B cũng chỉ là cổng 2,5G, không phải 10G.

## Hai đường Internet, hai IP tĩnh: failover và load balancing

Gộp hai đường Internet với hai IP tĩnh là cách làm phổ biến trong gia đình hoặc văn phòng nhỏ để tăng độ sẵn sàng. Nhưng cần hiểu giới hạn:

**Failover và load balancing khác nhau.** Failover (active-passive) dùng một đường chính, đường còn lại chờ; khi đường chính hỏng thì chuyển sang đường dự phòng. Load balancing (active-active) chia tải ra cả hai đường. pfSense có Gateway Groups để cấu hình failover hoặc load balancing; OPNsense có tính năng tương tự qua gateway groups và multi-WAN; OpenWrt dùng gói `mwan3`. Tài liệu của pfSense và OPNsense mô tả rõ các chế độ này.

**Load balancing không cộng dồn thành một đường 20 Gbps cho một kết nối.** Phần lớn load balancer gia đình chia theo từng kết nối (per-connection hash theo IP nguồn/đích) hoặc theo chính sách định tuyến. Một phiên tải file hoặc một kết nối HTTPS thường chỉ đi một đường; muốn một phiên dùng cả hai đường cần Multipath TCP hoặc công nghệ tương đương, không phải cấu hình mặc định. Các dịch vụ ngân hàng, thanh toán, trang đòi hỏi IP ổn định có thể bị lỗi nếu IP nguồn đổi giữa hai đường giữa chừng; cần policy routing để ghim các kết nối nhạy cảm vào một đường.

**Hai IP tĩnh giúp mở cổng vào nhưng không tự giải quyết DNS và failover.** Với dịch vụ đi vào (inbound), tên miền phải trỏ tới một IP công cộng; nếu muốn dùng cả hai IP thì cần DNS round-robin hoặc DNS failover có health check, và NAT port forwarding phải cấu hình đúng trên đường đang nhận kết nối. Nếu IP thay đổi hoặc một đường chết, DNS còn cache TTL cũ nên người dùng vẫn vào IP chết thêm một lúc. Hai đường cùng một ISP và cùng tuyến cáp không phải hai đường độc lập thật sự: ISP bảo trì hoặc đứt cáp khu vực sẽ mất cả hai. CGNAT sẽ chặn hoàn toàn inbound dù có hai đường; phải xin IP công cộng tĩnh hoặc dùng IPv6/đường hầm. Upload của gói gia đình thường thấp hơn download và bị chia sẻ, nên không phù hợp để phục vụ nhiều người tải dữ liệu lớn.

**DNS nội bộ và DNS khi chuyển đường.** Router/firewall cần cấu hình DNS resolver hoặc forwarder; nếu hai đường dùng DNS của hai ISP, khi failover cần đảm bảo client không bị kẹt với DNS của đường chết. Với server nội bộ, nên có DNS nội bộ hoặc đặt bản ghi rõ ràng; không nên để mỗi thiết bị tự dùng DNS công cộng khác nhau gây khó debug.

**Rủi ro bảo mật và vận hành.** Mở cổng vào server tại nhà qua IP tĩnh làm tăng bề mặt tấn công; cần firewall mặc định từ chối inbound, chỉ mở cổng cần thiết, ưu tiên VPN, cập nhật firmware, tắt quản trị từ WAN, tách VLAN IoT, giám sát log và sao lưu cấu hình. Hai đường Internet chỉ giải quyết một phần lỗi mạng, không giải quyết mất điện, máy chủ hỏng, ổ cứng hỏng hay DDoS.

## Con số "5.6k khách hàng" nói lên điều gì?

Có ý kiến cho rằng một hệ thống mini tại nhà đang phục vụ 5,6 nghìn khách hàng ở Việt Nam và nước ngoài. Cần xử lý con số này đúng cách:

- **Không có nguồn kiểm chứng** trong cuộc bàn: không rõ đo khi nào, đếm gì, hạ tầng ra sao, có kiểm tra độc lập không.
- **5.6k khách hàng không phải 5.6k request/giây.** Khách hàng là số tài khoản hoặc số người đăng ký; phần lớn có thể không truy cập cùng lúc, mỗi request lại khác nhau. Một hệ thống có 5.600 tài khoản có thể chỉ phục vụ vài chục request đồng thời; ngược lại 10k req/s là số request mỗi giây, cần hạ tầng, DB và băng thông tương ứng.
- **Kể cả nếu 5.600 người dùng cùng lúc**, một máy N5100 với một đường Internet gia đình vẫn là một điểm chết, không có SLA, không chịu được DDoS hay mất điện. Nên trình bày con số này như giai thoại chưa kiểm chứng, không dùng làm bằng chứng cho khả năng chịu tải 10k req/s.

## pfSense, OPNsense và OpenWrt: giấy phép và độ phù hợp phần cứng

Cả ba đều là hệ điều hành/router/firewall mã nguồn mở, nhưng khác nhau về nền tảng, giấy phép và mục tiêu:

| Sản phẩm   | Giấy phép                                | Nền tảng / phần cứng                                 | Thế mạnh                                                           | Lưu ý                                                                                                           |
| ---------- | ---------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| pfSense CE | Apache 2.0 (bản Plus thương mại trả phí) | FreeBSD, x86_64                                      | Firewall, NAT, VPN, multi-WAN, tài liệu và cộng đồng lâu năm       | Giao diện và tính năng mới phụ thuộc nhịp phát hành; bản Plus có tính năng trả phí                              |
| OPNsense   | BSD 2-Clause                             | FreeBSD, x86_64, fork từ pfSense từ 2014             | Giao diện hiện đại, phát hành thường xuyên, nhiều plugin bảo mật   | Cũng như pfSense, không phải hệ điều hành cho router Wi-Fi tích hợp tốt; nên dùng AP riêng                      |
| OpenWrt    | GPLv2                                    | Linux, chạy trên nhiều router, thiết bị nhúng và x86 | Hỗ trợ rất nhiều router Wi-Fi, gọn nhẹ, gói mềm dẻo, cộng đồng lớn | Tính năng firewall/IDS doanh nghiệp ít hơn pfSense/OPNsense; multi-WAN qua gói mwan3, cần tự cấu hình nhiều hơn |

Ý "pfSense vẫn là tốt nhất cho firewall và load balancing" là ý kiến chủ quan, không có tiêu chí đo. pfSense và OPNsense có chung gốc, đều có multi-WAN failover/load balancing và đều phù hợp phần cứng x86 như N5100 nếu card mạng được hỗ trợ. OPNsense thường được chọn vì nhịp phát hành và tính mở; pfSense được chọn vì quen tay, tài liệu nhiều hoặc đã dùng lâu năm. OpenWrt hợp khi muốn một thiết bị router Wi-Fi nhỏ gọn hoặc dùng chính router có sẵn, không nhất thiết cần mini PC. Điểm cần kiểm tra hơn cả tên phần mềm là card mạng (Intel I225/I226 hay Realtek RTL8125) có được phiên bản FreeBSD/Linux đó hỗ trợ ổn định không; một số bản driver 2,5G từng có lỗi, nên thử tải thật trước khi đưa vào dùng.

Nếu dùng N5100 làm router với pfSense/OPNsense và BE5000 làm AP, nên tắt DHCP và NAT trên BE5000, nối vào switch qua cổng LAN, tránh hai lớp NAT. Nếu giữ BE5000 làm router chính, có thể dùng N5100 làm server phía sau switch; khi đó tính năng multi-WAN nằm ở BE5000 nếu firmware hỗ trợ, thường không mạnh bằng pfSense/OPNsense.

## Bảng kiểm chứng các ý

| Ý trong cuộc bàn                                             | Đánh giá                                         | Giải thích ngắn                                                                                                                                                        |
| ------------------------------------------------------------ | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cáp CAT8 40 Gbps, CAT7 10 Gbps là đủ                         | Đúng về chuẩn cáp, nhưng không cần cho cổng 2,5G | CAT5e/CAT6 đã đủ 2,5G; CAT7 không phải chuẩn TIA phổ thông, CAT8 chỉ tới 30 m và cần đầu nối/che chắn đặc biệt. Thiết bị 2,5G mới là giới hạn thực tế.                 |
| Gộp hai đường Internet và hai IP tĩnh để tự dựng mạng server | Đúng một phần                                    | Có thể failover hoặc chia tải outbound, nhưng một phiên thường chỉ đi một đường, DNS/inbound cần cấu hình riêng, hai đường cùng ISP không độc lập, CGNAT chặn inbound. |
| pfSense là tốt nhất cho firewall và load balancing           | Chủ quan                                         | pfSense và OPNsense tương đương về multi-WAN; OpenWrt nhẹ hơn cho router/AP. Chọn theo phần cứng, driver và kinh nghiệm vận hành.                                      |
| Hệ thống mini phục vụ 5,6k khách hàng                        | Chưa kiểm chứng và không phải RPS                | Số tài khoản khác số request/giây và khác số người dùng đồng thời; không chứng minh khả năng chịu tải 10k req/s.                                                       |

## Nguồn tham khảo

- [pfSense Documentation: Multiple WAN Connections](https://docs.netgate.com/pfsense/en/latest/multiwan/index.html)
- [OPNsense Documentation: Gateways](https://docs.opnsense.org/manual/gateways.html)
- [OpenWrt Documentation: mwan3](https://openwrt.org/docs/guide-user/network/wan/multiwan/mwan3)
- [pfSense repository (giấy phép Apache 2.0)](https://github.com/pfsense/pfsense)
- [OPNsense repository (giấy phép BSD 2-Clause)](https://github.com/opnsense/core)
- [OpenWrt repository (giấy phép GPL-2.0)](https://github.com/openwrt/openwrt)
- [Realtek RTL8125BG(S)-CG: hỗ trợ 2.5GBASE-T trên CAT5e](https://www.realtek.com/Product/Index?id=3962)
- [Intel ARK: Celeron N5100](https://www.intel.com/content/www/us/en/products/sku/212329/intel-celeron-processor-n5100-4m-cache-up-to-2-80-ghz/specifications.html)

> **See also:** [Home Server Combo](/Technology/Cloud And DevOps/Practices/Home Server Combo) · [USB SSD Enclosure And Used SSD](/Technology/Cloud And DevOps/Practices/USB SSD Enclosure And Used SSD) · [VPN Proxy Firewall](/Technology/Cloud And DevOps/Tools/VPN Proxy Firewall)

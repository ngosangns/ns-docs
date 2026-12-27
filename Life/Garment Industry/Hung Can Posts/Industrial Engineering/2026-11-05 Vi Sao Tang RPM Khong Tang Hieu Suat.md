---
area: life
domain: garment-industry
type: resource
title: "Vì sao tăng RPM không tăng hiệu suất"
description: "Tác giả trả lời một bạn IE muốn biết có nên tăng vòng tua máy để cải thiện hiệu suất không, và khuyên không."
timestamp: "2026-11-05T00:00:00.000Z"
tags:
  - life
  - garment
resource: https://www.facebook.com/HungndLean/posts/pfbid0MkBuQdrdw97MbhvmmVNSDZ4wxvNygaURyUSzcGVsooBdmUdgWZedciw9iRgGV1BBl
---

# Vì sao tăng RPM không tăng hiệu suất

Hưng Cận, 05/11/2026. Chủ đề: [Năng suất và IE](/Life/Garment%20Industry/Industrial%20Engineering.md).

- Chào anh Hưng Cận, em đang làm IE, có thể giúp giải thích sâu hơn cho em về RPM ko?

Em chưa tính toán sâu nhưng mình nghĩ việc tăng tốc độ vòng tua máy có thể giúp cải thiện tương đối hiệu suất công nhân chứ nhỉ?

Nếu ko thì tại sao công nhân lại muốn tăng RPM lên cao?

Chào bạn,

Rất vui vì bạn đã chủ động đào sâu vào bản chất chứ không chỉ nhìn bề nổi. Câu hỏi của bạn thực ra là nỗi trăn trở kinh điển của 99% anh em làm IE khi mới bắt tay vào tối ưu hóa dây chuyền.

Lý thuyết số học cơ bản luôn thỏ thẻ vào tai chúng ta một phép tính rất ngọt ngào: Máy đang chạy 3.500 vòng/phút mà vặn lên 4.500 vòng/phút nghĩa là tốc độ kim đâm tăng thêm hẳn 28.5%. Nhìn vào con số đó, ai chẳng nghĩ hiệu suất công nhân và sản lượng chuyền sẽ "nhích" lên được một đoạn tương đối?

Nhưng khi bạn xuống xưởng đặt đồng hồ bấm giờ (Time Study) và soi lại báo cáo hiệu suất toàn chuyền (Efficiency Report), bạn sẽ thấy một thực tế cực kỳ phũ phàng: Sản lượng gần như giậm chân tại chỗ, nhưng tỷ lệ hàng sửa (Rework) và thời gian dừng máy (Downtime) lại tăng vọt.

Để mình giải thích sâu bản chất tại sao "tăng RPM không giúp tăng hiệu suất" dưới lăng kính tối ưu hệ thống nhé:

1\. Phép toán chu kỳ: Ảo ảnh của 20% thời gian

Trong cấu trúc thời gian hoàn thành một công đoạn may (Cycle Time), chúng ta luôn có 2 phần tách biệt:

Thời gian chu kỳ = Thời gian thao tác tay + Thời gian máy chạy

Thời gian thao tác tay (Handling Time): Bốc bán thành phẩm, vuốt vải, định vị dưới chân vịt, so mép, căn dấu bấm, bấm chỉ, xếp tập... Khâu này ngốn 75% đến 80% tổng thời gian chu kỳ.

Thời gian may thực tế (Sewing Time): Chỉ chiếm vỏn vẹn 20% đến 25%.

Giả sử một công đoạn chắp sườn dài 20 giây. Thời gian tay chân làm việc là 15 giây, thời gian máy chạy thực tế chỉ có 5 giây.

Nếu tăng RPM thêm 25%, thì trên lý thuyết thuần túy bạn chỉ rút ngắn được: 5 giây x 25% = 1.25 giây!

Nhưng đời không như mơ. Trong 5 giây chạy kim đó, đường may thực tế ở dưới xưởng không bao giờ là một đường thẳng vô tận để thợ may đạp lút ga từ đầu đến cuối. Họ phải nhấp nhả pedal, băm nhỏ đường may ra thành 3 đến 4 nhịp ngắn để căn chỉnh mép vải.

Motor servo vừa vọt lên chưa kịp chạm ngưỡng 4.500 RPM thì chân thợ đã phải rà phanh để mắt và tay kịp nắn vải.

Cái 1.25 giây lý thuyết kia... thực tế bạn chỉ "ăn gian" được chưa tới 0.4 đến 0.5 giây.

Và đây là cú phản đòn chí mạng: Máy phi quá nhanh làm người thợ bị tâm lý căng thẳng, tay không theo kịp mắt. Thay vì vào nhịp may 3 lần trơn tru, họ bị giật cục, phải khựng lại 5 đến 6 lần để nắn vải. Thời gian thao tác tay vì thế bị dội lên thêm 2 giây.

Tăng tua máy để tiết kiệm 0.5 giây, nhưng làm thao tác tay chậm đi 2 giây. Tổng chu kỳ may cuối cùng lại dài ra!

2\. Động lực học & Ma sát: Rào cản vật lý không thể vượt qua

Khi bạn ép RPM lên dải cao (4.500 đến 5.000 RPM), bạn đang ép chiếc máy may và vật liệu đi vào "vùng nguy hiểm" của vật lý:

Nhiệt độ kim vượt ngưỡng (Needle Heat): Ở tốc độ 4.500 RPM, kim đâm xuống rút lên 75 lần mỗi giây. Ma sát giữa kim và vải sinh nhiệt cực lớn, đẩy nhiệt độ mũi kim vượt 250 độ C. Trong khi đó, chỉ may polyester bắt đầu chảy nhũn ở 220 độ C. Kết quả: Chỉ bị đứt liên tục ngay lỗ kim. Cứ mỗi lần đứt chỉ, thợ dừng máy lôi nhíp ra xỏ lại mất 30 đến 40 giây. Đứt chỉ 1 lần là đốt sạch sản lượng của 2 đến 3 cái quần.

Độ trễ tạo thòng lọng (Loop Collapse): Để tạo nên mũi may, kim đi xuống rồi nhích lên một khoảng cực nhỏ để chỉ bung thành cái thòng lọng (vòng chỉ) cho mỏ ổ chao bắt qua. Tốc độ quá cao tạo ra quán tính giật cục, vòng chỉ bị văng méo dạng. Mỏ ổ lao vào khoảng không dẫn đến nhảy mũi (Skip stitch).

Rút chỉ và nhăn đường may (Puckering): Tua cao khiến lực giật chỉ của cò biến thiên đột ngột, kéo thun sợi vải lại. May xong nhìn phẳng, nhưng đưa qua bàn ủi hơi là đường sườn dúi rúm lại như vỏ đỗ.

3\. Cái bẫy của QC: "Tháo 1 đường may, đốt 5 phút năng suất"

Thành tích của IE không đo bằng việc máy chạy nhanh bao nhiêu, mà đo bằng sản lượng đạt chuẩn xuất xưởng (Throughput).

Một công đoạn chắp sườn may mất 15 giây. Nhưng nếu chạy tua cao bị lệch mép, vặn ống hoặc nhảy mũi, bộ phận QC sẽ trả lại.

Để khắc phục: Thợ sửa hàng phải dùng nhíp tỉ mẩn rọc từng chân chỉ trên đoạn đường dài cả mét đó mất 5 đến 7 phút.

Một đường may hỏng chạy trong 15 giây tốn mất 300 giây để sửa. Tỷ lệ hàng đạt ngay lần đầu (First Time Right) chỉ cần giảm 5%, toàn bộ bảng tính năng suất của bạn sẽ sụp đổ hoàn toàn.

Vậy làm IE thì tối ưu năng suất ở đâu mới đúng?

Bản chất của tăng năng suất trong ngành may không nằm ở việc bắt cây kim đâm nhanh hơn, mà nằm ở việc giữ cho đôi tay người thợ không bao giờ phải dừng lại.

Thay vì vặn tua máy, một IE tư duy chiến lược sẽ tập trung vào 3 việc:

Cắt giảm thời gian thao tác tay: Chế tạo cữ gá dẫn hướng (Folders), gắn bàn phụ nối dài để đỡ trọng lượng vải, chuẩn hóa vị trí đặt bán thành phẩm. Cắt thời gian bốc nhả vải từ 15 giây xuống 8 giây — hiệu quả gấp 10 lần việc vặn RPM.

Khóa RPM ở điểm ngọt (Sweet Spot): Cố định máy ở dải 3.200 đến 3.600 RPM. Ở dải này, kim mát, đường may êm, chỉ không đứt, thợ may nhịp nhàng như thở và không có hàng lỗi quay đầu.

Cân bằng chuyền (Line Balancing): Đảm bảo luồng hàng chảy đều liên tục, triệt tiêu thời gian công nhân phải ngồi chờ bán thành phẩm từ công đoạn trước.

Nói một cách ngắn gọn: Muốn về đích sớm, đừng cố đạp lút ga trên một chiếc xe dễ mất phanh. Hãy dọn sạch ổ gà trên đường, và giữ cho bánh xe lăn đều không bao giờ phải khựng lại.

![Vì sao tăng RPM không tăng hiệu suất](/Attachments/hung-can/3054157898249219-1.webp)

[Bài gốc trên Facebook](https://www.facebook.com/HungndLean/posts/pfbid0MkBuQdrdw97MbhvmmVNSDZ4wxvNygaURyUSzcGVsooBdmUdgWZedciw9iRgGV1BBl)

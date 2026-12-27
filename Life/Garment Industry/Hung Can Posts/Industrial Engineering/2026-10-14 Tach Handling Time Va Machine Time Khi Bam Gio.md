---
area: life
domain: garment-industry
type: resource
title: "Tách handling time và machine time khi bấm giờ"
description: "Bài chỉ ra một công đoạn may gồm handling time (thao tác tay) và machine time (máy chạy), nên bấm một con số cycle time chung sẽ không thấy cơ hội cải tiến."
timestamp: "2026-10-14T00:00:00.000Z"
tags:
  - life
  - garment
resource: https://www.facebook.com/reel/2933555483692829/
---

# Tách handling time và machine time khi bấm giờ

Hưng Cận, 14/10/2026. Chủ đề: [Năng suất và IE](/Life/Garment%20Industry/Industrial%20Engineering.md).

🎯 GÓC IE - CÓ THỂ BẠN BIẾT RỒI.

Bản chất cốt lõi của 1 công đoạn may = Handling Time (Thời gian thao tác tay) + Machine Time (Thời gian máy chạy).

Dân IE (Industrial Engineering - Kỹ sư công nghiệp) đi bấm giờ mà không nằm lòng cái vụ này là coi như hỏng!

Cái cảnh các em sinh viên mới ra trường, chân ướt chân ráo vào phòng IE ngành may, được phát cho cái đồng hồ bấm giờ (Stopwatch) rồi bảo: "Xuống chuyền bấm công đoạn may cổ/tra khóa này cho anh/chị"... nghĩ mà vừa thương vừa tội. Nhìn các em xuống đứng cạnh chuyền (Assembly line), lóng ngóng cầm cái đồng hồ, công nhân thì liếc mắt nhìn dò xét, còn bản thân các em thì cứ thấy vải chạy qua kim là bấm "tạch" một cái từ đầu đến cuối. Về nộp số liệu thì lệch pha hoàn toàn với thực tế, thế là lại bị khiển trách trong ngơ ngác.

Thực ra, lỗi không phải ở các em. Ngành may lại là ngành đặc thù bậc nhất về sự đan xen giữa người (Handling) và máy (Machine). Nếu không được người đi trước chỉ bảo tận tình về bản chất bóc tách thời gian, các em rất dễ bị ngợp bởi cái "ma trận" thao tác dưới chuyền:

- Handling Time (Thời gian thao tác tay) cực kỳ nhiều và vụn: Đó là lúc bốc sấp bán thành phẩm (Semi-finished goods), lấy một thân áo ra, dải lên bàn, so hai mép vải cho bằng chằn chặn, vuốt phẳng nếp nhăn, rồi khéo léo đưa vào dưới chân vịt (Presser foot). May xong một đường, lại là chuỗi thao tác bấm chỉ, gạt hàng, xếp gọn qua một bên. Tay chân phải hoạt động liên tục như một nghệ sĩ múa.
- Machine Time (Thời gian máy chạy) thực chất rất ngắn và chớp nhoáng: Là lúc người công nhân nhấn bàn đạp, máy may thực hiện quá trình tạo mũi khâu (Stitching) và kim lao xuống "tạch tạch tạch" để tạo ra đường chỉ. Thời gian này phụ thuộc vào tốc độ máy (RPM - Revolutions Per Minute, số mũi khâu trên mỗi phút) và chiều dài của đường may cố định trên thiết kế.

Nếu các em chỉ bấm một con số tổng là Cycle Time (Thời gian chu kỳ) từ lúc bắt đầu đến lúc kết thúc, các em sẽ rơi vào một cái bẫy toán học cực lớn. Các em sẽ không bao giờ giải mã được bài toán: Tại sao cùng một công đoạn may cổ áo, cùng một con máy Juki đó, mà chị thợ may kĩ năng cao may vèo cái mất 15 giây, còn em công nhân mới vào lại mất tận 30 giây?

Nhiều em sẽ nghĩ ngay đến việc tăng tốc độ máy (tăng RPM) lên tối đa để rút ngắn thời gian. Nhưng đây chính là cái bẫy RPM kinh điển!

Thực tế, Machine Time (Thời gian máy chạy) thường chỉ chiếm khoảng 15% đến 25% tổng chu kỳ một công đoạn. Cho dù em có tăng RPM của máy từ 3500 lên 4500 vòng/phút, thì trên một đường may ngắn tầm 20-30cm, thời gian máy chạy thực tế chỉ giảm được chưa đầy 0.5 giây. Chưa kể máy chạy quá nhanh trên đường cong sẽ làm công nhân mất kiểm soát, gây ra lỗi bỏ mũi (Skipped stitch), sùi chỉ hoặc lệch đường may.

Cái chênh lệch 15 giây định mệnh giữa chị tổ trưởng và em công nhân mới kia nằm hoàn toàn ở Handling Time (chiếm đến 75-85% chu kỳ). Nó nằm ở cái cách chị tổ trưởng cầm miếng vải lướt đi nhẹ nhàng, ngón tay miết nhẹ là mép vải tự động khớp, xoay góc may ngọt lịm mà không một động tác thừa. Đó là sự tinh tế của kỹ năng.

Nếu người hướng dẫn không nói rõ điều này, các em sinh viên sẽ loay hoay đi làm một việc rất ngây ngô: tìm cách chỉnh tăng tốc độ máy may, hoặc ép công nhân phải đạp ga mạnh hơn. Hệ quả là đường may xéo lệch, lỗi chất lượng ngập tràn, công nhân thì ức chế vì bị áp bức vô lý. Trong khi cái cần cải tiến ở đây là Standard Method (Phương pháp thao tác chuẩn) để rút ngắn Handling Time, chứ không phải là ép cái máy chạy bán mạng.

Bởi vậy, một người đàn anh IE đi trước có tầm và có tâm, thay vì quăng cái đồng hồ bắt các em đi bấm mò (Time study), sẽ ngồi lại vỗ vai và chỉ cho các em cách quan sát: "Nhìn kĩ nha em, từ lúc chị ấy bốc miếng vải lên đến lúc kim bắt đầu cắm xuống là Handling. Lúc máy chạy tạch tạch tạch là Machine. Tách nó ra thì em mới thấy được cái 'vàng' của cải tiến nằm ở đâu."

IE không phải là những cỗ máy đếm giây vô cảm. IE chân chính là sự thấu hiểu sâu sắc đến từng cử động của con người và nhịp thở của nhà xưởng. Truyền ngọn lửa tư duy đó cho thế hệ đàn em, đó mới là bản lĩnh thực sự của một người làm nghề!

![Tách handling time và machine time khi bấm giờ](/Attachments/hung-can/3030788347252841-1.webp)

[Bài gốc trên Facebook](https://www.facebook.com/reel/2933555483692829/)

---
area: life
domain: garment-industry
type: resource
title: "SAM/SMV là gì và hai cách tính thời gian chuẩn"
description: "Bài giảng phần 1 về SAM/SMV, coi đây là công cụ biến thời gian vô hình thành số phút định lượng để tính target, giá thành và cân bằng chuyền."
timestamp: "2026-10-09T00:00:00.000Z"
tags:
  - life
  - garment
resource: https://www.facebook.com/reel/1009663234866774/
---

# SAM/SMV là gì và hai cách tính thời gian chuẩn

Hưng Cận, 09/10/2026. Chủ đề: [Năng suất và IE](/Life/Garment%20Industry/Industrial%20Engineering.md).

SAM/SMV (Standard Allowed Minute)

Có thể bạn biết rồi - Phần 1

SAM/SMV Là Gì? Chiếc "Cân Định Lượng Thời Gian" Quyền Lực Trong Ngành May Mặc

Nếu bạn bước chân vào một nhà máy may công nghiệp, bạn sẽ nghe thấy một từ khóa được lặp đi lặp lại từ phòng họp của Ban giám đốc xuống tận bàn máy của công nhân: SAM (Standard Allowed Minute) hay SMV (Standard Minute Value).

Dịch một cách "sách vở", đây là "Số phút chuẩn được phép" để hoàn thành một công đoạn. Nhưng để hiểu nó một cách thực tế và sâu sắc nhất, chúng ta hãy giải thích nó một cách thẳng tuột dưới góc nhìn của dân xưởng.

💥 Triết lý cốt lõi: Bạn đang bán thứ gì cho khách hàng?

Trong ngành may, thứ bạn thực sự bán cho đối tác không phải là cái áo, tấm quần. Thứ bạn đang bán là thời gian lao động của công nhân và công suất chạy máy tại xưởng.

Nhưng "thời gian" là thứ vô hình. Làm sao bạn biết một ngày xưởng của mình làm việc hiệu quả hay lãng phí? Làm sao biết báo giá cho khách bao nhiêu tiền để không bị lỗ vốn?

SAM chính là công cụ giúp bạn "vật chất hóa" cái thời gian vô hình đó.

Hãy tưởng tượng SAM giống như những chiếc hộp rỗng bằng thời gian:

- Công đoạn may túi áo có SAM là 1.1 phút -&gt; Nghĩa là nó chiếm một chiếc hộp rộng đúng 1.1 phút.
- Một ngày đi làm 8 tiếng của công nhân có tổng cộng 480 phút -&gt; Nghĩa là mỗi người thợ có một chiếc thùng chứa được đúng 480 phút.

Bài toán quản trị lúc này trở nên cực kỳ rõ ràng: Bạn chỉ cần xếp các "chiếc hộp công đoạn" 1.1 phút vào cái "thùng 480 phút" của công nhân. Lấy 480 chia cho 1.1 = 436. Bạn biết ngay hôm nay một người phải nộp đủ 436 cái túi áo thì mới đạt yêu cầu.

🧵 Cách tính SAM số 1: Cầm đồng hồ bấm giờ dưới xưởng (Time Study)

Để ra được con số SAM cho công đoạn "May túi vào ngực áo phông", nếu đưa cho 3 người thợ, bạn sẽ thấy 3 tốc độ khác nhau:

- Thợ giỏi (High skill - Tay nghề cao): Tay đưa vải vèo vèo, 30 giây xong một cái.
- Thợ trung bình (Average skill - Tay nghề trung bình): Làm thong thả, đúng bài, 1 phút xong một cái.
- Thợ mới (Low skill - Tay nghề yếu): Tay chân lóng ngóng, vừa may vừa lo, 3 phút mới xong.

Nhà máy không thể chọn mốc của thợ giỏi (vì quá áp lực cho số đông) cũng không thể chọn thợ mới (vì xưởng sẽ lỗ vốn).

Lúc này, Kỹ sư IE (Industrial Engineering - Kỹ sư công nghiệp) sẽ xuống xưởng, đứng cạnh người thợ trung bình để bấm giờ và dùng công thức:

SAM = Thời gian chạy máy thực tế (Basic Time) + Thời gian bù đắp (Allowance)

- Thời gian chạy máy thực tế (Basic Time - 1.0 phút): Thời gian thuần túy thợ lấy vải, đặt lên áo, đạp ga khâu và cắt chỉ.
- Thời gian bù đắp (Allowance - 0.1 phút): Thời gian cộng thêm để thợ đi vệ sinh, uống nước, vươn vai lúc mỏi lưng, hoặc dừng lại xỏ kim khi đứt chỉ.

📌 Kết quả: SAM của công đoạn này sẽ là: 1.0 + 0.1 = 1.1 phút.

💻 Cách tính SAM số 2: Dùng phần mềm công nghệ cao (GSD)

Cách bấm giờ bằng đồng hồ ở trên rất thực tế, nhưng dính phải điểm yếu là công nhân hay giấu nghề. Thấy kỹ sư đứng cạnh là họ cố tình may chậm lại để đòi SAM thật cao, sau này đi làm cho nhàn. Chưa kể, nếu đơn hàng mới còn đang nằm trên bản vẽ, chưa lên chuyền thì lấy gì mà bấm giờ?

Để giải quyết, người ta dùng GSD (General Sewing Data - Dữ liệu may tổng quát) – phần mềm dự đoán thời gian.

GSD đã quy định sẵn số giây cho mọi động tác nhỏ nhất của con người. Kỹ sư IE chỉ cần ngồi phòng máy lạnh, nhìn vào tài liệu kỹ thuật của cái áo và gõ các chuỗi mã động tác lên phần mềm:

- GAT (Get and Place - Lấy và đặt vải)
- MAP (Match Part - Căn chỉnh các mép vải cho khít)
- SEW (Sewing - Đạp máy khâu, phần mềm tự tính giây dựa trên số mũi kim và tốc độ máy)
- PUT (Put aside - Gạt sản phẩm sang bên)

Phần mềm GSD tự động cộng các mã này lại, nhân thêm hệ số phụ cấp và xuất ra con số SAM chính xác 100% theo khoa học. Công nhân không thể diễn kịch để giấu nghề, và quản lý cũng không thể ép thợ may nhanh hơn tốc độ mà cơ xương khớp con người cho phép.

💡 Tại sao cả cái xưởng may phải "sống chết" vì con số SAM?

Có con số SAM, bạn có một chiếc la bàn vạn năng để:

- Tính sản lượng mục tiêu (Target): Biết rõ 1 tiếng hoặc 1 ngày mỗi thợ phải làm ra bao nhiêu sản phẩm để đạt 100% hiệu suất.
- Tính tiền công (Costing - Tính giá thành): Lấy tổng số phút SAM của cái áo nhân với chi phí mỗi phút của nhà xưởng là ra ngay giá tiền hợp đồng để báo cho khách Tây, không sợ hớ.
- Cân bằng chuyền (Line Balancing): Biết xếp bao nhiêu người vào công đoạn chậm, bao nhiêu người vào công đoạn nhanh để dòng hàng chảy mượt mà, không có chỗ nào bị ùn ứ hay ngồi chơi xào xạc.

Kết thúc phần 1 ở đây nhé. P2 sẽ khá thú vị về Eff của thợ nhanh và thợ chậm!

![SAM/SMV là gì và hai cách tính thời gian chuẩn](/Attachments/hung-can/3024426434555699-1.webp)

[Bài gốc trên Facebook](https://www.facebook.com/reel/1009663234866774/)

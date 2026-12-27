---
area: life
domain: garment-industry
type: resource
title: Năng suất và IE
description: "Tóm tắt 36 bài của Hưng Cận về SAM, takt time, cân bằng chuyền, đo thời gian, hiệu suất."
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - life
  - garment
  - manufacturing
resource: https://www.facebook.com/HungndLean
---

# Năng suất và IE

Tóm tắt 36 bài Facebook công khai của [Hưng Cận](https://www.facebook.com/HungndLean). Bấm vào ngày để đọc nguyên văn và xem hình. Lời tóm tắt là của note này; con số là của tác giả, chưa đo lại. [Trang tổng quan](/Life/Garment%20Industry/Hung%20Can.md).

Tác giả định vị IE là người giữ nhịp dòng chảy: mọi cải tiến phải quy ra thời gian chuẩn, năng lực thật của chuyền và tiền.

## Nắm nhanh

**Ba khái niệm thời gian**

| Khái niệm  | Công thức và ví dụ                                           | Ý nghĩa                                                                                                                                                                                                                                 |
| ---------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Takt Time  | 25.200 giây / 630 áo = 40 giây/áo                            | Làm 20 giây/áo sinh WIP, 60 giây/áo thành nút thắt ([30/09](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-09-30%20Takt%20Time%20Va%20Cach%20Can%20Nhip%20Chuyen%20May.md))                                  |
| Cycle Time | Ca 8 tiếng là 28.800 giây, cần 1.440 áo cũng ra takt 20 giây | Cycle 25 giây phải tăng ca, còn 15 giây tạo WIP ([13/12](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-13%20Phan%20Biet%20Lead%20Time%20Takt%20Time%20Va%20Cycle%20Time%20Qua%20Vi%20Du%20Bun%20Cha.md)) |
| Lead Time  | Bún chả 10 phút chờ nhưng thao tác thật khoảng 1 phút        | Nhà máy 90 ngày, trong đó may khoảng 25 ngày ([13/12](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-13%20Phan%20Biet%20Lead%20Time%20Takt%20Time%20Va%20Cycle%20Time%20Qua%20Vi%20Du%20Bun%20Cha.md))    |

**SAM và hiệu suất**

- SAM = Basic Time + Allowance; 1.0 phút cộng 0.1 phút thành 1.1 phút, ca 480 phút làm được 480 / 1.1 ≈ 436 cái túi. Bấm giờ lấy thợ trung bình làm mốc, GSD dùng mã GAT, MAP, SEW, PUT ([09/10](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-09%20SAM%20SMV%20La%20Gi%20Va%20Hai%20Cach%20Tinh%20Thoi%20Gian%20Chuan.md)).
- Thao tác tay chiếm 75–85%, máy chỉ 15–25%; tăng máy từ 3500 lên 4500 vòng/phút trên đường may 20-30cm tiết kiệm chưa đầy 0.5 giây ([14/10](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-14%20Tach%20Handling%20Time%20Va%20Machine%20Time%20Khi%20Bam%20Gio.md)).
- Hiệu suất (%) = (Sản lượng × SAM) / (Số lao động × Giờ làm việc) × 100; năng suất = Output / Input. Cùng 30 người làm 8 giờ, 600 áo thun SAM 6 phút đạt 25%, còn 120 áo jacket SAM 90 phút đạt 75% ([07/11](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-11-07%20Phan%20Biet%20Nang%20Suat%20Va%20Hieu%20Suat.md)).
- Performance Rating quy thời gian thợ giỏi về thợ trung bình: 9,4 giây với rating 1,31 thành khoảng 12,3 giây, cộng phụ cấp 12%–15% ra SAM khoảng 14,1 giây/cặp ([29/10](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-29%20Hieu%20Suat%20Performance%20Rating%20Va%20Cach%20Tinh%20SAM.md)).

**Điểm nghẽn và tổ chức chuyền**

- Năng lực hệ thống bị giới hạn bởi công đoạn chậm nhất: may vai 60, tra cổ 40, hoàn tất 55 sản phẩm/giờ, tăng may vai lên 80 chỉ làm WIP tăng; trong 8 giờ chuyền vẫn ra 320 sản phẩm ([04/12](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-04%20Vi%20Sao%20Mot%20Cong%20Nhan%20Nhanh%20Hon%20Khong%20Lam%20Ca%20Chuyen%20Ra%20Them%20Hang.md)).
- Định luật Little: WIP = Throughput × Flow Time; 320 sản phẩm và 40 sản phẩm/giờ cho thời gian lưu chuyển 8 giờ. Điểm nghẽn mất 10% thời gian khả dụng giảm từ 40 xuống 36 chiếc/giờ ([04/12](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-04%20Vi%20Sao%20Mot%20Cong%20Nhan%20Nhanh%20Hon%20Khong%20Lam%20Ca%20Chuyen%20Ra%20Them%20Hang.md)).
- Tính target phải nhân hiệu suất thực tế rồi trừ giới hạn công đoạn nghẽn: 35 thợ, 480 phút, SAM 24 phút cho (35 × 480) / 24 = 700 áo/ngày; hiệu suất 70% còn 490 áo/ngày; cụm 1,8 phút/áo trên 2 máy ở 75% chỉ ra 400 áo/ngày ([07/12](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-07%20Vi%20Sao%20Chi%20Tieu%20700%20Ao%20Khong%20Dat%20Va%20Cach%20Tinh%20Lai%20Nang%20Luc%20Chuyen.md)).
- Downtime là máy ngừng, tác động Availability; Lost time là máy vẫn chạy nhưng không tạo giá trị, tác động Performance. 3 giây hao phí nhân 1.200 lượt trong ca thành 3.600 giây ([19/10](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-19%20Downtime%20Va%20Lost%20Time%20Khac%20Nhau%20O%20Dau.md)).
- Ma trận kỹ năng chia công đoạn D, C, B, A với dung sai từ +/- 2,0–3,0 mm xuống +/- 0,8–1,0 mm; đặt thợ cấp 4 ở trạm A, không đặt thợ non ở đầu chuyền ([31/10](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-31%20Cap%20Do%20Kho%20Cong%20Doan%20Va%20Bac%20Tho%20Theo%20Ma%20Tran%20Ky%20Nang.md)).

## Cần kiểm lại

- Hai bài mâu thuẫn về tốc độ máy: một bài khuyên hàng dệt kim giữ 4.800–5.000 RPM, bài kia khuyên khoá 3.200–3.600 RPM; nhiệt độ chảy của chỉ polyester thường ghi khoảng 250–260°C chứ không phải 220°C ([22/10](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-22%20Tang%20RPM%20May%20May%20Khong%20Lam%20Tang%20Nang%20Suat.md), [05/11](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-11-05%20Vi%20Sao%20Tang%20RPM%20Khong%20Tang%20Hieu%20Suat.md)).
- Tỷ lệ thời gian máy được nêu lệch nhau (15–25% so với 20–25%, 20–30%) tùy độ dài đường may ([14/10](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-14%20Tach%20Handling%20Time%20Va%20Machine%20Time%20Khi%20Bam%20Gio.md), [05/11](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-11-05%20Vi%20Sao%20Tang%20RPM%20Khong%20Tang%20Hieu%20Suat.md)).
- SAM 14,1 giây/cặp hay 17–18 giây/cặp và các mốc 700, 490, 400 áo là ví dụ, mỗi xưởng phải tự đo ([29/10](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-29%20Hieu%20Suat%20Performance%20Rating%20Va%20Cach%20Tinh%20SAM.md), [07/12](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-07%20Vi%20Sao%20Chi%20Tieu%20700%20Ao%20Khong%20Dat%20Va%20Cach%20Tinh%20Lai%20Nang%20Luc%20Chuyen.md)).

## Bài năm 2026

### Chuyền treo UPS có đáng đầu tư không

[22/12/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-22%20Chuyen%20Treo%20UPS%20Co%20Dang%20Dau%20Tu%20Khong.md). Bài viết phân tích lợi ích và cái bẫy của chuyền treo UPS, hệ thống móc treo chạy trên ray đưa hàng tới từng trạm. Tác giả giải thích hệ thống gồm ray và móc, phần mềm chỉ đường theo mã hàng và bến đệm nhỏ có tác dụng kéo hàng thay vì đẩy tràn lan. Nhờ giới hạn hàng đang treo, WIP giảm và điểm nghẽn lộ rõ hơn, nhưng con số tiết kiệm 20–30% thời gian bế vác chỉ là trần lý thuyết nếu không giải quyết được trạm chậm nhất. Chuyền treo phù hợp đơn dài, ít đổi mã và cần dữ liệu sạch, nguồn cấp hàng ổn định cùng thợ đa năng trước khi bỏ vốn lớn.

- Thời gian kim thực sự đâm vào vải chỉ khoảng 20–30%, phần còn lại là thao tác bê bó, tháo dây, rũ và xếp lại.
- Chuyền treo hoạt động theo cơ chế kéo có phanh: bến đệm đầy thì hàng phía sau chờ trên ray, nên WIP được giới hạn.
- Theo định luật Little, hàng trong chuyền càng nhiều thì thời gian một áo đi hết chuyền càng lâu; giảm WIP giúp rút thời gian sản xuất.
- Ví dụ tiết kiệm 30 giây ở đúng trạm nghẽn trên đơn 1.000 cái là 500 phút, hơn 8 giờ, nhưng mỗi lần đổi mã có thể mất cả ngày cài lại luồng.
- Năm cổng trước khi mua: tính hòa vốn bằng dữ liệu xưởng; thử luật kéo trên chuyền rổ một tuần; SAM/SMV và line balancing sạch; nguồn cấp đủ size màu nhịp; có thợ đa năng và bảo trì hiểu hệ thống.
- Nếu mua, nên lắp thử một chuyền một họ mã, bắt đầu bến đệm nhỏ, đo DHU, thời gian chuyền, lượng hàng treo và hiệu suất cân bằng hằng ngày.

**Lưu ý:** Tỷ lệ needle time 20–30% và con số tiết kiệm là ước lượng chung, mỗi xưởng phải đo lấy số thật trước khi tính hòa vốn.

### Phân biệt Lead Time, Takt Time và Cycle Time qua ví dụ bún chả

[13/12/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-13%20Phan%20Biet%20Lead%20Time%20Takt%20Time%20Va%20Cycle%20Time%20Qua%20Vi%20Du%20Bun%20Cha.md). Bài viết dùng quán bún chả giờ cao điểm để giải thích ba khái niệm thời gian hay bị nhầm trong sản xuất. Lead time là toàn bộ thời gian khách chờ từ lúc gọi đến khi có bát, gồm cả chờ việc, chờ thịt chín chứ không chỉ thao tác thực tế. Takt time là nhịp thị trường cần, tính bằng thời gian có hạn chia số sản phẩm khách cần, còn cycle time là tốc độ thực tế của chuyền hoặc người làm. Tác giả chỉ ra hai lỗi đối lập: chậm hơn takt thì trễ hàng, nhanh hơn takt ở một công đoạn thì hàng dồn và phát sinh lãng phí.

- Lead time trong ví dụ bún chả là 10 phút chờ, nhưng thời gian thực sự gắp chả chỉ khoảng 1 phút; phần còn lại là chờ.
- Quán bán 360 suất trong 7.200 giây cao điểm, takt time = 7.200 / 360 = 20 giây/suất.
- Nhà máy: lead time 90 ngày từ ký hợp đồng đến hàng tới cảng, trong đó may chỉ khoảng 25 ngày.
- Ca 8 tiếng là 28.800 giây, cần xuất 1.440 áo thì takt time = 28.800 / 1.440 = 20 giây/áo.
- Cycle time thực tế 25 giây/áo chậm hơn takt 20 giây thì chuyền phải tăng ca; một công đoạn chỉ mất 15 giây sẽ tạo WIP chờ phía sau.
- Mục tiêu của IE là giữ cycle time đi đều theo takt time để bảo đảm lead time giao hàng.

### Vì sao chỉ tiêu 700 áo không đạt và cách tính lại năng lực chuyền

[07/12/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-07%20Vi%20Sao%20Chi%20Tieu%20700%20Ao%20Khong%20Dat%20Va%20Cach%20Tinh%20Lai%20Nang%20Luc%20Chuyen.md). Bài viết bắt đầu từ cảnh bảng điện tử đặt chỉ tiêu 700 áo nhưng cuối chuyền chỉ ra 450, để phân tích vì sao con số trên giấy không khớp năng lực thật. Tác giả tính công suất lý thuyết từ số thợ, số phút làm việc và SAM, rồi nhân với hiệu suất thực tế để ra năng lực sống, sau đó trừ tiếp giới hạn của công đoạn nghẽn nhất. Muốn cải thiện, chỉ nên chọn một trong ba cửa là thêm người máy, làm lại cữ gá và thao tác, hoặc hạ chỉ tiêu về đúng thực lực. Tác giả cũng đề nghị chạy nhịp tăng dần cho mã mới, theo dõi theo từng giờ, tính tỷ lệ đạt lần đầu và thưởng theo hàng đạt chuẩn thay vì đếm bán thành phẩm.

- Chuyền sơ mi có 35 thợ, làm 480 phút/ngày, SAM 24 phút/áo thì lý thuyết (35 × 480) / 24 = 700 áo/ngày.
- Với hiệu suất thực tế 70%, năng lực còn 700 × 70% = 490 áo/ngày, tức khoảng 61 áo/giờ.
- Cụm tra tay hoặc mí nẹp 1,8 phút/áo, 2 máy, hiệu suất 75% chỉ nhả tối đa (2 × 480 / 1,8) × 75% = 400 áo/ngày.
- Ba cách mở nút thắt: thêm 1 máy và thợ cứng lên 600 áo; giảm thao tác từ 1,8 xuống 1,35 phút/áo để đạt 533 áo; hoặc chốt chỉ tiêu 400 áo.
- Ramp-up cho mã mới: ngày 1 đạt 50% tức 245 áo, ngày 2 đạt 65% là 319, ngày 3 đạt 80% là 392, ngày 4 đạt 90% là 441, ngày 5 đạt 100% là 490 áo.
- FPY = (520 - 60) / 520 = 88,5%; theo dõi mốc từng giờ 61, 123, 184, 245, 306, 368, 429, 490 và thưởng 15.000đ cho áo đạt chuẩn ngay lần đầu.

**Lưu ý:** Chỉ số hiệu suất thực tế 70% và năng lực cụm nghẽn là ví dụ minh họa, mỗi xưởng phải tự đo lấy số của mình.

### Vì sao một công nhân nhanh hơn không làm cả chuyền ra thêm hàng

[04/12/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-12-04%20Vi%20Sao%20Mot%20Cong%20Nhan%20Nhanh%20Hon%20Khong%20Lam%20Ca%20Chuyen%20Ra%20Them%20Hang.md). Bài viết trả lời câu hỏi vì sao cải tiến một người từ 60 lên 80 sản phẩm/giờ mà sản lượng cả chuyền không tăng. Lý do là năng lực hệ thống bị giới hạn bởi công đoạn chậm nhất, trong ví dụ là khâu tra cổ chỉ đạt 40 sản phẩm/giờ, nên phần làm thêm chỉ biến thành bán thành phẩm chờ trước điểm nghẽn. Tác giả dẫn lý thuyết điểm hạn chế của Goldratt, định luật Little và mô hình Drum-Buffer-Rope để giải thích vì sao WIP tăng làm thời gian sản xuất kéo dài và che giấu lỗi. Người quản lý nên nhận diện đúng điểm nghẽn, khai thác tối đa năng lực ở đó, điều tiết các công đoạn khác và đo bằng Good Output của cả chuyền.

- Ví dụ: may vai 60, tra cổ 40, may thân hoàn tất 55 sản phẩm/giờ; cải tiến may vai lên 80 là tăng 33% cá nhân nhưng throughput chuyền vẫn 40.
- Trong 8 giờ: may vai tạo 640 bán thành phẩm, tra cổ xử lý 320, công đoạn sau nhận được 440; sản lượng hoàn chỉnh vẫn là 320.
- Định luật Little: WIP = Throughput × Flow Time; ví dụ 320 sản phẩm trong hệ thống và 40 sản phẩm/giờ cho thời gian lưu chuyển trung bình 8 giờ.
- Nếu điểm nghẽn mất 10% thời gian khả dụng vì tìm hàng, chờ đợi, năng lực giảm từ 40 xuống 36 chiếc/giờ, tức từ 320 xuống 288 chiếc trong 8 giờ.
- Drum-Buffer-Rope: Drum là nhịp điểm nghẽn, Buffer là hàng đệm bảo vệ điểm nghẽn, Rope là cơ chế điều tiết đưa hàng vào theo nhịp.
- Năm việc cần làm: xác định đúng điểm nghẽn; khai thác tối đa năng lực điểm nghẽn; bảo vệ bằng chất lượng và hàng đệm hợp lý; điều tiết công đoạn khác; đo Good Output, Throughput, WIP, Flow Time, Defect, Rework và Bottleneck Utilization.

### Bài học từ lần thử chuyền may đứng thất bại

[25/11/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-11-25%20Bai%20Hoc%20Tu%20Lan%20Thu%20Chuyen%20May%20Dung%20That%20Bai.md). Tác giả kể lại thời trẻ vì mới học vài công cụ Lean đã tự tin đề xuất cắt ghế, bắt công nhân đứng may trên chuyền thẳng. Lần chạy thử được sếp chỉ cho làm trên một mã dễ nhưng chỉ trụ được đến ngày thứ tư: thợ phải cúi gập người nhìn trụ kim, một chân làm trụ còn chân kia nhấp nhả pedal nên chân sưng, mệt và đường may lỗi tăng. Tác giả nhận ra chuyền đứng nước ngoài đi kèm chuyền chữ U và thợ đa năng được xoay tua nhiều công đoạn, chứ không phải đứng chôn chân một chỗ. Bài học là đi Gemba để hiểu người lao động đang chịu lãng phí gì, và cải tiến phải vừa với giới hạn cơ thể con người.

- Thử nghiệm: cắt ghế, lắp bàn nâng hạ thủy lực chuẩn góc khuỷu tay 90 độ và thảm xốp giảm chấn 40% cho chuyền đứng.
- Khi may công đoạn tinh như mí 1 ly, thợ phải cúi sát trụ kim, biến đầu và ngực thành đòn bẩy đè lên cột sống thắt lưng.
- Đứng đạp máy khiến một chân chịu lực còn chân kia nhấp pedal, trọng tâm vặn xoắn, máu dồn xuống chân gây sưng.
- Ngày thứ tư sản lượng giảm, hàng lỗi tăng mạnh và cả chuyền phía sau phải ngồi chờ.
- Mô hình chuyền đứng nước ngoài thường đi với U-line, thợ đa kỹ năng xoay tua giữa may, ủi và đóng gói để cơ thể vận động.
- Gemba đúng nghĩa là tìm hiểu lãng phí người thợ đang chịu, không phải cầm đồng hồ bấm giờ xuống để bắt lỗi.

### Xưởng nhỏ Trung Quốc chia chuyền thành tổ tế bào và giỏ hàng 20 chiếc

[16/11/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-11-16%20Xuong%20Nho%20Trung%20Quoc%20Chia%20Chuyen%20Thanh%20To%20Te%20Bao%20Va%20Gio%20Hang%2020%20Chiec.md). Qua câu chuyện ở xưởng Phiên Ngung, bài viết giải thích cách đánh hàng sỉ số lượng nhỏ mà không chết vì thời gian đổi mã. Thay vì chuyền dài chuyên môn hóa, xưởng chia thành nhiều tổ tế bào vài người, thợ đa năng, máy đặt theo chữ U và cữ gá tháo lắp nhanh để khóa lỗi. Hàng được chia thành giỏ nhỏ gắn mã QR, cập nhật lên hệ thống MES theo thời gian thực để cảnh báo khi lệch nhịp, còn KCS đi lưu động kiểm mẫu đầu tiên từng giỏ. Kết luận của tác giả là giảm lô, đa năng hóa người và khóa lỗi bằng dụng cụ mới là cốt lõi, chứ không phải sao chép hình thức.

- Xưởng 100 công nhân chia thành 20–25 tổ tế bào, mỗi tổ 3–5 người đa năng, làm trong bán kính dưới 5 mét vuông, máy xếp hình chữ U.
- Cữ gá nam châm tháo lắp khoảng 5 giây, giúp thợ mới vẫn may đúng chuẩn mà không mất thời gian căn chỉnh.
- Lô 100 cái được chia thành 5 giỏ, mỗi giỏ 20 cái có thẻ RFID hoặc mã QR; một giỏ chuẩn định mức 45 phút.
- MES cảnh báo vàng nếu quá phút 50 chưa quét bước tiếp theo, chuyển đỏ khi quá 60 phút.
- KCS lưu động phụ trách 4–5 tổ, kiểm chiếc đầu tiên của giỏ ngay khi rời bàn là; lệch 0.5 cm hoặc nhăn đường may là dừng chỉnh ngay.
- Xưởng chỉ giao hàng sàn trong khoảng 72 giờ nhờ hệ sinh thái phụ liệu tại chỗ.

**Lưu ý:** Chi tiết hệ thống MES tự tính định mức từ dữ liệu lớn của hàng ngàn xưởng và phạt tín nhiệm khi không cập nhật trong 15 phút mang tính kể chuyện, khó kiểm chứng.

### Phân biệt năng suất và hiệu suất

[07/11/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-11-07%20Phan%20Biet%20Nang%20Suat%20Va%20Hieu%20Suat.md). Tác giả phân biệt 'năng suất' và 'hiệu suất', trước hết về chính tả: phải viết 'suất' (tỷ lệ, định mức) chứ không phải 'xuất' (đưa ra). Năng suất (productivity) là đầu ra chia đầu vào như số sản phẩm mỗi người mỗi ngày, nên bỏ qua độ khó của sản phẩm và dễ gây so sánh sai. Hiệu suất (efficiency) dùng SAM để quy đổi độ khó: hiệu suất bằng sản lượng thực tế nhân SAM chia số lao động nhân thời gian thực tế. Ví dụ chuyền 30 người làm 8 giờ may 600 áo thun SAM 6 phút chỉ đạt 25% hiệu suất, còn 120 áo jacket SAM 90 phút đạt 75% dù năng suất mỗi người thấp hơn nhiều.

- Năng suất (Productivity) = Output / Input, ví dụ số sản phẩm/người/ngày hoặc sản phẩm/chuyền/giờ
- Hiệu suất (%) = [(Sản lượng đạt chuẩn × SAM) / (Số lao động × Giờ làm việc thực tế)] × 100%
- Ví dụ áo thun: 30 người × 8 giờ = 14.400 phút; 600 × SAM 6 phút = 3.600 phút → hiệu suất 25%
- Ví dụ jacket: 120 × SAM 90 phút = 10.800 phút → hiệu suất 75%
- Năng suất: 600/30 = 20 cái/người/ngày so với jacket 120/30 = 4 cái/người/ngày
- 'Suất' là tỷ lệ/định mức; 'xuất' là hành động đưa ra ngoài

### Vì sao tăng RPM không tăng hiệu suất

[05/11/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-11-05%20Vi%20Sao%20Tang%20RPM%20Khong%20Tang%20Hieu%20Suat.md). Tác giả trả lời một bạn IE muốn biết có nên tăng vòng tua máy để cải thiện hiệu suất không, và khuyên không. Trong chu kỳ may, thao tác tay chiếm 75–80% còn thời gian máy chạy chỉ 20–25%, nên tăng RPM lý thuyết có thể giảm 1,25 giây nhưng thực tế chỉ cứu được 0,4–0,5 giây, lại làm thợ phải dừng nắn vải nhiều hơn khiến tổng chu kỳ dài ra. Tốc độ cao còn làm kim vượt 250°C khiến chỉ polyester chảy đứt, vòng chỉ méo gây nhảy mũi và vải bị rút nhăn; một đường may hỏng 15 giây có thể tốn 5–7 phút sửa. Tác giả khuyên giảm thao tác tay bằng cữ gá, giữ máy ở 3.200–3.600 RPM và cân bằng chuyền.

- 3.500 lên 4.500 RPM là tăng 28,5% tốc độ kim, nhưng sản lượng gần như không đổi
- Chu kỳ may gồm Handling Time 75%–80% và Sewing Time 20%–25%
- Ví dụ công đoạn 20 giây: 15 giây tay + 5 giây máy; tăng RPM 25% chỉ tiết kiệm lý thuyết 1,25 giây, thực tế 0,4–0,5 giây
- Ở 4.500 RPM kim đâm 75 lần/giây; ma sát đẩy nhiệt độ kim vượt 250°C, chỉ polyester bắt đầu chảy ở khoảng 220°C
- Đứt chỉ xỏ lại mất 30–40 giây; đường may hỏng 15 giây tốn 300–420 giây để sửa
- Khuyến nghị: cắt thao tác tay bằng cữ gá/bàn phụ, khoá RPM ở 3.200–3.600, cân bằng chuyền

**Lưu ý:** Nhiệt độ chảy của chỉ polyester thường được ghi khoảng 250–260°C (mềm ở \~230°C), nên mốc 220°C trong bài hơi thấp.

### Tư duy hệ thống cho IE: cân bằng chuyền không phải tất cả

[05/11/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-11-05%20Tu%20Duy%20He%20Thong%20Cho%20IE%20Can%20Bang%20Chuyen%20Khong%20Phai%20Tat%20Ca.md). Tác giả cho rằng hình ảnh IE đỉnh cao không phải là người bấm giờ giỏi mà là người nhìn được toàn bộ dòng chảy giá trị. Cân bằng chuyền chỉ là một mắt xích: đầu vào như cắt rải vải lệch canh sợi, lab test sai hay vải lệch màu có thể biến chuyền thành công trường sửa lỗi. Đầu ra như giặt sấy, ủi, đóng gói có công suất thấp hơn sẽ tạo WIP chất đống và làm trễ hạn giao dù chuyền may chạy tốt. Các biến từ tầng chiến lược như techpack đổi phút chót, duyệt mẫu chậm hay MOQ nhỏ nhiều màu cũng là nguyên nhân gây giật cục. IE cần thiết kế vùng đệm và điều phối nhịp cả hệ sinh thái thay vì chỉ chăm cái chuyền.

- Chuyền may nghe chạy mượt 90% vẫn có thể thua vì đầu vào hoặc đầu ra không khớp
- Ví dụ: chuyền may ra 4.000 sản phẩm/ngày nhưng ủi/đóng gói chỉ nhận 2.500 sản phẩm/ngày
- Tốc độ thực tế của chuỗi bị khoá ở mắt xích chậm nhất
- Đầu vào: lỗi rải vải lệch canh sợi, lab test co rút sai, vải lệch ánh màu (shading)
- Tầng chiến lược: Techpack đổi phút chót, duyệt mẫu PP chậm, đơn nhiều màu số lượng mỗi size nhỏ (MOQ thấp)
- Tư duy hệ thống: đồng bộ cắt, may, hoàn thiện và tạo buffer hợp lý

**Lưu ý:** Các con số 4.000 và 2.500 sản phẩm/ngày chỉ là ví dụ minh hoạ; khẳng định cân bằng chuyền chưa bao giờ quyết định là cách nói nhấn mạnh.

### Công thái học không phải bánh vẽ

[04/11/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-11-04%20Cong%20Thai%20Hoc%20Khong%20Phai%20Banh%20Ve.md). Tác giả bảo vệ công thái học trước ý kiến cho rằng đó là trò vẽ vời rách việc, bằng cách dẫn chứng các nghiên cứu cơ sinh học phải gắn cảm biến khắp cơ thể thợ để đo lực nén và góc gập. Ngồi may gập cổ 30 độ suốt 8 tiếng làm cơ bị khoá, còn QC cúi cổ 60 độ khiến cổ chịu lực tương đương 27 kg, giảm tần suất chớp mắt và gây mờ mỏi. Muốn thuyết phục lãnh đạo và CFO cần triển khai thử nghiệm một chuyền, đo mức giảm lỗi DHU và sản lượng giờ cuối để tính thời gian hoàn vốn. Thay đổi hành vi đến từ trải nghiệm của thợ giỏi nhất chứ không phải mệnh lệnh hành chính.

- Ngồi may gập cổ 30 độ và gồng hai vai suốt 8 tiếng làm mạch máu bị bóp, axit lactic ứ đọng
- Đầu người nặng khoảng 5 kg; cúi cổ 60 độ làm cổ chịu lực nén tới 27 kg, tương đương một trẻ 8 tuổi
- Mắt dán vào mũi kim làm tần suất chớp giảm từ 15 lần xuống còn 3 lần/phút, gây mờ mắt
- Đạp ga một bên làm vẹo khung chậu, giảm khoảng 15% lượng oxy hấp thu
- Bán thành phẩm xa tay 10 cm khiến đốt sống L5-S1 phải chịu tải tương đương xe tải nhẹ qua 1.500 sản phẩm/ngày
- Pilot: bàn kiểm nghiêng 15–20 độ, thảm cao su; 3 phút nghỉ đúng kỹ thuật giảm khoảng 4% mức tụt UPH trong 2 giờ cuối ca; hoàn vốn 4–6 tháng

**Lưu ý:** Con số giảm 4% UPH drop nhờ 3 phút nghỉ và thời gian hoàn vốn 4–6 tháng là ví dụ minh hoạ, chưa dẫn nguồn nghiên cứu cụ thể.

### Cấp độ khó công đoạn và bậc thợ theo ma trận kỹ năng

[31/10/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-31%20Cap%20Do%20Kho%20Cong%20Doan%20Va%20Bac%20Tho%20Theo%20Ma%20Tran%20Ky%20Nang.md). Tác giả giải thích độ khó công đoạn may không chỉ phụ thuộc thời gian mà do độ biến dạng của vật liệu mềm và dung sai cho phép quyết định. Kỹ thuật xưởng chia công đoạn thành 4 cấp D, C, B, A với dung sai càng về A càng khắt khe, và tay nghề thợ cũng chia 4 cấp từ học việc đến bàn tay vàng. Muốn chuyền chạy ổn định phải khớp cấp thợ với cấp công đoạn: thợ non không đặt ở đầu chuyền, thợ giỏi không lãng phí vào việc đơn giản, còn trạm then chốt phải giao cho thợ cấp 4. Cách bố trí này giữ dòng bán thành phẩm thông suốt và tránh khuếch đại sai số.

- Cấp D: lắp ráp phẳng 2D, dung sai +/- 2,0 mm đến 3,0 mm (ví dụ vắt sổ sườn, chắp vai)
- Cấp C: có điểm dừng kỹ thuật, dùng cữ gá, dung sai +/- 1,5 mm (ví dụ may lộn lá cổ, bo tay)
- Cấp B: kiểm soát lực căng vi sai, mớm vải, dung sai +/- 1,0 mm (ví dụ nẹp polo, túi ốp)
- Cấp A: ghép đường cong 3D, mex/vải lót, dung sai +/- 0,8 mm đến 1,0 mm (ví dụ tra tay vest, mổ túi cơi)
- Bậc thợ: Cấp 1 học việc (công đoạn D phụ trợ); Cấp 2 đạt 100% định mức, làm chủ D-C; Cấp 3 đạt 115%–125%, làm B và một phần A; Cấp 4 chuyên A
- Đầu chuyền phải dùng thợ Cấp 2–3; trạm Cấp A đặt cố định thợ Cấp 4

**Lưu ý:** Thang 4 cấp độ khó, các mức dung sai và ngưỡng hiệu suất 115%–125% là hệ thống tham khảo của tác giả, không phải chuẩn GSD bắt buộc.

### Hiệu suất, Performance Rating và cách tính SAM

[29/10/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-29%20Hieu%20Suat%20Performance%20Rating%20Va%20Cach%20Tinh%20SAM.md). Tác giả dùng một clip thợ vắt sổ chắp sườn trong 9,4 giây để giải thích hai cách tính hiệu suất và vai trò của Performance Rating. Hiệu suất theo ca lấy sản lượng nhân SAM chia thời gian thực tế nhân số lao động, còn hiệu suất chu kỳ so SAM với thời gian chu kỳ thực tế. Vì 9,4 giây là thao tác của thợ rất giỏi, không thể lấy làm định mức cho cả chuyền, IE phải nhân với hệ số rating để quy về người thợ bình thường (100%), rồi cộng phụ cấp để ra SAM. Cách làm này vừa công nhận người giỏi vừa bảo đảm định mức công bằng, bền vững.

- Eff theo ca (%) = (Tổng sản lượng đạt chuẩn × SAM) / (Thời gian làm việc thực tế × Số lao động) × 100
- Cycle Eff (%) = (SAM / Cycle Time thực tế) × 100
- Ví dụ: chu kỳ 9,4 giây, SAM 19,5 giây → hiệu suất chu kỳ \~207%
- Normal Time = Observed Time × Rating (%)
- Hệ thống Westinghouse: Superskill +0,15; Excessive effort +0,12; Perfect consistency +0,04 → PR 1,31
- 9,4 × 1,31 ≈ 12,3 giây; cộng phụ cấp 12%–15% → SAM \~14,1 giây/cặp (hoặc 17–18 giây/cặp mặt bằng chung)

**Lưu ý:** SAM 18–20 giây/cặp sườn dài 70–80 cm và hệ số rating 131% là ví dụ/phán đoán của người bấm giờ, không phải định mức chuẩn cố định.

### IE làm gì ngoài việc bấm giờ và giảm SAM

[23/10/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-23%20IE%20Lam%20Gi%20Ngoai%20Viec%20Bam%20Gio%20Va%20Giam%20SAM.md). Tác giả trả lời một thợ may rằng đo thời gian và tính SAM chỉ là lớp thấp nhất của nghề IE. Công việc thực chất của IE là rà soát lãng phí, tổ chức lại chỗ làm để giảm thao tác thừa, rút ngắn thời gian đổi mã và downtime, rồi quy ra tiết kiệm chi phí. Những cải thiện như xếp lại layout chữ U hay nâng tỷ lệ lợi dụng vải giúp nhà máy giữ giá gia công cạnh tranh và có ngân sách tái đầu tư. Tác giả cũng phê bình IE hay ngồi bên sếp mà không xuống xưởng giải thích cho công nhân.

- IE phải truy lùng 7 loại lãng phí (Muda): chờ đợi, di chuyển, thao tác thừa, tồn kho, v.v.
- Ví dụ: một thao tác thừa 2 giây nhân với đơn hàng 500.000 chiếc thành hàng triệu giây lãng phí
- SMED: rút thời gian rải chuyền đổi mã từ 2 ngày xuống khoảng 45 phút nếu chuẩn bị rập, cữ, chỉ, thông số máy trước
- Layout chữ U giảm khoảng 25% diện tích mặt bằng
- Nhích tỷ lệ lợi dụng vải thêm 0,6% có thể đáng tiền tỷ vì vải chiếm khoảng 65% giá thành áo FOB
- Cost Saving dùng để giữ giá gia công CMT cạnh tranh, tránh mất đơn và sa thải

**Lưu ý:** Đưa ra con số 'nhích lợi dụng vải 0,6% ra tiền tỷ' và 'IE làm việc trực tiếp với tổng giám đốc' là cách nói theo quy mô nhà máy cụ thể, không phải quy luật chung.

### Tăng RPM máy may không làm tăng năng suất

[22/10/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-22%20Tang%20RPM%20May%20May%20Khong%20Lam%20Tang%20Nang%20Suat.md). Bài viết giải thích vì sao ép máy may chạy hết ga lên 7.000 RPM lại phản tác dụng: ma sát làm kim nóng trên 200°C, sợi spandex chảy dính vào rãnh kim gây nhảy mũi, đứt chỉ và tốn thời gian xỏ lại. Phần lớn chu kỳ may là thao tác tay chứ không phải thời gian máy chạy, nên tăng vòng tua chỉ tiết kiệm rất ít. Muốn tăng hiệu suất thật cần cải thiện cữ gá, vị trí khay phôi và giảm động tác thừa. Tác giả khuyên giữ tốc độ êm ở khoảng 4.800–5.000 RPM cho hàng dệt kim.

- RPM = Revolutions Per Minute: số vòng quay trục máy mỗi phút; 7.000 RPM tức kim đâm khoảng 115–117 nhát/giây
- Ở dải 7.000 RPM, nhiệt độ mũi kim có thể vượt 200°C, làm spandex chảy dính và gây nhảy mũi, tưa sợi, lủng lỗ kim
- Trong chu kỳ may sườn áo, thời gian máy chạy (sewing time) chỉ khoảng 20–30%; 70% còn lại là thời gian xử lý tay (handling time)
- Tăng 1.000 RPM chỉ tiết kiệm khoảng 0,2–0,3 giây
- Khuyến nghị cho hàng dệt kim: giữ ga đều ở 4.800–5.000 RPM thay vì đạp lút cán
- Ưu tiên bố trí bàn gá, khay phôi gần tay và giảm tầm với thay vì mở giới hạn tốc độ máy

**Lưu ý:** Khuyên chạy hàng dệt kim ở 4.800–5.000 RPM mâu thuẫn với bài sau của chính tác giả khuyên khoá máy ở 3.200–3.600 RPM để kim mát.

### Downtime và lost time khác nhau ở đâu

[19/10/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-19%20Downtime%20Va%20Lost%20Time%20Khac%20Nhau%20O%20Dau.md). Bài phân biệt downtime là thời gian thiết bị thực sự ngừng chạy, thuộc trách nhiệm bảo trì và ảnh hưởng chỉ số availability trong OEE. Lost time là thời gian máy vẫn chạy, người vẫn làm nhưng không tạo giá trị, như chờ đợi, sửa hàng hoặc thao tác thừa. Tác giả nhấn mạnh gộp hai loại vào một báo cáo sẽ khiến người làm IE bị đánh giá non tay.

- Downtime gồm hỏng hóc cơ học (breakdown) và chuyển đổi mã hàng (setup/changeover); thiết bị không sẵn sàng, tác động Availability trong OEE.
- Lost time là lãng phí ẩn khi máy vẫn chạy nhưng giá trị gia tăng bằng 0, tác động Performance trong OEE.
- Ví dụ lost time: chờ đợi do bottleneck, rework rạch chỉ may lại, thao tác thừa do thùng bán thành phẩm đặt xa 30cm.
- Ví dụ tính: 3 giây hao phí mỗi lần nhân 1.200 lượt trong ca thành 3.600 giây, tức khoảng 1 giờ bị mất.
- Downtime thuộc về bảo trì/cơ điện (TPM, bảo dưỡng dự phòng, SMED); lost time thuộc về IE (cân bằng chuyền, khớp takt time, công thái học).

### Tách handling time và machine time khi bấm giờ

[14/10/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-14%20Tach%20Handling%20Time%20Va%20Machine%20Time%20Khi%20Bam%20Gio.md). Bài chỉ ra một công đoạn may gồm handling time (thao tác tay) và machine time (máy chạy), nên bấm một con số cycle time chung sẽ không thấy cơ hội cải tiến. Phần lớn chênh lệch giữa thợ giỏi và thợ mới nằm ở thao tác tay, còn thời gian máy chỉ chiếm phần nhỏ. Vì vậy IE nên chuẩn hoá phương pháp thao tác thay vì tăng tốc độ máy, dễ gây lỗi và ức chế công nhân.

- Công đoạn may = Handling Time (thao tác tay) + Machine Time (máy chạy).
- Machine Time thường chỉ chiếm khoảng 15% đến 25% tổng chu kỳ; Handling Time chiếm 75-85%.
- Tăng tốc máy từ 3500 lên 4500 vòng/phút trên đường may 20-30cm chỉ giảm chưa đầy 0.5 giây thời gian máy chạy.
- Máy chạy quá nhanh trên đường cong dễ gây skipped stitch, sùi chỉ hoặc lệch đường may.
- Cùng công đoạn may cổ, thợ kỹ năng cao có thể mất 15 giây còn người mới mất 30 giây; chênh lệch nằm ở handling.

**Lưu ý:** Tỷ lệ Machine Time 15–25% và chênh lệch dưới 0,5 giây chỉ đúng với đường may ngắn, SPI và RPM trung bình, không phải hằng số cho mọi công đoạn.

### SAM/SMV là gì và hai cách tính thời gian chuẩn

[09/10/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-09%20SAM%20SMV%20La%20Gi%20Va%20Hai%20Cach%20Tinh%20Thoi%20Gian%20Chuan.md). Bài giảng phần 1 về SAM/SMV, coi đây là công cụ biến thời gian vô hình thành số phút định lượng để tính target, giá thành và cân bằng chuyền. Tác giả trình bày hai cách tính: bấm giờ thợ trung bình rồi cộng allowance, hoặc dùng phần mềm GSD dựa trên chuỗi mã động tác. Ông cũng giải thích vì sao không chọn tốc độ thợ giỏi hay thợ mới làm mốc.

- SAM = Basic Time (thời gian chạy máy thực tế) + Allowance (thời gian bù đắp); ví dụ Basic Time 1.0 phút, Allowance 0.1 phút cho SAM 1.1 phút.
- Cách tính thời gian làm việc: một ngày 8 tiếng có 480 phút; công đoạn 1.1 phút thì 480 / 1.1 ≈ 436 cái túi mỗi người mỗi ngày.
- Bấm giờ thường lấy thợ trung bình làm mốc: thợ giỏi khoảng 30 giây/cái, trung bình 1 phút, thợ mới 3 phút.
- GSD dùng mã động tác như GAT (Get and Place), MAP (Match Part), SEW (Sewing), PUT (Put aside) để tính thời gian.
- SAM dùng để tính target, giá thành (tổng SAM nhân chi phí mỗi phút) và cân bằng chuyền.

**Lưu ý:** Khẳng định GSD cho ra SAM chính xác 100% là quá tuyệt đối; kết quả vẫn phụ thuộc mã thao tác và hệ số người dùng nhập.

### Vì sao phải đo hiệu suất thay vì chỉ đếm sản lượng

[05/10/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-10-05%20Vi%20Sao%20Phai%20Do%20Hieu%20Suat%20Thay%20Vi%20Chi%20Dem%20San%20Luong.md). Bài giải thích công thức hiệu suất và điều nguy hiểm khi chỉ nhìn sản lượng cuối ngày. Nếu chuyền chạy ở hiệu suất 50%, xưởng phải thêm người phụ, tăng ca và tốn năng lượng để vẫn ra đủ hàng, khiến đơn hàng lỗ. Hiệu suất cho biết xưởng đang bán thời gian chuẩn với giá nào, nên cần nằm trong KPI của cả IE, kế hoạch, bảo trì và nhân sự.

- Công thức: Hiệu suất (%) = (Output × SAM) / (Số thợ × Giờ làm) × 100, nghĩa là tổng phút chuẩn chia cho tổng phút thực tế.
- Ví dụ mất tiền: 50 công nhân x 8 tiếng x 60 phút = 24.000 phút lương; nếu ra 1.000 áo jacket với SAM 12 phút/cái thì chỉ tạo 12.000 phút giá trị, tức hiệu suất 50%.
- Sản lượng đạt 1.000 áo ở hiệu suất 50% thường phải bù bằng 8-10 lao động phụ và tăng ca 2 tiếng, trong khi lương tăng ca tính hệ số 1.5.
- Hiệu suất là căn cứ để báo giá, xếp lịch sản xuất, bảo trì máy và sàng lọc tay nghề.
- Số liệu hiệu suất bị vô nghĩa nếu xưởng giấu thợ phụ ngoài chuyền hoặc nâng khống SAM.

### Takt time và cách cân nhịp chuyền may

[30/09/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-09-30%20Takt%20Time%20Va%20Cach%20Can%20Nhip%20Chuyen%20May.md). Bài giải thích takt time là nhịp mà chuyền phải nhả hàng để khớp hạn giao, lấy ví dụ một ca và số lượng áo cụ thể. Tác giả chỉ ra làm nhanh hơn nhịp sẽ chất đống hàng dở dang, còn chậm hơn sẽ tạo nút thắt. Takt time dùng để tổ trưởng san việc giữa các bàn và đi tới cân bằng chuyền dựa trên cycle time.

- Công thức tính: Takt Time = thời gian chạy máy thực tế / số lượng sản phẩm cần giao trong ca.
- Ví dụ: một ca làm thực tế 25.200 giây, khách đặt 630 áo Polo, takt time = 25.200 / 630 = 40 giây/áo.
- Làm nhanh hơn nhịp (20 giây/áo) sinh hàng dở dang WIP; làm chậm hơn (60 giây/áo) tạo bottleneck và trễ giao hàng.
- Cân bằng chuyền san việc từ bàn 60 giây sang bàn 20 giây để đều nhịp 40 giây, dựa trên cycle time.

**Lưu ý:** Công thức ghi 'Số lượng khách mua' là diễn đạt nhầm; phải là số lượng sản phẩm khách yêu cầu trong khoảng thời gian đó.

### Cách Bangladesh đào tạo IE bằng phân tích thao tác

[25/09/2026](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2026-09-25%20Cach%20Bangladesh%20Dao%20Tao%20IE%20Bang%20Phan%20Tich%20Thao%20Tac.md). Bài so sánh việc đào tạo IE trong nước thường dừng ở bấm giờ và tính SMV trên Excel với cách Bangladesh dạy IE gắn chặt vào xưởng. Sinh viên được bóc tách động tác đến từng therblig bằng GSD, tính cả biến thiên tay nghề và sự cố khi cân bằng chuyền, và phải tham gia xử lý lỗi cùng QC, QA. Tác giả cho rằng điểm khác là coi mỗi giây lãng phí dưới chuyền như tiền chảy đi.

- Bangladesh dùng hệ thống GSD để bẻ nhỏ thao tác may thành các động tác như reach, grasp, align, treadle và tính ảnh hưởng đến takt time.
- Khi cân bằng chuyền phải kể tới learning curve theo từng bậc thợ, mức đứt chỉ và thời gian cho phép khi có sự cố.
- Gặp bottleneck, IE tách nhỏ công đoạn (decoupling) hay gộp thao tác nhằm làm pitch time phẳng trở lại.
- Cơ chế phối hợp gồm QC chặn hàng lỗi, QA lập CAP, IE mổ xẻ nguyên nhân gốc từ cữ gá hay thao tác tay.

**Lưu ý:** Kết luận rằng đào tạo IE trong nước chỉ nộp báo cáo còn Bangladesh bài bản hơn là nhận định chủ quan, không có dữ liệu so sánh.

## Bài từ 2015 đến 2025

Các bài này ngắn hơn. Lương, công cụ và quy định trong bài là của năm viết.

- **Hiệu suất 85-90% nhờ tăng ca và báo cáo đẹp** ([17/11/2024](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2024-11-17%20Hieu%20Suat%2085%2090%20Nho%20Tang%20Ca%20Va%20Bao%20Cao%20Dep.md)). Tác giả kể ngày xưa làm với một nữ sếp người Việt ở TAV mới thấy để đẩy hiệu suất lên một chút khó thế nào. Sau này làm cho những người nước ngoài, hiệu suất toàn 85-90% nhưng tăng ca rất nhiều, FPY cũng vậy mà vẫn tái chế liên tục. Ông mỉa mai rằng báo cáo đẹp thì dễ thật, việc gì khó cứ dùng OT, vượt 60 tiếng OT lại xin thêm.
  - Đưa hiệu suất lên từng chút ở TAV là rất khó.
  - Nhiều nơi báo hiệu suất 85-90% nhưng phải tăng ca nhiều và vẫn tái chế liên tục.
  - Báo cáo số đẹp không phản ánh hết thực tế chất lượng.
  - Tác giả nhắc mốc vượt 60 tiếng tăng ca.
- **Sinh viên mới ra trường muốn làm IE hoặc Production cần gì** ([17/10/2024](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2024-10-17%20Sinh%20Vien%20Moi%20Ra%20Truong%20Muon%20Lam%20IE%20Hoac%20Production%20Can%20Gi.md)). Tác giả khuyên sinh viên mới tốt nghiệp công nghệ may muốn xin việc IE hoặc Production, nếu chưa có kinh nghiệm thực tế thì ít nhất phải đủ kiến thức giải các bài toán mô phỏng. Càng tự xử lý được nhiều case khó và case phổ biến thì phỏng vấn càng tự tin. IE là công việc cần tính toán và tư duy; ai không chơi được với con số và logic thì không thuộc về công việc này.
  - Không có kinh nghiệm thực tế thì cần đủ kiến thức giải bài toán mô phỏng.
  - Luyện các case khó và phổ biến giúp tự tin khi phỏng vấn.
  - IE cần khả năng tính toán và tư duy logic.
- **Effiency và Productivity khác nhau thế nào** ([14/10/2024](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2024-10-14%20Effiency%20Va%20Productivity%20Khac%20Nhau%20The%20Nao.md)). Tác giả chê những người làm trong công ty may cả chục năm mà ngày nào cũng nói hiệu suất với năng suất, nhưng khi hỏi khác nhau chỗ nào và tính ra sao thì im lặng. Ông nhấn mạnh phải hiểu cốt lõi, gốc rễ và những thứ siêu căn bản trước, rồi mới thấm được phần nâng cao. Đừng tô vẽ cho ra vẻ chuyên nghiệp để người có trí cười cho.
  - Nhiều người làm lâu năm vẫn không phân biệt được hiệu suất và năng suất.
  - Cần hiểu rõ định nghĩa và cách tính ở mức căn bản trước khi bàn tới nâng cao.
  - Không nên dùng thuật ngữ cho sang miệng mà không hiểu bản chất.
- **Cân bằng chuyền trên giấy và cân bằng chuyền thật khác nhau thế nào** ([29/04/2023](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2023-04-29%20Can%20Bang%20Chuyen%20Tren%20Giay%20Va%20Can%20Bang%20Chuyen%20That%20Khac%20Nhau%20The%20Nao.md)). Tác giả nhớ đồ án tốt nghiệp làm cân bằng chuyền rất dễ: thấy công đoạn nào nhiều giây thì chia nhỏ, ghép sang chỗ khác, thêm máy cho trung bình xêm xêm nhau, còn các yếu tố khác không cần biết, vậy mà vẫn điểm cao. Ra trường đi làm IE, học GSD, Standard Work rồi nhìn cái layout thực tế mới thấy bối rối. Ông tự hỏi cái bằng tốt nghiệp nghĩa là gì khi kiến thức dùng để giải bài toán giấy không áp dụng được ngoài xưởng.
  - Trong đồ án, cân bằng chuyền chỉ cần chia nhỏ công đoạn nhiều giây và ghép lại cho trung bình bằng nhau.
  - Cách làm trên bỏ qua máy móc, layout và các ràng buộc thực tế khác.
  - Ra đi làm cần GSD, Standard Work và nhìn Layout thực tế mới làm được Line Balance.
  - Kiến thức trên giảng đường có thể lệch xa thực tế xưởng.
- **Đồ án cân bằng chuyền làm cho có** ([08/09/2022](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2022-09-08%20Do%20An%20Can%20Bang%20Chuyen%20Lam%20Cho%20Co.md)). Tác giả kể thời sinh viên làm đồ án tốt nghiệp về áo jacket, đến phần cân bằng chuyền thì không hiểu gì. Ông gộp hết các công đoạn vào cho con số đẹp, không quan tâm máy móc hay layout, thậm chí thêm bớt giây cho hợp ý. Vậy mà vẫn tốt nghiệp, nhưng sau này đi làm mới thấy làm như đồ án giấy thì chẳng đi đến đâu.
  - Cân bằng chuyền trong đồ án chỉ gộp công đoạn cho số đẹp và gọn.
  - Có thể thêm bớt giây công đoạn cho vừa ý, bỏ qua máy móc và layout.
  - Cách làm trên giấy không áp dụng được vào sản xuất thực tế.
- **Overlock và chuyện tiết kiệm mã thao tác AM2P** ([19/03/2022](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2022-03-19%20Overlock%20Va%20Chuyen%20Tiet%20Kiem%20Ma%20Thao%20Tac%20AM2P.md)). Tác giả lấy công đoạn vắt sổ làm ví dụ cho thấy IE có thể đột phá bằng cách quan sát cách công nhân giỏi làm. Trong GSD, mỗi đường vắt sổ thường tốn một mã AM2P với thời gian tương đối cao để dừng lại và chắp hai lớp vải cho bằng nhau. Nhưng công nhân tay nghề cao chỉ dùng một mã AM2P ở đầu rồi chạy hết tốc cho tới hết bán thành phẩm. Một sản phẩm tiết kiệm một mã không đáng kể, nhưng với hàng triệu sản phẩm và đường may dài như sườn áo sơ mi hay quần tây thì rất đáng bàn.
  - Overlock là công đoạn vắt sổ mà IE thường theo dõi để đánh giá.
  - Trong GSD, mỗi đường vắt sổ thường dùng một mã AM2P với thời gian cao để dừng và chắp hai lớp vải bằng nhau.
  - Công nhân giỏi chỉ dùng một mã AM2P ở đầu rồi chạy hết tốc tới hết bán thành phẩm.
  - Tiết kiệm một mã trên mỗi sản phẩm nhân lên hàng triệu sản phẩm, đặc biệt ở đường may dài, là con số đáng kể.
- **Thi tay nghề theo cách của Lean và TPS** ([23/12/2021](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2021-12-23%20Thi%20Tay%20Nghe%20Theo%20Cach%20Cua%20Lean%20Va%20TPS.md)). Tác giả so sánh hội thi tay nghề thông thường với cách làm ở công ty có Lean hoặc TPS. Cách thường chỉ đo ai đạt nhiều sản phẩm nhất theo SMV nên công nhân thâm niên hay thắng. Cách chuẩn hoá gồm ba bước: chuẩn hoá thao tác cho mọi công đoạn, luyện tập để đạt SMV, rồi thi chính thức. Cách này giúp tạo ra công nhân giỏi hơn chuẩn, đo lại thời gian chuẩn và đảm bảo công bằng.
  - Thi thường đo số sản phẩm hoặc Efficiency trong thời gian nhất định, dựa vào SMV theo GSD.
  - Công ty có Lean hoặc TPS làm ba bước: Standardized Work, Training/Practicing, Competition.
  - Bước 1 đảm bảo mọi công nhân có thao tác như nhau.
  - Bước 2 luyện tập để đạt được SMV.
  - Mục đích gồm tìm công nhân Efficient để làm Motion Study vượt SMV và chốt lại thời gian chuẩn mới.
  - Cách làm này đảm bảo công bằng cho cả công nhân mới và cũ.
- **MG2S trong GSD: Match and Get 2 parts separately** ([19/09/2021](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2021-09-19%20MG2S%20Trong%20GSD%20Match%20And%20Get%202%20Parts%20Separately.md)). Tác giả giới thiệu MG2S, viết tắt của Match and Get 2 parts separately. Từ hai mã Get và Put, GSD đã triển khai thành hàng trăm động từ với nhiều ý nghĩa khác nhau. Ông khuyên cả người không làm IE cũng nên tìm hiểu GSD vì nó mở ra nhiều phạm trù kiến thức ngành may mà ít người biết tới.
  - MG2S là Match and Get 2 parts separately.
  - Từ hai mã Get và Put, GSD triển khai thành hàng trăm động từ.
  - Người không làm IE cũng nên tìm hiểu GSD để mở rộng kiến thức ngành may.
- **Tăng tử, giảm mẫu và nỗi ám ảnh con số của IE** ([08/08/2021](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2021-08-08%20Tang%20Tu%20Giam%20Mau%20Va%20Noi%20Am%20Anh%20Con%20So%20Cua%20IE.md)). Tác giả đăng một công thức quen thuộc khiến dân Production và IE mất ăn mất ngủ, với ý tăng tử số và giảm mẫu số thì kết quả mới lớn. Ông đùa rằng đó là kiến thức phân số lớp bốn mà mấy chục năm sau mới dùng thật. Công việc của IE quanh năm suốt tháng cũng chỉ xoay quanh những con số như vậy, nhưng ý ông muốn nói là làm nghiên cứu dự án chứ không phải ngồi làm phép chia có dư.
  - Muốn kết quả lớn hơn thì tăng tử số và giảm mẫu số.
  - Dân Production và IE phải theo dõi những con số kiểu phân số mỗi ngày.
  - Làm IE không chỉ là tính toán mà còn là nghiên cứu dự án.
- **Công cụ chỉ là công cụ, đừng quên cái đầu** ([05/08/2021](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2021-08-05%20Cong%20Cu%20Chi%20La%20Cong%20Cu%20Dung%20Quen%20Cai%20Dau.md)). Tác giả kể đã nói với nhiều thực tập sinh và nhân viên rằng công cụ chỉ là công cụ, nhưng họ vẫn tin công cụ làm được mọi thứ. Có người xin làm IE mà vẽ sơ đồ rải chuyền cả ngày, chỉnh sửa lên xuống mà không ra kết quả. Ông yêu cầu chỉ cần một tờ A4 trình bày ý tưởng, cách làm, các con số tính toán và tính khả thi. IE phải bám chuyền, không ngồi phòng mát phán bừa, và phải tư duy tinh gọn.
  - Công cụ chỉ hỗ trợ, không thay được suy nghĩ của người làm.
  - Một tờ A4 đủ trình bày ý tưởng, cách làm, con số và phương án khả thi.
  - IE phải bám chuyền, không ngồi phòng lạnh mà phán.
  - Tư duy tinh gọn quan trọng hơn hình thức công cụ.
- **IE là công việc sáng tạo, không phải khuôn mẫu** ([04/08/2021](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2021-08-04%20IE%20La%20Cong%20Viec%20Sang%20Tao%20Khong%20Phai%20Khuon%20Mau.md)). Tác giả cho rằng IE thực chất là công việc sáng tạo, nếu bị ép theo khuôn mẫu sẵn có thì khó phát triển. IE là công cụ để xây dựng bộ tiêu chuẩn riêng cho từng mô hình; riêng Line Balancing, một IE chuyên nghiệp phải tính tới từng động tác và tiết kiệm đến từng giây. Người làm IE tính tổng thể chuyền, đơn hàng và nhà máy; nó gồm multi-skill, SMV, performance rating, JIT, workflow, chất lượng và mọi thứ hằng ngày trên chuyền. Nếu cho rằng một hai giây không đáng kể thì IE không phù hợp.
  - IE là công việc sáng tạo, khó phát triển nếu bị ép theo khuôn mẫu.
  - Line Balancing tính tới từng motion và tiết kiệm tới từng giây.
  - IE nhìn tổng thể chuyền, đơn hàng và cả nhà máy.
  - IE liên quan Multi-skills, SMV, Performance Rating, JIT, Workflow và chất lượng.
  - Coi thường một hai giây tiết kiệm thì không phù hợp làm IE.
- **IE mang lại tư duy logic và hệ thống rất rộng** ([14/04/2021](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2021-04-14%20IE%20Mang%20Lai%20Tu%20Duy%20Logic%20Va%20He%20Thong%20Rat%20Rong.md)). Tác giả kể hồi làm IE nhiều người không hiểu IE làm gì, nhưng công việc này mang lại cho ông tư duy logic và hệ thống khó nghề nào có được. IE rất rộng và gần như không có điểm kết: biết Lean sẽ cần 6 Sigma, TQM, Kaizen, Cost Saving. Ông chúc mừng người bắt đầu bằng IE và nhắc phải đi đúng đường, nếu không thì tới tuổi 40 sẽ không ra sao.
  - IE mang lại tư duy logic và tư duy hệ thống.
  - Kiến thức IE rất rộng: Lean, 6 Sigma, TQM, Kaizen, Cost Saving.
  - Học IE cần đi đúng đường để không lỡ tới tuổi 40.
- **Line balancing không đơn giản là một bài toán trên trường** ([18/12/2020](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2020-12-18%20Line%20Balancing%20Khong%20Don%20Gian%20La%20Mot%20Bai%20Toan%20Tren%20Truong.md)). Tác giả nói môn Thiết kế chuyền ở trường không đủ dùng nếu muốn cân bằng chuyền thật sự. Trước hết phải bỏ cách gọi cũ bằng tiếng Việt và làm quen với thuật ngữ tiếng Anh về WIP, takt time, SMV, performance rating, machine time, downtime, allowances và nhiều thứ khác. Cân bằng chuyền còn cần công thức tính hiệu suất, bố trí máy, layout, điều chuyển công đoạn theo ma trận kỹ năng và đào tạo công nhân đa kỹ năng; nhân viên IE phải bám chuyền liên tục.
  - Cần quen với các thuật ngữ tiếng Anh như Takt Time, Pitch Time, WIP, Efficiency, Motion Study, Machine Time, SMV, Basic time, Performance Rating, Working hours, Bottle Neck và Target.
  - Cần nắm thêm Machine Type, Operations, Downtime, SPI và Allowances.
  - Phải tính được Efficiency, SMV và các công thức liên quan.
  - Cần hiểu Layout Loading, Layout và Machine arrangement.
  - Điều chuyển công đoạn hợp lý dựa trên Matrix skills để đào tạo Multi-skill operators.
  - Nhân viên IE phải bám chuyền, không thể ngồi xa mà làm cân bằng chuyền.
- **IE không chỉ là bấm giờ và xếp chuyền** ([20/04/2019](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2019-04-20%20IE%20Khong%20Chi%20La%20Bam%20Gio%20Va%20Xep%20Chuyen.md)). Tác giả phản bác cách hiểu IE chỉ quanh quẩn bấm thời gian công đoạn và sắp xếp chuyền. Theo ông, IE làm mọi thứ gọn gàng hơn, tiết kiệm đô la và nâng hiệu suất, là trái tim vận hành của sản xuất. Nhân viên IE được đào tạo Lean tools, 6 Sigma, TQM, cost saving, công cụ phân tích và thống kê, cùng Performance Rating và Time Study, một phần của GSD. Trong tương lai IE là bộ phận nghiên cứu và mang lại tiền tiết kiệm cho công ty.
  - IE làm mọi thứ gọn gàng hơn, tiết kiệm chi phí và nâng cao hiệu suất.
  - IE được xem là trái tim của vận hành sản xuất.
  - Nhân viên IE được đào tạo Lean tools, 6 Sigma, TQM và Cost saving.
  - IE được đào tạo các công cụ phân tích và công cụ thống kê.
  - Performance Rating và Time Study là một phần của GSD.
  - IE tương lai là bộ phận nghiên cứu và mang lại tiền tiết kiệm cho công ty.
- **GSD: mọi thao tác may gói trong hai mã Get và Put** ([27/03/2019](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2019-03-27%20GSD%20Moi%20Thao%20Tac%20May%20Goi%20Trong%20Hai%20Ma%20Get%20Va%20Put.md)). Tác giả nói vui rằng người phương Tây giỏi hệ thống hoá, khi mọi độ phức tạp của động tác trong ngành may được gói lại trong hai mã G và P là Get và Put. Ông cho rằng mọi thao tác đều có thể mã hoá và ứng dụng linh hoạt cho từng tiểu tác. Muốn thành dân IE thực thụ thì ngoài Lean phải cực giỏi GSD mới hỗ trợ được sản xuất đạt 100% hiệu suất.
  - GSD viết tắt của General Sewing Data.
  - Các động tác trong ngành may có thể quy về hai mã chính G và P: Get và Put.
  - Thao tác có thể được mã hoá và áp dụng linh hoạt theo từng tiểu tác.
  - Dân IE muốn hỗ trợ sản xuất đạt hiệu suất cao cần giỏi GSD bên cạnh Lean.
- **Muốn giỏi IE thì cần học những gì** ([19/03/2019](/Life/Garment%20Industry/Hung%20Can%20Posts/Industrial%20Engineering/2019-03-19%20Muon%20Gioi%20IE%20Thi%20Can%20Hoc%20Nhung%20Gi.md)). Tác giả phân biệt IE với phòng kỹ thuật và cảnh báo đừng mơ làm specialist nếu chưa hiểu IE. Để master ngành này cần nắm các công cụ tinh gọn, GSD, standard work, SMED, bấm thời gian và đánh giá hiệu suất, cải tiến quy trình; kèm theo đó là quan sát, đàm phán, thuyết trình và giải quyết vấn đề. Ông nói ở Việt Nam chưa trường nào dạy đủ những món này, và một IE manager thường mất khoảng 10 năm trau dồi, đẹp nhất ở tuổi 32-35 với lương khoảng 2,5 đến 3 nghìn đô hoặc hơn.
  - IE khác phòng kỹ thuật về bản chất công việc và mức lương.
  - Kiến thức nền: Lean tools, GSD, Standard Work, SMED, Time Study & Performance Rating, Process Improvement.
  - Kỹ năng đi kèm: quan sát, đàm phán, thuyết trình, giải quyết vấn đề.
  - IE manager thường mất khoảng 10 năm trau dồi, đẹp nhất ở tuổi 32-35.
  - Mức lương IE manager tác giả nêu khoảng 2,5k đến 3k USD hoặc hơn.

---
area: technology
domain: interview
type: guide
title: VNPAY Cloud Backend Golang Interview
description: "Bộ câu hỏi và câu trả lời dự đoán cho vị trí Backend Golang tại VNPAY Cloud: kinh nghiệm Viclass/Troodonlabs, dự án Go cá nhân, Go concurrency, API dữ liệu, broker, Linux/Docker, CDN/WAF, bốn bài system design và câu hỏi cho team."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - inbox
  - technology
  - interview
  - golang
  - backend
  - cloud
  - vnpay
---

# VNPAY Cloud Backend Golang Interview

Ghi chú từ tài liệu **“Phỏng vấn VNPAY Cloud · Backend (Golang)”**: bộ dự đoán câu hỏi từ JD và CV cá nhân, kèm cách trả lời theo hướng vấn đề → ví dụ → cách xử lý → giới hạn, và các chỗ cần tự xác nhận từ ký ức thật. Tài liệu tham khảo [Note8](https://note8.vn/phong-van-dn/cong-ty-cp-giai-phap-thanh-toan-viet-nam-vnpay-1512) (ứng viên Java nhận offer tháng 4/2026 kể về vai trò, công nghệ, connection pool, concurrency, design pattern), một ứng viên Web fresher tháng 11/2022 (microservices, network, thuật toán) và [chủ đề Voz](https://voz.vn/t/review-phong-van-cac-cong-ty-cntt.206897/) (ứng viên Java tháng 8/2020 gặp hai technical lead, bị hỏi lý do dùng Kafka và báo cáo realtime ít truy vấn). Chưa có tường thuật riêng cho Go hay Cloud. Nhiều người kể không nhận được phản hồi nên nên xin mốc hẹn trước khi kết thúc. Liên quan: [Ôn phỏng vấn Backend Golang và Cloud](/Technology/Career/Practices/Backend Golang And Cloud Interview).

## Trang ôn nhanh

Nguyên tắc: kể rõ phần mình làm, giải thích một quyết định và chỉ ra cách kiểm tra khi hệ thống lỗi. Dùng dự án cá nhân để đi sâu vào code.

### Giới thiệu 60 giây

> Em là Ngô Quang Sang, tốt nghiệp An toàn thông tin tại Học viện Kỹ thuật Mật mã. Ở Troodonlabs, em làm backend đơn hàng và vận đơn với Go, Gin, GORM và PostgreSQL trong nhóm hai người. Từ tháng 2/2024, em làm Software Engineer tại Viclass trên nền tảng lớp học trực tuyến dùng gRPC và WebRTC. Em phụ trách những tính năng như short URL, diagram editor và tham gia triển khai ứng dụng.
>
> Em thích tự động hoá việc lặp lại, như tạo DNS record cho API cá nhân trên Cloudflare. Hai ví dụ Go em có thể trình bày là worker pool chấm bài và lỗi hai goroutine tranh nhau đọc ICE candidate. Em muốn đi sâu hơn vào backend hạ tầng, đặc biệt là cách đưa một thay đổi cấu hình đến nhiều điểm biên và biết được điểm nào đã áp dụng đúng.

Lý do ứng tuyển và thời gian trực tiếp viết Go cần tự xác nhận, không đọc thuộc máy móc.

### 10 câu nên tập nói trước

1. Trong các dự án, phần nào chính em làm bằng Go? AI làm phần nào?
2. Worker pool giới hạn concurrency thế nào? Khi shutdown, job đang chạy ra sao?
3. Vì sao hai goroutine dùng channel vẫn làm mất ICE candidate? `-race` có bắt được không?
4. Vì sao bỏ Kafka? Nếu consumer chết trước ACK thì ai xử lý tiếp?
5. GN Money tránh ghi hai giao dịch khi cùng một email đến hai lần thế nào?
6. API chậm vì hết connection hay vì SQL? Chọn index và đọc query plan ra sao?
7. Em benchmark Go thế nào? Muốn tìm bottleneck thực tế thì dùng pprof ra sao?
8. Từ lúc gõ domain đến cache hit có những bước nào? Làm sao tránh trả nhầm dữ liệu?
9. Đẩy WAF rule đến nhiều POP thế nào nếu một số node mất mạng hoặc nhận sai thứ tự?
10. Làm sao hiển thị 5xx và p95 gần realtime mà không quét lại toàn bộ log?

### Nếu chỉ còn một buổi tối

- **90 phút đầu:** nói thử câu 1–7. Vẽ vòng đời một job, một email và một DB connection. Đánh dấu chỗ cần nhớ lại trước khi kể.
- **60 phút tiếp:** đi theo một request từ DNS → TLS → WAF → cache → origin. Vẽ hai bài thiết kế ở câu 9–10, tự thêm một lỗi vào mỗi bài.
- **30 phút cuối:** chạy bài pprof, tập trả lời phần chưa dùng, chốt ngày có thể nhận việc và ba câu hỏi dành cho team.

## A. Kinh nghiệm và phạm vi trách nhiệm

Tài liệu ghi các mốc `git show <SHA>` trong repo cá nhân `gnasdev/infra` để đọc lại code; đó là snapshot, có thể khác bản đang chạy. Kinh nghiệm công ty và học vấn chỉ đối chiếu được với CV, không có source nội bộ hay hồ sơ thành tích.

### A1. Kinh nghiệm Go và vì sao chọn Cloud?

- Troodonlabs từ tháng 3/2022 đến tháng 8/2023 qua nhiều dự án; dự án dùng Go có thể chỉ rõ là backend đơn hàng.
- Viclass từ tháng 2/2024: công việc trải từ tính năng lớp học đến triển khai; cần tách thời gian làm phần mềm khỏi thời gian trực tiếp viết Go.
- Từ 2024 phát triển gnas.dev, hiện có các API dùng Workers; tự động hoá tạo DNS record cho host mới và đồng bộ cấu hình giữa nhiều công cụ bằng Synca.
- Kinh nghiệm edge hiện ở phía sử dụng dịch vụ như DNS, TLS, cache; muốn hiểu sâu phần quản lý và phân phối cấu hình phía nhà cung cấp.
- **Cần tự xác nhận:** số tháng trực tiếp dùng Go, khoảng chuyển việc, lý do đổi việc, mức đáp ứng yêu cầu hai năm.

### A2. Viclass dùng gRPC và WebRTC ra sao?

- Phát triển tính năng lớp học trực tuyến, gồm chia sẻ màn hình và thiết lập media. Nền tảng có microservice giao tiếp qua gRPC và dùng WebRTC để đồng bộ thao tác trong lớp hai chiều.
- Khi debug tách hai việc: người dùng vào lớp được nhưng không chia sẻ được màn hình → kiểm tra quyền capture, trạng thái track và kết nối peer trước; nếu thao tác lấy thông tin lớp đã lỗi → xem request, deadline và mã lỗi ở lớp API.
- Có thể dùng ví dụ NS Live Cam cá nhân để giải thích signaling ở mức code.
- **Cần tự xác nhận:** RPC/ngôn ngữ và phần client/server trực tiếp làm. Không tiết lộ endpoint, sơ đồ nội bộ, dữ liệu lớp học hay sự cố khách hàng.

### A3. “Core contributor” nghĩa là gì? Short URL và diagram editor?

- Short URL cần đường dẫn ngắn cùng mã QR để chia sẻ; diagram editor cần nối phần tử, chọn nhiều đối tượng rồi di chuyển/thay đổi kích thước.
- Phụ trách độc lập hai tính năng trong sản phẩm chung. Thiết kế lại short URL sẽ đặt unique constraint trên mã và thử mã mới khi xung đột. Với editor sẽ kiểm thử thao tác kéo khi con trỏ đi qua phần tử lồng nhau — phân biệt tính đúng của dữ liệu và hành vi người dùng.
- **Cần tự xác nhận:** ranh giới phần tự làm và editor dùng chung, thuật toán sinh mã thực tế, một lần review/phối hợp cụ thể với Frontend.

### A4. Ansible role nào? Rollback có hoàn tác được mọi thứ?

- Duy trì các role phục vụ build, deploy, rollback và monitoring. Idempotency nghĩa là chạy lại đưa máy về cùng trạng thái mong muốn: file cấu hình đã đúng thì không ghi lại/restart.
- Phân biệt task khai báo trạng thái với lệnh shell có side effect. Bản mới lỗi: kiểm tra bản cũ còn đọc được schema hiện tại không trước khi quay lại image trước.
- Thay đổi phá vỡ tương thích: thêm schema mới, chuyển ứng dụng rồi mới dọn schema cũ (expand-contract).
- **Cần tự xác nhận:** một role thực sự sửa, cách rollback và lý do chọn công cụ.

### A5. GitLab CI và Docker ở dev, staging, production?

- Phân biệt pipeline điều phối các bước, image đóng gói ứng dụng, cấu hình từng môi trường quyết định ứng dụng kết nối đi đâu.
- 502 sau deploy: kiểm tra phiên bản image, tiến trình có sống và listen đúng cổng không, rồi DNS và upstream từ proxy; so với bản gần nhất hoạt động tốt và theo dõi 5xx sau khôi phục. Có thể minh hoạ bằng lỗi nginx phân giải tên ở gateway cá nhân.
- **Cần tự xác nhận:** quyền phê duyệt, cách promote image, trực production và phân việc với DevOps.

### A6. Troodonlabs tạo đơn hàng và vận đơn với Gin/GORM/PostgreSQL?

- Gin xử lý HTTP, GORM truy cập PostgreSQL. Phân biệt đơn trong hệ thống với yêu cầu gửi sang hãng vận chuyển.
- Chống bấm hai lần: idempotency key theo khách hàng, unique constraint, kiểm tra nội dung khi key dùng lại. Ghi đơn, chi tiết và yêu cầu gửi đi trong một transaction ngắn; sau commit worker mới gọi hãng để không giữ connection trong lúc chờ mạng; cần cơ chế khôi phục nếu worker dừng.
- **Cần tự xác nhận:** schema, transaction, outbox, lý do chọn Go và phần API đã viết.

### A7. Tích hợp hãng vận chuyển khi API timeout?

- Hãng đã tạo vận đơn nhưng phản hồi timeout → kết quả chưa rõ. Giữ mã tham chiếu, tra cứu trạng thái phía hãng hoặc dùng cùng idempotency key nếu hãng hỗ trợ; nếu cả hai đều thiếu thì chuyển sang đối soát trước khi gửi lại.
- Thêm hãng mới: Adapter chuyển định dạng và mã lỗi về contract chung, chọn implementation theo hãng; test riêng timeout, từ chối dữ liệu và callback lặp.
- **Cần tự xác nhận:** hãng nào, phần việc từng người, pattern và chính sách retry thực tế.

### A8. Tối ưu SQL xếp ca?

- Dự án khác với đơn hàng, không có số đo gốc. Ví dụ lịch một nhân viên trong tuần: kiểm tra số query mỗi request để loại N+1, xem số hàng đọc so với số hàng trả về.
- Điều kiện bằng trên nhân viên và khoảng thời gian bắt đầu → thử index ghép theo thứ tự đó. Nếu phải tìm cả ca bắt đầu từ tuần trước nhưng kéo sang tuần này → sửa điều kiện giao khoảng trước. So plan, thời gian và chi phí ghi trên cùng dữ liệu.
- **Cần tự xác nhận:** DB engine, vấn đề thực sự, thay đổi đã làm và số đo. Đừng gán PostgreSQL của đơn hàng sang xếp ca.

### A9. Viethas làm Front-end có liên quan gì backend?

- Từ tháng 3 đến tháng 9/2020 làm Front-end cho ERP nhà hàng: đặt món, đặt bàn, quản lý kho.
- Danh sách bàn còn trống có thể đã cũ ngay khi khách bấm xác nhận; nếu thiết kế API sẽ để server kiểm tra và giữ chỗ nguyên tử, trả lỗi xung đột để client tải lại. Với tồn kho, yêu cầu kết quả xác nhận từ server trước khi coi thao tác đã hoàn tất.
- **Cần tự xác nhận:** cách hệ thống thực sự xử lý xung đột.

## B. Dự án cá nhân và kỹ năng

### B1. Tạo DNS record tự động, TLS kết thúc ở đâu?

- API gnas.dev: script kiểm tra hostname có phân giải được không; nếu chưa, tìm zone, lấy target từ record mẫu rồi tạo CNAME qua Cloudflare API với proxy bật.
- Client → DNS edge → TLS thiết lập ở edge → Worker route xử lý request. Zone ghi TLS tối thiểu 1.2 phía client; Full (strict) yêu cầu xác minh chứng chỉ khi Cloudflare kết nối tới HTTPS origin; API chạy trực tiếp trên Worker không cần chặng origin riêng.
- Điểm yếu script: resolve thành công thì bỏ qua, nên record sai nhưng vẫn phân giải được có thể lọt qua.
- **Cần tự xác nhận:** trạng thái zone, thao tác TLS cá nhân, lý do chọn cấu hình; chưa có bằng chứng tự cấp/gia hạn cert cho khách hàng.

### B2. GN Shop cache chính xác request nào?

- GET vào nhóm public route (ví dụ danh sách sản phẩm): có header Authorization → đi thẳng tới handler; không có → Worker tra Cache API theo URL gồm query. Riêng settings công khai thêm trạng thái các flag vào key.
- Miss → chỉ response 200 mới được đặt public, max-age 60 giây và ghi bản clone vào cache ở background.
- Request không có Authorization vẫn có thể mang cookie → chỉ áp dụng cho nội dung thực sự dùng chung. Nếu giá cần đổi ngay: thêm purge hoặc version cho key, đo độ trễ cập nhật.
- Mẫu 10 cặp GET khi chuẩn bị CV có HIT ở lượt lặp nhưng TTFB không cải thiện ổn định; không suy ra hit ratio/latency production. Cache API lưu cục bộ tại data center.
- **Cần tự xác nhận:** lý do chọn 60 giây.

### B3. Dashboard Prometheus/Grafana tính 5xx và p95?

- 5xx: tổng tốc độ tăng counter cho status 5xx chia tổng tốc độ request trong cùng cửa sổ.
- p95: ngưỡng mà khoảng 95% request có thời gian xử lý bằng hoặc thấp hơn. Với classic histogram: tính rate từng bucket, cộng theo ngưỡng `le` và service rồi mới lấy quantile; giá trị phụ thuộc độ rộng bucket.
- Không lấy trung bình các p95; không gắn ID từng request làm label. Dashboard cũ dùng `clamp_min` cho mẫu số nên cẩn thận khi ít request.
- p95 tăng mà CPU thấp: xem lưu lượng, route bị ảnh hưởng, request đang xử lý, thời gian đợi DB/upstream; pool đầy hoặc lock có thể xảy ra khi CPU vẫn thấp.

```promql
histogram_quantile(0.95,
  sum by (le, job) (rate(gn_shop_http_request_duration_seconds_bucket[5m]))
)
```

- **Cần tự xác nhận:** tần suất xem, ngưỡng alert và một lần xử lý sự cố cụ thể.

### B4. Vì sao GN Shop chuyển Kafka sang Redis Streams? Mất gì?

- Hai luồng nền: email và order event. Bản Go trước dùng Kafka, producer chờ replica trong ISR xác nhận, consumer dùng group. Đổi sang Redis Streams để giảm thành phần cho môi trường một máy — Shop vốn đã dùng Redis.
- Đổi lại phải tự lo dung lượng stream, retention, persistence, khả năng khôi phục trên Redis. Stream vẫn đọc lại được dữ liệu còn giữ. Khi cần log dài hạn, chia partition cho nhiều consumer và replication nhiều máy thì cân nhắc lại Kafka. Không có số RAM tiết kiệm riêng.
- Reclaim: `XADD` → `XREADGROUP >` → handler → `XACK`. Handler lỗi hoặc worker chết → entry còn trong Pending Entries List; trước lần đọc mới gọi `XAUTOCLAIM` với idle tối thiểu 60 giây, tối đa 16 entry/lượt. Job lâu hơn ngưỡng hoặc gửi email xong rồi chết trước ACK đều có thể tạo bản lặp → cần key nghiệp vụ và chống trùng bên gửi.
- Lỗi cần biết: adapter ACK khi thiếu trường payload/sai kiểu; handler lỗi liên tục cần giới hạn retry + DLQ; vòng quét dừng khi trang rỗng dù cursor chưa hết nên có thể bỏ đói entry phía sau (nên theo cursor đến `0-0` với ngân sách quét).
- Adapter Kafka cũ có thể đi qua một record lỗi rồi commit offset cao hơn cùng partition — cần retry hoặc chuyển lỗi sang nơi lưu bền trước khi tiến offset; `RequireAll` không tự tạo thêm replica trên một máy. Hiện Shop dùng Cloudflare Queues.
- **Cần tự xác nhận:** lý do chọn Kafka ban đầu và ngưỡng reclaim.

### B5. Worker pool Go của GN Engreel giới hạn concurrency và dừng thế nào?

- Học viên yêu cầu chấm → bài vào trạng thái queued trong DB; channel chỉ báo có việc. Start dùng `sync.Once` tạo N goroutine; mỗi vòng claim và xử lý một bài đồng bộ nên tối đa N lượt chấm/pool.
- MongoDB `FindOneAndUpdate` chọn và đổi trạng thái cùng lúc. Channel đầy có thể bỏ qua thông báo nhưng bài vẫn còn trong DB. Không có việc thì worker chờ tín hiệu hoặc timer 2 giây. Hủy context cha → vòng chờ thức dậy và vòng lặp dừng; bài đã claim có context riêng nên có thể tiếp tục.
- Shutdown: `WithoutCancel` tách cancellation/deadline cha, worker đặt timeout 2 phút; speaking có context riêng grade 90 giây và save 10 giây. Đây là timeout hợp tác, không bảo đảm dừng cứng. Worker không có hàm join; muốn drain: ngừng nhận job → đợi WaitGroup có hạn → cho phép claim lại job quá hạn. Store cho claim lại bài grading quá 3 phút. Nhiều replica có nhiều pool.
- **Cần tự xác nhận:** lý do chọn N và các timeout. Lưu ý test `TestSpeakingWorkerFailureReleasesQuota` kiểm tra lỗi grader hoàn quota; lỗi đọc prompt hoặc panic không đi cùng đường hoàn quota.

### B6. Vì sao hai goroutine dùng channel vẫn mất ICE candidate ở NS Live Cam?

- Mỗi ICE candidate là một đường kết nối trình duyệt có thể thử. Trước đây goroutine 1 đọc channel để chuyển candidate qua WebSocket; goroutine 2 cũng đọc chính channel đó chỉ để biết khi nào kết thúc. Nếu goroutine 2 lấy được candidate, trình duyệt mất lựa chọn đó. Channel giao mỗi giá trị cho một receiver.
- Bản sửa: một forwarder duy nhất đọc, gửi candidate và gửi `ice_complete` khi gặp nil; đóng `forwarderDone` để handler biết có thể kết thúc. Đây là lỗi logic nên race detector có thể không báo gì dù hành vi sai.
- Còn rủi ro: callback vẫn gửi non-blocking vào buffer 16, đầy thì có thể rơi cả nil. Đề xuất test với receiver chậm, kiểm đếm candidate và deadline kết thúc. Không khẳng định đã hết mọi mất gói hay tỷ lệ mất cụ thể.

### B7. Bốn lượt đọc D1 thành một batch có giảm 75% latency?

- Mở IELTS Writing cần danh sách đề, thống kê theo loại bài, lịch sử gần đây và mức sử dụng. Trước đây sau auth, handler lần lượt gọi D1 4 phần. Bản mới chuẩn bị 3 statement, helper thêm phần usage rồi gọi `db.batch` một lần. D1 vẫn chạy 4 statement tuần tự trong một transaction; ứng dụng nhận kết quả theo thứ tự và ghép lại.
- Điều khẳng định được: giảm số lượt gọi binding. Muốn nói về tốc độ: đo p50, p95, CPU và số hàng đọc trên cùng tập dữ liệu, kể cả tài khoản có lịch sử dài. D1 batch rollback khi một statement lỗi; không tính auth vào 4 lượt này.

### B8. 18% ở NS Live Cam được đo thế nào?

- Mỗi consumer cần payload riêng vì buffer nguồn có thể được dùng lại. Hàm cũ serialize rồi parse lại packet; bản mới copy Header theo giá trị và tạo slice mới cho Payload.
- Benchmark trên Apple M3, Go 1.27, GOMAXPROCS=1, RTP không extension, payload 1.200 byte. Qua 17 cặp, trung vị từ 156,5 xuống 128,5 ns/op, giảm khoảng 18%; cả hai vẫn 1.424 B/op và 2 allocation. Đây là chi phí clone trong bài đo local, chưa phải tác động lên video thật.
- Muốn biết tác động video: đo cả pipeline với số peer, mạng và encoder xác định. CSRC và Extensions có thể chung backing array, chỉ phù hợp khi không sửa chúng. Tái hiện: đặt hai hàm cạnh nhau, kiểm tra byte và độc lập payload, chạy 7 cặp 500 ms rồi 10 cặp 1 giây đảo thứ tự, `-cpu=1 -benchmem`; tính `100 × (1 − 128,5 / 156,5)`.
- **Cần tự xác nhận:** ai trực tiếp chạy và kiểm tra phép đo.

### B9. NS Trip giảm 198 KB xuống 51 KB bằng cách nào?

- Response sync/pull của chuyến đi có 424 địa điểm ở backend Rust trước đây. API dùng CompressionLayer hỗ trợ gzip và Brotli. Dữ liệu JSON lặp nhiều → body từ 198 KB còn 51 KB, giảm khoảng 74% (theo commit).
- Client gửi `Accept-Encoding` và đọc `Content-Encoding` để giải nén. Chi phí thêm là CPU và thời gian chờ nén. Kiểm tra cả nội dung sau giải nén và kích thước truyền, tránh nén lại ảnh/tile đã nén sẵn.
- **Cần tự xác nhận:** encoding của mẫu; không có log gốc về máy, cách đo hay số lần lặp; không suy ra tổng byte gồm header, latency hay tỷ lệ chung cho mọi chuyến đi.

### B10. GN Money dùng Protobuf ở đâu và chống ghi trùng email thế nào?

- API giao dịch có contract Protobuf, Worker phục vụ qua Connect. Email đi đường khác: Cloudflare Queue → webhook có chữ ký HMAC. DB ghi xong nhưng phản hồi mất → queue gửi lại.
- Trong phạm vi user và nguồn thư, hệ thống tra Message-ID nếu có và fingerprint từ dữ liệu parse. Hai lần insert tranh nhau → unique index chặn bản trùng, bên còn lại đọc bản đã ghi và tiếp tục phần dang dở. Mỗi movement chỉ tạo giao dịch khi còn trạng thái `detected`, có thêm unique index theo owner và movement; nhờ vậy giao lại không tự tạo khoản chi thứ hai.
- Khi thiếu Message-ID, fingerprint có thêm thời điểm giao dịch nếu có; dữ liệu thiếu có thể gộp nhầm hai giao dịch giống nhau. Bảo đảm nằm ở bản ghi nghiệp vụ, không bao trùm mọi notification bên ngoài. Email routing retry 429/5xx với delay tăng từ 60 giây tới 1 giờ, 400 được ACK, có DLQ.
- **Cần tự xác nhận:** phân biệt Connect với gRPC native và chi tiết migration.

### B11. Ví dụ REST, PostgreSQL, Redis cache và TCP/UDP?

- NS Live Cam: test tạo camera bằng tài khoản A rồi dùng tài khoản B gọi GET/PUT/DELETE; mong đợi 403 và dữ liệu A nguyên vẹn. Schema có foreign key và index theo user; quyền truy cập vẫn phải kiểm tra riêng ở tầng ứng dụng.
- RTSP từ camera: tuỳ chọn `forceTCP` đặt transport TCP để tránh tự chọn UDP trên Wi-Fi mất gói; đổi lại truyền lại có thể tăng độ trễ.
- Redis: Shop đọc embedding từ cache, miss thì đọc MongoDB và cache lại 10 phút.
- **Cần tự xác nhận:** lý do chọn TTL.

### B12. Debug Linux, Docker và nginx?

- Gateway Docker cũ: nginx có upstream tĩnh trỏ tới container đã gỡ; resolve lúc nạp cấu hình có thể làm cả lần reload thất bại. Cấu hình mới dùng DNS của Docker và biến trong `proxy_pass` để resolve lúc có request; khi một backend mất, request đến nó vẫn có thể lỗi nhưng nạp cấu hình không phụ thuộc tên đó.
- Linux: Hearth đọc trạng thái tiến trình từ `/proc`; PID còn hiện với trạng thái Z là zombie đã thoát, đang chờ tiến trình cha thu kết quả.
- Phân biệt reload lỗi với downtime; không dùng gateway cũ để mô tả production hiện tại.

### B13. Nhiều dự án cá nhân dùng AI coding agents — thực sự làm gì?

- Dùng coding agent hằng ngày; nhiều dự án cá nhân có AI tham gia viết code. Có thể mở một thay đổi cụ thể để nói phần agent làm, phần tự quyết định và cách kiểm tra. Ví dụ ICE: vẽ hai receiver và chỉ ra một candidate bị lấy mất.
- Xây Synca để đồng bộ skill và cấu hình MCP giữa các agent; có bước lập kế hoạch, bỏ qua bản giống nhau và báo conflict khi nội dung khác.
- **Cần tự xác nhận:** một diff cụ thể, ai phát hiện vấn đề, ai viết bản sửa, đề xuất nào của agent phải sửa, test nào tự chạy; không tự nhận toàn bộ code hay bịa tỷ lệ đóng góp.

### B14. Học An toàn thông tin ở KMA giúp gì cho backend?

- Kỹ sư An toàn thông tin tại Học viện Kỹ thuật Mật mã, 2018–2024; từng nghiên cứu hiệu năng database và phân loại malware trên file PE của Windows; năm 2020 đạt giải Ba Programming Skills in Information Security tại KMA.
- Liên hệ Cloud: cách chọn workload khi benchmark và chi phí của phân loại nhầm. Ví dụ WAF rule chặn được nhiều request đáng ngờ nhưng khoá cả người dùng hợp lệ → xem lại tập mẫu và thử ở chế độ chỉ ghi log trước khi chặn.
- **Cần tự xác nhận:** dataset, phương pháp, phần đóng góp, đề thi và số đo.

## C. Câu hỏi nền tảng theo JD

### Go, concurrency và hiệu năng

- **Async, concurrent và parallel:** async là nhận kết quả sau; concurrent là nhiều việc cùng tiến triển trong một khoảng thời gian, kể cả xen kẽ trên một CPU; parallel là thực thi đồng thời thật sự. Ví dụ worker A đợi DB trong lúc B xử lý JSON.
- **Scheduler:** G là goroutine, M là OS thread, P là tài nguyên scheduler cần để chạy Go code. Có `GOMAXPROCS` P, không giới hạn tổng số G/M. Network I/O hỗ trợ poller có thể park G để chạy G khác; M kẹt trong syscall có thể nhường P cho M khác; scheduler có thể lấy việc từ hàng đợi của P khác.
- **Channel hay mutex:** channel để bàn giao công việc; mutex bảo vệ invariant của dữ liệu dùng chung. Unbuffered cần hai phía gặp nhau; buffered chặn gửi khi đầy. Gửi vào channel đã đóng gây panic; sau khi đọc hết buffer, receive trả zero value và `ok=false`; channel nil chặn cả gửi và nhận. Chỉ phía biết chắc không còn sender mới đóng. Chọn thêm nhánh `ctx.Done()` ở cả chỗ gửi và nhận có thể bị kẹt.
- **Context:** chỉ phát tín hiệu; hàm xử lý phải quan sát cancellation hoặc gọi API hỗ trợ context. Truyền context qua RPC/DB, giới hạn thời gian theo ngân sách còn lại, luôn gọi cancel để giải phóng tài nguyên. `WithoutCancel` giữ value nhưng bỏ deadline và cancellation của cha.
- **sync primitive:** `Mutex` cho thay đổi nhiều trường cùng lúc; `RWMutex` khi nhiều reader và đo thấy có lợi; atomic cho thao tác độc lập như counter; `Once` khởi tạo một lần; `WaitGroup` chờ hoàn tất; semaphore giới hạn số tác vụ. Đừng giữ lock khi chờ I/O nếu có thể chụp trạng thái rồi thả lock.
- **Test concurrency & leak:** fake chặn ở một điểm bằng channel, đếm số job đồng thời, hủy context, mở chặn và đợi tất cả thoát với deadline; thử queue rỗng, quá tải và lỗi. `go test -race ./...` phát hiện truy cập bộ nhớ xung đột thiếu đồng bộ trên đường đã chạy; vẫn cần assert không mất message và không kẹt. So goroutine profile trước/sau khi tải đã rút.
- **GC:** đánh dấu object còn truy cập được từ root và thu hồi phần còn lại; phần lớn chạy concurrent, vẫn có pha dừng ngắn. Tăng `GOGC` thường giảm tần suất GC nhưng cần thêm heap. `GOMEMLIMIT` là giới hạn mềm cho memory do runtime quản lý. Đo allocation rate và heap còn sống trước khi chỉnh.
- **Đo chậm ở đâu:** CPU profile cho phần đang dùng CPU; heap cho bộ nhớ còn giữ; allocs cho lượng cấp phát tích luỹ; block cho nơi goroutine phải chờ đồng bộ; mutex cho lock contention. Bật sampling phù hợp cho block/mutex, so `top`/`list` trước-sau cùng workload, không mở pprof công khai.
- **Benchmark:** kiểm tra kết quả đúng trước; cố định input, phiên bản và CPU; tách setup khỏi vòng đo; chạy lặp; so ns/op, B/op, allocs/op bằng benchstat; kiểm tra tiếp ở tải thật. Từ Go 1.24 dùng `testing.B.Loop`.

Bài luyện nhỏ: viết `clone` slice byte, test độc lập dữ liệu, benchmark 1.200 byte với `-benchmem -count=5`, rồi lấy CPU/mem profile bằng `go tool pprof -top cpu.out` và `go tool pprof -top -alloc_space mem.out`.

### API và dữ liệu

- **gRPC hay REST:** REST mô hình hoá resource theo HTTP method, thuận tiện cho browser và cache GET; gRPC native thường dùng HTTP/2, stub sinh từ Protobuf, có unary và streaming một/hai chiều. Chọn theo client, proxy, nhu cầu streaming và debug. Đặt deadline cho RPC, chỉ retry thao tác an toàn hoặc có idempotency key.
- **Tiến hoá Protobuf:** thêm field với tag mới, xử lý khi thiếu, dùng `optional` nếu cần phân biệt vắng mặt với giá trị mặc định; không tái sử dụng tag; bỏ field thì `reserve` số và tên. Đổi tên có thể làm hỏng JSON dù binary còn đọc được. Test cả client cũ/server mới và ngược lại.
- **Schema/index lịch sử cấu hình:** mỗi revision thuộc một tenant và domain; unique `(tenant_id, domain_id, version)`, foreign key có tenant để tránh liên kết chéo; B-tree theo bộ này phục vụ lọc hai cột đầu rồi quét ngược lấy version mới nhất. Partial index hữu ích khi chỉ tìm một phần nhỏ (job pending); index tốn dung lượng và tăng chi phí ghi.
- **EXPLAIN:** so estimated rows với actual rows, xem loops, scan, join, sort tràn disk, buffer hit/read. Sequential scan có thể đúng nếu lấy gần hết bảng. `EXPLAIN (ANALYZE, BUFFERS)` thực sự chạy câu lệnh, cần môi trường an toàn cho câu ghi.
- **Isolation:** PostgreSQL mặc định Read Committed, mỗi statement lấy snapshot mới; Read Uncommitted xử lý như Read Committed. Repeatable Read giữ snapshot ổn định nhưng vẫn có write skew. Serializable có thể hủy transaction để giữ kết quả tương đương chạy tuần tự, phải retry toàn transaction. Với một dòng: `UPDATE ... WHERE version = ?` tăng version và kiểm số dòng đổi, hoặc `FOR UPDATE` trong transaction ngắn.
- **Connection pool:** `sql.DB` dùng chung quản lý pool. Ví dụ DB còn 80 connection cho 4 replica → trần khởi đầu 20 mỗi replica, còn phải tính lúc rollout tăng replica. Đặt `MaxOpenConns`, `MaxIdleConns`, thời gian sống và idle phù hợp. Theo dõi `WaitCount`, `WaitDuration`, `InUse` và thời gian SQL. Nếu đợi pool tăng, kiểm tra quên đóng Rows, transaction giữ lâu và lock trước khi tăng trần.
- **Redis cache:** cache-aside đọc cache trước, miss thì đọc DB và điền lại; ghi DB xong invalidate, chú ý reader cũ có thể ghi lại bản stale → dùng version nếu cần. Write-through cập nhật cache đồng bộ với đường ghi, phải xử lý khi một phía lỗi. Write-behind ghi về DB sau, rủi ro mất dữ liệu nếu lớp đệm không bền.
- **Cache stampede:** một key hết hạn, hàng nghìn request cùng miss → gộp các lần tải cùng key trong process bằng `singleflight`; qua nhiều instance dùng lease có hạn và chỉ chủ lease được giải phóng, hoặc phục vụ stale trong lúc refresh nếu dữ liệu cho phép. TTL jitter phân tán thời điểm hết hạn; giới hạn concurrency tới DB ngay cả khi Redis mất kết nối.

### Message broker và thuật toán

- **ACK chứng minh điều gì:** tách publisher → broker, broker → consumer và consumer → side effect. Ghi kết quả rồi mới ACK cho phép giao lại khi crash; ACK trước có nguy cơ mất việc. Dùng outbox để ghi thay đổi nghiệp vụ và sự kiện cùng transaction; consumer chống trùng bằng event ID.
- **Kafka:** thứ tự trong từng partition; `acks=all` đợi ISR, cần replication và `min.insync.replicas` phù hợp; producer idempotent hạn chế trùng do retry; transaction gắn offset với output Kafka cho consumer `read_committed`; DB hay email ngoài Kafka vẫn cần phối hợp riêng.
- **NATS:** core NATS là at-most-once; JetStream có lưu trữ và consumer ACK để giao lại theo at-least-once; cơ chế dedup và double ACK có phạm vi riêng, không thay unique key ở DB.
- **RabbitMQ:** publisher confirm khác consumer ACK; với queue bền, message persistent, confirm và manual ACK sau xử lý, cần chuẩn bị cho redelivery; giới hạn prefetch, tránh requeue vô hạn và theo dõi thư lỗi.
- **Top K domain nhiều 5xx nhất trong một phút:** đếm bằng hash map theo domain, giữ min-heap kích thước K. Với N log, D domain, K nhỏ hơn D: chi phí trung bình `O(N + D log K)`, bộ nhớ `O(D + K)`. Chia shard phải cộng đủ count từng domain trước khi chọn top K toàn cục. Nếu bộ nhớ hạn chế, hỏi có chấp nhận xấp xỉ không.

### Linux, Docker và networking

- **POP tăng 502:** xác định phạm vi POP, tenant, route, thời điểm deploy; so mã lỗi edge và origin. Kiểm tra DNS, connect, TLS, TTFB bằng request thử có kiểm soát. Linux: `ss -s`, `ss -lntp`, `top`, `vmstat`, `df -h`, số file descriptor và log. Docker: `docker logs`, `docker inspect`, `docker stats`, exit code, OOMKilled, cổng và network. Giảm ảnh hưởng bằng dừng rollout hoặc chuyển traffic trước khi đào sâu.
- **Container khác VM:** container dùng chung kernel host, namespace cô lập tài nguyên nhìn thấy, cgroup giới hạn CPU/memory; image là các layer, dữ liệu bền để ngoài lớp ghi tạm; khi dừng, PID 1 phải xử lý/chuyển tiếp SIGTERM, ngừng nhận request, drain và thoát trước hạn.
- **Từ domain đến response:** resolver tìm IP → kết nối đến edge → TLS cho HTTPS → xác định tenant, áp chính sách → cache → origin khi cần. DNS đưa tới một địa chỉ, việc chọn POP còn phụ thuộc routing, có thể dùng Anycast.
- **DNS:** stub hỏi recursive resolver; nếu chưa có cache, resolver lần lượt hỏi root, TLD rồi authoritative. A/AAAA cho IPv4/IPv6, CNAME là alias, NS chỉ máy chủ tên, TXT thường dùng xác minh; TTL ảnh hưởng thời gian giữ bản cũ, câu trả lời âm cũng có thể được cache. DNS truyền thống dùng UDP và TCP cổng 53; response bị truncate có thể truy vấn lại qua TCP. So kết quả authoritative và recursive khi debug.
- **TCP/UDP:** TCP bắt tay SYN → SYN-ACK → ACK, cung cấp byte stream có thứ tự, retransmission, flow control, congestion control; UDP giữ ranh giới datagram, không bảo đảm đến nơi/đúng thứ tự. QUIC tự triển khai độ tin cậy và congestion control trên UDP.
- **HTTP/1.1, 2, 3:** HTTP/1.1 có persistent connection, response pipelined vẫn phải đúng thứ tự; HTTP/2 chia frame, multiplex nhiều stream trên TCP, nén header HPACK, flow control cho stream và connection — mất một TCP segment có thể khiến mọi stream chờ; HTTP/3 dùng QUIC và QPACK, mất dữ liệu một stream thường không buộc stream độc lập khác chờ, nhưng vẫn chia sẻ congestion control.
- **TLS 1.3:** ClientHello đề xuất phiên bản, key share, SNI (chọn hostname) và ALPN (chọn protocol); ServerHello chốt tham số, hai bên suy ra khoá handshake; server gửi EncryptedExtensions, certificate, CertificateVerify, Finished; client kiểm tra chuỗi tin cậy, hostname, hạn, chữ ký và Finished rồi gửi Finished. Với resumption, 0-RTT có rủi ro replay, tránh dùng cho thao tác ghi.

### CDN và WAF

- **Cache key khác cache policy:** policy quyết định có được lưu, dùng lại bao lâu; key quyết định request nào dùng chung. Bắt đầu với tenant, scheme, host, path, query có nghĩa và biến thể liên quan theo `Vary`; không loại tham số làm thay đổi nội dung. Bypass khi có cá nhân hoá hoặc cookie phiên chưa xử lý. `private` ngăn shared cache lưu, `no-store` cấm lưu, `no-cache` cần revalidate trước khi dùng lại; ETag và If-None-Match cho phép 304.
- **Purge và origin shield:** purge xoá/vô hiệu hoá theo URL, tag hoặc version; đo thời gian lan truyền, retry idempotent và ngăn request cũ ghi lại sau purge bằng generation. Origin shield là cache trung gian gom miss từ nhiều POP, có thể gộp request tới origin; đổi lại thêm một chặng và nguy cơ nghẽn tại shield. Theo dõi hit ratio theo request, byte và origin offload.
- **WAF:** kiểm tra HTTP ở lớp ứng dụng theo rule (pattern bất thường trong tham số). Sau TLS termination, xác định tenant, chuẩn hoá nhất quán với origin và áp rule cần thiết cả trước cache hit. Giới hạn kích thước phần quét và thời gian xử lý. Chạy rule mới ở log-only, so false positive rồi canary trước block; ngoại lệ có phạm vi và ngày hết hạn. WAF không thay thế kiểm tra quyền trong ứng dụng hay chống nghẽn mạng tầng thấp.

## D. Bốn bài system design để tập trên bảng

Mở đầu bằng cách hỏi lưu lượng, số tenant và POP, độ trễ chấp nhận được, phạm vi nhất quán và hậu quả khi sai. Mỗi bài dành một phút cuối cho cách phát hiện lỗi, giảm ảnh hưởng và xác minh sau khôi phục. Đây là đề xuất luyện tập, không phải kiến trúc thật của VNPAY.

### D1. Đẩy cấu hình đến nhiều POP, có rollback

- **Đề:** khách vừa đổi origin và WAF rule. Một POP nhận phiên bản 42 trước 41, một POP mất kết nối. Khi nào giao diện được báo thành công?
- **Luồng:** Admin API → DB lưu revision và outbox → sự kiện báo version → POP tải snapshot → kiểm tra và kích hoạt → ACK về control plane.
- **Ghi:** kiểm tra quyền tenant/domain, schema, origin theo chính sách egress, rule compile được không. Dùng expected version để chặn ghi đè. Lưu snapshot bất biến có checksum, chữ ký và audit log. Trả operation ID để UI phân biệt “đã nhận” và “đã áp dụng”.
- **Phân phối:** đẩy thông báo nhỏ, POP kéo snapshot theo version với jitter. Agent xác thực, kiểm tra tenant/version/checksum, chạy thử rồi đổi con trỏ nguyên tử; bỏ bản cũ/trùng. Nếu delta thiếu version nền, tải lại full snapshot.
- **Khi lỗi:** POP offline giữ last-known-good trong thời hạn policy cho phép, reconnect thì so desired với applied. Thu hồi quyền khẩn cấp: hết thời hạn mà chưa xác nhận thì chặn phạm vi liên quan hoặc rút POP khỏi traffic. Không hứa cập nhật tức thời khi partition.
- **Rollback:** canary trước, so 5xx, p95 và số request bị chặn với nhóm giữ nguyên. Nếu 42 lỗi, phát 43 chứa nội dung tốt của 41. ACK gồm POP, version, hash, kết quả. Theo dõi độ trễ hội tụ p95/p99, số POP stale và probe qua đường phục vụ thật.
- **Câu chốt:** báo 98/100 POP đã áp dụng nếu đó là số ACK hợp lệ, đồng thời hiển thị rõ hai POP còn thiếu; ngưỡng hoàn tất phụ thuộc cam kết với khách và loại thay đổi.

### D2. Thống kê traffic và bảo mật gần realtime từ log lớn

- **Đề:** dashboard cần request/giây, byte, cache hit, 5xx, p95 và top WAF rule theo domain; tránh truy vấn raw log mỗi lần refresh.
- **Luồng:** POP → buffer có giới hạn → broker → consumer chuẩn hoá, chống trùng → bảng tổng hợp theo phút → API. Raw log đã lọc dữ liệu nhạy cảm để điều tra và replay.
- **Ước lượng:** 100.000 request/s × 500 byte/log = 50 MB/s ≈ 4,32 TB/ngày trước nén và replication. Hỏi retention và mức mất log cho phép; tách log bảo mật quan trọng khỏi luồng có thể sampling.
- **Ghi/đọc:** partition trải tải, chia nhỏ tenant nóng; event ID ổn định qua retry. ClickHouse cho truy vấn tổng hợp theo tenant/domain/thời gian; tách bảng top rule tránh tổ hợp chiều quá lớn. Elasticsearch hữu ích khi cần tìm chi tiết theo văn bản.
- **Tính đúng:** dùng event time, watermark và cập nhật lại cửa sổ có log muộn; dedup trước khi cộng hoặc tính lại bucket và thay thế idempotent khi replay. Cộng tử và mẫu rồi mới chia. Hợp nhất histogram hoặc quantile state để tính p95, không cộng hay lấy trung bình các percentile.
- **Hỏng broker:** spool có giới hạn, backpressure và chính sách bỏ mẫu có đo đếm; theo dõi consumer lag, log bị bỏ, độ trễ dữ liệu mới nhất. UI hiển thị mốc cập nhật, cache ngắn hoặc push phần thay đổi. Lọc tenant theo quyền server cả khi truy vấn và tạo cache key.
- **Câu chốt:** nếu dashboard đột nhiên ít lỗi hơn, kiểm tra log có đến đủ không; consumer đứng cũng có thể làm biểu đồ đẹp lên.

### D3. Cấp và gia hạn TLS certificate cho nhiều domain

- **Đề:** một khách đổi DNS giữa lúc gia hạn; làm sao tránh gián đoạn HTTPS hay cài nhầm certificate của tenant khác?
- **Luồng:** xác minh quyền domain → tạo ACME order → challenge → nhận và kiểm tra certificate → phân phối theo SNI → probe → lên lịch gia hạn.
- Chuẩn hoá hostname, ràng buộc duy nhất với tenant, xác minh quyền trước khi cấp; kiểm tra lại binding lúc kích hoạt, huỷ job cũ nếu domain chuyển chủ. Một job đang hoạt động cho mỗi tập domain và revision.
- HTTP-01 cần token truy cập được qua cổng 80 ở mọi đường vào; DNS-01 dùng TXT tại `_acme-challenge`, hỗ trợ wildcard; kiểm tra propagation và CAA, thu hẹp quyền DNS, chỉ dọn TXT do job tạo.
- Bảo vệ private key bằng KMS/HSM hoặc kho mã hoá có kiểm soát truy cập, không đẩy key trần qua broker hay log. Kiểm tra SAN, chain, thời hạn và khớp key. Phân phối tham chiếu bí mật và version đến đúng POP, hot reload nguyên tử rồi thử handshake có SNI.
- Gia hạn sớm với jitter, backoff theo lỗi và rate limit CA. Nếu challenge lỗi, giữ bản cũ còn hợp lệ, cảnh báo theo thời gian còn lại. Khi lộ key: đổi key và revoke, cấm rollback về bản đã lộ. Đo số domain gần hết hạn và chứng chỉ thực sự được từng POP phục vụ.
- **Câu chốt:** CA báo cấp thành công mới xong một bước; cần kiểm tra certificate mà client thật sự nhận ở từng điểm biên.

### D4. Rate limit và cô lập tenant

- **Đề:** một khách đột ngột tăng tải ở nhiều POP; làm sao giữ dịch vụ cho khách khác và tránh cấp cùng quota nhiều lần?
- **Luồng:** xác định tenant tin cậy → tra policy → token bucket tại POP → xin thêm ngân sách có hạn → cho qua hoặc trả 429.
- Hỏi giới hạn là toàn cầu cứng hay chấp nhận sai số. Bucket dung lượng B, mỗi giây thêm r token đến tối đa B; lấy đủ token theo chi phí request mới cho qua; cập nhật nguyên tử bằng lock cục bộ hoặc script Redis trong một shard.
- Mỗi POP giữ nguyên quota toàn cầu sẽ nhân trần theo số POP → cấp trước từng phần có lease, ID cấp phát và thời hạn; không cấp lại phần chưa biết đã tiêu chưa. Cần trần cứng thì dùng bộ đếm nhất quán hoặc ngân sách chia sẵn, chấp nhận latency hoặc lãng phí quota.
- Mất liên lạc: dùng đến hết phần đã cấp; thao tác nhạy cảm hết ngân sách thì từ chối; nội dung tĩnh có thể chọn hạn mức dự phòng nếu hợp đồng cho phép; trả `Retry-After` khi ước lượng được.
- Không lấy tenant từ header tuỳ ý. Phân tách cache key, DB query, queue và giới hạn concurrency theo tenant. Test hai tenant cùng path, một tenant làm đầy queue và cấp lại lease sau timeout. Đo tỷ lệ 429, vượt trần và p95 của tenant còn lại.
- **Câu chốt:** cần chốt mức vượt trần có thể chấp nhận khi mất mạng; con số đó quyết định có cho POP tự phục vụ tiếp hay không.

## E. Khoảng trống và bài thực hành

Chỉ nhận phần đã thực sự làm. Nếu có kinh nghiệm khác ngoài CV, cần tự xác nhận trước khi đổi câu trả lời. Sau khi làm bài, kể đúng phạm vi lab và đưa ra một kết quả quan sát được.

| Ưu tiên           | Câu trả lời có thể nói                                                                   | Học trước và bài tự kiểm tra                                                                                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1 · pprof         | Chưa dùng pprof/Go benchmark trong công việc; mới tự tập trên bài nhỏ và kể lại kết quả. | Chạy bài Go ở phần C; so CPU với `alloc_space`, đổi sang tái sử dụng buffer trong biến thể riêng; chạy test độc lập dữ liệu rồi mới kết luận dùng được cho nhiều consumer không.           |
| 2 · HTTP/2        | Làm trên nền tảng dùng gRPC; cần luyện thêm chẩn đoán mức frame và flow control.         | Học ALPN, stream ID, `WINDOW_UPDATE`, `GOAWAY`; so `curl -sv --http1.1 -o /dev/null https://go.dev/` với `curl -sv --http2 ...`; dùng client nhiều stream để chứng minh multiplex.         |
| 3 · CDN           | Cấu hình DNS, TLS, cache trên Cloudflare; chưa có ví dụ tự vận hành mạng POP.            | Viết test offline mô phỏng hai cache cùng URL khác tenant; gửi miss, hit, purge rồi cho response cũ về muộn; assert không trả chéo và version cũ không ghi đè.                             |
| 4 · WAF           | Có nền tảng An toàn thông tin; chưa có ví dụ vận hành WAF cho khách hàng.                | Dùng log giả đã gắn nhãn, thử rule giới hạn kích thước body ở chế độ log; đếm false positive trên upload hợp lệ, thêm ngoại lệ theo route/tenant rồi so lại.                               |
| 5 · ClickHouse    | Biết bài toán cần tổng hợp theo thời gian; chưa có dự án ClickHouse để dẫn chứng.        | Học MergeTree, ORDER BY, aggregate state; dùng `clickhouse-local` với CSV giả gồm tenant, phút, status, latency; tính 5xx và p95, so gộp hai phút với raw, thêm một log lặp.               |
| 6 · Elasticsearch | Từng dùng Redis cache embedding; chưa có kinh nghiệm Elasticsearch.                      | Học mapping, keyword/text; trên sandbox riêng index log giả, lọc tenant bằng term, tìm message bằng match, đếm rule bằng terms aggregation; kiểm tra không lẫn tenant.                     |
| 7 · OpenTelemetry | Có ví dụ Prometheus/Grafana; chưa triển khai distributed tracing.                        | Học trace, span, context propagation, sampling; dùng stdout exporter trong test, truyền trace context qua message giả; kiểm tra cùng trace ID, đúng parent/child, không ghi nội dung mail. |

## F. Cuối buổi và trao đổi với HR

### Câu hỏi cho người phỏng vấn

- Trong ba tháng đầu, kỹ sư Go tập trung vào control plane, agent ở POP hay đường xử lý request? Team đánh giá kết quả bằng tiêu chí nào?
- Khi khách đổi cấu hình, team định nghĩa “đã áp dụng” thế nào? Có khác nhau giữa purge cache và thu hồi quyền truy cập không?
- Sự cố gần đây nhất có thể chia sẻ công khai đã khiến team thay đổi cách rollout hoặc monitoring thế nào?
- Khi số dashboard lệch log gốc, team ưu tiên độ mới hay độ chính xác? Phần nào đang cần cải thiện nhất?
- Backend, Frontend và DevOps thống nhất API, review design và trực on-call ra sao? Team có quy định gì về coding agent và dữ liệu được đưa vào công cụ?

### Lương, thời gian nhận việc và phản hồi

- **Lương:** hỏi khung gross theo tháng cho level này và cách tính tổng thu nhập năm; hiểu thử việc, thưởng, lịch trực và phụ cấp trước khi chốt kỳ vọng. Nếu cần nêu trước, dùng khoảng gross bản thân chấp nhận, nêu rõ phần cố định và biến đổi. Khoảng kỳ vọng và mức thấp nhất cần tự xác nhận.
- **Notice period:** cần hoàn tất thời gian báo trước và bàn giao ở công ty hiện tại; đối chiếu hợp đồng và xác nhận ngày có thể bắt đầu bằng văn bản. Nếu đã biết, nói ngày cụ thể và điều kiện nhận việc sớm hơn.
- **Phản hồi:** hỏi sau buổi còn bước nào, hẹn ngày dự kiến phản hồi kết quả (kể cả khi chưa phù hợp) và đầu mối liên hệ nếu quá hẹn.
- **Nếu quá hẹn:** chào đúng tên, nêu đã phỏng vấn vị trí Backend Golang của VNPAY Cloud, hỏi team đã có cập nhật về kết quả hoặc mốc phản hồi mới chưa.

### Nguồn tham khảo chính trong tài liệu gốc

- Go runtime: https://go.dev/src/runtime/HACKING · Go GC guide: https://go.dev/doc/gc-guide · Go pprof: https://go.dev/blog/pprof · Race detector: https://go.dev/doc/articles/race_detector · `context`: https://pkg.go.dev/context · `testing`: https://pkg.go.dev/testing · `database/sql` connection management: https://go.dev/doc/database/manage-connections
- gRPC: https://grpc.io/docs/what-is-grpc/core-concepts/ · Protobuf: https://protobuf.dev/programming-guides/proto3/ · PostgreSQL EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html · Transaction isolation: https://www.postgresql.org/docs/current/transaction-iso.html
- Kubernetes/Redis/Cloudflare: Cache API https://developers.cloudflare.com/workers/runtime-apis/cache/ · D1 batch https://developers.cloudflare.com/d1/worker-api/d1-database/ · Redis XAUTOCLAIM https://redis.io/docs/latest/commands/xautoclaim/ · Kafka design https://kafka.apache.org/41/design/design/ · Producer configs https://kafka.apache.org/41/configuration/producer-configs/ · NATS JetStream https://docs.nats.io/concepts/jetstream · RabbitMQ confirms https://github.com/rabbitmq/rabbitmq-website/blob/main/docs/confirms.md
- Web: HTTP/2 RFC 9113 https://www.rfc-editor.org/rfc/rfc9113.html · HTTP/3 RFC 9114 https://www.rfc-editor.org/rfc/rfc9114.html · TLS 1.3 RFC 8446 https://www.rfc-editor.org/rfc/rfc8446.html · HTTP caching RFC 9111 https://www.rfc-editor.org/rfc/rfc9111.html · Let's Encrypt challenge types https://letsencrypt.org/docs/challenge-types/
- Nguồn phỏng vấn: Note8 VNPAY https://note8.vn/phong-van-dn/cong-ty-cp-giai-phap-thanh-toan-viet-nam-vnpay-1512 · VOZ review phỏng vấn https://voz.vn/t/review-phong-van-cac-cong-ty-cntt.206897/

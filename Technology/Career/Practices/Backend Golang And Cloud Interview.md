---
area: technology
domain: interview
type: guide
title: Ôn phỏng vấn Backend Golang và Cloud
description: Câu hỏi về Go, API, dữ liệu và mạng, bốn bài thiết kế hệ thống ở biên và bảy bài thực hành có cách tự kiểm tra.
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - interview
  - backend
  - go
  - cloud
  - system-design
---

# Ôn phỏng vấn Backend Golang và Cloud

API chậm gấp đôi, CPU vẫn thấp, thời gian chạy SQL gần như không đổi. Bạn sẽ đo gì tiếp? Thử vẽ từ lúc request vào đến lúc trả kết quả. Nếu biểu đồ SQL chỉ tính từ khi có connection, cả quãng đợi lấy connection đã biến mất khỏi hình.

Với mỗi câu dưới đây, che phần trả lời rồi nói thử trong 60–90 giây. Nêu vấn đề, lấy một ví dụ, giải thích cách xử lý và chỉ ra trường hợp cách đó có thể sai. Nhờ người nghe thay đổi một điều kiện, chẳng hạn tăng số replica lên gấp đôi.

## Lịch ôn trong một buổi tối

| Thời gian    | Việc cần làm                                                                                 | Tự kiểm tra                                                                                  |
| ------------ | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 90 phút đầu  | Ôn Go, API và broker. Vẽ vòng đời một job, một message và một connection.                    | Worker dừng ở bước nào thì việc bị làm hai lần? Tìm chỗ request có thể phải đợi dù CPU rảnh. |
| 60 phút tiếp | Lần theo một request từ DNS tới origin. Vẽ hai trong bốn bài system design, mỗi bài 30 phút. | Cho một điểm biên mất mạng hoặc nhận dữ liệu sai thứ tự. Người dùng sẽ thấy gì?              |
| 30 phút cuối | Chạy bài pprof, đọc hai profile rồi chọn ba câu hỏi dành cho người phỏng vấn.                | Nói rõ phép đo cho biết điều gì và muốn kết luận về cả API thì còn thiếu số liệu nào.        |

## Go và concurrency

**Hai goroutine có chạy song song không?**

Trong lúc một goroutine đợi DB, goroutine khác có thể xử lý JSON ngay cả khi chỉ có một lõi CPU. Đó là concurrency. Để chạy hai đoạn mã Go cùng một lúc cần có tài nguyên chạy song song. Còn async nói về việc bên gọi có thể làm tiếp rồi lấy kết quả sau. Xem [Concurrency, parallelism và multithreading](/Technology/System Design/Concepts/Concurrency Parallelism And Multithreading).

Trong [Go runtime](https://go.dev/src/runtime/HACKING), G là goroutine, M là thread của hệ điều hành, P giữ tài nguyên để chạy mã Go. `GOMAXPROCS` quyết định số P. Một M bị kẹt trong syscall có thể nhường P cho M khác. Với kết nối mà network poller hỗ trợ, runtime có thể cho G đợi rồi chạy G khác. Số goroutine đang đợi có thể lớn hơn số P rất nhiều.

**Dùng channel hay khóa?**

Nếu hai trường phải thay đổi cùng nhau, dùng `Mutex` để bảo vệ cả hai. Chỉ cân nhắc `RWMutex` khi có nhiều lượt đọc và đã đo được lợi ích. Một bộ đếm độc lập có thể dùng atomic. Tránh giữ khóa trong lúc đợi mạng. Khi cần bàn giao việc giữa các goroutine, dùng channel.

- Channel không có buffer cần bên gửi và bên nhận gặp nhau. Có buffer thì bên gửi vẫn phải chờ khi đầy.
- Chỉ đóng khi chắc chắn không ai gửi thêm. Gửi vào channel đã đóng gây panic. Đọc hết phần còn lại thì lần nhận tiếp theo trả giá trị zero và `ok == false`.
- Gửi và nhận trên channel nil đều bị chặn. Trong `select`, có thể dùng đặc điểm này để tắt một nhánh. Với thao tác có thể phải chờ, thêm nhánh `ctx.Done()` nếu cần hủy.

**Vì sao dùng channel mà vẫn mất dữ liệu, dù `go test -race` chạy qua?**

Giả sử một goroutine đọc từng dòng kết quả để ghi ra file. Goroutine thứ hai cũng đọc channel đó để xem công việc đã xong chưa. Nếu nó nhận dòng thứ ba, file sẽ chỉ có dòng một, hai, bốn… Mỗi giá trị chỉ tới một bên nhận. Tăng buffer vẫn để hai bên tranh nhau đọc.

Cho một goroutine đọc hết dữ liệu, ghi xong rồi đóng channel `done` riêng. Trong test, cho bên ghi chạy chậm, gửi các dòng đánh số và so toàn bộ đầu ra. [Race detector](https://go.dev/doc/articles/race_detector) tìm các truy cập bộ nhớ xung đột thiếu đồng bộ trên đường chạy đã thử. Hai lần nhận hợp lệ vẫn có thể cho kết quả sai.

**Pool có tám worker thì tối đa bao nhiêu job chạy cùng lúc?**

Nếu mỗi worker xử lý xong một job mới lấy việc tiếp, một pool chạy tối đa tám job. Ba replica, mỗi replica có một pool, có thể chạy tới 24 job. Nếu cả ba cùng gọi một dịch vụ chỉ nhận mười job, cần chia hạn mức hoặc phối hợp giữa các replica.

Khi lưu job trong DB, hãy chọn job và đổi trạng thái trong một thao tác nguyên tử. Channel có thể chỉ dùng để báo có việc, còn worker định kỳ đọc lại DB để tìm job bị lỡ tín hiệu. Nếu chỉ lưu job trong channel, nhánh `default` bỏ qua lần gửi lúc đầy có thể làm mất việc.

**Hủy context rồi thì bao giờ worker dừng?**

[Context](https://pkg.go.dev/context) báo hủy. Worker phải kiểm tra tín hiệu hoặc gọi hàm hỗ trợ context. Truyền thời gian còn lại cho RPC và DB, gọi `cancel` khi xong. `WithoutCancel` vẫn giữ value nhưng bỏ cả tín hiệu hủy lẫn deadline của cha. Nếu tách việc đang chạy ra để hoàn tất, đặt hạn mới cho nó.

Khi tắt dịch vụ, ngừng lấy việc mới, dùng `WaitGroup` để chờ các job đang chạy trong thời gian cho phép. Nếu worker chết, worker khác có thể nhận lại job khi quyền xử lý tạm thời (lease) hết hạn. Lúc ghi kết quả, kiểm tra mã lease để worker cũ không ghi đè kết quả mới.

Để thử, dùng channel chặn các job ngay sau khi nhận, đếm số đang chạy rồi hủy context. Mở chặn và kiểm tra mọi worker thoát trước hạn. Thử thêm lúc queue rỗng, lúc đầy và khi một job lỗi. So goroutine profile trước khi tăng tải và sau khi tải đã rút để tìm goroutine còn mắc kẹt.

## Đo hiệu năng Go

**Một hàm nhanh hơn thì API có nhanh hơn tương ứng không?**

Nếu hàm chỉ chiếm 10 ms trong request 200 ms, giảm một nửa thời gian của hàm tiết kiệm được 5 ms khi các phần khác giữ nguyên. Đo riêng hàm bằng benchmark, rồi đo lại p50 và p95 của API dưới cùng tải. Khi so hai phiên bản, giữ nguyên dữ liệu, CPU và bản Go, tách phần chuẩn bị khỏi vòng đo. Chạy nhiều lần và dùng `benchstat` để so `ns/op`, `B/op` và `allocs/op`.

**Đọc profile nào trước?**

| Hiện tượng                  | Cách kiểm tra                                                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| CPU cao                     | Mở CPU profile, dùng `top` tìm hàm tốn CPU, rồi `list` để xem từng dòng.                                                                         |
| Bộ nhớ tăng                 | So `inuse_space` (số byte còn giữ) với `alloc_space` (số byte đã cấp phát tích lũy). Một hàm tạo nhiều dữ liệu tạm có thể đứng đầu bảng thứ hai. |
| CPU thấp nhưng request chậm | Đo thời gian chờ pool và gọi dịch vụ khác. Nếu nghi nghẽn đồng bộ, bật lấy mẫu cho block hoặc mutex profile để tìm chỗ đợi hay tranh khóa.       |

GC của Go đánh dấu các đối tượng còn truy cập được từ tập gốc và thu hồi phần còn lại. Phần lớn công việc diễn ra đồng thời với ứng dụng, xen kẽ những khoảng dừng ngắn. Tăng `GOGC` thường làm GC chạy thưa hơn và cần thêm heap. `GOMEMLIMIT` là giới hạn mềm cho bộ nhớ runtime quản lý. Đo tốc độ cấp phát và lượng bộ nhớ còn sống trước khi chỉnh. Xem [Go GC guide](https://go.dev/doc/gc-guide) và [pprof](https://go.dev/blog/pprof). Giữ endpoint chẩn đoán trong mạng nội bộ có kiểm soát truy cập.

## API và dữ liệu

**Khi nào chọn REST, khi nào chọn gRPC?**

Với trình duyệt cần đọc tài nguyên qua GET và dùng HTTP cache, REST là lựa chọn thuận tiện. Nếu hai dịch vụ cùng kiểm soát client và server, cần sinh mã từ hợp đồng hoặc truyền dữ liệu hai chiều, cân nhắc [gRPC](https://grpc.io/docs/what-is-grpc/core-concepts/). gRPC native thường dùng HTTP/2, hỗ trợ unary và streaming. Kiểm tra proxy có hỗ trợ kiểu kết nối cần dùng và đặt deadline cho RPC.

Khi sửa [Protobuf](https://protobuf.dev/programming-guides/proto3/), thêm trường với số mới. Dùng `optional` nếu cần phân biệt trường bị thiếu với giá trị mặc định. Giữ chỗ số và tên trường đã bỏ bằng `reserved`. Đổi tên vẫn có thể làm hỏng client đọc JSON dù dữ liệu nhị phân còn đọc được. Thử cả client cũ với server mới và chiều ngược lại.

**Client gửi lại sau timeout. Làm sao tránh tạo hai bản ghi?**

Gắn một khóa cho mỗi ý định tạo mới và đặt ràng buộc duy nhất theo khách hàng, thao tác và khóa. Nếu hai request cùng đến, để DB phân xử khi ghi. Bên đến sau kiểm tra nội dung có khớp rồi trả kết quả cũ hoặc báo đang xử lý. Nếu cùng khóa mà khác nội dung thì báo xung đột. Với tác vụ bên ngoài, cần biết bên nhận có hỗ trợ chống trùng hay tra cứu kết quả theo mã tham chiếu trước khi thử lại.

**Hai người cùng sửa cấu hình phiên bản 41 thì ai thắng?**

```sql
UPDATE domains
SET origin = $1, version = version + 1
WHERE tenant_id = $2 AND id = $3 AND version = $4
RETURNING version;
```

Lấy `tenant_id` từ phiên đã xác thực và kiểm tra quyền sửa. Nếu cả hai cùng gửi `$4 = 41`, ở mức Read Committed của PostgreSQL, một bên có thể cập nhật lên 42. Khi bên đó đã ghi thành công, câu lệnh còn lại không tìm thấy dòng khớp. Đừng tự ghi đè bằng dữ liệu cũ. Nếu cần đọc rồi sửa dưới khóa, dùng `FOR UPDATE` trong transaction ngắn.

Read Committed lấy snapshot mới cho mỗi câu lệnh. PostgreSQL xử lý Read Uncommitted như Read Committed. Repeatable Read giữ snapshot ổn định nhưng hai giao dịch cùng đọc một điều kiện rồi sửa hai dòng khác nhau vẫn có thể phá vỡ điều kiện đó (write skew). Với Serializable, chuẩn bị chạy lại toàn bộ giao dịch khi gặp lỗi tuần tự hóa. Xem [các mức cô lập của PostgreSQL](https://www.postgresql.org/docs/current/transaction-iso.html).

**Chọn index nào để xem lịch sử thay đổi?**

Với bảng lịch sử, thử unique B-tree trên `(tenant_id, domain_id, version)`. Khi lọc bằng hai cột đầu, DB có thể quét ngược để tìm bản mới nhất. Khóa ngoại ghép cả tenant và domain giúp tránh liên kết nhầm khách hàng. Partial index hữu ích khi chỉ tìm một phần nhỏ, chẳng hạn job đang chờ. Viết test để khách B thử đọc, sửa, xóa dữ liệu của A rồi kiểm tra dữ liệu A vẫn nguyên.

Đọc [`EXPLAIN (ANALYZE, BUFFERS)`](https://www.postgresql.org/docs/current/using-explain.html), so số dòng ước tính với thực tế, xem số vòng lặp, cách join, buffer hit/read và sort có phải ghi ra đĩa không. Quét tuần tự có thể hợp lý khi lấy gần hết bảng. Index cũng tốn chỗ và làm tăng chi phí ghi. `ANALYZE` ở đây thực sự chạy câu lệnh, nên dùng dữ liệu thử nếu câu lệnh làm thay đổi dữ liệu.

**Quay lại câu mở đầu. Request chậm ở đâu?**

So mức tăng của `WaitCount` và `WaitDuration` trong `sql.DB.Stats()` với số connection đang dùng (`InUse`) và thời gian chạy SQL trong cùng cửa sổ. Nếu thời gian đợi tăng, kiểm tra chỗ quên đóng `Rows`, transaction giữ khóa lâu hoặc gọi mạng khi đang giữ connection.

Giả sử DB dành 80 connection cho dịch vụ có bốn replica. Đặt `MaxOpenConns` bằng 20 cho mỗi replica là vừa hết. Lúc triển khai có thêm replica thứ năm, tổng trần lên 100. Tính cả lúc hai phiên bản cùng chạy, rồi điều chỉnh số connection nhàn rỗi và thời gian giữ chúng theo tải. Xem [quản lý connection trong Go](https://go.dev/doc/database/manage-connections).

**Gom nhiều truy vấn vào một batch có giảm thời gian tương ứng?**

Đếm riêng số lượt đi về qua mạng và số câu SQL mà DB vẫn phải chạy. Đo trên cùng dữ liệu, kể cả nhóm có lịch sử dài. Thử cho một câu ở giữa lỗi để biết driver trả kết quả từng phần hay cả batch nằm trong một transaction và bị hủy.

**Một khóa Redis hết hạn, hàng nghìn request cùng đọc DB thì sao?**

Với [cache-aside](/Technology/System Design/Practices/Azure Design Patterns/Cache Aside Pattern), gộp các lượt tải cùng khóa trong một tiến trình bằng `singleflight`. Qua nhiều replica, có thể dùng lease có hạn hoặc trả bản cũ trong lúc làm mới nếu nghiệp vụ cho phép. Thêm độ lệch ngẫu nhiên vào TTL giúp nhiều khóa hết hạn rải rác. Vẫn cần giới hạn số truy vấn đi thẳng tới DB lúc Redis lỗi.

Thử cho một lượt đọc lấy dữ liệu cũ, tạm dừng nó rồi ghi DB và xóa cache. Nếu lượt đọc tiếp tục, nó có thể điền lại bản cũ. Kiểm tra phiên bản khi ghi cache để tránh lỗi này. Với write-through, đường ghi phải xử lý trường hợp chỉ một bên cập nhật thành công. Với write-behind, cần biết dữ liệu nào sẽ mất nếu bộ đệm hỏng trước khi ghi xuống DB. Xem [cách kiểm tra và tối ưu cache](/Technology/Backend And Database/Practices/Distributed Cache/Optimization Techniques).

## Message broker và thuật toán

**Consumer ghi DB xong rồi chết trước khi ACK. Ai làm tiếp?**

Broker có thể giao lại message. Lưu mã sự kiện và thay đổi nghiệp vụ trong cùng transaction, đặt khóa duy nhất để lần sau nhận ra việc đã làm. Nếu ACK trước khi lưu, tiến trình chết giữa hai bước có thể làm mất việc. Ở phía phát, [outbox](/Technology/System Design/Practices/Outbox Pattern) giúp ghi thay đổi và sự kiện cần gửi cùng nhau. Việc broker xác nhận đã nhận message vẫn chưa cho biết consumer đã xử lý đến đâu.

| Broker                                                             | Câu hỏi nên tập trả lời                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Kafka](https://kafka.apache.org/41/design/design/)                | Thứ tự được giữ trong từng partition. Nếu bỏ qua một bản ghi lỗi rồi lưu offset cao hơn, khi khởi động lại có đọc được bản lỗi không? Xem [Kafka DLQ và retry](/Technology/System Design/Practices/Kafka DLQ And Retry). `acks=all` đợi các replica trong ISR xác nhận, nên cần xem cả số replica và `min.insync.replicas`. Producer idempotent hạn chế bản trùng khi thử lại; transaction với `read_committed` gắn offset với kết quả ghi, còn DB hay dịch vụ ngoài vẫn cần phối hợp riêng. |
| [Redis Streams](https://redis.io/docs/latest/commands/xautoclaim/) | Message đã đọc bằng `XREADGROUP` nhưng chưa `XACK` nằm trong danh sách pending. Dùng `XAUTOCLAIM` để nhận lại việc bỏ dở. Nếu ngưỡng chờ ngắn hơn thời gian chạy job, hai worker có thể cùng xử lý. Tiếp tục theo cursor kể cả khi một trang rỗng, đến `0-0` hoặc lưu vị trí để quét tiếp. Handler lỗi mãi thì cần giới hạn số lần thử và đưa tới nơi lưu riêng để kiểm tra.                                                                                                                 |
| [NATS](https://docs.nats.io/concepts/jetstream)                    | Nếu người nhận tạm ngắt kết nối thì sao? Core NATS giao tối đa một lần. JetStream có lưu trữ và có thể cấu hình giao lại khi thiếu ACK.                                                                                                                                                                                                                                                                                                                                                      |
| [RabbitMQ](https://www.rabbitmq.com/docs/confirms)                 | Publisher confirm xác nhận bước nào? Consumer ACK xác nhận bước nào? Giới hạn prefetch, giới hạn số lần thử lại và tách message lỗi dai dẳng ra để kiểm tra.                                                                                                                                                                                                                                                                                                                                 |

**Tìm K domain có nhiều lỗi 5xx nhất trong một phút. Có thể lấy top K từng máy rồi gộp không?**

Giả sử cần top 1. Máy thứ nhất đếm A được 6 lỗi, B được 5. Máy thứ hai đếm C được 6, B được 5. Nếu mỗi máy chỉ gửi tên đứng đầu, B biến mất dù có tổng cộng 10 lỗi.

Cộng đủ số lỗi theo domain trước. Với N dòng log, D domain và K nhỏ hơn D, dùng bảng băm để đếm rồi giữ min-heap kích thước K. Chi phí trung bình là `O(N + D log K)`, bộ nhớ `O(D + K)`. Nếu không đủ bộ nhớ, hỏi mức sai số chấp nhận được rồi so các phương án trong [Top K và heavy hitters](/Technology/System Design/Practices/Top K Problem Heavy Hitters).

## Linux, Docker và mạng

**Một điểm hiện diện của CDN (POP) bỗng trả nhiều lỗi 502. Kiểm tra gì trước?**

Khoanh vùng theo POP, khách hàng (tenant), route và thời điểm triển khai. So mã lỗi tại biên với mã do máy chủ gốc (origin) trả về. Nếu chỉ nhóm vừa cập nhật bị lỗi, dừng triển khai hoặc chuyển bớt lưu lượng. Từ phía proxy, đo riêng thời gian phân giải DNS, kết nối, bắt tay TLS và chờ byte đầu tiên.

- Trên Linux, xem socket bằng `ss -s` và `ss -lntp`, tải bằng `top` và `vmstat`, dung lượng đĩa bằng `df -h`. Kiểm tra giới hạn file descriptor và log. PID vẫn hiện với trạng thái `Z` nghĩa là tiến trình đã thoát, còn chờ tiến trình cha thu kết quả.
- Với Docker, xem `docker logs`, `docker inspect` và `docker stats`. Kiểm tra exit code, `OOMKilled`, cổng ứng dụng đang nghe và mạng nối proxy với container. Nếu nginx không nạp được cấu hình, thử `nginx -t` và kiểm tra tên upstream có phân giải được ngay lúc nạp không. Xác định phiên bản cấu hình đang phục vụ.
- Container Linux dùng chung kernel với host. Namespace giới hạn tài nguyên nhìn thấy, cgroup giới hạn mức sử dụng CPU và bộ nhớ. Lưu dữ liệu cần giữ qua lần thay container ở volume hoặc kho ngoài. Khi dừng, PID 1 cần xử lý hoặc chuyển tiếp `SIGTERM` để ứng dụng ngừng nhận yêu cầu mới và hoàn tất request đang chạy trước hạn.

**Từ lúc gõ tên miền tới lúc nhận response có những bước nào?**

Nếu chưa có bản ghi trong cache, recursive resolver có thể hỏi lần lượt máy chủ gốc DNS, máy chủ tên miền cấp cao rồi máy chủ có thẩm quyền. Bản ghi A và AAAA cho địa chỉ IPv4 và IPv6, CNAME trỏ tới tên khác, bản ghi NS (name server) cho biết máy chủ tên, TXT thường dùng để xác minh. DNS truyền thống dùng UDP hoặc TCP cổng 53. Nếu câu trả lời bị cắt, client có thể hỏi lại qua TCP.

Tên miền phân giải được vẫn có thể trỏ sai đích. So loại và giá trị bản ghi ở máy chủ có thẩm quyền với kết quả resolver trả về. Tính cả TTL của kết quả âm nếu vừa thêm một tên trước đó chưa tồn tại. Khi nhiều POP cùng quảng bá một địa chỉ Anycast, định tuyến mạng còn quyết định client đến POP nào.

**Mất một gói tin thì request nào phải đợi?**

TCP bắt tay `SYN → SYN-ACK → ACK`, truyền luồng byte có thứ tự, gửi lại phần bị mất và kiểm soát luồng cũng như tắc nghẽn. UDP giữ ranh giới từng datagram, không bảo đảm thứ tự hay giao thành công. QUIC xây cơ chế truyền tin cậy và kiểm soát tắc nghẽn trên UDP.

| Giao thức                                             | Khi có nhiều request trên một kết nối                                                                                                                       |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HTTP/1.1                                              | Có thể tái sử dụng kết nối. Nếu dùng pipelining, response phải về theo thứ tự request.                                                                      |
| [HTTP/2](https://www.rfc-editor.org/rfc/rfc9113.html) | Các stream xen kẽ frame trên TCP, dùng HPACK và kiểm soát luồng theo stream lẫn kết nối. Một đoạn TCP bị mất có thể khiến mọi stream cùng đợi.              |
| [HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html) | Dùng QUIC và QPACK. Mất dữ liệu trên một stream thường không buộc stream độc lập khác đợi truyền lại, dù các stream vẫn chia sẻ cơ chế kiểm soát tắc nghẽn. |

**TLS kết thúc ở đâu?**

Nếu proxy giải mã HTTPS tại biên rồi gọi origin qua HTTPS, có hai kết nối TLS riêng. Kiểm tra phiên bản TLS tối thiểu phía client và việc proxy xác minh chứng chỉ origin ở đúng từng chặng.

Trong lần bắt tay [TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html) đầy đủ với chứng chỉ máy chủ, client gửi `ClientHello` kèm thông tin trao đổi khóa, tên máy chủ (SNI) và các giao thức hỗ trợ (ALPN). Sau `ServerHello`, hai bên có thể tính khóa cho phần bắt tay tiếp theo. Máy chủ gửi `EncryptedExtensions`, chứng chỉ, `CertificateVerify` và `Finished`. Client kiểm tra chuỗi tin cậy, hostname, thời hạn, chữ ký và `Finished` trước khi gửi `Finished` của mình. Khi nối lại phiên, dữ liệu 0-RTT có thể bị phát lại. Tránh dùng cho thao tác có thể gây tác dụng lặp. Xem thêm [HTTP, HTTPS và TLS](/Technology/Cloud And DevOps/Concepts/Network/HTTP HTTPS TLS SSL).

## CDN và WAF

**Hai người cùng mở một URL. Khi nào họ được nhận cùng bản cache?**

Trước hết xác định response có được lưu và dùng lại không. Request không có `Authorization` vẫn có thể mang cookie phiên. Nếu dữ liệu phụ thuộc người dùng, bỏ qua cache dùng chung. Với nội dung công khai, khóa cache cần phân biệt tenant, scheme, host, path, tham số làm thay đổi nội dung và các biến thể theo `Vary`.

Theo [HTTP caching](https://www.rfc-editor.org/rfc/rfc9111.html), `private` ngăn cache dùng chung lưu response, `no-store` cấm lưu, còn `no-cache` yêu cầu xác thực lại trước khi dùng. Client có thể gửi `If-None-Match` với ETag đã nhận để lấy 304 khi nội dung vẫn khớp.

Chẳng hạn, client cho biết định dạng nén hỗ trợ qua `Accept-Encoding`. Nếu origin chọn giữa gzip và bản không nén, kiểm tra `Content-Encoding` và `Vary: Accept-Encoding`. So cả số byte truyền, CPU và thời gian chờ nén. Dữ liệu nhỏ hoặc đã nén sẵn có thể không đáng nén lại.

**Vừa purge xong, vì sao bản cũ xuất hiện lại?**

Một request đi tới origin trước lúc purge có thể về sau lúc xóa. Tăng số thế hệ khi purge và chỉ cho ghi cache nếu thế hệ lúc tải vẫn còn hiệu lực. Đo thời gian từng POP ngừng phục vụ bản cũ. Nếu nhiều POP cùng miss, một lớp cache trung gian (origin shield) có thể gộp lượt tải về origin. Đổi lại có thêm một chặng có thể nghẽn. So tỷ lệ hit theo request, theo byte và lượng truy cập còn tới origin.

**Cache hit có cần qua WAF?**

Nếu một quy tắc phải áp dụng cho mọi request, hãy kiểm tra trước khi trả cả bản cache. Sau khi giải mã TLS và xác định tenant, WAF cần diễn giải đường dẫn và tham số nhất quán với origin. Giới hạn số byte quét và thời gian xử lý. Thử quy tắc mới ở chế độ chỉ ghi log, đếm request hợp lệ bị đánh dấu nhầm rồi mới bật chặn cho một nhóm nhỏ. Ngoại lệ cần có phạm vi và ngày hết hạn. Ứng dụng vẫn phải kiểm tra quyền trên tài nguyên.

## Bốn bài system design

Hỏi trước về lưu lượng, số tenant, số POP, độ trễ chấp nhận được và hậu quả khi dữ liệu cũ hoặc sai. Vẽ đường đi bình thường trước. Dành phút cuối để giải thích cách phát hiện lỗi, giảm ảnh hưởng và kiểm tra sau khi khôi phục.

### 1. Phân phối cấu hình và rollback

**Đề bài.** Khách vừa đổi origin và quy tắc WAF. Một POP nhận phiên bản 42 trước 41, một POP mất mạng. Khi nào giao diện được báo thành công?

1. API quản trị kiểm tra quyền trên domain, phiên bản dự kiến, địa chỉ origin có được phép kết nối và quy tắc có biên dịch được không. Lưu bản cấu hình bất biến, nhật ký thay đổi và sự kiện outbox trong một giao dịch. Trả mã thao tác để giao diện theo dõi.
2. POP nhận thông báo rồi tải cấu hình. Dàn thời điểm tải để tránh mọi POP cùng gọi về. Kiểm tra tenant, chữ ký, checksum và phiên bản trước khi chạy thử và đổi con trỏ nguyên tử. Đã áp dụng 42 thì bỏ qua 41. Nếu 42 chỉ chứa phần thay đổi so với 41 mà POP còn ở 40, lấy bản đầy đủ.
3. POP báo về mã POP, phiên bản, hash và kết quả. Nếu có 98 xác nhận hợp lệ trên 100 POP, hiển thị “98/100 đã áp dụng” và chỉ rõ hai nơi còn thiếu. So phiên bản mong muốn với phiên bản đang chạy mỗi khi kết nối lại.
4. Triển khai thử ở một nhóm nhỏ, so 5xx, p95 và số request bị chặn với nhóm giữ nguyên. Nếu 42 lỗi, phát 43 chứa nội dung tốt của 41. Đo thời gian hội tụ và gửi request thử qua chính đường phục vụ người dùng.

**Hỏi thêm.** Nếu thay đổi là thu hồi quyền, POP mất mạng được dùng bản cũ bao lâu? Khi quá hạn, cần chặn phần liên quan hoặc rút POP khỏi luồng phục vụ. Xem [các cách quản lý cấu hình ở biên](/Technology/System Design/Practices/Azure Design Patterns/Edge Workload Configuration Pattern).

### 2. Thống kê lưu lượng và lỗi gần thời gian thực

**Đề bài.** Dashboard cần số request mỗi giây, số byte, tỷ lệ hit, 5xx, p95 và các quy tắc WAF khớp nhiều nhất theo domain. Làm sao làm mới biểu đồ mà không đọc lại toàn bộ log?

Giả sử có 100.000 request mỗi giây, mỗi dòng log dài 500 byte. Đầu vào là 50 MB/s, tương đương 4,32 TB/ngày trước khi nén và nhân bản. Hỏi cần giữ log bao lâu, luồng nào được phép lấy mẫu và luồng nào phải giữ đủ.

- POP ghi vào bộ đệm có giới hạn rồi gửi tới broker. Chia tải theo partition, tách thêm nếu một tenant quá lớn. Consumer loại bản trùng theo mã sự kiện ổn định qua các lần thử lại. Lọc dữ liệu nhạy cảm trước khi lưu log gốc để điều tra hoặc tính lại.
- Tổng hợp theo tenant, domain và phút trong ClickHouse. Tách bảng đếm theo quy tắc để hạn chế số tổ hợp. Dùng thời điểm xảy ra sự kiện để xếp vào cửa sổ. Chọn mốc chờ log muộn (watermark) và quy định lúc nào phải tính lại rồi thay thế một cửa sổ.
- Với tỷ lệ 5xx, cộng số lỗi của mọi máy rồi chia cho tổng request trong cùng khoảng. Với p95, hợp nhất phân bố trước khi lấy phân vị. Ví dụ với histogram cổ điển của [Prometheus](https://prometheus.io/docs/prometheus/latest/querying/functions/), cộng tốc độ tăng của từng bucket theo ngưỡng `le` và dịch vụ.

```promql
histogram_quantile(0.95,
  sum by (le, service) (rate(http_request_duration_seconds_bucket[5m]))
)
```

p95 ước tính mốc thời gian mà khoảng 95% request hoàn tất trong đó. Độ chính xác phụ thuộc cách chia bucket. Trung bình các p95 của từng máy làm mất thông tin về số request và phân bố của chúng.

**Hỏi thêm.** Biểu đồ đột nhiên ít lỗi hơn. Có phải hệ thống đã hồi phục? Xem consumer đang chậm bao lâu, số log bị bỏ khi bộ đệm đầy và thời điểm dữ liệu mới nhất. Hiển thị mốc đó trên giao diện. Lọc tenant ở API và đưa tenant vào khóa cache của dashboard.

### 3. Cấp và gia hạn chứng chỉ TLS cho nhiều domain

**Đề bài.** Khách thay đổi DNS giữa lúc gia hạn. Làm thế nào để HTTPS vẫn hoạt động và tránh cài chứng chỉ cho nhầm tenant?

1. Chuẩn hóa hostname, xác minh quyền quản lý domain rồi tạo yêu cầu ACME. Chỉ cho một job hoạt động trên cùng tập domain và phiên bản cấu hình. Kiểm tra lại quan hệ giữa domain và tenant trước lúc kích hoạt. Nếu đã đổi chủ, hủy job cũ.
2. Với [HTTP-01 và DNS-01](https://letsencrypt.org/docs/challenge-types/), xác định ai có quyền tạo và dọn dữ liệu xác minh. HTTP-01 cần truy cập được token qua cổng 80 ở mọi đường vào. DNS-01 dùng TXT ở `_acme-challenge` và hỗ trợ wildcard. Kiểm tra CAA, chờ bản ghi lan truyền và chỉ xóa TXT do chính job tạo.
3. Giới hạn quyền truy cập khóa riêng qua KMS, HSM hoặc kho bí mật. Gửi tham chiếu và phiên bản tới POP, tránh để khóa xuất hiện trong log hoặc message. Kiểm tra tên miền trong SAN, chuỗi chứng chỉ, thời hạn và khóa có khớp trước khi thay bản đang dùng.
4. Gia hạn sớm, dàn lịch và tăng khoảng chờ giữa các lần thử theo giới hạn của tổ chức cấp chứng chỉ. Nếu xác minh lỗi, giữ chứng chỉ cũ còn hiệu lực khi domain vẫn thuộc đúng tenant. Cảnh báo theo thời gian còn lại. Nếu lộ khóa, thay khóa, thu hồi chứng chỉ và ngăn quay lại bản đã lộ.

**Hỏi thêm.** Đã nhận được chứng chỉ mới mà trình duyệt vẫn báo sắp hết hạn thì kiểm tra gì? Thử bắt tay TLS với đúng SNI ở từng POP và so chứng chỉ thực tế với phiên bản cần phục vụ.

### 4. Giới hạn lưu lượng và cô lập tenant

**Đề bài.** Một khách tăng tải ở nhiều POP. Làm sao tránh cấp cùng hạn mức nhiều lần và giữ độ trễ ổn định cho khách khác?

Hỏi giới hạn toàn cầu có được phép vượt trong lúc mất mạng không. Với token bucket dung lượng B, mỗi giây thêm r token, tối đa B. Mỗi request cần lấy đủ token theo chi phí của nó. Cập nhật số dư và thời điểm nạp trong cùng thao tác nguyên tử, chẳng hạn dưới khóa cục bộ.

Nếu mỗi POP được tự dùng toàn bộ hạn mức, mười POP có thể cấp gấp mười lần. Có thể chia trước từng phần, mỗi lần cấp có mã riêng và thời hạn. Khi phản hồi bị mất, thử lại cùng mã để lấy kết quả cũ. Đừng cấp lại phần chưa biết đã tiêu bao nhiêu. Trần cứng đòi hỏi bộ đếm nhất quán hoặc chia sẵn ngân sách và chấp nhận một nơi còn dư trong khi nơi khác đã hết.

Khi mất liên lạc, POP chỉ dùng phần đã cấp còn hạn. Với thao tác nhạy cảm, hết phần đó thì từ chối. Với nội dung tĩnh, có thể cho dùng hạn mức dự phòng nếu thỏa thuận cho phép. Trả 429 và `Retry-After` khi ước lượng được thời gian chờ.

**Hỏi thêm.** Khách A làm đầy queue thì khách B có phải đợi không? Xác định tenant từ danh tính đã kiểm tra. Tách hạn mức xử lý đồng thời, queue, khóa cache và điều kiện truy vấn theo tenant. Tạo tải lớn ở A rồi đo p95 của B, tỷ lệ 429 và mức vượt trần. Xem [Rate Limiting Pattern](/Technology/System Design/Practices/Azure Design Patterns/Rate Limiting Pattern).

## Bảy bài thực hành

### 1. Đọc pprof khi sao chép dữ liệu

Một bên sản xuất dùng lại buffer ngay sau khi gửi dữ liệu. Bên nhận cần giữ kết quả cũ. Hãy thử thay `bytes.Clone(src)` bằng `src` rồi giải thích vì sao kết quả benchmark có thể đẹp hơn mà phép thử lại thất bại.

Lưu đoạn sau vào `clone_test.go` trong một thư mục trống. [`testing.B.Loop`](https://pkg.go.dev/testing#B.Loop) cần Go 1.24 trở lên.

```go
package payload

import (
	"bytes"
	"testing"
)

func clone(src []byte) []byte {
	return bytes.Clone(src)
}

func TestIndependent(t *testing.T) {
	src := []byte{1, 2}
	dst := clone(src)
	if !bytes.Equal(src, dst) {
		t.Fatal("different content")
	}
	src[0] = 9
	if dst[0] != 1 {
		t.Fatal("shared storage")
	}
}

var result []byte

func BenchmarkClone(b *testing.B) {
	src := make([]byte, 1024)
	b.ReportAllocs()
	for b.Loop() {
		result = clone(src)
	}
}
```

```sh
go mod init example.com/payload
go vet ./...
go test -race ./...
go test -bench=Clone -benchmem -count=5
go test -bench=Clone -cpuprofile=cpu.out -memprofile=mem.out
go tool pprof -top cpu.out
go tool pprof -top -alloc_space mem.out
```

Giữ lại phiên bản vượt qua test để đọc hai profile. Hàm nào tốn CPU? Hàm nào cấp phát nhiều byte? Thử thêm một phiên bản dùng lại buffer đích. Giữ hai kết quả liên tiếp rồi kiểm tra lần ghi thứ hai có làm thay đổi kết quả thứ nhất không. Nếu sao chép cả struct, nhớ kiểm tra từng trường kiểu slice vì bản sao vẫn có thể trỏ tới cùng mảng bên dưới.

### 2. Kiểm tra HTTP/2

Dùng bản curl có hỗ trợ HTTP/2 và một máy chủ thử nghiệm hỗ trợ cả hai giao thức.

```sh
curl -sv --http1.1 -o /dev/null https://go.dev/
curl -sv --http2 -o /dev/null https://go.dev/
```

Đọc kết quả thương lượng ALPN và phiên bản HTTP thực tế. Để kiểm tra multiplex, dùng client có thể gửi nhiều request đồng thời rồi tìm các stream ID khác nhau cùng hoạt động trên một kết nối. Xem frame `WINDOW_UPDATE` cấp thêm dung lượng cho bên gửi và `GOAWAY` báo kết nối sắp ngừng nhận stream mới.

### 3. Thử purge ở hai cache

Mô phỏng hai POP và hai tenant cùng dùng một đường dẫn. Cho mỗi bên đọc lần đầu rồi đọc lại để thấy miss và hit. Giữ một response cũ trên đường về, purge ở cả hai POP rồi mới cho response đó về. Kiểm tra từng tenant nhận đúng nội dung và bản cũ không xuất hiện lại.

### 4. Đếm số lần WAF chặn nhầm

Dùng log giả đã gắn nhãn, trong đó có lượt tải lên hợp lệ với body lớn. Chạy quy tắc giới hạn kích thước ở chế độ chỉ ghi log. Đếm số request hợp lệ bị đánh dấu trên tổng số request hợp lệ. Thêm ngoại lệ cho đúng route và tenant rồi đo lại cả số request vi phạm bị bỏ lọt.

### 5. Gộp hai phút dữ liệu trong ClickHouse

Tạo CSV giả gồm mã sự kiện, tenant, phút, status và độ trễ. Dùng `clickhouse-local` tính tỷ lệ 5xx và p95 từ dữ liệu gốc, chẳng hạn `uniqExact` cho mã sự kiện, `sumIf` cho 5xx và `quantileTDigestState`/`quantileTDigestMerge` cho phân vị. Cho phút đầu có nhiều request hơn hẳn phút sau. Lưu số lỗi, tổng lượt và trạng thái tổng hợp phân vị theo phút rồi gộp lại. So với kết quả ban đầu. Thêm một dòng trùng mã và kiểm tra bước loại trùng.

### 6. Tìm log trong Elasticsearch

Tạo index thử với `tenant` và `rule` kiểu `keyword`, `message` kiểu `text`. Cho hai tenant có cùng câu báo lỗi. Lọc tenant bằng `term`, tìm nội dung bằng `match`, đếm theo quy tắc bằng `terms` aggregation. Kiểm tra cả danh sách kết quả lẫn số đếm chỉ thuộc tenant đã chọn.

### 7. Theo dấu một job bằng OpenTelemetry

Dùng stdout exporter trong test. Tạo span ở bên gửi, truyền trace context trong metadata của message giả rồi lấy ra ở worker để tạo span con. So trace ID và parent span ID ở hai phía. Thử bỏ metadata để quan sát chỗ trace bị đứt. Kiểm tra dữ liệu xuất ra không chứa nội dung message.

## Câu hỏi dành cho người phỏng vấn

Chọn ba câu phù hợp với người đối diện và phần hai bên vừa trao đổi.

- Trong ba tháng đầu, kỹ sư Go sẽ làm nhiều nhất ở API quản trị, tiến trình chạy tại POP hay đường xử lý request? Nhóm đánh giá kết quả bằng cách nào?
- Khi khách đổi cấu hình, lúc nào nhóm báo đã áp dụng xong? Xóa cache và thu hồi quyền có cùng tiêu chí không?
- Sau một sự cố gần đây mà anh chị có thể chia sẻ, nhóm đã thay đổi cách triển khai hay theo dõi hệ thống như thế nào?
- Khi số liệu trên dashboard lệch với log gốc, nhóm ưu tiên cập nhật sớm hay chờ đủ dữ liệu? Người dùng có biết số liệu đang trễ bao lâu không?
- Ai cùng duyệt thiết kế API, ai trực khi có sự cố và khi nào cần chuyển cho nhóm khác?
- Sau buổi này còn những bước nào? Khi nào em có thể nhận phản hồi và liên hệ với ai nếu quá hẹn?

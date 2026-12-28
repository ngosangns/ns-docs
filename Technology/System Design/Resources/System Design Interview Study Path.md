---
area: technology
domain: system-design
type: guide
title: System Design Interview Study Path
description: "Lộ trình học 26 điểm system design theo nhóm, giải thích bằng tiếng Việt đơn giản, ví dụ ngắn và liên hệ với bài toán Laravel 10k req/s."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - system-design
  - interview
  - study-path
---

# System Design Interview Study Path

Danh sách 26 điểm dưới đây được chia sẻ trên mạng như một gợi ý ôn phỏng vấn system design. Bài này không chép nguyên văn mà giải thích từng điểm bằng tiếng Việt đơn giản, kèm một ví dụ ngắn, rồi xếp lại thành lộ trình học 5 giai đoạn. Mỗi điểm được nối với bài [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS) khi có liên quan, vì đó là một ca thực tế dùng được để luyện phản biện.

Cách học một điểm: hiểu khái niệm bằng một câu, kể được một ví dụ, vẽ được sơ đồ đơn giản, rồi nói được đánh đổi. Đừng học thuộc định nghĩa suông.

## Giai đoạn 1: Yêu cầu, mở rộng và giao tiếp cơ bản

Học trước nhóm này vì mọi quyết định kỹ thuật sau đó đều bắt nguồn từ yêu cầu và giới hạn.

### 1. Hiểu yêu cầu trước khi thiết kế

Người phỏng vấn thường chỉ đưa một câu mơ hồ như "thiết kế hệ thống đọc tin". Việc đầu tiên là hỏi lại: có bao nhiêu người dùng, đọc hay ghi nhiều, dữ liệu lớn cỡ nào, chấp nhận trễ bao nhiêu, cần nhất quán mạnh hay không, có cần tìm kiếm, thông báo, thanh toán không. Yêu cầu sai thì kiến trúc đẹp đến mấy cũng vô ích.

Ví dụ: "10.000 request/giây" chưa phải yêu cầu hoàn chỉnh. Cần biết đó là request trả câu chào, đọc cache, đăng nhập hay ghi đơn hàng; độ trễ p95 mong muốn bao nhiêu; chịu lỗi bao nhiêu phần trăm.

Liên hệ Laravel: bài [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS) mở đầu bằng đúng câu hỏi này và có mẫu tin nhắn biến kỳ vọng của khách thành tiêu chí đo được. Xem thêm [Top 10 System Design And Microservices Questions](/Technology/Career/Concepts/Top 10 System Design And Microservices Questions).

### 2. Mở rộng ngang và mở rộng dọc

Mở rộng dọc là nâng cấu hình một máy: thêm CPU, RAM, ổ nhanh hơn. Dễ làm, không phải sửa code nhiều, nhưng có trần phần cứng và vẫn là một điểm chết. Mở rộng ngang là thêm nhiều máy chạy song song sau load balancer. Linh hoạt và chịu lỗi tốt hơn, nhưng đòi hỏi ứng dụng không giữ trạng thái riêng trong một máy, có session chia sẻ, có cách xử lý job và dữ liệu đồng bộ.

Ví dụ: 8 máy 4 core là mở rộng ngang; thay mỗi máy bằng loại 16 core là mở rộng dọc. Thường người ta kết hợp: mỗi máy khoẻ hơn một chút, rồi nhân thêm máy khi tải tăng.

Liên hệ Laravel: bài Laravel Octane tính 8 node, 24 pod; phần lớn ưu điểm mở rộng ngang chỉ phát huy khi DB, Redis và ingress không bị nghẽn trước.

### 3. Đánh đổi giữa latency và throughput

Latency là thời gian một request hoàn tất; throughput là số request xử lý xong mỗi giây. Tăng throughput thường làm latency tăng vì hệ thống xếp hàng hoặc chia sẻ CPU. Kỹ thuật tối ưu gồm giảm việc mỗi request phải làm (cache, index, bỏ query thừa), tăng song song (nhiều worker, nhiều pod), xử lý bất đồng bộ (queue), nén dữ liệu, và đặt giới hạn tải để không sụp hoàn toàn.

Ví dụ: một worker xử lý 10 ms mỗi request thì tối đa 100 request/giây. Nếu 100 request cùng lúc, mỗi request có thể phải chờ 100 ms dù CPU còn rảnh lúc khác.

Liên hệ Laravel: bài Laravel Octane có bảng trần theo worker (48 hay 96 worker) và ngân sách 3,2 ms CPU mỗi request; đây là ví dụ trực tiếp của đánh đổi này.

### 5. HTTP/HTTPS, vòng đời request và header

HTTP là giao thức request-response: client gửi method, đường dẫn, header, body; server trả status code, header, body. HTTPS là HTTP chạy trong TLS để mã hoá đường truyền và xác thực server. Header mang thông tin như Host, Cookie, Authorization, Content-Type, Cache-Control. Hiểu vòng đời giúp biết request đi qua DNS, TCP, TLS, load balancer, reverse proxy, ứng dụng, DB rồi trả về.

Ví dụ: trình duyệt gửi `GET /products` kèm `Accept: application/json`; server trả `200`, `Content-Type: application/json` và body. Nếu thiếu header `Host`, server ảo có thể không biết phục vụ domain nào.

Liên hệ Laravel: TLS thường kết thúc ở ingress; ứng dụng cần biết scheme đúng nhờ proxy tin cậy. Xem thêm [HTTP HTTPS TLS SSL](/Technology/Cloud And DevOps/Concepts/Network/HTTP HTTPS TLS SSL).

### 6. DNS và phân giải tên miền

DNS dịch tên miền dễ nhớ thành địa chỉ IP. Trình duyệt hỏi resolver, resolver hỏi các server có thẩm quyền theo thứ tự root, TLD, tên miền để lấy bản ghi A/AAAA (hoặc CNAME trỏ sang tên khác). DNS có cache TTL nên thay đổi không có hiệu lực tức thì. DNS thường dùng để cân bằng tải đơn giản hoặc chuyển hướng khi một vùng hỏng, nhưng không biết server có đang sống thật hay không nếu không có health check.

Ví dụ: đổi IP server mà TTL đang là 300 giây thì một số người dùng vẫn vào IP cũ thêm vài phút.

Liên hệ Laravel: khách hàng có thể trỏ tên miền vào IP tĩnh của ingress; nếu dùng hai đường Internet, DNS chỉ trỏ được một IP hoặc cần health check/DDNS, không tự động chuyển luồng đang chạy. Xem thêm [Home Network Multi WAN And Firewall](/Technology/Cloud And DevOps/Practices/Home Network Multi WAN And Firewall).

## Giai đoạn 2: Dữ liệu, cache và nhất quán

Đây là nhóm câu hỏi chiếm nhiều thời gian nhất khi thiết kế và cũng là nơi hệ thống thực tế hay hỏng.

### 4. Định lý CAP

CAP nói rằng khi có phân vùng mạng (P), hệ thống phân tán không thể đồng thời đảm bảo nhất quán mạnh (C) và sẵn sàng (A) cho mọi thao tác; phải chọn nghiêng về C hay A. Trên thực tế mạng luôn có thể phân vùng, nên câu hỏi đúng là: khi mất kết nối giữa các node, hệ thống nên từ chối ghi để giữ đúng dữ liệu, hay vẫn nhận ghi để phục vụ và chấp nhận dữ liệu tạm thời lệch? Cần phân biệt Consistency trong CAP (mọi node thấy cùng dữ liệu) với tính nhất quán ACID của transaction.

Ví dụ: Redis Sentinel có thể mất vài ghi vừa xác nhận khi master chết vì replication bất đồng bộ, đổi lại vẫn phục vụ đọc/ghi. Một hệ thống ngân hàng có thể chọn dừng ghi khi không chắc chắn thay vì để hai bên cùng ghi.

Liên hệ Laravel: NDB có replication đồng bộ giữa các bản sao nhưng vẫn có giới hạn; Redis Sentinel chọn hướng sẵn sàng hơn là nhất quán tuyệt đối. Xem thêm [Distributed Systems Problems](/Technology/System Design/Concepts/Distributed Systems Problems).

### 9. SQL (ACID, chuẩn hoá) và các loại NoSQL

SQL truyền thống hỗ trợ transaction ACID: atomic (tất cả hoặc không), consistency (dữ liệu chuyển từ trạng thái hợp lệ sang hợp lệ), isolation (transaction song song không phá nhau), durability (đã commit thì còn sau sự cố). Chuẩn hoá tách dữ liệu thành bảng để tránh trùng lặp, rồi join khi đọc. NoSQL chia thành nhiều họ: key-value (Redis, Memcached), document (MongoDB), wide-column (Cassandra, ScyllaDB), graph (Neo4j). Không có loại nào tốt mọi thứ; chọn theo mẫu truy vấn, yêu cầu nhất quán và mô hình dữ liệu.

Ví dụ: hệ thống đơn hàng có nhiều bảng quan hệ, join và transaction thì SQL hợp lý. Bảng log ghi cực nhanh, đọc theo thời gian thì wide-column hoặc object storage có thể hợp hơn. Quan hệ bạn bè nhiều tầng thì graph database có lợi thế.

Liên hệ Laravel: MySQL/InnoDB phù hợp schema 250 bảng; NDB là MySQL nhưng khác storage engine và giới hạn join/range scan; ScyllaDB không phải drop-in cho Eloquent. Xem thêm [SQL Databases](/Technology/Backend And Database/Concepts/Database Types/SQL Databases), [NoSQL Databases](/Technology/Backend And Database/Concepts/Database Types/NoSQL Databases), [Graph Databases](/Technology/Backend And Database/Concepts/Database Types/Graph Databases).

### 10. Cache: Redis, Memcached, chiến lược và eviction

Cache lưu dữ liệu hay dùng ở chỗ nhanh hơn nguồn gốc. Redis hỗ trợ nhiều kiểu dữ liệu, persistence, replication, Sentinel, Cluster; Memcached đơn giản, chỉ key-value, dễ scale ngang nhưng ít tính năng. Các chiến lược thường gặp: cache-aside (đọc cache trước, miss thì đọc DB rồi ghi cache), write-through (ghi DB và cache cùng lúc), write-back (ghi cache trước, định kỳ ghi DB), read-through. Eviction là cách xoá key khi chạm `maxmemory`: LRU, LFU, random, TTL; chính sách `noeviction` sẽ báo lỗi khi đầy thay vì xoá.

Ví dụ: trang sản phẩm hot đọc 99% từ Redis, chỉ 1% vào DB; khi sản phẩm đổi giá phải xoá cache đúng lúc, nếu không người dùng thấy giá cũ. Cache kiểu write-behind có thể mất dữ liệu nếu cache chết trước khi ghi DB.

Liên hệ Laravel: phần cache URL bằng Redis và cron trong bài Laravel Octane phân tích cửa sổ dữ liệu cũ, `maxmemory`, eviction và cache stampede. Xem thêm [Caching](/Technology/Backend And Database/Concepts/Caching), [Redis](/Technology/Backend And Database/Tools/Redis), [Distributed Cache](/Technology/Backend And Database/Practices/Distributed Cache/Overview And Architecture).

### 11. Blob storage: S3, Google Cloud Storage

Blob storage lưu file nhị phân lớn (ảnh, video, backup, gói cài đặt) theo key phẳng, không sửa từng dòng như database. S3, Google Cloud Storage, Azure Blob đều có độ bền cao, nhân bản nhiều vùng, phân quyền, lifecycle xoá/chuyển tầng lưu trữ, URL có chữ ký để cấp quyền tạm thời. Chúng không phải ổ đĩa POSIX: ghi file là ghi cả object, không append tuỳ ý.

Ví dụ: video HLS gồm một playlist và nhiều đoạn `.ts`; đưa tất cả lên S3, phát qua CDN, client tải từng đoạn theo playlist. Không nên bắt PHP stream cả video qua worker mỗi lần có người xem.

Liên hệ Laravel: bài [HLS Streaming From Google Drive With Laravel](/Technology/Backend And Database/Practices/HLS Streaming From Google Drive With Laravel) mô tả đúng lỗi khi stream video và ffmpeg ngay trong request; thiết kế đúng là transcode một lần rồi lưu segment lên object storage. Xem thêm [Scaling A File Storage Backend](/Technology/System Design/Practices/Scaling A File Storage Backend).

### 12. Sharding và phân vùng ngang

Khi một bảng hoặc một database quá lớn cho một máy, ta chia dữ liệu thành nhiều phần (shard) theo một khoá, ví dụ theo user ID hoặc tenant ID. Mỗi shard nằm trên một máy khác nhau, nên đọc/ghi song song. Phân vùng ngang (horizontal partitioning) là chia theo hàng; phân vùng dọc là tách cột thành bảng/database khác nhau. Cái khó của sharding là chọn khoá chia đều, query xuyên shard, transaction xuyên shard, rebalance khi thêm máy và migration.

Ví dụ: 100 triệu user chia theo `user_id % 16`; query một user chỉ chạm một shard. Nhưng báo cáo "tổng doanh thu toàn hệ thống" phải gom từ 16 shard hoặc làm sẵn kho tổng hợp.

Liên hệ Laravel: Redis Cluster chia 16.384 hash slot; NDB chia dữ liệu theo fragment/key; với MySQL đơn node, nên tối ưu query và index trước khi sharding. Xem thêm [Sharding Partitioning](/Technology/Backend And Database/Concepts/Techniques And Architecture/Sharding Partitioning).

### 13. Replication và các mô hình nhất quán

Replication nhân bản dữ liệu sang nhiều node để chịu lỗi và tăng khả năng đọc. Mô hình leader-follower: mọi ghi vào leader, follower nhận bản sao để đọc và dự phòng; nếu replication bất đồng bộ, follower có thể trễ và đọc thấy dữ liệu cũ. Multi-leader cho phép nhiều nơi cùng nhận ghi, nhưng phải xử lý xung đột. Các mô hình nhất quán hay nhắc: strong consistency (đọc luôn thấy ghi mới nhất), eventual consistency (cuối cùng sẽ đồng bộ), read-your-writes (đọc được ghi của chính mình), causal consistency (giữ nhân quả).

Ví dụ: ghi đơn hàng vào leader, đọc từ follower có thể chưa thấy đơn vừa tạo; nếu bắt người dùng đọc ngay sau khi đặt, cần route đọc đó về leader hoặc đợi follower bắt kịp.

Liên hệ Laravel: Redis Sentinel dùng replication bất đồng bộ; MySQL read replica thường trễ vài ms đến vài giây; load test nên biết đang đọc từ đâu. Xem thêm [Redis](/Technology/Backend And Database/Tools/Redis).

## Giai đoạn 3: Mạng, cân bằng tải và tin cậy

Nhóm này trả lời câu hỏi: nhiều máy thì traffic vào và đi ra sao, khi một máy chết thì chuyện gì xảy ra.

### 7. Load balancer: tầng 4, tầng 7 và thuật toán

Load balancer chia request vào nhiều server phía sau. Tầng 4 (L4) làm việc với TCP/UDP, nhanh, ít hiểu nội dung, dùng được cho mọi giao thức. Tầng 7 (L7) hiểu HTTP, đọc được đường dẫn/header, cho phép route theo path, kết thúc TLS, health check, rewrite, rate limit. Thuật toán phổ biến: round-robin, least connections, weighted, hash theo source IP hoặc cookie để giữ session. Load balancer cũng có thể là nút cổ chai hoặc điểm chết nếu chỉ chạy một máy.

Ví dụ: Nginx/HAProxy/ALB ở L7 chia request `/api` và `/static` cho hai nhóm server; L4 chỉ thấy gói TCP nên không biết URL. Với kết nối WebSocket lâu, least connections thường hợp hơn round-robin.

Liên hệ Laravel: 24 pod Kubernetes nằm sau ingress/ALB; ingress phải đủ khoẻ và cấu hình keep-alive đúng, nếu không client load test tưởng ứng dụng chậm trong khi nút cổ chai là ingress. Xem thêm [Kubernetes](/Technology/Cloud And DevOps/Tools/Kubernetes), [Reverse Proxy](/Technology/Cloud And DevOps/Tools/Reverse Proxy).

### 8. CDN, use case và cache

CDN là mạng máy chủ đặt gần người dùng ở nhiều khu vực, cache nội dung tĩnh hoặc cache được để giảm độ trễ và giảm tải origin. CDN hợp cho ảnh, JS, CSS, video HLS, file tải về; cũng có thể cache API công khai nếu biết quản lý cookie/Authorization/Vary. Cần hiểu TTL, cache key, purge khi nội dung đổi, và chấp nhận dữ liệu cũ trong khoảng TTL.

Ví dụ: một đoạn video HLS được CDN giữ ở node gần người xem; 100.000 người xem cùng một đoạn không cần 100.000 lượt tải từ S3. Nếu không purge, ảnh đổi mà URL giữ nguyên có thể còn bản cũ trên CDN.

Liên hệ Laravel: file tĩnh và segment HLS nên phát qua CDN; API động có phân quyền thì không cache bừa. Xem thêm [HLS Streaming From Google Drive With Laravel](/Technology/Backend And Database/Practices/HLS Streaming From Google Drive With Laravel).

### 14. Failover: active-passive và active-active

Failover là chuyển công việc sang bản dự phòng khi bản chính hỏng. Active-passive: một bên chạy, một bên dự phòng; khi bên chính chết thì bên dự phòng tiếp quản. Cấu hình đơn giản hơn, tránh ghi trùng, nhưng có thời gian chuyển đổi và tài nguyên dự phòng nhàn rỗi. Active-active: cả hai (hoặc nhiều) bên cùng phục vụ; chịu lỗi tốt hơn và tận dụng tài nguyên, nhưng phải xử lý đồng bộ dữ liệu, xung đột ghi và split-brain. Với ứng dụng stateless, active-active nhiều pod dễ; với database thì khó hơn nhiều.

Ví dụ: Redis Sentinel là active-passive ở tầng master (chỉ một master nhận ghi, replica dự phòng). 24 pod Laravel sau ingress là active-active vì mỗi pod không giữ trạng thái riêng.

Liên hệ Laravel: Sentinel chỉ giúp Redis sẵn sàng, không tăng throughput ghi; NDB có nhiều bản sao nhưng vẫn cần hiểu hành vi khi node hỏng. Xem thêm [Redis](/Technology/Backend And Database/Tools/Redis), [Designing For Distributed Failure](/Technology/System Design/Concepts/Designing For Distributed Failure).

### 15. Message queue: RabbitMQ, Kafka, SQS

Message queue giúp các thành phần giao tiếp bất đồng bộ: producer gửi message, broker giữ, consumer xử lý sau. RabbitMQ thiên về message queue truyền thống, routing linh hoạt, ack từng message. Kafka là log phân tán, giữ message theo thứ tự trong partition, mạnh cho event streaming, replay, throughput lớn. SQS là dịch vụ queue managed trên AWS, đơn giản, có FIFO tuỳ chọn. Queue cần tính đến retry, dead-letter queue, idempotency (message có thể bị giao trùng), thứ tự và backpressure.

Ví dụ: đặt hàng thành công thì trả ngay cho khách, còn việc gửi mail, cập nhật kho, tạo hoá đơn đẩy vào queue cho worker xử lý. Nếu worker chết giữa chừng, message được giao lại và worker phải xử lý trùng an toàn.

Liên hệ Laravel: Laravel Queue dùng Redis, database hoặc SQS cho job nền; transcode HLS nên chạy trong queue, không chạy trong request. Xem thêm [Transactional Outbox](/Technology/System Design/Practices/AWS Cloud Design Patterns/Transactional Outbox), [Kafka DLQ And Retry](/Technology/System Design/Practices/Kafka DLQ And Retry).

### 16. Đồng thuận: Paxos và Raft

Trong hệ phân tán, nhiều node cần thống nhất một giá trị hoặc thứ tự sự kiện dù có node chết, mạng chậm. Paxos là họ thuật toán đồng thuận nền tảng; Raft được thiết kế dễ hiểu hơn, chia vai leader, follower, candidate, dùng bầu chọn leader và log nhân bản. Đồng thuận cần đa số phiếu (quorum), nên 3 node chịu được 1 node chết, 5 node chịu được 2. Nó là nền của etcd, Consul, nhiều hệ meta data.

Ví dụ: Kubernetes dùng etcd để lưu cấu hình cụm; nếu mất quá nửa số thành viên etcd, cụm không ghi được cấu hình mới dù các pod vẫn chạy.

Liên hệ Laravel: Redis Sentinel dùng bầu chọn đa số để failover, nhưng không phải đồng thuận cho dữ liệu ứng dụng; MySQL NDB và các hệ cluster cũng có cơ chế riêng. Xem thêm [Quorum](/Technology/System Design/Resources/Quorum).

## Giai đoạn 4: Kiến trúc, giao tiếp và giao dịch

Nhóm này học sau khi đã nắm dữ liệu, cache và mạng, vì nó ghép các mảnh thành hệ thống lớn.

### 17. Kiến trúc hướng sự kiện, Pub/Sub và event sourcing

Event-driven architecture giao tiếp bằng sự kiện "đã xảy ra" thay vì gọi trực tiếp "hãy làm gì". Pub/Sub: publisher phát sự kiện vào topic, nhiều subscriber đăng ký nhận độc lập. Event sourcing lưu toàn bộ lịch sử sự kiện làm nguồn sự thật, trạng thái hiện tại được dựng lại bằng cách phát lại sự kiện; thay vì chỉ lưu trạng thái cuối. Event sourcing mạnh cho audit, replay, nhưng phức tạp: version schema, projection, snapshot, đồng bộ đọc/ghi.

Ví dụ: thay vì gọi trực tiếp EmailService, OrderService phát sự kiện `OrderPlaced`; service mail, kho, điểm thưởng tự nghe và xử lý. Nếu sau này cần thêm dịch vụ phân tích, chỉ cần subscribe thêm, không sửa OrderService.

Liên hệ Laravel: Outbox pattern ghi dữ liệu và sự kiện trong cùng transaction, rồi publisher đọc outbox gửi đi; saga dùng sự kiện để điều phối hoặc thông báo. Xem thêm [Publisher Subscriber Pattern](/Technology/System Design/Practices/Azure Design Patterns/Publisher Subscriber Pattern), [Event Sourcing](/Technology/System Design/Practices/AWS Cloud Design Patterns/Event Sourcing), [Outbox Pattern](/Technology/System Design/Practices/Outbox Pattern).

### 18. Giao dịch phân tán: 2PC, 3PC và saga

Trong microservices, mỗi service có database riêng nên không thể dùng một transaction ACID chung. 2PC (two-phase commit) có coordinator hỏi tất cả service "chuẩn bị được không?", nếu tất cả đồng ý thì ra lệnh commit; nó cho nhất quán mạnh nhưng chậm, khoá tài nguyên và coordinator chết có thể làm treo. 3PC thêm một pha để giảm blocking nhưng vẫn có vấn đề khi mạng phân vùng và ít dùng thực tế. Saga là chuỗi local transaction, mỗi bước commit ngay ở service của nó; nếu một bước lỗi thì chạy compensating transaction để hoàn tác các bước trước. Saga có hai cách điều phối: orchestration (một bộ điều phối trung tâm) và choreography (các service tự phát sự kiện cho nhau). Điểm dễ nói sai: orchestration và choreography là hai cách chạy saga, không phải hai phương án ngang hàng với 2PC/3PC.

Ví dụ: đơn hàng gồm tạo đơn, trừ kho, thanh toán. Nếu thanh toán lỗi, saga hoàn kho, huỷ đơn; không có "rollback" tự động như SQL mà phải viết bước bù. Để chắc chắn không mất sự kiện khi service chết, dùng outbox; để chịu giao trùng, consumer phải idempotent.

Liên hệ Laravel và toàn vault: xem [Distributed Transactions In Microservices](/Technology/System Design/Practices/Distributed Transactions In Microservices), [Saga Pattern](/Technology/System Design/Practices/Azure Design Patterns/Saga Pattern), [Compensating Transaction Pattern](/Technology/System Design/Practices/Azure Design Patterns/Compensating Transaction Pattern), [Transactional Outbox](/Technology/System Design/Practices/AWS Cloud Design Patterns/Transactional Outbox).

### 19. Rate limiting: token bucket và leaky bucket

Rate limiting giới hạn số request mỗi client hoặc mỗi API trong một khoảng thời gian để bảo vệ hệ thống và công bằng. Token bucket: xô có token nạp dần theo tốc độ cho phép, mỗi request lấy một token; cho phép burst tối đa bằng dung lượng xô. Leaky bucket: request xếp vào xô và chảy ra với tốc độ cố định; làm mượt traffic nhưng có thể xếp hàng. Ngoài ra có fixed window, sliding window; chọn thuật toán phụ thuộc muốn cho phép burst hay không, và lưu đếm ở đâu (Redis, local).

Ví dụ: API đăng nhập cho mỗi IP 5 lần/phút; token bucket dung lượng 5, nạp 1 token mỗi 12 giây. Kẻ dò mật khẩu bị chặn, người dùng thật đăng nhập sai vài lần vẫn còn lượt.

Liên hệ Laravel: đăng nhập bcrypt tốn CPU nên cần rate limit riêng; đừng để endpoint đăng nhập kéo sập cả hệ thống. Xem thêm [Rate Limiting Pattern](/Technology/System Design/Practices/Azure Design Patterns/Rate Limiting Pattern), [Request Body Limit And Load Shedding](/Technology/System Design/Practices/Request Body Limit And Load Shedding).

### 20. Thiết kế API: REST, GraphQL, gRPC

REST dùng HTTP method và tài nguyên, dễ hiểu, cache tốt, phổ biến cho API công khai. GraphQL để client chỉ định chính xác trường cần lấy trong một schema, tránh over-fetching/under-fetching, nhưng phức tạp về cache, phân quyền từng trường và giới hạn truy vấn. gRPC dùng HTTP/2 và protobuf, nhị phân, nhanh, hợp cho giao tiếp nội bộ giữa service, nhưng khó gọi trực tiếp từ trình duyệt và cần tooling. Ngoài ra cần chuẩn hoá versioning, mã lỗi, phân trang, idempotency key cho POST quan trọng.

Ví dụ: ứng dụng di động nhiều màn hình cần dữ liệu khác nhau có thể thích GraphQL; backend thanh toán gọi service nội bộ cần độ trễ thấp có thể dùng gRPC; API cho đối tác bên ngoài thường chọn REST dễ tích hợp.

Liên hệ Laravel: API JSON của Laravel thường là REST; chọn một chuẩn và thống nhất mã lỗi, phân trang, rate limit. Xem thêm [API Routing HTTP](/Technology/System Design/Practices/AWS Cloud Design Patterns/API Routing HTTP).

### 21. Microservices, giao tiếp và đánh đổi với monolith

Monolith là một ứng dụng triển khai chung, gọi hàm trong cùng process, transaction ACID dễ. Microservices chia thành nhiều service theo bounded context, mỗi service sở hữu dữ liệu và triển khai độc lập. Microservices giúp team tự chủ, scale từng phần, công nghệ linh hoạt, nhưng đổi lại: giao tiếp mạng có thể lỗi, giao dịch phân tán, debug khó, vận hành nhiều service, chi phí hạ tầng và quan sát tăng. Với hệ thống nhỏ hoặc chưa rõ biên giới, modular monolith thường là lựa chọn hợp lý hơn.

Ví dụ: một sàn nhỏ 250 bảng chạy một Laravel monolith với module rõ ràng có thể nhanh và dễ sửa hơn 20 service gọi nhau. Khi một phần như tìm kiếm hoặc mã hoá video cần scale riêng, tách phần đó ra trước.

Liên hệ Laravel: đừng tách microservices chỉ để né bài toán hiệu năng; nút cổ chai nằm ở DB hoặc query thì tách service không tự giải quyết. Xem thêm [Modular Monolith Vs Microservices](/Technology/System Design/Concepts/Modular Monolith Vs Microservices), [Database In Microservices](/Technology/Backend And Database/Concepts/Microservices/Database In Microservices), [Distributed Transactions In Microservices](/Technology/System Design/Practices/Distributed Transactions In Microservices).

### 22. Xác thực và phân quyền: OAuth, JWT, SSO

Authentication trả lời "bạn là ai"; authorization trả lời "bạn được làm gì". OAuth 2.0 là khung uỷ quyền cho phép ứng dụng bên thứ ba truy cập tài nguyên thay mặt người dùng mà không lộ mật khẩu; OpenID Connect (OIDC) xây trên OAuth 2.0 để xác thực danh tính. JWT là token có payload và chữ ký, service có thể tự kiểm tra mà không gọi DB mỗi request, nhưng khó thu hồi trước hạn, nên thời hạn ngắn kèm refresh token. SSO (Single Sign-On) cho phép một lần đăng nhập dùng cho nhiều ứng dụng, thường qua OIDC/SAML. Session server-side lưu trạng thái ở Redis/DB, dễ thu hồi, nhưng cần lookup mỗi request.

Ví dụ: đăng nhập bằng tài khoản công ty (SSO) để vào Jira và email; service API kiểm tra JWT chữ ký và hạn, còn quyền chi tiết vẫn phải kiểm tra ở service hoặc token scope.

Liên hệ Laravel: đăng nhập bằng bcrypt tốn CPU nên cần rate limit; nếu dùng JWT, đừng quên refresh token, thu hồi và bảo vệ token ở client. Xem thêm [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS) phần đăng nhập.

## Giai đoạn 5: Quan sát, bảo mật và luyện tập

Hệ thống chạy thật không thể cải thiện nếu không đo được; luyện đề giúp nối các mảnh kiến thức.

### 23. Thu thập metrics: Prometheus, Datadog

Metrics là các con số theo thời gian (đếm, gauge, histogram) như số request, tỉ lệ lỗi, độ trễ p95, CPU, RAM, kết nối DB. Prometheus thu thập bằng cách scrape endpoint `/metrics`, lưu chuỗi thời gian, truy vấn bằng PromQL, cảnh báo qua Alertmanager; Datadog là dịch vụ thương mại thu thập metrics, log, trace. Metrics giúp phát hiện xu hướng và cảnh báo, nhưng không thay thế trace chi tiết từng request.

Ví dụ: dashboard cho thấy p95 tăng từ 80 ms lên 400 ms sau khi deploy; đối chiếu CPU, lỗi, DB query để tìm nguyên nhân. Chỉ nhìn CPU trung bình 90% sẽ không biết request nào chậm.

Liên hệ Laravel: bài Laravel Octane đề xuất thu thập request/latency/query/Redis/CPU throttling; Laravel Pulse có sẵn dashboard cho request chậm, query chậm, job.

### 24. Logging và tracing: ELK, OpenTelemetry, Jaeger

Log ghi sự kiện rời rạc; logging tập trung gom log từ nhiều service về một chỗ như Elasticsearch/Logstash/Kibana (ELK) hoặc Loki để tìm kiếm. Tracing theo dõi một request đi qua nhiều service, mỗi bước là một span có thời gian và quan hệ cha-con; OpenTelemetry là chuẩn mở cho trace, metric, log; Jaeger là backend xem trace. Distributed tracing cần truyền trace context qua HTTP/gRPC/queue để các service nối được cùng một trace.

Ví dụ: một đơn hàng chậm 2 giây; trace cho thấy 1,7 giây nằm ở service kho gọi DB, thay vì đoán do gateway. Log có trace ID để gom tất cả dòng log của request đó.

Liên hệ Laravel: dùng OpenTelemetry hoặc Laravel Pulse để thấy request chậm ở bước nào; nhớ sampling để không làm chậm hệ thống.

### 25. Mã hoá dữ liệu và rate limiting cho bảo mật

Mã hoá khi truyền (in transit) dùng TLS/HTTPS để chống nghe lén và giả mạo; mã hoá khi lưu (at rest) dùng mã hoá ổ đĩa, mã hoá cột hoặc dịch vụ lưu trữ có mã hoá. Cần quản lý khoá, xoay khoá, không hard-code secret. Rate limiting cho bảo mật khác rate limiting cho dung lượng: chặn brute force đăng nhập, dò API, spam, scraping; kết hợp WAF, CAPTCHA, khoá tài khoản tạm thời, giới hạn kích thước body. Mã hoá không thay thế kiểm soát truy cập.

Ví dụ: mật khẩu lưu dạng hash bcrypt chứ không mã hoá hai chiều; API qua HTTPS; đăng nhập sai 5 lần bị chặn tạm; backup mã hoá và cất key riêng.

Liên hệ Laravel: bcrypt cố tình chậm, cần rate limit; TLS nên kết thúc ở ingress; đừng để lộ secret trong repo. Xem thêm [HTTP HTTPS TLS SSL](/Technology/Cloud And DevOps/Concepts/Network/HTTP HTTPS TLS SSL).

### 26. Luyện các bài kinh điển

Sau khi nắm 25 điểm, luyện thiết kế các bài quen: rút gọn URL, hệ thống chat, ứng dụng gọi xe, công cụ tìm kiếm, video streaming, sàn thương mại điện tử. Với mỗi bài, đi theo thứ tự: làm rõ yêu cầu, ước lượng tải, thiết kế API, mô hình dữ liệu, sơ đồ thành phần, chọn cache/queue/shard, bàn về lỗi và giám sát. Mục tiêu là biết đánh đổi, không phải nhớ một kiến trúc mẫu.

Ví dụ: với video streaming, phải nghĩ tới upload, transcode thành HLS, lưu segment trên object storage, CDN, xem theo vùng, bản quyền; với URL shortener, phải nghĩ tới sinh mã ngắn không trùng, đọc nhiều hay ghi nhiều, cache và thống kê click.

Liên hệ Laravel: bài [HLS Streaming From Google Drive With Laravel](/Technology/Backend And Database/Practices/HLS Streaming From Google Drive With Laravel) là một bài video streaming thu nhỏ; [Ads Top 4 Worst 1 Puzzle](/Technology/Algorithm/Concepts/Ads Top 4 Worst 1 Puzzle) là bài toán chọn top trong tập lớn; [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS) là bài thiết kế dung lượng thực tế. Các bài khác trong vault: [Instagram Like Photo System Design](/Technology/System Design/Practices/Instagram Like Photo System Design), [Search Engine](/Technology/System Design/Practices/Search Engine), [YouTube Architecture](/Technology/System Design/Practices/YouTube Architecture), [Task Scheduler System Design](/Technology/System Design/Practices/Task Scheduler System Design).

## Thứ tự ôn đề xuất

| Giai đoạn                         | Điểm trong danh sách   | Mục tiêu sau khi học                                            |
| --------------------------------- | ---------------------- | --------------------------------------------------------------- |
| 1. Yêu cầu và giao tiếp           | 1, 2, 3, 5, 6          | Hỏi đúng yêu cầu, ước lượng tải, hiểu một request đi qua đâu    |
| 2. Dữ liệu, cache và nhất quán    | 4, 9, 10, 11, 12, 13   | Chọn đúng loại lưu trữ, cache, shard, replica; hiểu CAP         |
| 3. Mạng, cân bằng tải và tin cậy  | 7, 8, 14, 15, 16       | Biết traffic đi qua load balancer/CDN, queue và failover ra sao |
| 4. Kiến trúc và giao dịch         | 17, 18, 19, 20, 21, 22 | Thiết kế API, service, sự kiện, saga, xác thực, rate limit      |
| 5. Quan sát, bảo mật và luyện tập | 23, 24, 25, 26         | Đo được hệ thống, bảo vệ được hệ thống, luyện đề hoàn chỉnh     |

Nên dành mỗi điểm 20 đến 30 phút: 5 phút đọc khái niệm, 10 phút tự giải thích và vẽ ví dụ, 10 phút tìm một hệ thống thật hoặc bài trong vault để nối vào. Sau khi học xong giai đoạn 4, quay lại bài Laravel 10k RPS và thử trả lời mọi câu hỏi trong đó bằng kiến thức đã học; cách này giúp kiểm tra mình hiểu thật hay chỉ nhớ tên.

## Nguồn tham khảo

- [Microsoft Azure Architecture Center: Saga design pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga)
- [microservices.io: Pattern Saga](https://microservices.io/patterns/data/saga.html)
- [Redis: High availability with Redis Sentinel](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/)
- [Redis: Key eviction](https://redis.io/docs/latest/develop/reference/eviction/)
- [MySQL NDB Cluster core concepts](https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-basics.html)
- [OpenTelemetry: What is OpenTelemetry](https://opentelemetry.io/docs/what-is-opentelemetry/)

> **See also:** [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS) · [Distributed Transactions In Microservices](/Technology/System Design/Practices/Distributed Transactions In Microservices) · [Ads Top 4 Worst 1 Puzzle](/Technology/Algorithm/Concepts/Ads Top 4 Worst 1 Puzzle) · [Top 10 System Design And Microservices Questions](/Technology/Career/Concepts/Top 10 System Design And Microservices Questions)

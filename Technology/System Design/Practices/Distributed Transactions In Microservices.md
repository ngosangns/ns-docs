---
area: technology
domain: distributed-transactions
type: guide
title: Distributed Transactions In Microservices
description: "Giải thích giao dịch phân tán trong microservices bằng ví dụ đặt hàng, thanh toán, kho: 2PC, 3PC, saga, orchestration, choreography, bù trừ, outbox, idempotency và khi nào nên tránh."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - microservices
  - distributed-transactions
  - saga
  - outbox
resource: https://learn.microsoft.com/en-us/azure/architecture/patterns/saga
---

# Distributed Transactions In Microservices

Trong một ứng dụng monolith dùng một database, muốn tạo đơn hàng, trừ kho và trừ tiền thì gói cả ba vào một transaction ACID là xong: hoặc tất cả cùng thành công, hoặc rollback sạch. Khi tách thành microservices, mỗi service có database riêng, không có transaction chung nào bao trùm cả ba service. Bài này giải thích các cách xử lý bằng một ví dụ xuyên suốt: khách đặt hàng, hệ thống tạo đơn, trừ kho và thanh toán.

Một nhầm lẫn hay gặp là xếp 2PC, 3PC, orchestration và choreography ngang hàng nhau rồi bảo "chọn một trong bốn". Cách hiểu đúng: 2PC và 3PC là các giao thức commit phân tán; saga là một pattern dùng chuỗi local transaction kèm bù trừ; còn orchestration và choreography là hai cách điều phối saga. Bài này sẽ tách bạch từng tầng như vậy.

## Ví dụ xuyên suốt: đặt một đơn hàng

Giả sử hệ thống có ba service:

- **Order Service:** tạo đơn hàng ở trạng thái chờ xử lý.
- **Stock Service:** giữ hoặc trừ số lượng hàng trong kho.
- **Payment Service:** trừ tiền hoặc giữ tiền của khách.

Luồng mong muốn: tạo đơn, trừ kho, thanh toán. Nếu bước thanh toán thất bại thì đơn không được hoàn tất và hàng đã giữ phải được trả lại. Nếu bước trừ kho thất bại thì đơn phải bị huỷ, chưa được trừ tiền.

Ràng buộc: mỗi service chỉ commit được trên database của mình; gọi HTTP giữa các service có thể timeout, mất mạng, hoặc trả lời chậm. Ta không biết một lời gọi thất bại là service kia chưa làm gì hay đã làm xong rồi mới mất phản hồi. Đây là lý do cần idempotency và bù trừ, không chỉ cần try/catch.

## 2PC và 3PC: nhất quán mạnh nhưng đắt

**2PC (two-phase commit)** hoạt động như một cuộc bỏ phiếu có coordinator. Pha 1, coordinator hỏi từng service "bạn chuẩn bị commit được không?". Mỗi service làm phần việc, giữ khoá tài nguyên và trả lời đồng ý hoặc từ chối. Pha 2, nếu tất cả đồng ý thì coordinator ra lệnh commit; nếu có ai từ chối thì ra lệnh rollback. Nhờ vậy mọi service commit cùng nhau hoặc cùng bỏ.

Nhược điểm của 2PC: các service phải giữ khoá trong lúc chờ pha 2 nên throughput thấp và dễ nghẽn; coordinator là điểm chết, nếu coordinator chết sau khi các service đã đồng ý thì các service có thể bị treo chờ quyết định; không chịu được phân vùng mạng lớn. Vì vậy 2PC hợp với ít service, giao dịch ngắn, trong cùng một hệ quản trị hoặc môi trường kiểm soát được, chứ không hợp với microservices nhiều service gọi nhau qua mạng công cộng.

**3PC (three-phase commit)** thêm một pha trung gian để giảm thời gian chờ khi coordinator chết. Về lý thuyết nó giảm blocking, nhưng vẫn không giải quyết triệt để khi mạng phân vùng và vẫn cần coordinator, nên hầu như không được dùng trong thực tế; tài liệu về microservices thường chỉ nhắc 2PC như giải pháp cũ cần tránh. Nếu gặp câu hỏi phỏng vấn, nên nói rõ 3PC là biến thể lý thuyết ít dùng, không phải lựa chọn phổ biến ngang saga.

## Saga: chuỗi local transaction và bù trừ

Saga chia giao dịch lớn thành nhiều local transaction, mỗi service tự commit bước của mình rồi phát sự kiện hoặc nhận lệnh để làm bước tiếp theo. Nếu một bước thất bại, saga chạy các **compensating transaction** (giao dịch bù) để hoàn tác các bước đã thành công trước đó. Saga đạt **eventual consistency**: dữ liệu không nhất quán ngay lập tức trong lúc đang chạy, nhưng cuối cùng hội tụ về trạng thái đúng.

Với ví dụ đặt hàng:

1. Order Service tạo đơn ở trạng thái `PENDING`.
2. Stock Service giữ hàng; nếu không đủ hàng, trả lỗi.
3. Payment Service trừ tiền; nếu thất bại, trả lỗi.
4. Nếu Payment thất bại, saga chạy bước bù: Stock nhả hàng đã giữ, Order chuyển sang `CANCELLED`.
5. Nếu thành công, Order chuyển sang `CONFIRMED`.

Bước bù không phải rollback SQL. Nó là một hành động nghiệp vụ mới, ví dụ tạo bút toán hoàn tiền thay vì xoá giao dịch trừ tiền. Có ba loại bước trong saga: bước có thể bù (compensable), điểm không thể quay lại (pivot), và bước phải thử lại cho đến khi xong (retryable) sau pivot. Ví dụ khi đã gửi hàng đi thì không thể bù bằng cách huỷ đơn một cách đơn giản; phải xử lý như một nghiệp vụ hoàn trả riêng.

Saga cũng không có cô lập (isolation) hoàn toàn giữa các giao dịch: một saga khác có thể đọc dữ liệu trung gian chưa hoàn tất, dẫn tới dirty read, lost update, fuzzy read. Các biện pháp giảm thiểu gồm semantic lock (đánh dấu bản ghi đang được xử lý), cập nhật giao hoán được, đọc lại trước khi ghi, hoặc thiết kế trạng thái đơn rõ ràng để nghiệp vụ khác không coi đơn `PENDING` là đơn hoàn tất.

## Orchestration và choreography: hai cách điều phối saga

**Orchestration** có một bộ điều phối trung tâm (orchestrator) biết toàn bộ quy trình: nó gọi Order tạo đơn, gọi Stock giữ hàng, gọi Payment trừ tiền, và khi có lỗi thì gọi các bước bù theo thứ tự. Orchestrator lưu trạng thái từng bước để có thể retry hoặc khôi phục sau khi chết. Cách này dễ hiểu, dễ theo dõi luồng, không tạo phụ thuộc vòng giữa các service; đổi lại orchestrator là điểm phức tạp và có thể thành điểm chết nếu không được thiết kế chịu lỗi.

**Choreography** không có nhạc trưởng: mỗi service phát sự kiện sau khi làm xong, service khác nghe sự kiện để làm bước tiếp theo. Order phát `OrderCreated`, Stock nghe và giữ hàng rồi phát `StockReserved`, Payment nghe và trừ tiền rồi phát `PaymentCompleted` hoặc `PaymentFailed`. Nếu Payment thất bại, Stock nghe `PaymentFailed` để nhả hàng, Order nghe `StockReleased` để huỷ đơn. Cách này lỏng ghép và không có điểm điều phối trung tâm, nhưng khi quy trình lớn lên thì khó theo dõi, dễ tạo vòng phụ thuộc và khó test toàn bộ luồng.

Tài liệu Microsoft về saga và microservices.io đều mô tả đúng hai cách này. Chúng không phải "phương án thay thế 2PC" ở cùng cấp độ: cả orchestration và choreography đều là cách triển khai saga, còn saga là cách thay thế 2PC cho giao dịch kéo dài qua nhiều service.

## Outbox: không đánh mất sự kiện

Một vấn đề thực tế của saga là làm sao cập nhật database và phát sự kiện một cách nguyên tử. Nếu Order Service ghi đơn vào DB thành công rồi gọi message broker phát `OrderCreated` nhưng broker chết, các service khác không bao giờ biết đơn đã tạo. Nếu phát sự kiện trước rồi ghi DB thất bại, các service khác lại xử lý một đơn không tồn tại. Đây là bài toán dual write.

**Transactional Outbox** giải quyết bằng cách ghi dữ liệu nghiệp vụ và ghi sự kiện vào bảng `outbox` trong cùng một transaction database. Sau đó một process riêng đọc bảng outbox và phát sự kiện ra broker (có thể dùng polling hoặc change data capture như Debezium). Nếu transaction rollback thì cả dữ liệu lẫn sự kiện đều không được ghi; nếu ghi thành công thì sự kiện chắc chắn nằm trong outbox để phát lại khi broker hồi phục.

Outbox thường đi kèm ít nhất một lần giao (at-least-once): cùng một sự kiện có thể được phát lại khi publisher retry hoặc sau khi khôi phục. Vì vậy consumer phải **idempotent**: xử lý cùng một message nhiều lần vẫn cho cùng kết quả. Cách làm phổ biến là mỗi message có `message_id` duy nhất; consumer ghi `message_id` đã xử lý vào bảng dedupe trong cùng transaction với việc cập nhật nghiệp vụ; nếu đã có thì bỏ qua. Hoặc thiết kế thao tác tự nhiên idempotent, ví dụ "đặt trạng thái đơn thành CONFIRMED nếu đang PENDING" thay vì "cộng thêm 1".

Idempotency cũng cần cho các bước saga: nếu orchestrator gọi Payment hai lần vì timeout, Payment phải nhận ra cùng một `order_id` và không trừ tiền hai lần. Dùng idempotency key do client hoặc orchestrator gửi kèm; lưu kết quả theo key để trả lại kết quả cũ nếu gọi lại.

## Khi nào nên tránh giao dịch phân tán

Không phải bài toán nào cũng cần saga hay 2PC. Các cách đơn giản hơn thường tốt hơn:

- **Giữ giao dịch trong một service:** gom các bước cần nhất quán mạnh vào cùng một bounded context và cùng database, dùng transaction ACID bình thường. Ví dụ tạo đơn và dòng chi tiết đơn nằm cùng Order Service.
- **Thiết kế để không cần rollback:** kiểm tra điều kiện trước (đủ hàng, đủ số dư) và dùng cập nhật có điều kiện (`UPDATE ... WHERE stock >= ?`) để tránh phải bù nhiều.
- **Chấp nhận eventual consistency:** nhiều nghiệp vụ như gửi mail, cập nhật điểm thưởng, thống kê không cần nhất quán tức thời; dùng message queue và retry là đủ.
- **Dùng một database chung hoặc modular monolith:** nếu các service quá dính nhau và team còn nhỏ, gộp lại thành module trong một ứng dụng có thể giảm rất nhiều phức tạp. Tách microservices chỉ nên làm khi biên giới nghiệp vụ rõ và lợi ích lớn hơn chi phí vận hành.
- **Cân nhắc 2PC chỉ khi thật sự cần nhất quán mạnh:** ví dụ giữa vài hệ thống trong cùng hạ tầng kiểm soát được, chấp nhận độ trễ và độ phức tạp vận hành. Với hệ thống qua Internet nhiều service, 2PC thường là lựa chọn tồi.

Nên quyết định dựa trên mức độ chấp nhận dữ liệu tạm thời lệch và khả năng viết bước bù. Nếu không viết được bước bù có ý nghĩa, saga sẽ không cứu được nghiệp vụ; lúc đó cần thay đổi thiết kế hoặc chấp nhận giao dịch tập trung.

## Liên hệ với lộ trình system design

Bài này là phần giải thích sâu cho hai điểm trong [System Design Interview Study Path](/Technology/System Design/Resources/System Design Interview Study Path): điểm 17 (event-driven architecture, Pub/Sub, event sourcing) và điểm 18 (distributed transactions: 2PC, saga). Nên đọc kèm các note trong vault: [Saga Pattern](/Technology/System Design/Practices/Azure Design Patterns/Saga Pattern), [Saga Choreography](/Technology/System Design/Practices/AWS Cloud Design Patterns/Saga Choreography), [Saga Orchestration](/Technology/System Design/Practices/AWS Cloud Design Patterns/Saga Orchestration), [Compensating Transaction Pattern](/Technology/System Design/Practices/Azure Design Patterns/Compensating Transaction Pattern), [Transactional Outbox](/Technology/System Design/Practices/AWS Cloud Design Patterns/Transactional Outbox), [Outbox Pattern](/Technology/System Design/Practices/Outbox Pattern), [Publisher Subscriber Pattern](/Technology/System Design/Practices/Azure Design Patterns/Publisher Subscriber Pattern).

## Nguồn tham khảo

- [Microsoft Learn: Saga design pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/saga)
- [Microsoft Learn: Compensating Transaction pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction)
- [Microsoft Learn: Transactional Outbox pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/transactional-outbox)
- [microservices.io: Pattern Saga](https://microservices.io/patterns/data/saga.html)
- [microservices.io: Transactional outbox](https://microservices.io/patterns/data/transactional-outbox.html)
- [microservices.io: Idempotent Consumer](https://microservices.io/patterns/communication-style/idempotent-consumer.html)
- [Wikipedia: Two-phase commit protocol](https://en.wikipedia.org/wiki/Two-phase_commit_protocol)
- [Wikipedia: Three-phase commit protocol](https://en.wikipedia.org/wiki/Three-phase_commit_protocol)

> **See also:** [System Design Interview Study Path](/Technology/System Design/Resources/System Design Interview Study Path) · [Saga Pattern](/Technology/System Design/Practices/Azure Design Patterns/Saga Pattern) · [Outbox Pattern](/Technology/System Design/Practices/Outbox Pattern)

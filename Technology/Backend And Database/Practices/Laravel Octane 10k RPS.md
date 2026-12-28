---
area: technology
domain: laravel
type: guide
title: Laravel Octane 10k RPS
description: "Đọc lại cuộc bàn về Laravel Octane trên 8 máy 4 core: phép tính CPU, worker, kết nối DB, NDB, Redis Sentinel, cache URL, đăng nhập bcrypt, load test và mẫu trả lời khách hàng."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - laravel
  - octane
  - swoole
  - performance
  - database
resource: https://laravel.com/docs/13.x/octane
---

# Laravel Octane 10k RPS

## Trả lời ngắn trước khi đi vào chi tiết

**Với 8 máy, mỗi máy 4 core và 8 GB RAM, chạy 24 pod Laravel Octane dùng Swoole, có đạt 10.000 request/giây (req/s) không?**

Không thể kết luận đạt hay không chỉ từ số node. Với dữ kiện trong cuộc bàn, **khả năng đạt 10k req/s cho toàn bộ traffic là thấp, và gần như không đạt nếu phần lớn request là đăng nhập mất hơn 1 giây**. Câu trả lời phụ thuộc vào năm thứ:

1. **Mỗi request thực sự làm gì và tốn bao nhiêu CPU.** Trả về chuỗi "hello world" khác hoàn toàn với đăng nhập, truy vấn nhiều bảng rồi dựng JSON.
2. **Độ trễ trung bình và số worker chạy đồng thời.** Worker ít mà request chậm thì throughput bị chặn, dù CPU còn trống.
3. **Năng lực của database.** Chưa ai đưa cấu hình DB, số node, loại máy, query/request, tỉ lệ đọc/ghi hay kết nối tối đa. Thiếu những số này thì không thể nói DB chịu nổi 10k req/s hay không.
4. **Redis, cache, mạng, ingress và client load test.** Bất kỳ khâu nào cũng có thể là nút cổ chai đầu tiên.
5. **Cách đo và mục tiêu được định nghĩa thế nào.** 10k req/s peak hay kéo dài? p95 bao nhiêu ms? tỉ lệ lỗi cho phép bao nhiêu? endpoint nào chiếm bao nhiêu phần trăm?

Bài viết này là bản tổng hợp từ một cuộc trao đổi kỹ thuật; các tình huống được diễn đạt lại như một ví dụ chung, không nêu danh tính. Những chủ đề liên quan trong vault gồm [Database Connection Pooling](/Technology/Backend And Database/Practices/Database Connection Pooling), [SQL Optimization](/Technology/Backend And Database/Concepts/Core Concepts/SQL Optimization), [MySQL](/Technology/Backend And Database/Tools/MySQL), [Redis](/Technology/Backend And Database/Tools/Redis), [Caching](/Technology/Backend And Database/Concepts/Caching) và [Transaction trong microservices](/Technology/System Design/Practices/Distributed Transactions In Microservices).

Nói cách khác, 10k req/s không phải thuộc tính gắn với 8 node. Nó là kết quả của phép chia giữa công việc mà mỗi request phải làm với năng lực thực tế của cả chuỗi từ load balancer đến PHP, DB, Redis và mạng. Số node chỉ là một mảnh.

### Bảng chốt nhanh các con số

| Hạng mục                         | Cách tính                            | Kết quả                                                               |
| -------------------------------- | ------------------------------------ | --------------------------------------------------------------------- |
| Cấu hình theo người hỏi          | 8 EC2 instance, mỗi máy 4 vCPU, 8 GB | 32 vCPU và 64 GB RAM tổng cộng                                        |
| Pod                              | 24 pod, 3 pod mỗi node               | Nếu chia đều: khoảng 1,33 vCPU và 2,67 GB mỗi pod, chưa trừ overhead  |
| 10k req/s chia đều               | 10.000 / 24 pod                      | Khoảng 417 req/s mỗi pod                                              |
| 10k req/s theo node              | 10.000 / 8 node                      | 1.250 req/s mỗi node                                                  |
| 10k req/s theo core              | 10.000 / 32 vCPU                     | Khoảng 312,5 req/s mỗi vCPU                                           |
| Ngân sách CPU mỗi request        | 32 vCPU / 10.000 req/s               | 3,2 ms CPU/request nếu chạy 100% CPU                                  |
| Ngân sách theo ngưỡng an toàn    | Ở 70% CPU                            | Chỉ còn khoảng 2,24 ms CPU/request                                    |
| Worker Octane mặc định           | Tuỳ CPU limit của pod                | 48 worker nếu mỗi pod limit 1,33 vCPU, hoặc 96 worker nếu không limit |
| Trần theo worker ở 10 ms/request | workers / 0,01 giây                  | 4.800 req/s (48 worker) hoặc 9.600 req/s (96 worker)                  |
| Trần theo worker ở 50 ms/request | workers / 0,05 giây                  | 960 req/s (48 worker) hoặc 1.920 req/s (96 worker)                    |
| Kết nối DB từ app                | Mỗi worker giữ khoảng một kết nối    | Khoảng 48 đến 96 kết nối, không phải 10.000                           |
| Băng thông ở 10k req/s           | 10.000 nhân kích thước response      | 0,8 Gbps với 10 KB/response, 8 Gbps với 100 KB/response               |
| Trần băng thông 40 Gbps          | 40 / 8 = 5 GB/s                      | Chỉ chạm trần nếu response trung bình khoảng 500 KB                   |

Các con số trên là phép tính từ giả định, không phải kết quả đo của hệ thống thật. Mục đích của chúng là cho thấy 10k req/s đòi hỏi gì trước khi bàn đến chuyện mua thêm máy hay đổi database.

## 1. Các thuật ngữ hay bị dùng lẫn

Trong cuộc bàn có chỗ dùng "worker", "node", "pod" lẫn nhau nên tranh luận bị lệch. Trước khi tính toán, cần thống nhất nghĩa.

### Hạ tầng

| Thuật ngữ                             | Nghĩa đơn giản                                                                                                                                                                                                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Node**                              | Một máy chủ. Trong Kubernetes, node là một máy (ở đây là EC2 instance) mà cụm dùng để chạy container. Trong NDB Cluster, "node" lại có nghĩa khác: một tiến trình như ndbd, ndbmtd, ndb_mgmd hay mysqld.                                                            |
| **Pod**                               | Đơn vị nhỏ nhất Kubernetes chạy. Mỗi pod thường chứa một container ứng dụng. Pod được xếp lên node và dùng chung CPU, RAM của node.                                                                                                                                 |
| **Worker (theo nghĩa Kubernetes)**    | Node chạy workload ứng dụng, phân biệt với control plane. Câu "8 workers k8s" trong cuộc bàn nhiều khả năng muốn nói 8 node chạy ứng dụng.                                                                                                                          |
| **Worker (theo nghĩa Octane/Swoole)** | Tiến trình PHP con do Octane hoặc Swoole sinh ra để phục vụ request. Một pod có thể có nhiều worker. Đây là hai nghĩa hoàn toàn khác nhau.                                                                                                                          |
| **Kubernetes (k8s)**                  | Hệ thống điều phối container: xếp pod lên node, khởi động lại pod lỗi, giới hạn CPU/RAM và cân bằng tải.                                                                                                                                                            |
| **CPU request/limit**                 | Request là mức CPU Kubernetes đảm bảo cho pod. Limit là mức tối đa pod được dùng. Vượt limit trong một chu kỳ ngắn, kernel sẽ bóp CPU, gọi là throttling, làm request chậm đi.                                                                                      |
| **Ingress / load balancer**           | Cửa ngõ nhận traffic từ ngoài và chia vào các pod. Thường cũng là nơi kết thúc TLS. Nó có thể là nút cổ chai nếu cấu hình nhỏ hoặc chạy chung node với ứng dụng.                                                                                                    |
| **Load test**                         | Bài đo có kiểm soát: tạo một lượng request theo kịch bản rồi ghi lại throughput, độ trễ, tỉ lệ lỗi. Load test tốt phải mô phỏng đúng loại request, kích thước dữ liệu và cách người dùng gửi request.                                                               |
| **APM**                               | Application Performance Monitoring, công cụ theo dõi ứng dụng: thời gian từng request, trace đi qua những bước nào, query nào chậm, lỗi gì. OpenTelemetry là bộ chuẩn mở cho traces, metrics, logs; Laravel Pulse là công cụ theo dõi hiệu năng có sẵn cho Laravel. |
| **p50, p95, p99**                     | Phân vị độ trễ. p95 = 150 ms nghĩa là 95% request xong trong 150 ms, 5% chậm hơn. Nhìn trung bình dễ bỏ sót nhóm request chậm.                                                                                                                                      |

### Ứng dụng, dữ liệu và cache

| Thuật ngữ                       | Nghĩa đơn giản                                                                                                                                                                                                                                 |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **req/s hay RPS**               | Số request hoàn tất mỗi giây. Cần phân biệt với số request đang xử lý đồng thời (in-flight).                                                                                                                                                   |
| **Laravel Octane**              | Gói chạy Laravel trên các application server như Swoole, Open Swoole, FrankenPHP, RoadRunner. Ứng dụng được khởi động một lần rồi giữ trong bộ nhớ để phục vụ nhiều request.                                                                   |
| **Bootstrap**                   | Bước khởi động framework: nạp autoload, đọc config, đăng ký service provider, khởi tạo container, route... Trong PHP-FPM bước này lặp lại ở mỗi request. Trong Octane nó chạy một lần cho mỗi worker.                                          |
| **PHP-FPM / FastCGI**           | Trình quản lý tiến trình PHP truyền thống. Web server như Nginx chuyển request qua giao thức FastCGI cho các tiến trình PHP-FPM con. Các tiến trình con này sống qua nhiều request, nhưng Laravel vẫn bootstrap lại cho từng request.          |
| **OPcache / preload**           | OPcache lưu bytecode PHP đã biên dịch trong bộ nhớ để không phải đọc và biên dịch lại file mỗi request. Preload là cơ chế nạp trước file PHP vào OPcache khi tiến trình khởi động. Nó nạp code, không tự động nạp dữ liệu từ database.         |
| **Coroutine**                   | Cơ chế cho phép một tiến trình PHP tạm dừng công việc đang chờ I/O (ví dụ chờ DB trả lời) để làm việc khác, rồi quay lại tiếp tục. Swoole hỗ trợ coroutine và runtime hooks, nhưng Octane đang tắt coroutine cho worker phục vụ request HTTP.  |
| **Swoole task worker**          | Tiến trình riêng trong Swoole dùng cho tác vụ phụ. Octane dùng task worker cho `Octane::concurrently` và một số tác vụ nền, không dùng để nhận request HTTP thay worker chính.                                                                 |
| **Octane cache / Swoole table** | Bộ nhớ dùng chung giữa các worker trong cùng một tiến trình server Swoole, thường nằm trong một pod. Nó rất nhanh nhưng mất khi server restart và không dùng chung giữa các pod.                                                               |
| **N+1 query**                   | Lỗi truy vấn: lấy danh sách N bản ghi bằng 1 query, rồi với mỗi bản ghi lại chạy thêm 1 query để lấy quan hệ. 100 sản phẩm thành 101 query thay vì 2 query. Laravel xử lý bằng eager loading với `with()`.                                     |
| **Connection pool**             | Tập kết nối được mở sẵn và tái sử dụng, thay vì mở kết nối mới cho từng request. Trong Octane, mỗi worker giữ kết nối DB của nó, tạo thành một dạng pool cố định theo số worker. NDB có cơ chế connection pool riêng giữa SQL node và cluster. |
| **NDB**                         | MySQL NDB Cluster, storage engine lưu dữ liệu chủ yếu trong bộ nhớ, phân tán trên nhiều data node, có nhiều SQL node phía trước. Khác với MySQL InnoDB thường dùng.                                                                            |
| **Redis Sentinel**              | Hệ thống giám sát và tự động chuyển master cho Redis không dùng Redis Cluster. Nó lo tính sẵn sàng, không lo tăng throughput.                                                                                                                  |
| **Redis Cluster**               | Cách chia dữ liệu Redis ra nhiều node (sharding) để mở rộng cả dung lượng và throughput.                                                                                                                                                       |
| **Cron**                        | Tác vụ chạy định kỳ theo lịch. Trong đoạn bàn cũ, cron được dùng để quét danh sách URL và làm mới cache.                                                                                                                                       |
| **TTL / eviction**              | TTL là thời gian sống của key cache. Eviction là Redis tự xoá key khi chạm giới hạn bộ nhớ `maxmemory`. Key "vĩnh viễn" không có TTL vẫn có thể bị eviction nếu chính sách cho phép.                                                           |
| **DDoS / XSS**                  | DDoS là tấn công làm quá tải hệ thống bằng lượng traffic lớn. XSS là chèn mã độc vào trang web qua dữ liệu người dùng nhập. Cả hai không được giải quyết chỉ bằng việc đổi application server.                                                 |

## 2. Cấu hình thực tế đang bàn là gì

Người hỏi ban đầu viết "8 x 4 core - 8 GB", sau đó làm rõ là **8 node Kubernetes (8 EC2 instance), mỗi node 4 core và 8 GB RAM**, tổng cộng **24 pod, mỗi node 3 pod**, đang chạy ở khoảng **90% CPU khi full tải**. Cách hiểu đúng là 8 máy, mỗi máy 4 core 8 GB, không phải một máy 8 nhân hay một node Swoole 8 x 4 core.

Vài điểm cần nói rõ:

- **Tổng tài nguyên:** 8 x 4 = 32 vCPU và 8 x 8 = 64 GB RAM. Nếu chia đều cho 24 pod thì mỗi pod có khoảng 1,33 vCPU và 2,67 GB RAM. Thực tế mỗi pod còn ít hơn vì hệ điều hành, kubelet, daemonset, ingress và giám sát cũng dùng CPU, RAM.
- **Cấu hình pod chưa được nêu.** Cuộc bàn có hỏi "mỗi pod cấu hình thế nào?" nhưng không thấy trả lời. CPU request/limit, memory limit, số worker Octane, `--workers`, `--task-workers`, `--max-requests` đều là biến số quyết định. Thiếu chúng thì mọi phép tính chỉ là khoảng.
- **"Worker mode" bị mơ hồ.** Người hỏi nói "worker mode" sau khi nhắc 8 EC2 instance và 24 pod. Có thể ý nói 8 node worker của Kubernetes, hoặc nói Octane đang chạy ở chế độ nhiều worker. Hai chuyện này không liên quan nhau.
- **90% CPU hiện tại chưa nói lên điều gì nếu không biết throughput đang phục vụ.** 90% CPU ở 2.000 req/s và 90% CPU ở 8.000 req/s là hai câu chuyện rất khác. Nhưng nếu CPU đang ở 90% khi khách kiểm tra, hệ thống chỉ còn khoảng 10% headroom, không thể gọi là "thoải mái".

## 3. Octane giải quyết việc gì, và không giải quyết việc gì

### 3.1 Octane bỏ được chi phí bootstrap lặp lại

Tài liệu Laravel Octane nói rõ: Octane khởi động ứng dụng một lần, giữ nó trong bộ nhớ rồi đưa request vào. Các service provider chỉ chạy `register` và `boot` một lần khi worker khởi động, sau đó cùng một instance ứng dụng được dùng lại cho các request tiếp theo.

Điều này đúng với mô tả "Octane tối ưu việc bootstrap". Với PHP-FPM, mỗi request vẫn phải đi qua autoload, khởi tạo container, đọc config, đăng ký provider, dựng router... dù tiến trình PHP-FPM có sống từ request trước. Octane cắt phần lặp đó.

Có một chỗ trong cuộc bàn nói chưa chính xác: "Octane giải quyết việc boot lại liên tục giữa các process của FastCGI (PHP-FPM)". PHP-FPM không sinh tiến trình mới cho từng request. Tiến trình con của PHP-FPM phục vụ nhiều request liên tiếp; chỉ khi đặt `pm.max_requests` lớn hơn 0 thì nó mới bị thay sau số request đó (mặc định là 0, không giới hạn). Cái lặp lại ở mỗi request là **bootstrap của Laravel và vòng đời request PHP**, không phải việc khởi động lại process.

### 3.2 Nhưng Octane không nhân đôi tốc độ database

Tài liệu Octane cũng liệt kê những thứ Octane không tự xử lý:

- Kết nối database, Redis, HTTP ra ngoài vẫn giữ nguyên chi phí và độ trễ.
- N+1 query vẫn là N+1 query. Eager loading là việc của code Laravel, không phải của Octane.
- Trạng thái toàn cục và singleton trong ứng dụng có thể bị rò rỉ giữa các request. Tài liệu Octane cảnh báo phải tránh các mảng static tăng mãi hoặc nhét request/container vào constructor của singleton.
- Ứng dụng được giữ trong bộ nhớ nên code lỗi có thể gây memory leak; Octane tự khởi động lại worker sau mỗi 500 request để hạn chế chuyện này.

Nói cách khác, Octane là tối ưu ở tầng vòng đời ứng dụng và tiến trình PHP. Nó không phải tầng tăng tốc query, không phải connection pool thần kỳ cho DB, và không biến một request 100 ms thành 1 ms.

Với file tĩnh như ảnh, CSS, JavaScript, tài liệu Octane khuyến nghị đặt Nginx hoặc web server truyền thống phía trước Octane để phục vụ asset và kết thúc SSL, thay vì để PHP xử lý. Còn file PHP thì OPcache giữ bytecode trong bộ nhớ, preload có thể nạp sẵn code khi khởi động; đây là tối ưu code, không phải tối ưu dữ liệu query.

### 3.3 Một chi tiết quan trọng: worker Octane chạy đồng bộ

Đọc mã nguồn lệnh khởi động Swoole của Laravel Octane sẽ thấy server được cấu hình `enable_coroutine => false`. Nghĩa là worker phục vụ request HTTP không chạy mỗi request trong một coroutine. Mỗi worker xử lý một request theo kiểu đồng bộ: làm xong request hiện tại rồi mới nhận request kế tiếp. Các request khác có thể đang chờ trong hàng đợi của Swoole, nhưng một worker không tự chuyển sang request khác khi đang chờ DB trả lời.

Octane có tính năng `Octane::concurrently` dùng Swoole task worker để chạy vài việc song song trong một request, nhưng task worker là tiến trình riêng và không phải cơ chế để mỗi worker phục vụ nhiều request HTTP cùng lúc.

Điều này dẫn tới giới hạn thứ hai, song song với giới hạn CPU:

```
Throughput tối đa theo worker = số worker phục vụ request / độ trễ trung bình (giây)
```

Ví dụ 48 worker, mỗi request mất trung bình 20 ms thì trần là 48 / 0,02 = 2.400 req/s, dù CPU có thể còn dư vì worker đang ngồi chờ DB hoặc chờ mạng.

### 3.4 Số worker Octane thực tế là bao nhiêu?

Tài liệu Octane nói mặc định Octane tạo một worker cho mỗi CPU core, có thể chỉnh bằng `--workers`. Mã nguồn Octane 2.x còn đọc CPU quota trong cgroup của container: nếu pod có CPU limit, số worker tự động bằng `ceil(quota / period)`. Nếu không có CPU limit, nó mới lấy số CPU mà Swoole thấy được.

Với 3 pod trên một node 4 core:

| Cách cấu hình pod                        | `--workers=auto` ra bao nhiêu worker mỗi pod | Tổng worker phục vụ request                                 |
| ---------------------------------------- | -------------------------------------------- | ----------------------------------------------------------- |
| Không đặt CPU limit, Swoole thấy 4 core  | 4                                            | 24 x 4 = 96                                                 |
| CPU limit chia đều 1,33 core mỗi pod     | ceil(1,33) = 2                               | 24 x 2 = 48                                                 |
| CPU limit 1 core mỗi pod                 | 1                                            | 24                                                          |
| Đặt tay `--workers=4` dù limit 1,33 core | 4                                            | 96, nhưng 4 worker tranh nhau 1,33 core và dễ bị throttling |

Ngoài worker phục vụ request, Octane còn tạo task worker với số lượng tương tự nếu để mặc định. Task worker không phục vụ HTTP, nhưng vẫn chiếm bộ nhớ và có thể dùng CPU nếu ứng dụng gọi `Octane::concurrently` hoặc tick. Chúng không được tính vào 48 hay 96 worker phục vụ request ở trên.

## 4. Phép tính đơn giản cho 10k req/s

### 4.1 Chia đều ra sao?

Giả định 8 node, 24 pod, 32 vCPU đều dùng được cho ứng dụng, chưa tính hệ thống phụ:

- Mỗi pod: 10.000 / 24 ≈ **417 req/s**.
- Mỗi node: 10.000 / 8 = **1.250 req/s**.
- Mỗi vCPU: 10.000 / 32 ≈ **312,5 req/s**.

Con số 417 req/s mỗi pod nghe nhỏ, nhưng phải đặt cạnh số worker của pod. Nếu pod chỉ có 2 worker đồng bộ, mỗi worker phải làm khoảng 208 request mỗi giây, tức trung bình dưới 4,8 ms một request ở mức chạy 100% công suất. Nếu pod có 4 worker, mỗi worker phải làm khoảng 104 request mỗi giây, tức dưới 9,6 ms một request. Chưa có thời gian nghỉ, chưa có worker restart, chưa có lúc request phải xếp hàng. Thực tế phải nhanh hơn đáng kể mới giữ được 10k req/s ổn định.

### 4.2 Ngân sách CPU mỗi request

32 vCPU chạy 10.000 req/s nghĩa là mỗi request được phép tiêu trung bình:

```
32 CPU-giây / 10.000 request = 0,0032 CPU-giây = 3,2 ms CPU
```

Nếu muốn giữ CPU ở 70% để còn headroom, ngân sách còn khoảng 2,24 ms CPU mỗi request. Ở 80% là 2,56 ms. Đây là CPU của worker ứng dụng, chưa gồm CPU của database, Redis, ingress hay load test client.

| CPU trung bình mỗi request | Trần ở 100% CPU | Trần ở 70% CPU |
| -------------------------- | --------------- | -------------- |
| 1 ms                       | 32.000 req/s    | 22.400 req/s   |
| 2 ms                       | 16.000 req/s    | 11.200 req/s   |
| 3 ms                       | 10.667 req/s    | 7.467 req/s    |
| 5 ms                       | 6.400 req/s     | 4.480 req/s    |
| 10 ms                      | 3.200 req/s     | 2.240 req/s    |
| 20 ms                      | 1.600 req/s     | 1.120 req/s    |
| 50 ms                      | 640 req/s       | 448 req/s      |
| 100 ms                     | 320 req/s       | 224 req/s      |

Bảng này nói lên bản chất của bài toán. Muốn đạt 10k req/s trên 32 vCPU, ứng dụng phải xử lý xong một request với trung bình khoảng **2 ms CPU hoặc ít hơn** nếu muốn còn headroom. Một request Laravel có query DB, hydrate model, dựng JSON, ghi log thường tốn hơn mức đó khá nhiều. Nhưng phải đo mới biết chắc; không có số đo thì không nên đoán.

### 4.3 Trần theo độ trễ và số worker

Bảng dưới là trần lý thuyết khi các worker luôn bận 100%, tính theo công thức `workers / độ trễ trung bình`. Thực tế thấp hơn.

| Độ trễ trung bình mỗi request | 48 worker   | 96 worker    |
| ----------------------------- | ----------- | ------------ |
| 5 ms                          | 9.600 req/s | 19.200 req/s |
| 10 ms                         | 4.800 req/s | 9.600 req/s  |
| 20 ms                         | 2.400 req/s | 4.800 req/s  |
| 50 ms                         | 960 req/s   | 1.920 req/s  |
| 100 ms                        | 480 req/s   | 960 req/s    |
| 500 ms                        | 96 req/s    | 192 req/s    |
| 1 giây                        | 48 req/s    | 96 req/s     |

Với 48 worker, muốn đạt 10k req/s thì độ trễ trung bình phải dưới 4,8 ms ở mức lý thuyết. Với 96 worker, ngưỡng là dưới 9,6 ms. Đó là những con số rất chặt cho một request có truy vấn DB, chưa nói tới TLS, ingress và mạng.

Nếu phần lớn request là đăng nhập mất hơn 1 giây, trần chỉ còn **48 đến 96 đăng nhập mỗi giây**. Muốn 10k đăng nhập mỗi giây với độ trễ 1 giây thì cần 10.000 request đang xử lý đồng thời, tức 10.000 worker. Không cấu hình nào trong 32 vCPU và 64 GB RAM hiện tại đáp ứng được.

### 4.4 Worker restart sau 500 request

Octane mặc định restart worker sau 500 request để tránh memory leak. Ở 10k req/s, cả cụm sẽ có xấp xỉ:

```
10.000 / 500 = 20 lần restart worker mỗi giây
```

Mỗi lần restart phải bootstrap lại ứng dụng. Nếu bootstrap tốn 20 ms CPU, 20 lần mỗi giây đã ngốn khoảng 0,4 core. Nếu tốn 100 ms CPU, con số là 2 core. Đây chỉ là ví dụ minh hoạ, chưa có số đo bootstrap thật. Nó cho thấy `--max-requests=500` có thể trở thành chi phí đáng kể ở throughput cao. Tăng `--max-requests` giúp giảm chi phí restart nhưng phải cân bằng với nguy cơ memory leak. Phải đo tốc độ tăng RAM của worker và thời gian bootstrap trước khi chỉnh.

### 4.5 Kết nối database

Với Octane, mỗi worker giữ kết nối database của nó qua nhiều request. Trong cấu hình mặc định của Octane, listener `DisconnectFromDatabases` đang bị comment, tức là kết nối không bị đóng sau mỗi request. Vì vậy:

- 48 worker: khoảng 48 kết nối DB thường trực cho mỗi connection name.
- 96 worker: khoảng 96 kết nối DB thường trực.
- Nếu task worker cũng dùng DB, hoặc ứng dụng có nhiều connection (read/write, reporting), hoặc có pod khác như queue worker, cron, migration, giám sát, tổng số kết nối tăng lên.

MySQL mặc định có `max_connections = 151`. Con số này đủ cho 48 đến 96 kết nối ứng dụng nếu không có gì khác dùng chung, nhưng rất dễ chạm trần nếu có thêm service, môi trường staging dùng chung DB, hoặc công cụ giám sát mở nhiều kết nối. Tài liệu MySQL cũng lưu ý giá trị hiệu dụng còn bị giới hạn bởi `open_files_limit`. Không nên đẩy `max_connections` lên 10.000 chỉ vì cần 10k req/s: điều cần là đủ kết nối cho số worker và tầng DB xử lý nổi lượng query, không phải mỗi request một kết nối.

Nếu mỗi request tự mở kết nối mới, hoặc dùng kiến trúc kiểu PHP-FPM với hàng nghìn process, số kết nối đồng thời mới có thể tiến gần 10.000 và làm cạn `max_connections`. Octane tránh được chuyện đó nhờ tái sử dụng kết nối theo worker.

### 4.6 Lượng query database

Giả sử mỗi request chạy trung bình 3 query. Ở 10k req/s, DB phải nhận:

```
10.000 x 3 = 30.000 query/giây
```

Nếu mỗi query tốn 1 ms CPU trên DB, DB cần khoảng 30 core chỉ để chạy query, chưa tính lock, I/O, kết nối và các tác vụ nền. Nếu mỗi query tốn 5 ms CPU, con số là 150 core. Nếu có N+1 query, ví dụ 100 query mỗi request, DB phải nhận 1 triệu query mỗi giây, gần như không khả thi với cấu hình thông thường.

Vì vậy câu "250 bảng, 10.000 user" chưa nói lên nhiều. 10.000 user là tập dữ liệu nhỏ, hoàn toàn có thể nằm gọn trong RAM của DB hoặc cache. 250 bảng chỉ là độ phức tạp schema. Điều quyết định là mỗi endpoint chạy bao nhiêu query, query có index không, có join nhiều bảng không, có N+1 không và DB đang có bao nhiêu core, RAM, storage, topology ra sao. Cuộc bàn chưa hề có cấu hình DB.

### 4.7 Băng thông mạng và câu "CAT8 40Gbps không xử lý kịp"

40 Gbps tương đương 40 / 8 = 5 GB/s. Với 10k req/s, băng thông phụ thuộc kích thước response trung bình:

| Kích thước response trung bình | Băng thông ở 10k req/s | So với 40 Gbps      |
| ------------------------------ | ---------------------- | ------------------- |
| 1 KB                           | 10 MB/s ≈ 0,08 Gbps    | Rất nhỏ             |
| 10 KB                          | 100 MB/s ≈ 0,8 Gbps    | Còn xa              |
| 100 KB                         | 1 GB/s ≈ 8 Gbps        | Còn xa              |
| 500 KB                         | 5 GB/s ≈ 40 Gbps       | Chạm trần lý thuyết |

Chưa tính header TCP/HTTP, TLS, retransmit, traffic giữa các pod hoặc qua overlay network. Tuy vậy, với response thông thường vài KB đến vài chục KB, 40 Gbps không phải nút cổ chai. Câu "LAN cable CAT8 40Gbps cũng không xử lý kịp 10k rps với cấu hình này" vì thế **sai nếu hiểu theo nghĩa băng thông**. 10k req/s không làm no một đường 40 Gbps trừ khi mỗi response rất lớn hoặc có vấn đề về packet per second, TLS handshake, connection tracking hay thiết bị mạng.

Cần tách hai chuyện:

- **CAT8 và 40 Gbps** là chuẩn cáp và chuẩn Ethernet (IEEE 802.3bq-2016 cho 40GBASE-T, thường nêu tối đa 30 m; TIA-568.2-D cũng quy định Cat8). Nó không nói gì về việc EC2 instance hay Kubernetes có bao nhiêu băng thông thực.
- **EC2 instance** có giới hạn mạng theo loại instance. Tài liệu AWS nói băng thông phụ thuộc loại máy, nhiều loại instance nhỏ được ghi "up to" và dùng cơ chế burst credit. Ví dụ trong tài liệu AWS, `c5.xlarge` (4 vCPU) ghi "Up to 10 Gigabit" với baseline 1,25 Gbps. Một luồng TCP đơn lẻ ngoài cluster placement group còn bị giới hạn mềm ở mức 5 Gbps. Vì vậy nếu có nghẽn mạng thật, phải chỉ ra loại instance, baseline/burst đang dùng, số packet, TLS và ingress, không thể đổ cho "cáp CAT8 40 Gbps".

Nếu response 10 KB, 0,8 Gbps vẫn nằm dưới baseline 1,25 Gbps của ví dụ `c5.xlarge`, nên mạng có thể không phải nút cổ chai. Nếu response 100 KB, 8 Gbps vượt baseline và chỉ đạt được khi còn burst credit; lúc đó mạng EC2 mới là vấn đề. Phải đo kích thước response thật và băng thông ingress/egress thay vì tranh luận theo cảm giác.

## 5. Soát từng nhận định trong cuộc bàn

Bảng dưới gom các ý chính trong cuộc bàn, không ghi tên người. Cột "Đánh giá" nói rõ đúng, sai, đúng một phần hay thiếu dữ kiện; các ý được diễn đạt lại theo nội dung, không chép nguyên văn.

| Ý trong cuộc bàn                                                                                                 | Đánh giá                                                                | Giải thích và nguồn                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hỏi "10k req/s" mà chưa nói request làm gì là câu hỏi mơ hồ                                                      | **Đúng**                                                                | Throughput phụ thuộc hoàn toàn vào workload. Cùng phần cứng, endpoint trả hello world và endpoint đăng nhập có trần khác nhau rất xa.                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| In hello world thì 10k ổn, thêm 1000 ký tự lại khác                                                              | **Đúng một phần**                                                       | Hello world chỉ đo chi phí tầng server, không đại diện cho ứng dụng có DB. Ngay cả hello world cũng chưa chắc đạt 10k trên cấu hình này nếu worker ít hoặc TLS/ingress chậm; phải đo. Tài liệu Open Swoole có ví dụ benchmark hello world đạt gần 110K req/s trên máy 4 core 8 GB, nhưng đó là benchmark của nhà cung cấp với HTTP server tối giản, không phải Laravel có DB.                                                                                                                                                                                                    |
| Cần đến 10k req/s cơ à?                                                                                          | **Câu hỏi hợp lý**                                                      | Cần làm rõ 10k là yêu cầu thật hay con số khách hàng đặt ra, peak hay trung bình, endpoint nào chiếm bao nhiêu. Nhưng đặt câu hỏi không có nghĩa là bỏ yêu cầu; vẫn phải làm rõ và đo.                                                                                                                                                                                                                                                                                                                                                                                           |
| 10k req/s với 24 pod là mỗi pod 500 req/s, thoải mái                                                             | **Sai về số học và thiếu cơ sở**                                        | 10.000 / 24 ≈ 417 req/s, không phải 500. Con số 500 tương ứng 12.000 req/s, tức tính thêm 20% headroom. "Thoải mái" không có căn cứ: với 2 đến 4 worker đồng bộ mỗi pod, mỗi worker phải xử lý 104 đến 208 req/s, tức độ trễ trung bình phải dưới 5 đến 10 ms. Hệ thống đang báo 90% CPU càng không cho thấy sự thoải mái.                                                                                                                                                                                                                                                       |
| LAN cáp CAT8 40 Gbps cũng không xử lý kịp 10k rps với cấu hình này                                               | **Sai theo nghĩa băng thông, thiếu số đo nếu muốn nói nghẽn khác**      | 40 Gbps = 5 GB/s. 10k req/s x 10 KB chỉ khoảng 0,8 Gbps. Nếu có nghẽn mạng, phải chỉ ra giới hạn instance, packet rate, TLS, ingress hoặc overlay. Câu này còn nhầm chuẩn cáp với băng thông thực của EC2; xem mục 4.7 và tài liệu mạng EC2 của AWS.                                                                                                                                                                                                                                                                                                                             |
| Octane boot ứng dụng một lần rồi chạy dưới dạng worker, thay vì PHP-FPM bootstrap lại mỗi request                | **Đúng phần cốt lõi, sai một chi tiết**                                 | Tài liệu Laravel Octane xác nhận ứng dụng được boot một lần và giữ trong bộ nhớ. Nhưng PHP-FPM không "boot lại process" mỗi request: tiến trình FPM sống qua nhiều request, chỉ có bootstrap Laravel và vòng đời request PHP lặp lại. `pm.max_requests` mặc định là 0 nên process không bị thay sau mỗi request.                                                                                                                                                                                                                                                                 |
| External connection, N+1 query vẫn còn nguyên                                                                    | **Đúng**                                                                | Octane không tăng tốc query, HTTP client hay I/O. N+1 vẫn là N+1; tài liệu Octane còn cảnh báo thêm về memory leak và trạng thái toàn cục giữa các request.                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Đã tối ưu thời gian bootstrap là chính, query và file coi là giới hạn của network/code                           | **Đúng một phần, thiếu dữ kiện**                                        | Bootstrap là chi phí cố định, tối ưu nó có ích. Nhưng query và đọc file vẫn chiếm thời gian và CPU, đồng thời giữ worker bận. Nếu DB chiếm 80% độ trễ, tối ưu bootstrap không thể kéo throughput lên 10k. Phải profile tỉ lệ thời gian bootstrap, query, Redis, network, render.                                                                                                                                                                                                                                                                                                 |
| "Swoole 8 x 4 core - 8 GB" là một node?                                                                          | **Đã được làm rõ, nhưng câu hỏi đúng vì thiếu dữ kiện**                 | Người hỏi xác nhận đó là 8 EC2 instance, mỗi máy 4 core 8 GB, 24 pod. Cấu hình pod (CPU limit, RAM limit, số worker) vẫn chưa được trả lời, nên chưa thể tính chính xác.                                                                                                                                                                                                                                                                                                                                                                                                         |
| Ứng dụng chịu được thì DB chưa chắc chịu nổi, MySQL sẽ "tèo" trước app PHP                                       | **Đúng một phần, chưa có bằng chứng**                                   | Database thường là nút cổ chai của ứng dụng PHP có truy vấn, nhưng không phải lúc nào cũng vậy. Ứng dụng đang báo 90% CPU cho thấy tầng app cũng gần trần. Chưa có thông số DB, chưa có số đo nên không thể khẳng định DB chết trước.                                                                                                                                                                                                                                                                                                                                            |
| NDB cũng ổn, chỉ cần để ý connection; hạ tầng tốt, query tối ưu thì thoải mái                                    | **Đúng một phần, phần "thoải mái" thiếu dữ kiện**                       | NDB phù hợp với tải OLTP phân tán, đặc biệt truy cập theo khoá chính; tài liệu MySQL xếp e-commerce và high-volume OLTP vào nhóm phù hợp. Nhưng NDB không phải bản nâng cấp thay thế InnoDB cho mọi schema: range scan đắt hơn, DSS/join phức tạp bị giới hạn, savepoint bị bỏ qua, không đảm bảo durable commit trên disk, index prefix không hỗ trợ, replication không dùng GTID. Chuyện connection thì đúng là cần để ý, cả `max_connections` của SQL node lẫn `ndb_cluster_connection_pool`. "Query tối ưu thì thoải mái" là kinh nghiệm, không phải số đo cho workload này. |
| MySQL thì chạy NDB, Redis thì cài Sentinel                                                                       | **Đúng là có giải pháp cho HA, nhưng chưa trả lời bài toán throughput** | Sentinel giúp Redis sẵn sàng khi master chết, không tăng tốc Redis. NDB giải quyết bài toán phân tán dữ liệu nhưng đổi lại nhiều ràng buộc vận hành và query. Cả hai cần được đánh giá bằng benchmark trên workload thật, không phải chọn theo tên công nghệ.                                                                                                                                                                                                                                                                                                                    |
| Bottleneck của 90% ứng dụng PHP nằm ở database                                                                   | **Kinh nghiệm hợp lý, không phải định luật**                            | Con số 90% không có nguồn trong cuộc bàn. Nhiều ứng dụng PHP nghẽn ở DB, nhưng nhiều hệ thống nghẽn ở CPU PHP, Redis, ingress hoặc client load test. Phải đo mới biết.                                                                                                                                                                                                                                                                                                                                                                                                           |
| Một sàn thương mại điện tử từng được kể đạt hơn 3k req/s nhờ Java concurrency                                    | **Chưa kiểm chứng được, không dùng làm chuẩn**                          | Câu chuyện được kể lại, không kèm nguồn, thời điểm, loại endpoint, cấu hình phần cứng, độ trễ hay tỉ lệ lỗi. Kể cả nếu con số đó đúng cho một hệ thống cụ thể, nó không phải trần của Java và cũng không phải trần của PHP. Java hay PHP không phải yếu tố quyết định bằng workload, cache, DB và kiến trúc. Dùng con số này để kết luận hệ thống hiện tại không đạt 10k là suy đoán.                                                                                                                                                                                            |
| Benchmark thử, cài 1 instance rồi nhân lên                                                                       | **Đúng hướng, nhưng nhân tuyến tính có rủi ro**                         | Đo một pod để tìm trần đơn lẻ là việc nên làm. Nhưng 24 pod không nhất thiết cho throughput gấp 24 lần pod đầu tiên, vì chúng dùng chung DB, Redis, ingress, mạng và có thể tranh CPU trên cùng node. Phải test theo bước và test toàn cụm.                                                                                                                                                                                                                                                                                                                                      |
| Đã setup full infra, bên họ load test nhưng đang nghẽn ở phía client                                             | **Có khả năng đúng, đây là giả thuyết cần kiểm chứng**                  | Load test client có thể hết CPU, hết kết nối, hết băng thông hoặc bị giới hạn bởi mô hình closed model. Nhưng "nghẽn ở client" cũng là một lý do rất tiện để giải thích số xấu. Phải xem CPU, mạng, số virtual user của client, cách client tạo tải và đối chiếu với số request server thực nhận.                                                                                                                                                                                                                                                                                |
| Nên thêm APM để debug                                                                                            | **Đúng**                                                                | APM giúp thấy request chậm ở tầng nào, query nào chậm, worker có bận hay không. Nên dùng cùng với metrics hạ tầng và load test, không chỉ nhìn CPU trung bình 90%.                                                                                                                                                                                                                                                                                                                                                                                                               |
| 10k req/s là cực kỳ cao, ứng dụng thông thường có DB khó handle kịp                                              | **Đúng như kinh nghiệm, không phải định luật**                          | 10k req/s là mục tiêu cao với một ứng dụng monolith dùng DB trực tiếp. Nhưng có hệ thống đạt được nhờ cache, read replica, xử lý bất đồng bộ hoặc tách read/write. Kết luận đúng đắn là phải đo, không phải tuyên bố không thể.                                                                                                                                                                                                                                                                                                                                                  |
| Khách hàng cho rằng lượng node như vậy phải đáp ứng từ 10k req/s trở lên và chia sẻ đã từng làm hệ thống lớn hơn | **Thiếu dữ kiện, không thể dùng làm căn cứ kỹ thuật**                   | Số node không quyết định throughput. Kinh nghiệm làm hệ thống lớn hơn là thông tin tham khảo, nhưng không thay thế được định nghĩa workload, độ trễ, tỉ lệ lỗi và kết quả đo trên hệ thống này. Cần chuyển yêu cầu này thành tiêu chí nghiệm thu cụ thể.                                                                                                                                                                                                                                                                                                                         |

## 6. Nói kỹ hơn các hướng được đề xuất trong đoạn bàn cũ

### 6.1 Tự dựng Swoole thuần thay vì Octane

Một người góp ý trong đoạn bàn cũ nói nhiều người thích Octane nhưng mất nhiều thứ hay của Swoole, rồi đề xuất tự dựng HTTP server bằng Swoole thuần, tải sẵn dữ liệu user vào RAM, chống DDoS/XSS, cache theo URL, preload file/view và kết quả, kết hợp PostgreSQL với schema để làm SaaS.

Ý "Octane không dùng hết sức mạnh của Swoole" có cơ sở kỹ thuật. Octane đang tắt coroutine cho worker HTTP (`enable_coroutine => false`) và chỉ mở một phần tính năng Swoole qua API của Octane như task worker, tick, Swoole table, Octane cache. Nếu tự viết HTTP server trên Swoole hoặc Open Swoole, bạn kiểm soát trực tiếp coroutine, runtime hooks, connection pool, vòng đời worker và có thể cho một worker xử lý nhiều request đang chờ I/O cùng lúc. Tài liệu Open Swoole nói khi bật coroutine, mỗi request có một coroutine và scheduler chuyển sang coroutine khác khi một coroutine chờ I/O.

Nhưng đổi sang Swoole thuần không phải là nút tăng tốc miễn phí:

- Bạn phải tự làm hoặc tự chọn routing, middleware, xác thực, session, xử lý lỗi, validation, logging, migration, reload code, giám sát. Octane đang làm sẵn những việc đó cho Laravel.
- Coroutine chỉ giúp khi code thực sự nhường CPU lúc chờ I/O và các thư viện tương thích. Nếu code vẫn chạy query đồng bộ kiểu cũ hoặc tác vụ CPU nặng, coroutine không tăng số core.
- Connection pool của Swoole hoặc PDO pool giúp giảm chi phí mở kết nối, nhưng DB vẫn có giới hạn kết nối và giới hạn CPU. Pool không làm DB nhanh hơn.
- Ứng dụng tự viết server dễ phát sinh lỗi bảo mật và memory leak hơn. Octane đã có sẵn cơ chế reset trạng thái và restart worker; tự làm thì phải tự chịu trách nhiệm.

Vì vậy, nếu mục tiêu chỉ là giảm bootstrap cho Laravel thì Octane đã giải quyết phần lớn. Nếu mục tiêu là tăng mức đồng thời khi request chờ I/O (ví dụ gọi nhiều dịch vụ ngoài, chờ lâu) thì coroutine hoặc kiến trúc bất đồng bộ mới đáng cân nhắc. Trước khi viết lại toàn bộ tầng HTTP, nên đo xem nút cổ chai là CPU PHP, số worker đồng bộ hay DB. Nếu là DB thì đổi server HTTP không cứu được.

### 6.2 Tải sẵn dữ liệu user vào RAM

Ý tưởng: lúc worker khởi động, đọc toàn bộ user từ DB vào một object hoặc mảng trong RAM; request sau chỉ tra trong RAM, không gọi DB cho user.

Với 10.000 user, dữ liệu này rất nhỏ, hoàn toàn có thể nằm trong RAM của từng pod. Nó giảm được một query cho mỗi request và có thể hữu ích cho các endpoint đọc nhiều. Nhưng có mấy cạm bẫy:

- **Mỗi pod giữ một bản sao.** 24 pod là 24 bản sao. Nếu sau này dữ liệu tăng lên hàng triệu bản ghi, bộ nhớ nhân theo số pod.
- **Dữ liệu cũ.** User đổi mật khẩu, đổi quyền hoặc bị khoá thì các pod khác không biết nếu không có cơ chế thông báo. Redis client-side caching có cảnh báo về race condition giữa lúc đọc dữ liệu và lúc nhận thông báo invalidation, và khuyến nghị xoá cache cục bộ khi mất kết nối để tránh dữ liệu cũ.
- **Khởi động lại worker.** Octane restart worker sau mỗi 500 request. Nếu dữ liệu được nạp trong worker, mỗi lần restart lại phải nạp lại, trừ khi dùng bộ nhớ dùng chung như Swoole table hoặc Redis.
- **Bảo mật dữ liệu cá nhân.** Mật khẩu đã băm, token, thông tin cá nhân không nên nằm lâu trong RAM nếu không cần.
- **Không thay thế được index và query tốt.** Cache user giúp bớt một query, nhưng nếu endpoint chính còn N+1 hoặc join nặng thì lợi ích không đáng kể.

Nếu dùng, nên có TTL, version hoặc cơ chế invalidation rõ ràng, đo tỉ lệ hit và theo dõi độ tươi của dữ liệu. Với 10k user, cách đơn giản hơn thường là cache trong Redis hoặc dùng cache của Laravel, thay vì tự quản lý object RAM trong từng worker. Lưu ý Octane cache và Swoole table rất nhanh nhưng chỉ dùng chung giữa các worker trong cùng một server/pod; chúng không chia sẻ giữa 24 pod và sẽ mất khi server restart. Muốn cache dùng chung toàn cụm thì phải dùng Redis hoặc một store mạng tương tự.

### 6.3 Chống DDoS, XSS và cache theo URL

Việc chống DDoS và XSS không đến từ việc chọn Octane hay Swoole thuần:

- **XSS** được phòng bằng cách mã hoá output đúng ngữ cảnh (Blade tự escape theo mặc định nhưng không bảo vệ mọi trường hợp), kiểm tra dữ liệu vào, đặt Content Security Policy và tránh chèn HTML thô từ người dùng.
- **DDoS** cần chặn ở tầng biên như CDN, WAF, rate limit, giới hạn kết nối và phân tán traffic. Ứng dụng tự viết server không tự động chống được DDoS; tệ hơn là có thể tự tạo lỗ hổng mới.
- **Cache theo URI/URL** thường làm ở reverse proxy hoặc CDN cho các GET công khai, ít thay đổi. Nếu làm trong ứng dụng, phải cẩn thận với cookie, header `Authorization`, query string, ngôn ngữ, thiết bị và dữ liệu riêng của từng người dùng. Cache sai khoá có thể trả dữ liệu của người này cho người khác.

Preload file/view là ý hay ở mức code. PHP có OPcache preload để nạp sẵn file PHP vào bộ nhớ khi tiến trình khởi động; template Blade đã compile cũng được lưu ở disk và có thể cache. Tuy nhiên preload không nạp dữ liệu DB và không thay thế được việc tối ưu query hay cache kết quả.

### 6.4 PostgreSQL và schema riêng cho từng tenant

Ý tưởng dùng PostgreSQL, mỗi khách hàng một schema, là mô hình multi-tenant tách dữ liệu theo schema. Nó có ưu điểm cô lập dữ liệu và dễ sao lưu/xoá theo từng khách. Nhưng nó cũng đẻ ra việc riêng:

- Chạy migration trên hàng trăm schema.
- Chọn schema đúng theo tenant cho mỗi kết nối hoặc mỗi query (`search_path`).
- Quản lý connection pool và số kết nối vì mỗi tenant có thể cần cấu hình riêng.
- Sao lưu, khôi phục, nâng cấp và theo dõi dung lượng theo từng schema.

Mô hình này không tự động cho 10k req/s. Nó là quyết định kiến trúc dữ liệu, nên tách khỏi bài toán hiệu năng trước mắt. Nếu hệ thống hiện tại đang dùng MySQL và khách chỉ đang thắc mắc throughput, đổi sang PostgreSQL và schema-per-tenant là một dự án lớn, cần lý do rõ ràng hơn là "nghe nói hay".

### 6.5 NDB và chuyện connection

Người góp ý nói "NDB cũng ổn, để ý connection". Vế thứ hai đúng, nhưng cần hiểu có hai tầng kết nối khác nhau:

1. **Kết nối từ ứng dụng Laravel đến SQL node (mysqld).** Đây là kết nối MySQL bình thường, chịu giới hạn `max_connections` của từng SQL node. Với Octane, 48 đến 96 worker chỉ mở khoảng 48 đến 96 kết nối thường trực, nhưng nếu có nhiều SQL node phía sau load balancer thì phải tính tổng kết nối trên từng SQL node và cấu hình `max_connections` cho phù hợp.
2. **Kết nối từ SQL node vào NDB Cluster.** Đây là kết nối nội bộ theo giao thức NDB, điều khiển bởi `--ndb-cluster-connection-pool`. Mặc định biến `ndb_cluster_connection_pool` là 1, tối đa 63. Khi đặt lớn hơn 1, một tiến trình mysqld dùng nhiều kết nối tới cluster, mỗi kết nối chiếm một API slot với node ID riêng và cần một section `[api]` hoặc `[mysqld]` trong `config.ini`. Tài liệu MySQL khuyến nghị giá trị này nhỏ hơn tổng số core của máy chạy mysqld; đặt lớn hơn có thể làm hiệu năng giảm mạnh. Khi đã dùng connection pool thì không được đặt node ID trong connection string, nếu không sẽ lỗi cấp phát node ID.

Ngoài kết nối, NDB còn có các đặc điểm ảnh hưởng trực tiếp tới 10k req/s và schema 250 bảng:

- Dữ liệu NDB thường nằm hoàn toàn trong RAM của các data node, nên phải tính đủ RAM cho dữ liệu, bản sao và chỉ mục. Muốn có tính sẵn sàng thì cần nhiều data node và nhiều SQL node; cấu hình 3 node tối thiểu không đủ cho production theo tài liệu MySQL.
- NDB phù hợp với truy cập theo khoá chính và ghi phân tán; range scan tốn kém hơn InnoDB, join phức tạp và báo cáo/DSS bị giới hạn.
- Savepoint bị bỏ qua, không có đảm bảo durable commit trên disk, replication không dùng GTID, index prefix không được hỗ trợ. Nếu ứng dụng dùng các tính năng này thì phải kiểm tra lại toàn bộ trước khi chuyển.

Vì vậy "NDB cũng ổn" chỉ đúng với một số loại workload và khi đã benchmark kỹ. Nó không phải nút bấm để biến MySQL hiện tại thành hệ thống chịu 10k req/s. Nếu DB hiện tại dùng InnoDB, việc rẻ hơn là tối ưu index, query, cache và số kết nối trước; chỉ chuyển NDB khi có bằng chứng workload phù hợp và đã tính chi phí vận hành nhiều node.

### 6.6 Cache URL bằng Redis và cron làm mới

Đoạn bàn cũ mô tả một cách xử lý cache:

- Lưu danh sách URL và thời điểm sửa đổi của sản phẩm vào Redis.
- Cache nội dung trang theo URL, để "vĩnh viễn", không xoá cache trong code.
- Một cron chạy tuần tự từng URL ở chế độ NoCache (bỏ qua cache), so thời điểm sửa đổi; nếu khác thì xoá cache cũ và tạo lại.

Cách này có điểm hay: invalidation tập trung ở một chỗ, nghiệp vụ ghi dữ liệu không phải nhớ xoá cache ở mọi nơi, và việc làm mới trang có thể chạy nền thay vì bắt người dùng chờ.

Điểm yếu cũng nhiều:

1. **Dữ liệu cũ có cửa sổ thời gian.** Giữa lúc dữ liệu đổi và lúc cron quét tới URL, người dùng vẫn thấy bản cũ. Cửa sổ này bằng chu kỳ cron cộng thời gian quét hết danh sách.
2. **Quét tuần tự không theo kịp khi danh sách lớn.** Mỗi URL phải gọi NoCache, tức là chạy lại toàn bộ ứng dụng và query. Nếu có 100.000 URL và mỗi lần mất 50 ms, một vòng quét tuần tự đã mất 5.000 giây, chưa kể lúc hệ thống bận. Cron sẽ luôn trễ hoặc ngốn CPU.
3. **Phụ thuộc vào việc cập nhật thời điểm sửa đổi.** Nếu có đường ghi khác không cập nhật timestamp (import trực tiếp, sửa DB bằng tay, job chạy nền), cron sẽ không biết và cache cũ tồn tại mãi.
4. **"Vĩnh viễn" không có nghĩa là luôn tồn tại.** Redis có `maxmemory` và chính sách eviction. Với `allkeys-lru`, key không có TTL vẫn bị xoá khi đầy bộ nhớ; với `noeviction`, lệnh ghi mới sẽ báo lỗi khi đầy. Tài liệu Redis nói rõ các chính sách `volatile-*` chỉ xoá key có TTL và hoạt động như `noeviction` nếu không có key nào có TTL. Nếu Redis restart hoặc bị flush, toàn bộ cache "vĩnh viễn" biến mất và lượng request đổ thẳng vào DB.
5. **Race khi làm mới.** Một request đến đúng lúc cache bị xoá có thể tự dựng lại trang, còn cron cũng dựng lại trang đó. Nhiều request cùng lúc có thể tạo "cache stampede", cùng đổ vào DB cho một URL hot. Cần lock hoặc cơ chế singleflight khi rebuild.
6. **Redis Sentinel không cứu được dữ liệu cache mới ghi.** Redis replication là bất đồng bộ; khi master chết và failover, vài ghi nhận gần nhất có thể mất. Với cache, mất một entry chỉ gây tốn DB, nhưng nếu danh sách URL hoặc timestamp bị mất thì cron có thể bỏ sót invalidation.
7. **Cron chạy ở đâu.** Nếu mọi pod đều chạy cron thì có nhiều bản quét trùng nhau. Nên chỉ một instance hoặc dùng lock phân tán. Nếu cron chết, cache không bao giờ đổi mới.

Cách an toàn hơn là kết hợp nhiều lớp: cache có TTL hợp lý để tự lành, key gắn version hoặc `updated_at` để bản cũ tự bị bỏ qua, invalidation theo sự kiện ghi dữ liệu hoặc outbox, lock khi rebuild, và dùng cron chỉ để vá hoặc làm ấm cache. Nếu vẫn muốn cron quét, hãy chia lô, chạy song song có giới hạn, theo dõi hàng đợi và đo thời gian một vòng quét. "Không xoá cache trong code" là một lựa chọn thiết kế, không phải chân lý; nó đánh đổi độ tươi của dữ liệu lấy sự đơn giản.

### 6.7 Redis Sentinel có làm Redis nhanh hơn?

Không. Tài liệu Redis định nghĩa Sentinel là giải pháp high availability cho Redis không dùng Redis Cluster. Sentinel làm bốn việc: giám sát, thông báo, tự động failover khi master chết, và cung cấp địa chỉ master hiện tại cho client. Nó không chia dữ liệu ra nhiều node và không tăng throughput ghi.

Muốn scale Redis theo chiều ngang thì dùng Redis Cluster, nơi dữ liệu được chia thành 16.384 hash slot trên nhiều master (tối thiểu 3 master, khuyến nghị 6 node gồm 3 master và 3 replica). Sentinel và Redis Cluster là hai công cụ cho hai mục tiêu khác nhau.

Những điểm cần nhớ khi dùng Sentinel:

- Cần ít nhất 3 Sentinel chạy trên các máy độc lập về lỗi (khác máy, khác vùng nếu có thể). Dùng 2 Sentinel là cấu hình không an toàn.
- Client phải hỗ trợ Sentinel để hỏi địa chỉ master và kết nối lại khi failover.
- Redis replication là bất đồng bộ nên có thể mất một số ghi đã được xác nhận nếu master chết trước khi replica nhận được. Có thể giảm rủi ro bằng `min-replicas-to-write` và `min-replicas-max-lag`, nhưng đánh đổi là master ngừng nhận ghi nếu replica lag hoặc mất kết nối.
- Cẩn thận với Docker/NAT khi map port lạ, vì Sentinel tự phát hiện nhau qua địa chỉ mà các instance công bố.

Với 10k req/s, một Redis master khoẻ có thể phục vụ được nhiều lệnh đơn giản nếu không có lệnh nặng hoặc nhiều round trip. Nhưng đừng đoán: cần theo dõi độ trễ Redis, tỉ lệ hit, số lệnh mỗi request, `maxmemory`, chính sách eviction và kích thước value. Mỗi round trip Redis cũng là một lần chờ mạng; pipeline hoặc giảm số lệnh mỗi request mới là cách giảm tải thật.

## 7. Đăng nhập hơn 1 giây: một bài toán riêng, đừng gộp vào throughput chung

Người hỏi nói "thường đăng nhập mất hơn 1s". Đây là manh mối quan trọng nhưng không đủ để kết luận cả hệ thống chậm. Cần tách độ trễ của đăng nhập thành các phần:

- **Băm mật khẩu.** Laravel mặc định dùng bcrypt; cấu hình mặc định của framework đặt `BCRYPT_ROUNDS = 12`, và PHP 8.4 cũng nâng cost mặc định của bcrypt lên 12. Bcrypt cố tình chậm để chống dò mật khẩu. PHP khuyến nghị thời gian băm cho đăng nhập tương tác nên dưới khoảng 350 ms; trên CPU yếu, cost 12 có thể tốn hàng trăm ms. Đây là chi phí CPU thật, không phải "network".
- **Query lấy user và kiểm tra.** Thiếu index trên email/username, join nhiều bảng, hoặc N+1 khi load quan hệ sẽ cộng thêm thời gian.
- **Session, Redis, cookie, ghi log, gọi dịch vụ ngoài.** Mỗi thứ đều có thể thêm vài ms đến vài trăm ms.
- **Cold start, nhiệt độ JIT/OPcache, TLS, DNS, ingress, APM overhead.** Cần đo bằng trace để biết.

Ảnh hưởng lên throughput rất lớn. Nếu một lần đăng nhập tốn 100 ms CPU cho bcrypt, thì 10.000 đăng nhập mỗi giây cần 1.000 CPU-giây mỗi giây, tức 1.000 core, gấp hơn 30 lần 32 vCPU hiện có. Với 32 core, trần lý thuyết ở 100% CPU chỉ khoảng 320 đăng nhập mỗi giây, và ở 70% CPU còn khoảng 224. Nếu bcrypt chỉ tốn 50 ms CPU, trần là 640 và 448. Nếu độ trễ 1 giây phần lớn là chờ I/O, trần theo worker vẫn chỉ 48 đến 96 đăng nhập mỗi giây như bảng ở mục 4.3.

Vì vậy, trước khi kết luận "hệ thống không đạt 10k", phải biết 10k đó là loại request gì. Nếu 10k là toàn bộ request và đăng nhập chỉ chiếm 1% thì đăng nhập chậm không chặn 10k. Nếu phần lớn request là đăng nhập thì bài toán gần như không thể với cấu hình này. Cũng không nên giảm cost bcrypt bừa bãi để lấy số đẹp; phải cân bằng bảo mật, đo trên CPU thật và tách endpoint đăng nhập ra khỏi benchmark chung. Rate limit cho đăng nhập là cần thiết, nhưng không thay thế được việc đo.

## 8. Khách hàng nói gì và nên trả lời thế nào

Khách hàng cho rằng với lượng node như vậy hệ thống phải đáp ứng từ 10k req/s trở lên, và chia sẻ rằng mình từng làm hệ thống lớn hơn. Đây là một cuộc trao đổi qua tin nhắn, không kèm kịch bản đo hay tiêu chí nghiệm thu.

Có mấy điểm cần tách bạch:

- **Kỳ vọng của khách là thật và đáng được tôn trọng.** Họ đang nói 24 pod/8 node phải đạt 10k req/s. Không nên trả lời kiểu "anh nói vậy là không đúng" vì sẽ làm căng thẳng.
- **Nhưng câu "lượng node như thế phải đạt 10k" thiếu định nghĩa.** Đạt cho endpoint nào, dữ liệu gì, độ trễ bao nhiêu, tỉ lệ lỗi bao nhiêu, kéo dài bao lâu. Nếu không thống nhất, mỗi bên hiểu một con số khác nhau.
- **Kinh nghiệm làm hệ thống lớn hơn không thay thế được số đo cho hệ thống này.** Có thể hệ thống cũ đã dùng cache mạnh hơn, DB khác, endpoint đơn giản hơn hoặc phần cứng nhiều hơn. Muốn so sánh phải so cùng workload.
- **Cách xử lý đúng là biến kỳ vọng thành tiêu chí nghiệm thu và cùng đo.** Nói rõ cái gì đang đo được, cái gì chưa, cái gì cần sửa. Không hứa con số chưa đo.

### Mẫu tin nhắn trả lời khách hàng

> Em cảm ơn anh đã chia sẻ thẳng. Em hiểu yêu cầu là cụm 8 node, 24 pod phải đáp ứng từ 10k req/s trở lên, và em không né kỳ vọng đó.
>
> Có một điểm em muốn anh và em thống nhất trước để kết quả đo có ý nghĩa: throughput còn phụ thuộc vào loại request, tỉ lệ đăng nhập, độ trễ p95/p99 mong muốn, tỉ lệ lỗi cho phép và thời gian chạy tải. Cùng cấu hình node nhưng request chỉ đọc cache khác rất xa request có truy vấn DB hoặc đăng nhập. Nếu chỉ nhìn số node thì chưa đủ cơ sở để em hứa 10k, và em cũng không muốn đưa ra con số trước khi đo.
>
> Em đề xuất mình chốt kịch bản load test gồm danh sách endpoint và tỉ lệ gọi, dữ liệu mẫu, p95/p99 mục tiêu, tỉ lệ lỗi, thời gian duy trì và cách đo từ phía server. Sau khi chạy, em sẽ gửi anh kết quả thực tế, chỉ rõ nghẽn ở PHP, DB, Redis, mạng hay phía tạo tải, kèm các việc cần làm để đạt hoặc tiến gần 10k. Hiện tại bên em đã thấy đăng nhập mất hơn 1 giây nên em sẽ đo riêng phần đó để không trộn với bài toán 10k chung.
>
> Em mong anh xác nhận giúp em kịch bản và mốc thời gian để hai bên cùng nhìn một bảng số. Em sẽ báo kết quả ngay sau từng vòng đo.

Mẫu trên không hứa sẽ đạt 10k, không phủ nhận yêu cầu của khách, và đặt ra tiêu chí để hai bên cùng đo. Nếu khách muốn con số 10k ở mọi loại request, nên nói thẳng là cần thêm thông tin và có thể phải thay đổi kiến trúc hoặc mục tiêu, thay vì nhận lời rồi thất hứa.

## 9. Những dữ kiện còn thiếu, cần hỏi lại trước khi tính tiếp

1. **Cấu hình pod:** CPU request, CPU limit, memory limit, `--workers`, `--task-workers`, `--max-requests`, có chạy chung ingress/queue/cron trong cùng pod không.
2. **Cấu hình DB:** loại máy, số core, RAM, storage, InnoDB hay NDB, bao nhiêu node, replica, `max_connections`, `innodb_buffer_pool_size`, chậm ở query nào, có bật slow query log không.
3. **Workload thực:** danh sách endpoint, tỉ lệ gọi, đọc/ghi, đăng nhập chiếm bao nhiêu, số query mỗi request, response size, payload request, có cache không, cache đặt ở đâu.
4. **Mục tiêu đo:** 10k req/s peak hay kéo dài, p50/p95/p99 mong muốn, error rate cho phép, thời gian soak test, môi trường test có giống production không.
5. **Hiện trạng đo được:** throughput ở 90% CPU là bao nhiêu, số worker, CPU throttling, memory, slow query, Redis latency, hit rate, lỗi timeout.
6. **Load test:** công cụ nào, chạy trên máy nào, bao nhiêu virtual user, open hay closed model, client có bị bão hoà CPU/mạng/kết nối không, server ghi nhận bao nhiêu req/s.
7. **Redis:** topology, có bao nhiêu Sentinel, `maxmemory`, policy, persistence, kích thước dữ liệu, client có dùng Sentinel không.
8. **NDB/PostgreSQL:** đã benchmark chưa, có bao nhiêu node, có chấp nhận giới hạn của NDB không, có cần join phức tạp hoặc giao dịch nhiều bảng không.

## 10. Việc nên làm theo thứ tự: đo, tìm nghẽn, sửa

### Bước 1: Chốt định nghĩa 10k với khách hàng

Trước khi tối ưu, cần có một tờ giấy ghi rõ: đo endpoint nào, tỉ lệ bao nhiêu, dữ liệu bao nhiêu, p95/p99 mục tiêu, error rate, thời gian chạy, đo từ đâu và bằng công cụ gì. Nếu không có bước này, mọi tranh luận "đạt hay chưa đạt" đều vô nghĩa. Nên có một endpoint health check đơn giản để đo trần hạ tầng, và một kịch bản hỗn hợp giống traffic thật để đo năng lực ứng dụng.

### Bước 2: Đo hiện trạng trước khi sửa

Cài APM/tracing cho ứng dụng, ví dụ OpenTelemetry hoặc Laravel Pulse, và thu thập tối thiểu:

- **Ứng dụng:** req/s, p50/p95/p99, error rate, thời gian bootstrap, số worker bận, chiều dài hàng đợi, số lần worker restart, số query/request, thời gian query, thời gian Redis, thời gian render.
- **Hạ tầng:** CPU theo pod và node, CPU throttling, RAM, số process, network, ingress, trạng thái pod/restart.
- **Database:** QPS, slow query log, `EXPLAIN` các query chậm, số kết nối đang dùng trên `max_connections`, lock, CPU/RAM của DB.
- **Redis:** latency, hit rate, số lệnh mỗi request, bộ nhớ, eviction, kết nối.
- **Load test client:** CPU, RAM, network, số virtual user, tốc độ tạo request thực tế, lỗi phía client.

Nếu chưa có APM, có thể bắt đầu bằng log, slow query log, metrics của Kubernetes và Prometheus thay vì chờ mua công cụ.

### Bước 3: Tìm nghẽn bằng benchmark có kiểm soát

Chạy thử một pod với workload đại diện để biết trần của một pod và thời gian bootstrap thật. Sau đó tăng dần số pod và số request theo bước, ghi lại điểm đầu tiên độ trễ tăng vọt hoặc lỗi xuất hiện. Dùng mô hình open model như `constant-arrival-rate` của k6 để tạo đúng tốc độ mong muốn; mô hình closed model với số virtual user cố định sẽ âm thầm giảm tải gửi tới server khi server chậm, che mất điểm bão hoà và gây ra coordinated omission. Nếu một máy tạo tải không đủ, dùng nhiều máy và đối chiếu số request server đã nhận.

Khi thấy số xấu, đừng vội kết luận "tại client" hay "tại DB". Kiểm tra đồng thời hai phía: client có bão hoà không, server có nhận đủ request không, DB có bão hoà không, worker có bận hết không. Chỉ khi số liệu ở cả hai phía khớp nhau mới kết luận.

### Bước 4: Sửa theo thứ tự tác động trên chi phí

1. **Sửa query và N+1 trước.** Thêm index còn thiếu, dùng eager loading `with()` cho quan hệ, bỏ query không cần thiết khỏi request, chuyển việc gửi mail/thông báo/ghi log phụ sang queue. Đây thường là thay đổi rẻ và có tác động lớn nhất.
2. **Đo và xử lý riêng đăng nhập.** Đo thời gian bcrypt, query, session, Redis. Cân nhắc rate limit, tách endpoint đăng nhập, tránh để đăng nhập làm nhiễu benchmark chung. Không giảm cost bảo mật một cách tuỳ tiện.
3. **Cấu hình lại pod và Octane.** Đặt CPU request và limit hợp lý để tránh throttling, chọn `--workers` khớp với CPU limit thực tế, giảm `--task-workers` xuống thấp nếu không dùng `Octane::concurrently` để đỡ tốn RAM, theo dõi RAM và điều chỉnh `--max-requests` sau khi đo memory leak. Nếu 3 pod cùng node đều đặt `--workers=4` trong khi limit 1,33 core, chúng sẽ tranh CPU và throttling; cần đo lại.
4. **Xử lý database.** Đảm bảo tổng kết nối app, task worker, queue worker, giám sát không vượt `max_connections`; nếu đọc nhiều, cân nhắc cache hoặc read replica; nếu DB nằm chung node với app, tách ra. Chỉ cân nhắc NDB sau khi benchmark workload thật và hiểu rõ giới hạn về join, range scan, durable commit, vận hành nhiều node. Không đổi DB chỉ vì nghe nói NDB nhanh.
5. **Xử lý Redis.** Dùng Sentinel đủ 3 instance, client biết Sentinel, cấu hình `maxmemory` và eviction policy phù hợp, theo dõi độ trễ và hit rate. Nếu một master không đủ, tính Redis Cluster hoặc giảm số lệnh/round trip bằng pipeline, cache cục bộ hoặc thiết kế lại khoá cache.
6. **Xử lý mạng, ingress và client load test.** Sửa client nếu đó là nút cổ chai, phân tán load generator, dùng keep-alive, kết thúc TLS ở ingress hợp lý, không test qua internet khi đo trần hạ tầng. Nếu mạng instance là giới hạn, nâng loại instance hoặc giảm payload.
7. **Mở rộng ngang tầng app.** Nếu CPU và worker của app là trần thật sự, tăng số pod hoặc số node. Đây là cách dễ hơn nhiều so với scale DB, nhưng chỉ có ích khi DB và các tầng khác còn dư.

### Bước 5: Đo lại và báo cáo bằng số

Sau mỗi nhóm thay đổi, chạy lại cùng kịch bản, so sánh p95/p99, throughput, error rate và CPU. Ghi rõ giả định và giới hạn của từng lần đo. Khi báo khách, đưa ra bảng số thực tế: đạt bao nhiêu req/s ở độ trễ nào, nút cổ chai còn lại là gì, cần thêm gì để lên 10k và chi phí tương ứng. Nếu 10k không đạt trong ngân sách hiện tại, nói rõ trần đạt được và các lựa chọn: tăng hạ tầng, tối ưu thêm, hay điều chỉnh kỳ vọng và SLA.

### Những việc không nên làm

- Không hứa 10k req/s trước khi đo.
- Không kết luận "tại client" hoặc "tại DB" khi chưa có số liệu hai phía.
- Không đổi sang NDB hoặc PostgreSQL chỉ vì nghe nói hợp với hệ thống lớn; đổi DB là dự án lớn và NDB có giới hạn riêng.
- Không tắt kiểm tra bảo mật, giảm cost bcrypt hoặc bỏ rate limit để đạt số đẹp.
- Không dùng câu chuyện sàn thương mại điện tử 3k/s hay "CAT8 40Gbps không kịp" làm căn cứ kỹ thuật.
- Không giữ "cache vĩnh viễn không xoá" mà không có TTL, lock rebuild, theo dõi eviction và kế hoạch khi Redis mất dữ liệu.

## 11. Query chậm, ScyllaDB, Redis và concurrency PHP

Phần này gom thêm các ý từ cuộc bàn về database, query chậm và các cách xử lý đồng thời trong PHP. Đây là các chủ đề gần với bài toán 10k req/s vì chúng quyết định phần lớn thời gian một request giữ worker.

### 11.1 Năm nhóm nguyên nhân query chậm

1. **Thiếu index hoặc index không phù hợp.** Ví dụ `SELECT * FROM users WHERE is_active = 1` trên cột chỉ có hai giá trị đúng/sai. Nếu 90% bản ghi đang active, index trên `is_active` lọc rất kém, optimizer có thể quét cả bảng. Index tốt thường là composite theo thứ tự cột lọc và sắp xếp, ví dụ `(is_active, created_at)`, hoặc bỏ index nếu nó không giúp gì. Cách tìm: `EXPLAIN` xem `type`, `rows`, `Extra`; bật slow query log; đo bằng APM.
2. **Kiểu dữ liệu sai hoặc quá lớn.** Thường gặp là lưu số điện thoại, mã đơn, số tài khoản vào `VARCHAR` dù chỉ đọc/so sánh số, hoặc dùng `VARCHAR(255)` cho mọi cột, dùng `FLOAT` cho tiền. Chiều ngược lại cũng sai: lưu vào số nguyên khi giá trị có số 0 đầu, chữ cái hoặc dài quá giới hạn `BIGINT`. Nên chọn kiểu nhỏ nhất đủ dùng, dùng `DECIMAL` cho tiền, dùng đúng charset/collation. Còn "quá nhiều cột nullable" chủ yếu là vấn đề thiết kế và ngữ nghĩa; nó không phải nguyên nhân chậm chính, đừng quy lỗi cho nullable trước khi kiểm tra index và query.
3. **N+1 query.** Ví dụ lấy 100 đơn hàng rồi trong vòng lặp truy vấn khách hàng của từng đơn: 1 query danh sách cộng 100 query con thành 101 query. Laravel xử lý bằng eager loading: `Order::with('customer')->limit(100)->get()` chỉ còn 2 query. Cách tìm: slow query log có nhiều query giống nhau lặp lại; đếm số query mỗi request; dùng Laravel Pulse hoặc APM.
4. **Join cột khác kiểu hoặc khác charset/collation.** Ví dụ `users.id` là `INT` nhưng `orders.user_id` là `VARCHAR`, hoặc hai bảng cùng kiểu chuỗi nhưng một bảng `utf8mb4_general_ci` và bảng kia `utf8mb4_0900_ai_ci`. MySQL phải chuyển đổi kiểu hoặc so sánh theo collation, khiến index có thể không được dùng. Cách sửa: cho hai cột cùng kiểu, cùng charset và collation; kiểm tra bằng `EXPLAIN` và `SHOW FULL COLUMNS`.
5. **Partition hoặc sharding sau khi query đã tối ưu.** Khi bảng đã có index tốt, query đã gọn nhưng dữ liệu quá lớn hoặc một node không kham nổi I/O, mới tính chia bảng (partition) hoặc chia dữ liệu ra nhiều node (sharding). Làm sớm khi chưa cần thường đổi lấy phức tạp vận hành, join xuyên partition và migration khó hơn. Xem thêm [Sharding Partitioning](/Technology/Backend And Database/Concepts/Techniques And Architecture/Sharding Partitioning) và [SQL Optimization](/Technology/Backend And Database/Concepts/Core Concepts/SQL Optimization).

Công cụ nên dùng để tìm query chậm: slow query log của MySQL (đặt `long_query_time` hợp lý, phân tích bằng `mysqldumpslow` hoặc `pt-query-digest`), `EXPLAIN` và `EXPLAIN ANALYZE`, Performance Schema, APM hoặc Laravel Pulse. Slow query log cho biết query nào chậm và chạy bao nhiêu lần; `EXPLAIN` cho biết vì sao chậm.

### 11.2 Laravel với ScyllaDB và Redis như database

**ScyllaDB** là cơ sở dữ liệu wide-column, tương thích giao thức Cassandra (CQL), không phải MySQL. Nó mạnh ở ghi/đọc phân tán quy mô lớn khi mô hình dữ liệu được thiết kế theo partition key và thường phi chuẩn hoá. Eloquent và Query Builder của Laravel được viết cho cơ sở dữ liệu quan hệ dùng SQL; không có chuyện đổi sang ScyllaDB là "drop-in" cho một schema 250 bảng có join, khoá ngoại và transaction. Muốn dùng ScyllaDB phải thiết kế lại mô hình dữ liệu, viết lớp truy cập riêng và chấp nhận không có join kiểu SQL. Nó có thể hợp cho một bounded context mới chịu tải ghi rất lớn, không hợp để thay thế toàn bộ MySQL đang chạy.

**Dùng Redis phục vụ query (ví dụ dữ liệu kỳ thi) và bật persistence** là hướng hợp lý nếu dữ liệu đọc nhiều, ít đổi và có thể dựng lại từ nguồn gốc. Nhưng cần biết giới hạn: RDB là snapshot định kỳ, khi Redis chết có thể mất vài phút ghi gần nhất; AOF ghi mọi lệnh, với `appendfsync everysec` mặc định có thể mất khoảng một giây dữ liệu khi sự cố; AOF có thể ghi chậm hơn RDB. Tài liệu Redis khuyến nghị dùng cả RDB và AOF nếu muốn mức an toàn cao. Persistence không phải backup: vẫn cần sao lưu RDB/AOF ra nơi khác. Với Sentinel, replication là bất đồng bộ nên failover vẫn có thể mất ghi vừa xác nhận. Vì vậy đừng để Redis là bản lưu gốc của dữ liệu quan trọng như đơn hàng, thanh toán; nếu chỉ là cache hoặc bản đọc dựng lại được thì rủi ro thấp hơn nhiều.

### 11.3 Generators, Fiber, Revolt, AMPHP, ReactPHP và Swoole

- **Generator (`yield`)** là cơ chế duyệt lười (lazy) để tiết kiệm RAM khi xử lý tập dữ liệu lớn. Nó không tạo ra luồng hay coroutine và không làm I/O đồng bộ thành bất đồng bộ. Dùng generator để đọc từng dòng thay vì nạp cả mảng là tốt, nhưng đừng gọi nó là concurrency.
- **Fiber (PHP 8.1+)** là hàm có thể tạm dừng và tiếp tục từ bất kỳ đâu trong call stack. Fiber là viên gạch cấp thấp: bản thân nó không làm `PDO::query()` hay `file_get_contents()` thành không chặn. Muốn có concurrency thật, phải có event loop và các thư viện biết nhường khi chờ I/O; nếu gọi hàm blocking bên trong Fiber, cả process vẫn đứng.
- **Revolt** là event loop dùng nền cho các thư viện async hiện đại của PHP, trong đó có AMPHP 3.
- **AMPHP** cung cấp bộ thư viện async dùng Fiber và Revolt: HTTP client/server, MySQL, PostgreSQL, Redis, socket, process. Nó giúp xử lý nhiều kết nối I/O cùng lúc trong một process, nhưng code phải dùng API async tương ứng; nó không tự tăng tốc tác vụ CPU và không phải plug-in cắm vào Laravel là xong.
- **ReactPHP** là thư viện event-driven, non-blocking I/O với event loop, stream, socket, HTTP client/server, DNS, child process. Tài liệu ReactPHP nói rõ nó non-blocking mặc định và khuyên dùng worker cho I/O blocking. Nó hợp cho server lâu dài, WebSocket, proxy, client đồng thời; không phải drop-in cho một ứng dụng Laravel đồng bộ.
- **Swoole** là extension PHP cung cấp coroutine, runtime hook và HTTP/TCP server. Với coroutine hook, code trông như đồng bộ nhưng các lệnh I/O như PDO mysqlnd, Redis, curl có thể được chuyển thành không chặn. Laravel Octane dùng Swoole nhưng đang tắt coroutine cho worker HTTP; muốn dùng coroutine phải tự dựng server Swoole hoặc đổi cách chạy.

Mô hình cô lập, đồng bộ của PHP (mỗi process làm một việc, không chia sẻ bộ nhớ) có ưu điểm lớn là dễ suy luận, ít lỗi trạng thái, dễ debug. Các mô hình async giúp tăng số request đang chờ I/O trên cùng số core, nhưng đổi lại phức tạp về vòng đời, lỗi lan truyền, backpressure và khó debug hơn. Nếu nút cổ chai là CPU PHP hoặc database, đổi sang async không giải quyết; nếu nút cổ chai là hàng nghìn kết nối đang chờ I/O nhẹ, async mới đáng xem xét. Luôn đo trước khi đổi mô hình.

## Nguồn tham khảo

### Laravel và PHP

- [Laravel Octane: giới thiệu, số worker, `--workers`, `--max-requests`, task worker, memory leak, trạng thái ứng dụng, Nginx, Octane cache và Swoole table](https://laravel.com/docs/13.x/octane)
- [Mã nguồn lệnh khởi động Swoole của Octane: `enable_coroutine => false`, `worker_num`, `max_request = 500`, cấu hình reactor](https://github.com/laravel/octane/blob/2.x/src/Commands/StartSwooleCommand.php)
- [Mã nguồn Octane đọc CPU quota trong cgroup cho `--workers=auto`](https://github.com/laravel/octane/blob/2.x/src/Swoole/SwooleExtension.php)
- [Cấu hình mặc định của Octane: `DisconnectFromDatabases` bị comment](https://github.com/laravel/octane/blob/2.x/config/octane.php)
- [Laravel hashing: mặc định bcrypt, option `rounds`](https://laravel.com/docs/13.x/hashing)
- [Cấu hình hashing mặc định của Laravel framework: `BCRYPT_ROUNDS` mặc định 12](https://github.com/laravel/framework/blob/12.x/config/hashing.php)
- [PHP `password_hash`: cost mặc định của bcrypt là 12 từ PHP 8.4, khuyến nghị đăng nhập tương tác dưới khoảng 350 ms](https://www.php.net/manual/en/function.password-hash.php)
- [PHP-FPM configuration: `pm.max_children`, `pm.max_requests` mặc định 0](https://www.php.net/manual/en/install.fpm.configuration.php)
- [PHP OPcache preloading: nạp code PHP vào bộ nhớ khi khởi động, không nạp dữ liệu động](https://www.php.net/manual/en/opcache.preloading.php)
- [Laravel Eloquent eager loading để tránh N+1](https://laravel.com/docs/13.x/eloquent-relationships#eager-loading)
- [Laravel Cache: `rememberForever`, lock, cache failover](https://laravel.com/docs/13.x/cache)
- [Laravel Pulse: theo dõi request chậm, query chậm, job chậm, cache](https://laravel.com/docs/13.x/pulse)

### Swoole và Open Swoole

- [Open Swoole server configuration: `worker_num`, `max_request`, `reactor_num`, `task_worker_num`, `enable_coroutine`](https://openswoole.com/docs/modules/swoole-server/configuration)
- [Open Swoole HTTP server: process model, request callback, ghi chú về coroutine và benchmark hello world của nhà cung cấp](https://openswoole.com/docs/modules/swoole-http-server-doc)
- [Open Swoole coroutine: mỗi request có coroutine khi bật coroutine, scheduler chuyển khi chờ I/O](https://openswoole.com/docs/modules/swoole-coroutine)
- [Open Swoole runtime hooks: hook các thư viện I/O như PDO mysqlnd, Redis, curl, file](https://openswoole.com/docs/modules/swoole-runtime-flags)

### MySQL và NDB Cluster

- [MySQL NDB Cluster core concepts: data node, SQL node, management node, dữ liệu chủ yếu trong bộ nhớ](https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-basics.html)
- [So sánh workload InnoDB và NDB: high-volume OLTP và e-commerce phù hợp, DSS và packaged apps bị giới hạn](https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-ndb-innodb-workloads.html)
- [Giới hạn hiệu năng của NDB: range scan đắt hơn, unique hash index với NULL](https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-limitations-performance.html)
- [Tính năng không được hỗ trợ trong NDB: savepoint bị bỏ qua, không đảm bảo durable commit trên disk, không dùng GTID, không hỗ trợ index prefix](https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-limitations-unsupported.html)
- [Tuỳ chọn NDB cho mysqld: `--ndb-cluster-connection-pool`, mặc định 1, tối đa 63, mỗi kết nối chiếm một API slot](https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-options-variables.html)
- [MySQL `max_connections`: mặc định 151, còn bị giới hạn bởi `open_files_limit`](https://dev.mysql.com/doc/refman/8.4/en/server-system-variables.html#sysvar_max_connections)

### Redis

- [Redis Sentinel: giám sát, thông báo, failover, cung cấp địa chỉ master; cần ít nhất 3 Sentinel độc lập; replication bất đồng bộ; cần client hỗ trợ; cảnh báo Docker/NAT](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/)
- [Redis Cluster: sharding theo hash slot, tối thiểu 3 master, khuyến nghị 6 node gồm 3 master và 3 replica](https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/)
- [Redis key eviction: `maxmemory`, các chính sách eviction, `noeviction`, `volatile-*` cần TTL](https://redis.io/docs/latest/develop/reference/eviction/)
- [Redis pipelining: giảm chi phí round trip và syscall](https://redis.io/docs/latest/develop/using-commands/pipelining/)
- [Redis client-side caching: race condition khi invalidation, xoá cache cục bộ khi mất kết nối](https://redis.io/docs/latest/develop/reference/client-side-caching/)

### Load test, quan sát và hạ tầng

- [k6 open và closed model: mô hình closed model làm tốc độ gửi request phụ thuộc thời gian phản hồi, gây coordinated omission](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/)
- [k6 constant-arrival-rate: mô hình open model](https://grafana.com/docs/k6/latest/using-k6/scenarios/executors/constant-arrival-rate/)
- [OpenTelemetry: khung quan sát với traces, metrics, logs](https://opentelemetry.io/docs/what-is-opentelemetry/)
- [AWS EC2 instance network bandwidth: băng thông phụ thuộc loại instance, baseline và burst, single-flow 5 Gbps ngoài cluster placement group; ví dụ `c5.xlarge` "Up to 10 Gigabit", baseline 1,25 Gbps](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html)

> **See also:** [System Design Interview Study Path](/Technology/System Design/Resources/System Design Interview Study Path) · [Distributed Transactions In Microservices](/Technology/System Design/Practices/Distributed Transactions In Microservices) · [HLS Streaming From Google Drive With Laravel](/Technology/Backend And Database/Practices/HLS Streaming From Google Drive With Laravel) · [Home Server Combo](/Technology/Cloud And DevOps/Practices/Home Server Combo)

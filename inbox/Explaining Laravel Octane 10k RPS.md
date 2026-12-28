---
area: technology
domain: laravel
type: guide
title: Explaining Laravel Octane 10k RPS
description: "Giải thích bài toán 10k req/s với Laravel Octane trên 8 máy 4 core: ngân sách CPU, giới hạn worker đồng bộ, kết nối và query DB, NDB, Redis, cache URL, đăng nhập bcrypt, đo lường và cách trả lời khách hàng."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - inbox
  - technology
  - laravel
  - octane
  - swoole
  - performance
  - database
resource: https://laravel.com/docs/13.x/octane
---

# Explaining Laravel Octane 10k RPS

Ghi chú từ tài liệu **“10.000 request/giây với Laravel Octane trên 8 máy 4 core: đọc lại cuộc bàn cho rõ”**, tổng hợp một cuộc trao đổi kỹ thuật quanh câu hỏi: 8 EC2 instance, mỗi máy 4 core và 8 GB RAM, chạy 24 pod Laravel Octane dùng Swoole, có đạt 10.000 request/giây (req/s) không? Bản chi tiết cùng chủ đề trong vault là [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS). Các con số dưới đây là phép tính từ giả định, không phải kết quả đo trên hệ thống thật.

## Trả lời ngắn

Không thể kết luận đạt hay không chỉ từ số node. Với dữ kiện trong cuộc bàn, **khả năng đạt 10k req/s cho toàn bộ traffic là thấp, và gần như không đạt nếu phần lớn request là đăng nhập mất hơn 1 giây**. Kết luận phụ thuộc năm yếu tố:

1. **Mỗi request làm gì và tốn bao nhiêu CPU.** Trả chuỗi “hello world” khác hoàn toàn với đăng nhập, truy vấn nhiều bảng rồi dựng JSON.
2. **Độ trễ trung bình và số worker chạy đồng thời.** Worker ít mà request chậm thì throughput bị chặn dù CPU còn trống.
3. **Năng lực database.** Cần cấu hình DB, số node, query/request, tỉ lệ đọc/ghi và kết nối tối đa; cuộc bàn chưa có các số này.
4. **Redis, cache, mạng, ingress và client load test.** Bất kỳ khâu nào cũng có thể là nút cổ chai đầu tiên.
5. **Cách đo và mục tiêu.** 10k peak hay kéo dài, p95 bao nhiêu ms, tỉ lệ lỗi cho phép, endpoint nào chiếm bao nhiêu phần trăm.

### Bảng số nhanh

| Hạng mục                         | Cách tính                            | Kết quả                                                               |
| -------------------------------- | ------------------------------------ | --------------------------------------------------------------------- |
| Cấu hình                         | 8 EC2 instance, mỗi máy 4 vCPU, 8 GB | 32 vCPU và 64 GB RAM tổng cộng                                        |
| Pod                              | 24 pod, 3 pod mỗi node               | Chia đều khoảng 1,33 vCPU và 2,67 GB mỗi pod, chưa trừ overhead       |
| 10k req/s chia đều               | 10.000 / 24 pod                      | Khoảng 417 req/s mỗi pod                                              |
| 10k req/s theo node              | 10.000 / 8 node                      | 1.250 req/s mỗi node                                                  |
| 10k req/s theo core              | 10.000 / 32 vCPU                     | Khoảng 312,5 req/s mỗi vCPU                                           |
| Ngân sách CPU mỗi request        | 32 vCPU / 10.000 req/s               | 3,2 ms CPU/request nếu chạy 100% CPU                                  |
| Ngân sách ở ngưỡng an toàn       | Ở 70% CPU                            | Còn khoảng 2,24 ms CPU/request                                        |
| Worker Octane mặc định           | Tuỳ CPU limit của pod                | 48 worker nếu mỗi pod limit 1,33 vCPU, hoặc 96 worker nếu không limit |
| Trần theo worker ở 10 ms/request | workers / 0,01 giây                  | 4.800 req/s (48 worker) hoặc 9.600 req/s (96 worker)                  |
| Trần theo worker ở 50 ms/request | workers / 0,05 giây                  | 960 req/s (48 worker) hoặc 1.920 req/s (96 worker)                    |
| Kết nối DB từ app                | Mỗi worker giữ khoảng một kết nối    | Khoảng 48 đến 96 kết nối, không phải 10.000                           |
| Băng thông ở 10k req/s           | 10.000 nhân kích thước response      | 0,8 Gbps với 10 KB/response, 8 Gbps với 100 KB/response               |
| Trần băng thông 40 Gbps          | 40 / 8 = 5 GB/s                      | Chỉ chạm trần nếu response trung bình khoảng 500 KB                   |

## 1. Thuật ngữ hay bị dùng lẫn

- **Node** là một máy chủ (ở đây là EC2 instance); trong NDB Cluster, “node” lại là tiến trình như ndbd, ndbmtd, ndb_mgmd hay mysqld.
- **Pod** là đơn vị nhỏ nhất Kubernetes chạy, mỗi pod thường chứa một container ứng dụng và dùng chung CPU, RAM của node.
- **Worker Kubernetes** là node chạy workload ứng dụng; **worker Octane/Swoole** là tiến trình PHP con phục vụ request. Một pod có thể có nhiều worker; “8 workers k8s” và “worker mode” trong cuộc bàn dễ bị hiểu lẫn.
- **CPU request/limit:** request là mức Kubernetes đảm bảo; limit là mức tối đa. Vượt limit trong chu kỳ ngắn bị kernel bóp CPU (throttling), làm request chậm đi.
- **Ingress/load balancer** nhận traffic ngoài, chia vào pod và thường kết thúc TLS; có thể thành nút cổ chai nếu cấu hình nhỏ hoặc chạy chung node với ứng dụng.
- **Load test** phải mô phỏng đúng loại request, kích thước dữ liệu và cách người dùng gửi request; **APM** (OpenTelemetry, Laravel Pulse) cho thấy thời gian từng request, trace, query chậm, lỗi. **p95 = 150 ms** nghĩa là 95% request xong trong 150 ms, 5% chậm hơn.
- **Octane** chạy Laravel trên Swoole, Open Swoole, FrankenPHP hoặc RoadRunner: ứng dụng khởi động một lần rồi giữ trong bộ nhớ. **Bootstrap** là bước nạp autoload, config, service provider, container, route; PHP-FPM lặp lại phần bootstrap của Laravel và vòng đời request mỗi request chứ không khởi động lại tiến trình (`pm.max_requests` mặc định là 0).
- **OPcache/preload** giữ bytecode PHP trong bộ nhớ, không tự nạp dữ liệu từ database. **Coroutine** cho phép tiến trình tạm dừng khi chờ I/O; Swoole hỗ trợ nhưng Octane đang tắt coroutine cho worker phục vụ HTTP. **Swoole task worker** là tiến trình riêng dùng cho `Octane::concurrently` và vài tác vụ nền, không nhận request HTTP.
- **Octane cache/Swoole table** rất nhanh nhưng chỉ dùng chung giữa các worker trong cùng một tiến trình server/pod, mất khi restart và không chia sẻ giữa 24 pod.
- **N+1 query:** lấy N bản ghi bằng 1 query rồi chạy thêm 1 query cho mỗi bản ghi; xử lý bằng eager loading `with()`. **Connection pool:** tập kết nối mở sẵn được tái sử dụng; với Octane, mỗi worker giữ kết nối DB của nó.
- **NDB** là MySQL NDB Cluster, dữ liệu chủ yếu nằm trong RAM của các data node, có nhiều SQL node phía trước, khác InnoDB. **Redis Sentinel** lo sẵn sàng/failover cho Redis không dùng Cluster, không tăng throughput; **Redis Cluster** chia dữ liệu thành hash slot để mở rộng dung lượng và throughput.
- **TTL/eviction:** TTL là thời gian sống của key; eviction là Redis xoá key khi chạm `maxmemory`; key “vĩnh viễn” vẫn có thể bị eviction. **DDoS/XSS** không được giải quyết chỉ bằng việc đổi application server.

## 2. Cấu hình đang bàn

Người hỏi nói **8 EC2 instance, mỗi máy 4 core và 8 GB RAM, tổng 24 pod (3 pod/node)**, đang chạy khoảng **90% CPU khi full tải**. Chia đều mỗi pod có khoảng 1,33 vCPU và 2,67 GB RAM, nhưng thực tế còn ít hơn do hệ điều hành, kubelet, daemonset, ingress và giám sát. Cấu hình pod — CPU request/limit, memory limit, `--workers`, `--task-workers`, `--max-requests` — chưa được nêu. 90% CPU chỉ có nghĩa nếu biết throughput đang phục vụ; ở 90% thì hệ thống chỉ còn khoảng 10% headroom, không thể gọi là “thoải mái”.

## 3. Octane giải quyết gì và không giải quyết gì

### 3.1. Octane bỏ được chi phí bootstrap lặp lại

Tài liệu Laravel Octane xác nhận ứng dụng khởi động một lần và giữ trong bộ nhớ; service provider chỉ chạy `register`/`boot` một lần khi worker khởi động, sau đó cùng một instance ứng dụng phục vụ các request tiếp theo. Với PHP-FPM, mỗi request vẫn đi qua autoload, khởi tạo container, đọc config, đăng ký provider, dựng router dù tiến trình FPM sống qua nhiều request. Octane cắt phần lặp đó.

Cần sửa chi tiết trong cuộc bàn: PHP-FPM không “boot lại process” mỗi request. Tiến trình con phục vụ nhiều request liên tiếp; chỉ khi đặt `pm.max_requests > 0` nó mới bị thay sau số request đó (mặc định 0). Cái lặp lại là **bootstrap của Laravel và vòng đời request PHP**.

### 3.2. Nhưng Octane không tăng tốc database

Octane không tự xử lý kết nối DB, Redis, HTTP ra ngoài; N+1 vẫn là N+1; trạng thái toàn cục và singleton có thể rò rỉ giữa các request. Ứng dụng giữ trong bộ nhớ nên code lỗi có thể gây memory leak; Octane tự restart worker sau mỗi **500 request** để hạn chế. Octane là tối ưu tầng vòng đời ứng dụng và tiến trình PHP, không phải tầng tăng tốc query hay connection pool thần kỳ. File tĩnh nên đặt sau Nginx hoặc web server truyền thống để phục vụ asset và kết thúc SSL.

### 3.3. Worker Octane chạy đồng bộ

Trong mã nguồn lệnh khởi động Swoole của Octane, server cấu hình `enable_coroutine => false`: mỗi worker xử lý một request theo kiểu đồng bộ, làm xong request hiện tại mới nhận request kế tiếp, không chuyển sang request khác khi đang chờ DB trả lời. `Octane::concurrently` dùng task worker riêng để chạy vài việc song song trong một request, không biến worker HTTP thành coroutine.

Công thức giới hạn thứ hai, song song với giới hạn CPU:

```
Throughput tối đa theo worker = số worker phục vụ request / độ trễ trung bình (giây)
```

Ví dụ 48 worker, request trung bình 20 ms thì trần là 48 / 0,02 = 2.400 req/s, dù CPU còn dư vì worker đang chờ DB hoặc mạng.

### 3.4. Số worker Octane thực tế

Octane mặc định tạo một worker cho mỗi CPU core, chỉnh bằng `--workers`. Mã Octane 2.x đọc CPU quota trong cgroup: nếu pod có CPU limit thì số worker tự động là `ceil(quota / period)`; nếu không có limit thì lấy số CPU Swoole thấy được.

| Cách cấu hình pod                        | `--workers=auto` ra bao nhiêu worker mỗi pod | Tổng worker phục vụ request                   |
| ---------------------------------------- | -------------------------------------------- | --------------------------------------------- |
| Không đặt CPU limit, Swoole thấy 4 core  | 4                                            | 24 x 4 = 96                                   |
| CPU limit chia đều 1,33 core mỗi pod     | ceil(1,33) = 2                               | 24 x 2 = 48                                   |
| CPU limit 1 core mỗi pod                 | 1                                            | 24                                            |
| Đặt tay `--workers=4` dù limit 1,33 core | 4                                            | 96, nhưng tranh nhau 1,33 core, dễ throttling |

Task worker mặc định cũng được tạo với số lượng tương tự; chúng không phục vụ HTTP nhưng vẫn chiếm RAM và có thể dùng CPU nếu ứng dụng gọi `Octane::concurrently` hoặc tick.

## 4. Phép tính cho 10k req/s

### 4.1. Chia đều

Giả định 32 vCPU đều dùng được cho ứng dụng: 10.000 / 24 ≈ **417 req/s mỗi pod**, 1.250 req/s mỗi node, 312,5 req/s mỗi vCPU. Pod có 2 worker đồng bộ thì mỗi worker phải làm khoảng 208 req/s, tức trung bình dưới 4,8 ms một request ở mức 100% công suất; với 4 worker là khoảng 104 req/s và dưới 9,6 ms. Chưa tính thời gian nghỉ, worker restart hay lúc request xếp hàng.

### 4.2. Ngân sách CPU mỗi request

32 vCPU chạy 10.000 req/s tức mỗi request được tiêu trung bình:

```
32 CPU-giây / 10.000 request = 0,0032 CPU-giây = 3,2 ms CPU
```

Muốn giữ CPU ở 70% để còn headroom thì ngân sách còn khoảng **2,24 ms CPU/request**; ở 80% là 2,56 ms. Đây là CPU của worker ứng dụng, chưa gồm DB, Redis, ingress hay client load test.

| CPU trung bình mỗi request | Trần ở 100% CPU | Trần ở 70% CPU |
| -------------------------- | --------------: | -------------: |
| 1 ms                       |    32.000 req/s |   22.400 req/s |
| 2 ms                       |    16.000 req/s |   11.200 req/s |
| 3 ms                       |    10.667 req/s |    7.467 req/s |
| 5 ms                       |     6.400 req/s |    4.480 req/s |
| 10 ms                      |     3.200 req/s |    2.240 req/s |
| 20 ms                      |     1.600 req/s |    1.120 req/s |
| 50 ms                      |       640 req/s |      448 req/s |
| 100 ms                     |       320 req/s |      224 req/s |

Để đạt 10k req/s trên 32 vCPU, ứng dụng phải xong một request với trung bình khoảng **2 ms CPU hoặc ít hơn** nếu muốn còn headroom. Một request Laravel có query DB, hydrate model, dựng JSON, ghi log thường tốn hơn mức đó khá nhiều; phải đo mới biết chắc.

### 4.3. Trần theo độ trễ và số worker

| Độ trễ trung bình mỗi request | 48 worker   | 96 worker    |
| ----------------------------- | ----------- | ------------ |
| 5 ms                          | 9.600 req/s | 19.200 req/s |
| 10 ms                         | 4.800 req/s | 9.600 req/s  |
| 20 ms                         | 2.400 req/s | 4.800 req/s  |
| 50 ms                         | 960 req/s   | 1.920 req/s  |
| 100 ms                        | 480 req/s   | 960 req/s    |
| 500 ms                        | 96 req/s    | 192 req/s    |
| 1 giây                        | 48 req/s    | 96 req/s     |

Với 48 worker, muốn đạt 10k req/s thì độ trễ trung bình phải dưới 4,8 ms ở mức lý thuyết; với 96 worker là dưới 9,6 ms. Nếu phần lớn request là đăng nhập mất hơn 1 giây, trần chỉ còn **48 đến 96 đăng nhập/giây**. Muốn 10.000 đăng nhập/giây với độ trễ 1 giây cần 10.000 request đang xử lý đồng thời, tức 10.000 worker — không cấu hình nào trong 32 vCPU và 64 GB RAM hiện tại đáp ứng được.

### 4.4. Worker restart sau 500 request

Ở 10k req/s, cả cụm restart khoảng `10.000 / 500 = 20` lần worker mỗi giây. Nếu bootstrap tốn 20 ms CPU thì 20 lần/giây tốn khoảng 0,4 core; nếu 100 ms thì khoảng 2 core. Tăng `--max-requests` giảm chi phí restart nhưng phải cân bằng nguy cơ memory leak; cần đo tốc độ tăng RAM của worker và thời gian bootstrap trước khi chỉnh.

### 4.5. Kết nối database

Mặc định Octane để listener `DisconnectFromDatabases` bị comment, tức kết nối không bị đóng sau mỗi request. Vì vậy 48 worker giữ khoảng 48 kết nối thường trực cho mỗi connection name, 96 worker giữ khoảng 96; cộng thêm task worker, queue worker, cron, migration, giám sát hoặc nhiều connection (read/write, reporting) thì tổng tăng lên. MySQL mặc định `max_connections = 151`, đủ cho 48–96 kết nối nếu không có gì khác dùng chung, nhưng dễ chạm trần khi có thêm service, staging dùng chung DB hoặc công cụ giám sát; giá trị hiệu dụng còn bị giới hạn bởi `open_files_limit`. Không nên đẩy `max_connections` lên 10.000 chỉ vì cần 10k req/s: điều cần là đủ kết nối cho số worker và tầng DB xử lý nổi lượng query. Octane tránh việc mỗi request mở một kết nối mới như kiến trúc kiểu PHP-FPM hàng nghìn process.

### 4.6. Lượng query database

Giả sử mỗi request chạy trung bình 3 query: ở 10k req/s, DB nhận `10.000 x 3 = 30.000 query/giây`. Nếu mỗi query tốn 1 ms CPU trên DB thì cần khoảng 30 core chỉ để chạy query, chưa tính lock, I/O, kết nối và tác vụ nền; nếu 5 ms CPU thì cần 150 core. Có N+1 100 query/request thì DB phải nhận 1 triệu query/giây, gần như không khả thi với cấu hình thường. “250 bảng, 10.000 user” chưa nói lên nhiều: 10k user là tập dữ liệu nhỏ, 250 bảng chỉ là độ phức tạp schema; điều quyết định là số query mỗi endpoint, index, join, N+1 và cấu hình DB (cuộc bàn chưa có).

### 4.7. Băng thông và câu “CAT8 40Gbps không xử lý kịp”

40 Gbps tương đương 5 GB/s. Ở 10k req/s, response 1 KB dùng khoảng 0,08 Gbps; 10 KB dùng khoảng 0,8 Gbps; 100 KB dùng khoảng 8 Gbps; 500 KB mới chạm trần lý thuyết 40 Gbps. Chưa tính header TCP/HTTP, TLS, retransmit, traffic giữa pod hoặc overlay. Với response thông thường vài KB đến vài chục KB, 40 Gbps không phải nút cổ chai; câu “LAN cáp CAT8 40Gbps cũng không xử lý kịp 10k rps” **sai nếu hiểu theo nghĩa băng thông**.

Cần tách hai chuyện: CAT8 và 40 Gbps là chuẩn cáp/Ethernet (IEEE 802.3bq-2016 cho 40GBASE-T, thường tối đa 30 m; TIA-568.2-D cũng quy định Cat8), không nói gì về băng thông thực của EC2 instance. EC2 có giới hạn theo loại instance; nhiều loại nhỏ ghi “up to” và dùng burst credit; ví dụ `c5.xlarge` (4 vCPU) ghi “Up to 10 Gigabit” với baseline 1,25 Gbps, và một luồng TCP đơn lẻ ngoài cluster placement group bị giới hạn mềm khoảng 5 Gbps. Nếu có nghẽn mạng thật, phải chỉ ra loại instance, baseline/burst, số packet, TLS và ingress, không thể đổ cho cáp CAT8.

## 5. Soát các nhận định trong cuộc bàn

| Ý trong cuộc bàn                                                   | Đánh giá                       | Giải thích                                                                                                                                                                                                                       |
| ------------------------------------------------------------------ | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hỏi “10k req/s” mà chưa nói request làm gì là mơ hồ                | Đúng                           | Throughput phụ thuộc hoàn toàn workload; hello world khác đăng nhập rất xa.                                                                                                                                                      |
| In hello world thì 10k ổn, thêm 1000 ký tự lại khác                | Đúng một phần                  | Hello world chỉ đo tầng server, không đại diện ứng dụng có DB; ngay cả hello world cũng phải đo vì worker/TLS/ingress.                                                                                                           |
| 10k req/s với 24 pod là mỗi pod 500 req/s, thoải mái               | Sai số học và thiếu cơ sở      | 10.000 / 24 ≈ 417 req/s, không phải 500; “thoải mái” không có căn cứ, 90% CPU càng không cho thấy điều đó.                                                                                                                       |
| Cáp CAT8 40 Gbps không xử lý kịp                                   | Sai theo nghĩa băng thông      | 10k x 10 KB chỉ khoảng 0,8 Gbps; nếu nghẽn phải chỉ ra giới hạn instance, packet rate, TLS, ingress hay overlay.                                                                                                                 |
| Octane boot một lần thay vì PHP-FPM bootstrap lại mỗi request      | Đúng cốt lõi, sai chi tiết     | Octane boot một lần, nhưng PHP-FPM không restart process mỗi request; chỉ bootstrap Laravel lặp lại.                                                                                                                             |
| External connection, N+1 vẫn còn nguyên                            | Đúng                           | Octane không tăng tốc query, HTTP client hay I/O; còn tăng nguy cơ memory leak và trạng thái toàn cục.                                                                                                                           |
| Đã tối ưu chủ yếu thời gian bootstrap, query/file là giới hạn code | Đúng một phần, thiếu dữ kiện   | Bootstrap là chi phí cố định; nếu DB chiếm 80% độ trễ thì tối ưu bootstrap không kéo throughput lên 10k.                                                                                                                         |
| Ứng dụng chịu được thì DB chưa chắc chịu nổi                       | Đúng một phần, chưa bằng chứng | DB thường là nút cổ chai của app PHP có truy vấn, nhưng app đang 90% CPU cho thấy tầng app cũng gần trần.                                                                                                                        |
| NDB cũng ổn, chỉ cần để ý connection; hạ tầng tốt thì thoải mái    | Đúng một phần                  | NDB phù hợp OLTP phân tán, truy cập theo khoá chính, nhưng range scan đắt, hạn chế join/DSS, bỏ savepoint, không đảm bảo durable commit trên disk, không GTID, không index prefix. “Thoải mái” là kinh nghiệm, không phải số đo. |
| MySQL thì chạy NDB, Redis thì cài Sentinel                         | Đúng là có giải pháp HA        | Sentinel giúp Redis sẵn sàng chứ không tăng throughput; cả hai cần benchmark trên workload thật.                                                                                                                                 |
| Bottleneck 90% ứng dụng PHP nằm ở database                         | Kinh nghiệm hợp lý             | Không phải định luật; nhiều hệ thống nghẽn ở CPU PHP, Redis, ingress hoặc client load test.                                                                                                                                      |
| Tiki hồi đó làm bằng Java concurrency mới được hơn 3k req/s        | Chưa kiểm chứng                | Thiếu nguồn, thời điểm, endpoint, cấu hình, độ trễ, tỉ lệ lỗi; không phải trần của Java hay PHP.                                                                                                                                 |
| Benchmark một instance rồi nhân lên                                | Đúng hướng, có rủi ro          | 24 pod không được gấp 24 lần pod đầu vì dùng chung DB, Redis, ingress, mạng và tranh CPU cùng node.                                                                                                                              |
| Load test đang nghẽn ở phía client                                 | Giả thuyết cần kiểm chứng      | Client có thể hết CPU, kết nối, băng thông hoặc bị giới hạn mô hình closed model; phải xem số hai phía.                                                                                                                          |
| Nên thêm APM để debug                                              | Đúng                           | APM cho thấy request chậm ở tầng nào, query nào chậm, worker có bận; dùng cùng metrics hạ tầng và load test.                                                                                                                     |
| 10k req/s là rất cao, ứng dụng thông thường có DB khó handle kịp   | Đúng như kinh nghiệm           | Không phải định luật: có hệ thống đạt được nhờ cache, read replica, xử lý bất đồng bộ hoặc tách read/write.                                                                                                                      |
| Khách nói “lượng node như thế phải đạt 10k”                        | Thiếu dữ kiện                  | Số node không quyết định throughput; cần chuyển kỳ vọng thành tiêu chí nghiệm thu và cùng đo.                                                                                                                                    |

## 6. Các hướng được đề xuất và cạm bẫy

### 6.1. Tự dựng Swoole thuần thay vì Octane

Ý “Octane không dùng hết sức mạnh của Swoole” có cơ sở: Octane tắt coroutine cho worker HTTP và chỉ mở một phần tính năng qua API. Tự viết HTTP server trên Swoole/Open Swoole cho phép kiểm soát coroutine, runtime hooks, connection pool, vòng đời worker và cho một worker xử lý nhiều request đang chờ I/O. Đổi lại phải tự làm routing, middleware, xác thực, session, xử lý lỗi, validation, logging, migration, reload code, giám sát; coroutine chỉ giúp khi code thực sự nhường CPU lúc chờ I/O và thư viện tương thích; connection pool không làm DB nhanh hơn; tự viết server dễ phát sinh lỗ hổng bảo mật và memory leak hơn. Nếu nút cổ chai là DB thì đổi server HTTP không cứu được.

### 6.2. Tải sẵn dữ liệu user vào RAM

Với 10.000 user, dữ liệu rất nhỏ, có thể nằm trong RAM từng pod và giảm một query mỗi request cho các endpoint đọc nhiều. Cạm bẫy: 24 pod giữ 24 bản sao (sẽ nhân theo số pod khi dữ liệu tăng), dữ liệu cũ khi user đổi mật khẩu/quyền hoặc bị khoá nếu không có invalidation (Redis client-side caching cũng cảnh báo race giữa đọc và nhận thông báo, khuyến nghị xoá cache cục bộ khi mất kết nối), worker restart sau 500 request phải nạp lại, dữ liệu cá nhân/token không nên nằm lâu trong RAM, và cache user không thay được index/query tốt nếu endpoint chính còn N+1. Nên có TTL/version/invalidation rõ ràng, đo hit rate và độ tươi; với 10k user thường đơn giản hơn là cache trong Redis thay vì tự quản lý RAM trong từng worker, vì Octane cache/Swoole table không chia sẻ giữa 24 pod.

### 6.3. DDoS, XSS và cache theo URL

- **XSS** phòng bằng escape output đúng ngữ cảnh (Blade tự escape mặc định nhưng không bảo vệ mọi trường hợp), kiểm tra dữ liệu vào, CSP, tránh chèn HTML thô.
- **DDoS** cần chặn ở biên như CDN, WAF, rate limit, giới hạn kết nối, phân tán traffic; tự viết server không tự chống được DDoS.
- **Cache theo URL** thường làm ở reverse proxy/CDN cho GET công khai, ít thay đổi; nếu làm trong ứng dụng phải cẩn thận cookie, `Authorization`, query string, ngôn ngữ, thiết bị, dữ liệu riêng — sai khoá có thể trả dữ liệu người này cho người khác.
- **Preload file/view** là ý hay ở mức code (OPcache preload, template Blade compile sẵn) nhưng không nạp dữ liệu DB và không thay thế tối ưu query/cache kết quả.

### 6.4. PostgreSQL và schema riêng cho từng tenant

Mỗi khách hàng một schema giúp cô lập dữ liệu, dễ sao lưu/xoá theo khách, nhưng kéo theo migration trên hàng trăm schema, chọn `search_path` theo tenant cho mỗi kết nối/query, quản lý connection pool và số kết nối, sao lưu/khôi phục/nâng cấp/theo dõi dung lượng từng schema. Đây là quyết định kiến trúc dữ liệu, không tự động cho 10k req/s; nếu hệ thống đang dùng MySQL thì đổi sang PostgreSQL + schema-per-tenant là dự án lớn, cần lý do rõ hơn “nghe nói hay”.

### 6.5. NDB và chuyện connection

Có hai tầng kết nối: (1) app Laravel đến SQL node (mysqld), chịu `max_connections` từng SQL node — 48–96 worker mở khoảng 48–96 kết nối thường trực mỗi connection name, cộng thêm các nguồn khác; (2) SQL node vào NDB Cluster theo giao thức NDB, điều khiển bởi `--ndb-cluster-connection-pool` (mặc định 1, tối đa 63). Khi lớn hơn 1, mỗi kết nối chiếm một API slot với node ID riêng và cần section `[api]` hoặc `[mysqld]` trong `config.ini`; MySQL khuyến nghị giá trị nhỏ hơn tổng số core của máy chạy mysqld, và khi đã dùng pool thì không được đặt node ID trong connection string.

NDB còn có các ràng buộc ảnh hưởng trực tiếp: dữ liệu thường nằm hoàn toàn trong RAM các data node nên phải tính đủ RAM cho dữ liệu, bản sao và chỉ mục; cần nhiều data node và SQL node (cấu hình 3 node tối thiểu không đủ cho production theo tài liệu MySQL); phù hợp truy cập theo khoá chính và ghi phân tán, nhưng range scan đắt hơn InnoDB, join phức tạp và báo cáo/DSS bị giới hạn; bỏ qua savepoint, không đảm bảo durable commit trên disk, replication không dùng GTID, không hỗ trợ index prefix. Nếu DB đang dùng InnoDB, việc rẻ hơn là tối ưu index, query, cache, kết nối trước; chỉ chuyển NDB khi có bằng chứng workload phù hợp.

### 6.6. Cache URL bằng Redis và cron làm mới

Cách làm trong cuộc bàn: lưu danh sách URL + thời điểm sửa đổi sản phẩm vào Redis; cache nội dung trang theo URL “vĩnh viễn”, không xoá trong code; cron chạy tuần tự từng URL ở chế độ NoCache, so thời điểm sửa đổi, nếu khác thì xoá và tạo lại. Điểm hay: invalidation tập trung, nghiệp vụ ghi không phải nhớ xoá ở mọi nơi, làm mới chạy nền.

Điểm yếu:

1. **Cửa sổ dữ liệu cũ** bằng chu kỳ cron cộng thời gian quét hết danh sách.
2. **Quét tuần tự không theo kịp** danh sách lớn: 100.000 URL x 50 ms mất 5.000 giây cho một vòng, chưa kể lúc hệ thống bận.
3. **Phụ thuộc timestamp được cập nhật ở mọi đường ghi**; import trực tiếp, sửa DB tay hay job nền không cập nhật thì cache cũ tồn tại mãi.
4. **“Vĩnh viễn” không có nghĩa luôn tồn tại**: Redis có `maxmemory` và eviction (`allkeys-lru` xoá cả key không TTL; `noeviction` báo lỗi khi đầy; `volatile-*` chỉ xoá key có TTL). Redis restart/flush làm mất toàn bộ cache và dồn request vào DB.
5. **Race khi làm mới**: request đến đúng lúc cache bị xoá có thể tự dựng lại trang cùng lúc cron, gây cache stampede; cần lock hoặc singleflight.
6. **Redis Sentinel không cứu được ghi vừa xong**: replication bất đồng bộ nên failover có thể mất vài ghi nhận gần nhất; mất entry cache chỉ tốn DB, nhưng mất danh sách URL/timestamp có thể làm cron bỏ sót invalidation.
7. **Nhiều pod chạy cron** sẽ quét trùng; cần chỉ một instance hoặc lock phân tán; cron chết thì cache không đổi mới.

Cách an toàn hơn: TTL hợp lý để tự lành, key gắn version hoặc `updated_at` để bản cũ bị bỏ qua, invalidation theo sự kiện ghi hoặc outbox, lock khi rebuild, cron chỉ vá/làm ấm cache; nếu vẫn quét thì chia lô, chạy song song có giới hạn, theo dõi hàng đợi và đo thời gian một vòng.

### 6.7. Redis Sentinel có làm Redis nhanh hơn không?

Không. Redis định nghĩa Sentinel là giải pháp high availability cho Redis không dùng Cluster: giám sát, thông báo, tự động failover khi master chết và cung cấp địa chỉ master hiện tại cho client. Sentinel không chia dữ liệu ra nhiều node và không tăng throughput ghi. Muốn scale ngang thì dùng Redis Cluster: dữ liệu chia thành 16.384 hash slot trên nhiều master (tối thiểu 3 master, khuyến nghị 6 node gồm 3 master và 3 replica).

Cần nhớ khi dùng Sentinel: ít nhất 3 Sentinel trên các máy độc lập về lỗi (khác máy, khác vùng nếu có thể); client phải hỗ trợ Sentinel để hỏi master và kết nối lại khi failover; replication bất đồng bộ nên có thể mất ghi đã xác nhận nếu master chết trước khi replica nhận (có thể giảm rủi ro bằng `min-replicas-to-write` và `min-replicas-max-lag` nhưng đánh đổi là ngừng nhận ghi khi replica lag/mất kết nối); cẩn thận Docker/NAT khi map port lạ vì Sentinel tự phát hiện qua địa chỉ công bố. Với 10k req/s, một Redis master khoẻ có thể phục vụ nhiều lệnh đơn giản nếu không có lệnh nặng hay nhiều round trip, nhưng cần theo dõi latency, hit rate, số lệnh/request, `maxmemory`, eviction và kích thước value; giảm round trip bằng pipeline hoặc thiết kế lại khoá cache.

## 7. Đăng nhập hơn 1 giây là bài toán riêng

Cần tách độ trễ đăng nhập thành các phần: **băm mật khẩu**, **query lấy user và kiểm tra** (thiếu index trên email/username, join nhiều bảng, N+1), **session, Redis, cookie, ghi log, gọi dịch vụ ngoài**, và **cold start/JIT/OPcache/TLS/DNS/ingress/APM**. Laravel mặc định dùng bcrypt với `BCRYPT_ROUNDS = 12`; PHP 8.4 cũng nâng cost mặc định lên 12. PHP khuyến nghị thời gian băm cho đăng nhập tương tác dưới khoảng 350 ms; trên CPU yếu, cost 12 có thể tốn hàng trăm ms CPU thật.

Ảnh hưởng lên throughput rất lớn: nếu một lần đăng nhập tốn 100 ms CPU cho bcrypt thì 10.000 đăng nhập/giây cần 1.000 CPU-giây/giây, tức 1.000 core, gấp hơn 30 lần 32 vCPU hiện có. Với 32 core, trần lý thuyết ở 100% CPU khoảng 320 đăng nhập/giây, ở 70% còn khoảng 224; nếu bcrypt tốn 50 ms CPU, trần là 640 và 448. Nếu độ trễ 1 giây phần lớn là chờ I/O, trần theo worker vẫn chỉ 48–96 đăng nhập/giây. Nếu đăng nhập chỉ chiếm 1% traffic thì nó không chặn 10k; nếu phần lớn request là đăng nhập thì gần như không thể với cấu hình này. Không giảm cost bcrypt bừa bãi để lấy số đẹp; phải đo trên CPU thật, tách endpoint đăng nhập khỏi benchmark chung và có rate limit.

## 8. Khách hàng nói gì và nên trả lời thế nào

Khách nói: _“Thế thì vẫn chưa ổn đâu em. Lượng node như thế phải đáp ứng được 10k req/s trở lên. Cái này là anh chia sẻ thật, và anh từng làm hệ thống lớn hơn rồi em.”_

Nên tách bạch: kỳ vọng của khách là thật và đáng tôn trọng, nhưng câu “lượng node như thế phải đạt 10k” thiếu định nghĩa endpoint, dữ liệu, độ trễ, tỉ lệ lỗi, thời gian chạy tải; kinh nghiệm hệ thống cũ không thay thế số đo cho hệ thống này; phải biến kỳ vọng thành tiêu chí nghiệm thu và cùng đo, không hứa con số chưa đo.

Bản mẫu trả lời gồm ba ý: ghi nhận yêu cầu 10k; nói rõ throughput còn phụ thuộc loại request, tỉ lệ đăng nhập, p95/p99, error rate, thời gian chạy tải và đề xuất chốt kịch bản load test (endpoint + tỉ lệ gọi, dữ liệu mẫu, mục tiêu độ trễ, error rate, thời gian duy trì, cách đo phía server); cam kết gửi kết quả thực tế, chỉ rõ nghẽn ở PHP, DB, Redis, mạng hay client, kèm việc cần làm để đạt hoặc tiến gần 10k, đồng thời đo riêng phần đăng nhập hơn 1 giây. Bản mẫu đầy đủ có trong tài liệu gốc mục 8.

## 9. Dữ kiện còn thiếu cần hỏi lại

1. **Cấu hình pod:** CPU request, CPU limit, memory limit, `--workers`, `--task-workers`, `--max-requests`, có chạy chung ingress/queue/cron trong pod không.
2. **Cấu hình DB:** loại máy, số core, RAM, storage, InnoDB hay NDB, số node, replica, `max_connections`, `innodb_buffer_pool_size`, query chậm, slow query log.
3. **Workload thực:** danh sách endpoint, tỉ lệ gọi, đọc/ghi, tỉ lệ đăng nhập, số query/request, response size, payload request, cache và vị trí cache.
4. **Mục tiêu đo:** 10k peak hay kéo dài, p50/p95/p99, error rate, thời gian soak test, môi trường test có giống production không.
5. **Hiện trạng đo được:** throughput ở 90% CPU, số worker, CPU throttling, memory, slow query, Redis latency, hit rate, timeout.
6. **Load test:** công cụ, máy chạy, số virtual user, open hay closed model, client có bão hoà CPU/mạng/kết nối không, server ghi nhận bao nhiêu req/s.
7. **Redis:** topology, số Sentinel, `maxmemory`, policy, persistence, kích thước dữ liệu, client có dùng Sentinel không.
8. **NDB/PostgreSQL:** đã benchmark chưa, số node, có chấp nhận giới hạn NDB không, có cần join phức tạp hoặc giao dịch nhiều bảng không.

## 10. Việc nên làm theo thứ tự

1. **Chốt định nghĩa 10k với khách hàng:** đo endpoint nào, tỉ lệ bao nhiêu, dữ liệu bao nhiêu, p95/p99, error rate, thời gian chạy, đo từ đâu và bằng công cụ gì. Nên có endpoint health check đơn giản để đo trần hạ tầng và một kịch bản hỗn hợp giống traffic thật.
2. **Đo hiện trạng trước khi sửa:** cài APM/tracing (OpenTelemetry hoặc Laravel Pulse) và thu thập metrics ứng dụng (req/s, p50/p95/p99, error rate, bootstrap time, worker bận, queue length, restart, query/request, query time, Redis time, render time), hạ tầng (CPU theo pod/node, throttling, RAM, process, network, ingress, pod restart), DB (QPS, slow query, `EXPLAIN`, kết nối trên `max_connections`, lock, CPU/RAM), Redis (latency, hit rate, lệnh/request, bộ nhớ, eviction, kết nối) và client load test (CPU, RAM, network, virtual user, tốc độ tạo request thực tế, lỗi phía client). Nếu chưa có APM, bắt đầu bằng log, slow query log, metrics Kubernetes/Prometheus.
3. **Benchmark có kiểm soát:** chạy một pod với workload đại diện để biết trần một pod và thời gian bootstrap thật; tăng dần số pod và request theo bước, ghi điểm đầu tiên độ trễ tăng vọt hoặc lỗi xuất hiện. Dùng mô hình open như `constant-arrival-rate` của k6 để tạo đúng tốc độ; closed model với số virtual user cố định sẽ âm thầm giảm tải gửi tới server khi server chậm, che mất điểm bão hoà và gây coordinated omission. Nếu một máy tạo tải không đủ, dùng nhiều máy và đối chiếu số request server nhận; kiểm tra đồng thời hai phía trước khi kết luận “tại client” hay “tại DB”.
4. **Sửa theo thứ tự tác động trên chi phí:**
   - **Query và N+1 trước:** thêm index thiếu, eager loading `with()`, bỏ query thừa khỏi request, chuyển mail/thông báo/log phụ sang queue.
   - **Đăng nhập riêng:** đo bcrypt, query, session, Redis; cân nhắc rate limit, tách endpoint; không giảm cost bảo mật tuỳ tiện.
   - **Pod và Octane:** CPU request/limit hợp lý để tránh throttling, chọn `--workers` khớp CPU limit thực tế, giảm `--task-workers` nếu không dùng `Octane::concurrently`, theo dõi RAM và điều chỉnh `--max-requests` sau khi đo leak.
   - **Database:** tổng kết nối app/task/queue/giám sát không vượt `max_connections`; đọc nhiều thì cache hoặc read replica; nếu DB nằm chung node với app thì tách ra; chỉ cân nhắc NDB sau khi benchmark workload thật.
   - **Redis:** Sentinel đủ 3 instance, client biết Sentinel, `maxmemory` và eviction policy phù hợp, theo dõi latency/hit rate; nếu một master không đủ thì tính Redis Cluster hoặc giảm round trip bằng pipeline/cache cục bộ/thiết kế lại khoá.
   - **Mạng, ingress, client load test:** sửa client nếu đó là nút cổ chai, phân tán load generator, dùng keep-alive, kết thúc TLS ở ingress hợp lý, không test qua internet khi đo trần hạ tầng; nếu giới hạn mạng instance thì nâng loại instance hoặc giảm payload.
   - **Mở rộng ngang tầng app:** tăng pod/node nếu CPU và worker của app là trần thật sự, chỉ có ích khi DB và các tầng khác còn dư.
5. **Đo lại và báo cáo bằng số:** sau mỗi nhóm thay đổi chạy lại cùng kịch bản, so sánh p95/p99, throughput, error rate, CPU; ghi giả định và giới hạn; báo khách bảng số thực tế, nút cổ chai còn lại, cần thêm gì để lên 10k và chi phí tương ứng; nếu không đạt trong ngân sách hiện tại thì nói rõ trần đạt được và các lựa chọn.

**Không nên làm:** hứa 10k trước khi đo; kết luận “tại client” hoặc “tại DB” khi chưa có số hai phía; đổi sang NDB/PostgreSQL chỉ vì nghe nói; tắt kiểm tra bảo mật, giảm cost bcrypt hoặc bỏ rate limit để đạt số đẹp; dùng câu chuyện Tiki 3k/s hay “CAT8 40Gbps không kịp” làm căn cứ kỹ thuật; giữ cache “vĩnh viễn không xoá” mà không có TTL, lock rebuild, theo dõi eviction và kế hoạch khi Redis mất dữ liệu.

## Nguồn tham khảo chính

- Laravel Octane: https://laravel.com/docs/13.x/octane ; mã khởi động Swoole: https://github.com/laravel/octane/blob/2.x/src/Commands/StartSwooleCommand.php ; đọc CPU quota: https://github.com/laravel/octane/blob/2.x/src/Swoole/SwooleExtension.php ; cấu hình Octane: https://github.com/laravel/octane/blob/2.x/config/octane.php
- Laravel hashing và `BCRYPT_ROUNDS`: https://laravel.com/docs/13.x/hashing , https://github.com/laravel/framework/blob/12.x/config/hashing.php ; PHP `password_hash`: https://www.php.net/manual/en/function.password-hash.php ; PHP-FPM: https://www.php.net/manual/en/install.fpm.configuration.php ; OPcache preload: https://www.php.net/manual/en/opcache.preloading.php ; Eloquent eager loading: https://laravel.com/docs/13.x/eloquent-relationships#eager-loading ; Laravel Pulse: https://laravel.com/docs/13.x/pulse
- Open Swoole: cấu hình server https://openswoole.com/docs/modules/swoole-server/configuration ; HTTP server https://openswoole.com/docs/modules/swoole-http-server-doc ; coroutine https://openswoole.com/docs/modules/swoole-coroutine ; runtime hooks https://openswoole.com/docs/modules/swoole-runtime-flags
- MySQL NDB Cluster: khái niệm https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-basics.html ; so sánh workload https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-ndb-innodb-workloads.html ; giới hạn hiệu năng https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-limitations-performance.html ; tính năng không hỗ trợ https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-limitations-unsupported.html ; `--ndb-cluster-connection-pool` https://dev.mysql.com/doc/refman/8.4/en/mysql-cluster-options-variables.html ; `max_connections` https://dev.mysql.com/doc/refman/8.4/en/server-system-variables.html#sysvar_max_connections
- Redis: Sentinel https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/ ; Cluster https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/ ; eviction https://redis.io/docs/latest/develop/reference/eviction/ ; pipelining https://redis.io/docs/latest/develop/using-commands/pipelining/ ; client-side caching https://redis.io/docs/latest/develop/reference/client-side-caching/
- Load test và hạ tầng: k6 open vs closed https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/ ; constant-arrival-rate https://grafana.com/docs/k6/latest/using-k6/scenarios/executors/constant-arrival-rate/ ; OpenTelemetry https://opentelemetry.io/docs/what-is-opentelemetry/ ; AWS EC2 network bandwidth https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html

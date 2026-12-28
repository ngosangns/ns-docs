---
area: technology
domain: engineering
type: case-study
title: Viclass Worker Wait Time Review
description: "Tổng hợp vì sao worker chờ lâu (23–28/12/2026): thời gian chờ chủ, đĩa đầy, hàng chờ khoá build, cache Nx, thời gian build/test thật, kiến trúc điều phối job đề xuất, chi phí đổi máy và các thay đổi công cụ build."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - inbox
  - technology
  - engineering
  - workers
  - build
  - performance
  - retrospective
---

# Viclass Worker Wait Time Review

Ghi chú từ tài liệu **“Tổng hợp: vì sao worker chờ lâu, đã làm gì, nên làm gì tiếp (28/12)”**. Số đo lấy từ log và transcript trên máy EC2, từ 23/12 đến 28/12 13:15 UTC; chỗ nào là ước tính hay suy đoán đều được ghi rõ. Cách đọc số: **“giờ-phiên”** là cộng giờ của mọi worker chạy song song (3 worker cùng chờ 1 giờ = 3 giờ-phiên); **“giờ đồng hồ”** là thời gian thật trôi qua; **“mốc”** là 12:25 ngày 27/12, lúc đổi cách làm.

## Kết luận đọc trong 2 phút

- **Thứ chặn lâu nhất tính theo giờ đồng hồ là chờ chủ:** trong 37 giờ từ 27/12, có 28 giờ có ít nhất một mục ở trạng thái Needs you; 19 PR sẵn sàng đang mở, tuổi trung vị 53 giờ.
- **Tính theo giờ worker, trước mốc có hai thứ lớn nhất:** đĩa đầy làm mọi worker dừng 4,5 giờ (27 giờ-phiên); xếp hàng khoá build tốn 19 giờ-phiên (24%).
- **Sau mốc, hàng chờ khoá build gần như hết:** thời gian chờ trung vị mỗi lượt từ 637 giây còn 0 đến 21 giây; nhưng số worker song song giảm từ 6,4 còn 2,1 — chưa tách được bao nhiêu nhờ quy tắc, bao nhiêu do ít việc hơn.
- **Gốc sâu là máy thiếu CPU:** máy `r7i.2xlarge` có 8 vCPU (4 nhân thật), 64 GB RAM. Lúc 13:17 ngày 28, load 13, áp lực CPU 38–41%; RAM còn 23 GB; đĩa và I/O không phải nút thắt. Loại máy này dư RAM, thiếu CPU; khoá chỉ biến chuyện thiếu CPU thành hàng chờ. Khi lại chạy 5–6 worker, hàng chờ sẽ quay lại (suy đoán, chưa có ngày nào như vậy sau mốc).
- **Build thật ra nhanh:** build trúng cache Nx 100/106 bước mất 7 giây; chỉ trúng 30/106 bước mất khoảng 2,5 phút. Nhưng 33% giờ build là build lại thứ đã có, vì cache 5 GB bị đẩy ra sau khoảng một giờ.
- **Đổi công cụ không phải lợi lớn:** lợi lớn nhất là thôi tắt cache — lệnh Go `-count=1` tốn 9,6 giờ trong 4 ngày, `--skip-nx-cache` tốn 4,5 giờ. Gradle configuration cache và ESLint bỏ chế độ type-aware là hai thay đổi nhỏ, đáng làm; TypeScript 7, Vitest, Biome chưa đáng đổi.
- **Sau mốc, giờ worker đi vào chạy thật và devlocal:** E2E, build và test chiếm 40%; cửa sổ độc quyền devlocal và chờ devlocal trong `run-fe` chiếm 21%.

### Đề xuất theo thứ tự

1. Gom PR và câu hỏi cho chủ thành hai đợt mỗi ngày.
2. Cảnh báo đĩa đầy định kỳ.
3. Một lệnh chờ chung theo PID hoặc dấu kết thúc, thay cho `sleep` và `pgrep`.
4. Thôi tắt cache (`-count=1`, `--skip-nx-cache`), tăng cache Nx và build sẵn master sau mỗi lần master đổi.
5. Bật Gradle configuration cache, ESLint bỏ chế độ type-aware.
6. Đổi máy sang `m7i.4xlarge` (16 vCPU, 64 GB), thêm khoảng 202 USD/tháng.
7. Một tiến trình điều phối job duy nhất thay cho các khoá hiện có, có phát hiện treo.
8. Devlocal “lớp phủ” cho từng worker để bỏ cửa sổ độc quyền; phải thử trước hai CCS chạy chung một Mongo.
9. CI để sau.

## Số đo thời gian chờ

### 23/12 đến trưa 27/12 (đo ngày 27/12)

396 lượt giao việc (311 Claude, 85 Kiro), 472 giờ-phiên.

| Việc                            | Giờ-phiên | Tỉ lệ |
| ------------------------------- | --------: | ----: |
| Chờ lệnh nền (xếp hàng và chạy) |       263 |   56% |
| Build, test chạy trực tiếp      |        64 |   14% |
| Model nghĩ, viết                |        61 |   13% |
| Chờ điều phối, người, thư       |        45 |    9% |
| Lệnh ngắn, Git, GitHub          |        26 |    5% |
| Im lặng hơn 10 phút             |         7 |    2% |
| Cài phụ thuộc, clone lại        |       2,6 |  0,6% |
| Gộp, gỡ xung đột                |       2,4 |  0,5% |
| Build image, deploy             |       1,7 |  0,4% |

Thời gian chờ khoá build trung vị mỗi lượt tăng dần: 0 giây (24/12), 24 giây (25/12), 71 giây (26/12), 441 giây (27/12); ngày 27/12 có 10% lượt chờ hơn 22 phút.

Phần xếp hàng đọc được từ log của hai công cụ (mức tối thiểu, vì log trong các clone đã xoá không còn):

| Ngày             | build-fe: chờ / chạy (giờ) | run-fe: chờ / chạy (giờ) |
| ---------------- | -------------------------: | -----------------------: |
| 24/12            |                  0,2 / 0,6 |                1,0 / 0,1 |
| 25/12            |                 10,6 / 4,9 |              35,4 / 22,7 |
| 26/12            |                 28,6 / 9,2 |              25,4 / 17,3 |
| 27/12 (nửa ngày) |                 25,8 / 6,0 |                3,4 / 2,1 |

Nguyên nhân khi đó:

1. **Một khoá build cho mọi thứ:** unit test, `pnpm install`, `task formal`, mutation test và build sạch đều xếp chung một hàng. Có script giữ khoá trong lúc chạy karma 6 project, `npm ci` và formal. Trung bình 5,5 worker chạy song song, đỉnh 16.
2. **Hàng chờ run-fe:** chờ slot test, chờ lượt độc quyền devlocal (209 lần), chờ build đang chạy (561 lần).
3. **Review tự dựng lại và tự chạy lại:** trong 56 phiên review — 41 lần clone, 38 lần build, 40 lần chạy unit test, 32 lần chạy E2E; khoảng một nửa của 75 giờ review là build, test và chờ.
4. **Chạy lại do môi trường:** “stack not usable” xuất hiện 85 lần, “quá tải hoặc hết giờ” 94 lần, đăng nhập bị 429 11 lần, đĩa đầy 6 lần.

Đã kiểm và bác bỏ: spec giao việc không dài dần (trung vị giảm từ 2.791 còn 1.141 ký tự). RAM không phải nguyên nhân. `CHANGES.md` dài dần (21 KB lên 62 KB) nhưng chủ yếu tốn token, ít tốn giờ.

Thời gian làm việc trung vị mỗi việc (phút, bỏ lúc nghỉ) tăng từ 25/12, nhất là review:

| Loại việc             | 23/12 | 24/12 | 25/12 | 26/12 | 27/12 |
| --------------------- | ----: | ----: | ----: | ----: | ----: |
| Review                |     7 |     7 |    13 |    31 |    38 |
| Sửa lỗi               |    21 |    40 |    16 |    39 |    41 |
| Kiểm devlocal, tablet |    59 |    27 |    66 |    25 |    38 |
| Gỡ xung đột           |     — |    31 |    19 |    23 |    63 |

### 27/12 00:00 đến 28/12 13:15 (đo ngày 28/12)

91 việc có dispatch, đọc được transcript của cả 91. Trước mốc dài 12,4 giờ đồng hồ, sau mốc dài 24,8 giờ.

| Việc                                           | Tổng giờ-phiên |  Trước mốc |   Sau mốc |
| ---------------------------------------------- | -------------: | ---------: | --------: |
| Đĩa đầy, mọi worker dừng (01:43–06:14 ngày 27) |           27,2 | 27,2 (34%) |         0 |
| Chờ khoá build                                 |           19,5 | 19,2 (24%) |  0,3 (1%) |
| Model nghĩ, viết                               |           10,5 |   7,5 (9%) | 3,0 (13%) |
| Build FE chạy                                  |            9,9 |   6,6 (8%) | 3,3 (14%) |
| E2E chạy                                       |            8,4 |   4,1 (5%) | 4,3 (18%) |
| Chờ lệnh nền, không rõ việc                    |            6,7 |   4,5 (6%) |  2,2 (9%) |
| Unit, formal, lint, build BE, cài              |            5,8 |   3,9 (5%) |  1,9 (8%) |
| Cửa sổ độc quyền devlocal (chờ và chạy)        |            4,7 |   1,4 (2%) | 3,3 (14%) |
| Chờ devlocal trong run-fe                      |            4,4 |   2,8 (3%) |  1,6 (7%) |
| Lệnh ngắn, git, gh                             |            3,7 |        1,9 |       1,8 |
| Script riêng chạy nền                          |            3,4 |        1,6 |       1,8 |
| Nghỉ chờ điều phối, thư, im lặng               |            0,5 |        0,3 |       0,2 |
| **Tổng**                                       |      **104,6** |   **81,1** |  **23,5** |

- Phần lớn cửa sổ độc quyền devlocal sau mốc thuộc một việc (“Hai lỗi hai thiết bị”): mất khoảng 1,3 giờ vì ngủ cố định và một vòng `pgrep` tự khớp chính nó nên không thoát, sau khi lượt chạy đã xong.
- Ban đêm gần như không có worker: từ 16:14 ngày 27 đến 05:55 ngày 28 có 12,7 giờ máy trống.
- Gộp master, gỡ xung đột, cập nhật PR: 12 việc, 10,7 giờ-phiên.

**Chờ chủ:**

| Việc                     | Số đo                                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------------- |
| Mục Needs you            | 67 giờ-mục, 28 giờ đồng hồ                                                                   |
| Lâu nhất                 | mục 83 (cho phép nạp gói trên staging) 20,3 giờ qua đêm; mục 85 (ai sửa lỗi mất chữ) 5,4 giờ |
| PR sẵn sàng đang mở      | 19, tuổi trung vị 53 giờ, 15 PR quá 24 giờ                                                   |
| PR đã merge từ 27/12     | 25, từ lúc mở đến lúc merge trung vị 19,7 giờ                                                |
| Deploy chờ mật khẩu sudo | mục 80, khoảng 0,5 giờ                                                                       |

Chờ chủ không chặn worker trực tiếp vì điều phối chuyển sang việc khác; cái giá là việc lên staging muộn và PR bị xung đột lại.

### Thời gian chạy thật của build và test (log `build-fe`)

| Loại lượt           | Số lượt | Trung vị |      p90 |   Lâu nhất |
| ------------------- | ------: | -------: | -------: | ---------: |
| Build               |     177 |  55 giây | 199 giây |   568 giây |
| Test                |     408 |  18 giây |  86 giây |   566 giây |
| Khác (script riêng) |     200 |  61 giây | 303 giây | 1.139 giây |

Lượt E2E qua `run-fe`: 92 lượt, trung vị 191 giây, p90 906 giây, tính cả thời gian xếp hàng.

## Việc đã làm và quy tắc đã áp

### Đã làm ngày 27/12

| Cải tiến                                                                            | Trước                                                               | Sau                                                          |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------ |
| Lệnh chỉ chạy test (`nx test`, `ng test`) đi làn riêng, không xếp sau build         | 163 lượt loại này chờ tổng 7,5 giờ, trong khi chạy trung vị 16 giây | Lúc 3 lượt build đang chờ, lệnh test thật bắt đầu sau 0 giây |
| Tách `CHANGES.md`: mục hôm nay và tóm tắt còn hiệu lực; mục cũ sang file lưu trữ    | 62.138 byte                                                         | 14.242 byte                                                  |
| Dòng chờ khoá ghi số lượt đang xếp hàng                                             | không có                                                            | có                                                           |
| `build-fe.sh` tự dừng lệnh chạy quá 30 phút                                         | lượt karma treo giữ khoá 20 phút                                    | dừng sau 30 phút, mã 124                                     |
| `build-fe.sh` tự xoá cache Angular khi đĩa còn dưới 20 GB, không chạy khi dưới 8 GB | đĩa đầy làm dừng mọi worker                                         | chưa lặp lại                                                 |

### Bốn quy tắc chủ áp lúc 12:25 ngày 27/12

Hàng chờ khoá build (chỉ lệnh build, không tính test):

| Giai đoạn          | Lượt | Tổng chờ | Trung vị |        p90 | Worker song song |
| ------------------ | ---: | -------: | -------: | ---------: | ---------------: |
| 27/12, 06:14–12:25 |   94 | 18,3 giờ | 637 giây | 1.447 giây |              6,4 |
| 27/12, 12:25–16:15 |   12 |  0,2 giờ |  21 giây |   113 giây |              2,1 |
| 28/12, 08:00–13:15 |   53 |  0,5 giờ |   0 giây |    96 giây |              2,1 |

| Quy tắc                                                                | Kết quả                                                                                                                                 |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Chỉ bước build nằm trong khoá; clone, install, test, formal chạy ngoài | Có tác dụng. Trước mốc, test và script riêng chiếm 20,5 giờ chờ; sau mốc còn 1,3 giờ                                                    |
| Review đọc code và bằng chứng, chỉ build khi cần chứng minh một lỗi    | Đúng hướng: lượt review có build từ 6/12 còn 1/3; phút làm việc trung vị từ 38 còn 10. Mẫu sau mốc chỉ có 3 lượt                        |
| Tối đa 4 worker cần build cùng lúc                                     | Giữ được: đỉnh từ 8 còn 5, không lúc nào quá 4 đủ lâu để tính                                                                           |
| Chỉ test tablet khi PR cần                                             | Chưa thấy đổi: 4/61 lượt có tablet, sau còn 3/36                                                                                        |
| Không `sleep` cố định dài                                              | Lệnh bắt đầu bằng `sleep` từ 120 giây trở lên: 10 lệnh (1,9 giờ) trước mốc, 0 sau; `sleep` nằm giữa lệnh và `pgrep` tự khớp thì vẫn còn |

Nên giữ các quy tắc này. Muốn biết chắc phần công của quy tắc, cần đo lại một ngày có từ 5 worker trở lên.

## Kiến trúc đề xuất

### Giới hạn thật của máy (đo lúc 13:17 ngày 28/12, máy đang tải nặng)

| Tài nguyên | Có                                    | Đang dùng                                                                                 | Ghi chú                                                         |
| ---------- | ------------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| CPU        | 8 vCPU (Xeon 8488C, 4 nhân × 2 luồng) | load 13,2 / 11,1 / 9,1                                                                    | áp lực CPU 38–41%: luôn có việc phải chờ CPU                    |
| RAM        | 61 GB                                 | còn 23 GB                                                                                 | tiến trình khoảng 20 GB; `/tmp` nằm trong RAM, chiếm 17 GB      |
| Đĩa        | 145 GB                                | còn 33 GB                                                                                 | 30 clone `~/*/viclass`                                          |
| I/O đĩa    | EBS                                   | áp lực I/O 0,3%                                                                           | không phải nút thắt                                             |
| Cache Nx   | `~/.nx`, 2 pool × 5 GB                | clone có remote GitHub dùng chung một pool; clone tạo từ đường dẫn trên máy dùng pool kia | trần 5 GB trong `nx.json`, kết quả bị đẩy ra sau khoảng một giờ |
| Cache pnpm | 4 GB                                  | dùng chung                                                                                | `pnpm install` khoảng 1 phút                                    |

### Hệ thống hôm nay

```
worker 1..N (mỗi worker tự xếp hàng, tự đoán load, tự chờ bằng sleep/pgrep/grep log)
    |            |               |                 |
build-fe.sh   run-fe.sh       up.sh /         verify-fe.sh
    |            |          with-build.sh          |
build.lock   devlocal-e2e.lock (chia sẻ)      fe.lock (thư mục + pid)
test.lock    run-1..3.lock (ngân sách CPU)
ws-*.lock    slot-0..4.lock (tài khoản)
heavy-wait.lock, manifest.json, swap.active
    \____________________|____________________/
                         |
           MỘT devlocal chung (nginx-devtool, 8 service local, phần còn lại remote)
           MỘT máy 8 vCPU cho build, karma, Chrome, WebKit, Java, Node
```

Mỗi script tự quản lý phần của nó rồi phải dò khoá của script khác. Có 24 tệp khoá trong `fe-run/`; vòng chờ dùng `sleep 3` hoặc `sleep 10`; trần chờ rất dài: 2 giờ cho build, 4 giờ cho `run-fe`, 2 giờ cho `up.sh`.

Các ca treo đã gặp:

- karma thiếu `CHROME_BIN` hoặc `--watch=false` thì đứng chờ mãi và giữ khoá (một lượt treo 20 phút).
- `while pgrep -f "bash ./window.sh"` trong `sh -c` khớp chính nó nên không bao giờ thoát.
- Worker ngủ dài: lượt nền xong lúc 14:37 mà 14:56 mới biết.
- Mongo, Redis của máy dev chập chờn làm CCS local kẹt ở “Fetching open rooms”.

Giới hạn 30 phút của `build-fe.sh` chỉ chặn treo sau 30 phút, không thấy một lượt đã im lặng 5 phút.

### Sơ đồ đề xuất

```
worker 1..N
  |  job submit --class build|test|e2e|stack -- <lệnh>   (trả về job id ngay)
  |  job wait <id> --max 110                            (thức dậy ngay khi job đổi trạng thái)
  v
+--------------------------- jobd (một tiến trình, systemd) ---------------------------+
|  hàng đợi theo lớp, ưu tiên job ngắn (test) trước job dài                           |
|  ngân sách CPU theo vCPU thật (8 hôm nay, 16 nếu đổi máy), không theo đếm khoá      |
|  gộp yêu cầu trùng: cùng nội dung (base + PR + patch + profile) -> build 1 lần      |
|  mỗi job một cgroup: timeout, im lặng quá N phút = treo, dừng là dừng CẢ CÂY        |
|  trạng thái ghi ra jobs/<id>.json, log ra jobs/<id>.log                             |
|  build sẵn master mỗi khi origin/master đổi (ưu tiên thấp nhất)                     |
+-------------+-------------------------------+-----------------------------------------+
              |                               |
      build / unit test                 E2E (run-fe)
      cache Nx chung ~/.nx              |
                                        v
      nginx-devtool: chọn upstream theo cookie vstack
        không cookie -> stack chung (8 service local + remote)
        vstack=w3    -> CCS w3 + syncer w3 (+ service w3 khác), phần còn lại dùng chung
```

Ba ý chính:

- **Một chỗ quyết định ai chạy:** worker không tự đoán load, không dò tiến trình, không giữ khoá.
- **Chờ bằng sự kiện:** `job wait` trả về ngay khi job xong, hỏng hoặc bị dừng vì treo; worker vẫn chờ mỗi lượt tối đa 2 phút như skill yêu cầu.
- **Cô lập bằng lớp phủ, không bằng bản sao:** chỉ service mà worker sửa mới chạy riêng; Mongo, Redis, Kafka và service khác vẫn dùng chung.

### Các hướng (mức tiết kiệm là ước tính, % trên giờ-phiên mục 2.2)

- **A. Build sẵn master để cache luôn nóng.** Trúng 100/106 bước → 7 giây; trúng 30/106 → khoảng 2,5 phút; hôm nay chỉ 2 trong 6 lượt build gần nhất trúng 100/106. Tiết kiệm khoảng nửa phần build, tức 4–7% giờ-phiên. Công nửa ngày: timer build master ưu tiên thấp khi master đổi, tối đa một lượt mỗi 20 phút (master nhận 134–199 commit/ngày). Rủi ro: Nx đang thiếu cạnh phụ thuộc (#840) nên cache có lúc cho kết quả sai; cache dùng nhiều hơn thì lỗi này hiện ra nhiều hơn — nên sửa #840 trước. Tiền: 0.
- **B. Đổi máy sang nhiều CPU hơn.** Hết mọi chờ CPU, gồm hàng chờ build, ngân sách 3 lượt E2E, E2E đỏ vì hết giờ khi load cao. Có thể cho 2 build và 5–6 lượt E2E cùng lúc thay vì 1 build và 3 lượt; ở 6 worker song song, phần lớn trong 24% chờ khoá build sẽ mất (suy đoán; E2E còn phụ thuộc dev server và Mongo remote nên không nhanh gấp đôi). Công 1 giờ, sửa các số trong ngân sách CPU. Rủi ro: dừng máy khoảng 10 phút. Tiền (us-east-1, on-demand, 730 giờ/tháng):

| Loại máy                  | vCPU |   RAM | USD/giờ | USD/tháng |                      Chênh |
| ------------------------- | ---: | ----: | ------: | --------: | -------------------------: |
| r7i.2xlarge (đang dùng)   |    8 | 64 GB |   0,529 |       386 |                          0 |
| **m7i.4xlarge (đề xuất)** |   16 | 64 GB |   0,806 |       588 |                   **+202** |
| c7i.4xlarge               |   16 | 32 GB |   0,714 |       521 | +135, nhưng 32 GB không đủ |

Đặt trước 1 năm, `m7i.4xlarge` còn 0,533 USD/giờ, gần bằng giá máy hiện tại.

- **C. Một tiến trình điều phối job, chờ bằng sự kiện, tự dọn khi treo.** Hết chờ nền không rõ việc (9% sau mốc), lượt treo giữ khoá, vòng chờ của worker; tiết kiệm khoảng một nửa của 9%, lợi lớn hơn là bớt treo: phát hiện im lặng sau 5 phút thay vì 30 phút và dừng cả Chrome con. Công 3–5 ngày làm từng bước; worker vẫn gọi `build-fe.sh`/`run-fe.sh`, bên trong gọi tiến trình mới thay cho khoá; cần quyền sudo một lần để bật systemd dịch vụ người dùng. Gộp nhiều nhánh vào một lượt không làm được vì nhánh khác nhau là cây mã khác nhau, chỉ gộp được yêu cầu trùng nội dung (đã có). Rủi ro: một tiến trình là điểm hỏng chung, cần tự khởi động lại và job đang chạy phải sống khi nó khởi động lại. Tiền: 0.
- **D. Devlocal lớp phủ cho từng worker.** Hết cửa sổ độc quyền devlocal (14% sau mốc), chờ devlocal trong `run-fe` (7%), lỗi “stack not usable” do người khác đổi stack giữa chừng. Front end đã được cô lập, mỗi lượt test chạy bản build riêng; làm tương tự cho server: worker sửa CCS chạy CCS và syncer của mình ở cổng riêng; trình duyệt của lượt test mang cookie riêng và nginx dùng cookie đó để chuyển `/ccs`, `/sync` tới bộ của worker (không cần tên miền/chứng chỉ mới). Tiết kiệm gần hết 21% vào ngày nhiều việc server; ngày chỉ có việc front end thì lợi ít. Công 1–2 tuần, phải thử trước: cần cấu hình service theo cổng, Kafka group riêng cho mỗi CCS, và hearth phải chạy được nhiều bản của một unit (chưa biết có hỗ trợ không). Rủi ro chưa kiểm: CCS lúc khởi động đọc mọi phòng đang mở, syncer và peer từ Mongo chung; nếu nó đá peer của CCS khác thì hai CCS sẽ phá nhau. Mỗi bộ CCS + syncer tốn thêm khoảng 1–2 GB RAM, máy đủ cho 4–6 bộ. Vẫn cần độc quyền khi đổi nginx, đổi topic Kafka, đổi cấu hình chung, pull checkout chung. Tiền: 0.
- **E. Dựng nguyên một stack devlocal cho mỗi worker: không đề xuất.** Stack có khoảng 32 unit, phần lớn chạy remote; quy tắc repo cấm Mongo local nên mọi stack vẫn chung Mongo và dev server. Cô lập toàn phần vì vậy chỉ là hướng D nhưng tốn gấp nhiều lần CPU và RAM.
- **F. Chuyển build và unit test sang CI hoặc máy khác.** Hết CPU máy chính cho build và karma (14% và 8% sau mốc); E2E vẫn ở lại vì cần devlocal. Máy chính rảnh thêm khoảng 2 trong 8 vCPU, nhưng worker phải chờ CI và runner mới không có cache nên có thể chậm hơn build tại chỗ khi cache đã nóng. Công 2–4 ngày. Rủi ro: cache từ xa làm lỗi #840 lan sang máy khác; runner lớn của GitHub cần gói Team trở lên (chưa kiểm gói của viclass-vn). Tiền (ước tính 35–60 lượt build/ngày):

| Cách                                           | Giá            |                 Ước tính mỗi tháng |
| ---------------------------------------------- | -------------- | ---------------------------------: |
| GitHub Actions Linux 16-core                   | 0,042 USD/phút |                     khoảng 500 USD |
| GitHub Actions Linux 8-core                    | 0,022 USD/phút |                     khoảng 400 USD |
| Máy thứ hai c7i.4xlarge spot, 24/7             | 0,316 USD/giờ  | khoảng 230 USD (có thể bị thu hồi) |
| Máy thứ hai c7i.4xlarge on-demand, 12 giờ/ngày | 0,714 USD/giờ  |                     khoảng 260 USD |

Cùng khoảng tiền, đổi máy (B) cho thêm 8 vCPU mà không thêm đường mạng hay chỗ đọc kết quả mới, nên F xếp sau B.

### So sánh nhanh

| Hướng                         | Hết chờ chính       | Tiết kiệm ước tính             | Công       | Rủi ro                  | USD/tháng |
| ----------------------------- | ------------------- | ------------------------------ | ---------- | ----------------------- | --------: |
| A. Build sẵn master           | thời gian build     | 4–7%                           | nửa ngày   | cache sai (#840)        |         0 |
| B. m7i.4xlarge                | mọi chờ CPU         | lớn nhất khi 5–6 worker        | 1 giờ      | dừng máy 10 phút        |      +202 |
| C. Điều phối job, chờ sự kiện | chờ không rõ, treo  | khoảng 5%, ít treo hơn         | 3–5 ngày   | điểm hỏng chung         |         0 |
| D. Lớp phủ devlocal           | cửa sổ độc quyền    | đến 21% ngày nhiều việc server | 1–2 tuần   | hai CCS có thể phá nhau |         0 |
| E. Stack riêng toàn phần      | như D               | như D                          | nhiều tuần | tốn CPU, RAM            |         0 |
| F. CI hoặc máy hai            | CPU cho build, unit | 2 vCPU cho E2E                 | 2–4 ngày   | cache từ xa, chờ CI     |   230–500 |

### Ba việc nhỏ ngoài kiến trúc

| Đề xuất                                                                                         | Ước tính tiết kiệm                                                                                        | Đánh đổi                                                         |
| ----------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Hai đợt mỗi ngày, điều phối gửi chủ một danh sách: PR nên merge theo thứ tự và câu hỏi đang chờ | PR từ mở đến merge dưới 8 giờ thay vì khoảng 20; bớt khoảng 5 giờ-phiên gỡ xung đột mỗi 37 giờ (giả định) | Chủ mất 15–30 phút mỗi đợt; merge theo lô khó tìm PR gây lỗi hơn |
| Một lệnh chờ chung theo PID hoặc dấu kết thúc; cấm `sleep` dài và `pgrep -f` trong `sh -c`      | 1–1,5 giờ-phiên mỗi ngày                                                                                  | Thêm một script nhỏ và ghi vào spec                              |
| Kiểm đĩa định kỳ, báo khi còn dưới 20 GB                                                        | Tránh lặp lại một lần mất 4,5 giờ đồng hồ, 27 giờ-phiên                                                   | Thêm một tác vụ nền                                              |

### Lộ trình

Mỗi bước có số đo trước và sau; bước sau chỉ làm khi bước trước đo xong.

1. **Build sẵn master (A):** đo một ngày tỉ lệ build trúng ít nhất 90/106 bước và thời gian build trung vị (hôm nay 55 giây); đạt khi trung vị dưới 20 giây.
2. **Đổi máy (B):** đo một ngày có 4–6 worker: chờ khoá build trung vị, áp lực CPU, tỉ lệ E2E đỏ vì hết giờ; so với 27/12 (chờ trung vị 441–637 giây); đạt khi trung vị dưới 60 giây ở 6 worker.
3. **Lệnh chờ chung trước, điều phối job sau (C):** bước đầu một lệnh chạy job có timeout và theo dõi im lặng, và một lệnh chờ trả về ngay khi job xong; chưa thay khoá nào. Đo giờ “chờ nền không rõ việc” và “im lặng”; sau đó mới đưa build và E2E vào hàng đợi.
4. **Thử hai CCS (D):** trong một cửa sổ độc quyền, chạy CCS + syncer thứ hai ở cổng khác cùng Mongo và Redis; mở hai lớp, mỗi lớp một CCS, xem peer có bị đá không. Chỉ khi đạt mới làm phần nginx và cổng.
5. **CI (F):** chỉ xét lại nếu sau bước 2 và 4 build và unit vẫn chiếm hơn 15% giờ-phiên.

## Công cụ build, test, lint mới: có đáng đổi không

Phần này do một worker khác nghiên cứu ngày 28/12, đo nhỏ trong một clone tạm ở `/tmp` lúc load máy 7–13, nên các số chỉ cho thấy chiều hướng.

### Kết luận

- **Thời gian không mất ở công cụ cũ.** Lệnh của worker từ 23 đến 27/12: E2E 35,9 giờ, build FE 19,9 giờ, unit test FE 18,4 giờ, Gradle 13,5 giờ, Go 9,9 giờ; Prettier, ESLint, tsc mỗi thứ chỉ khoảng 2,5 giờ.
- **Lợi lớn nhất là dùng đúng cache đang có:**
  1. Nx build lại những kết quả đã từng build: 3,1 trong 9,4 giờ-task build (33%) trong 31 giờ. Cache chung chỉ được 5 GB, một bản `mfe` đã chiếm 175 MB, nên kết quả bị đẩy ra sau khoảng một giờ.
  2. Lệnh Go có `-count=1` (tắt cache test của Go) chiếm 9,6 giờ trong 4 ngày.
  3. Một nửa lượt `nx test` chạy với `--skip-nx-cache` (4,5 giờ).
  4. Gradle chưa bật configuration cache; bật thử thì `./gradlew help` từ 11–15 giây còn 7 giây, chỉ vướng một chỗ: plugin `hnct.build` gọi `git` lúc cấu hình.
- **Hai pool cache Nx đang tách nhau:** clone có remote GitHub dùng chung pool với workspace chính; clone tạo từ đường dẫn trên máy có pool riêng và chỉ trúng cache 24–29%. Đặt remote GitHub cho mọi clone thì gộp được hai pool.
- **Script dọn cache Nx của repo không còn tác dụng:** `scripts/prune-nx-cache.mjs` dọn `<workspace>/.nx/cache`, nhưng Nx 24 đã chuyển cache sang `~/.nx/<id>/cache`; giới hạn thật là `maxCacheSize` 5 GB trong `nx.json`.

### Công cụ đáng đổi, theo thứ tự

| #   | Thay đổi                                            | Lợi                                                                                    | Công                                                                                 | Rủi ro                                                                               |
| --- | --------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| 1   | Bật Gradle configuration cache (Gradle 8.14.3)      | `help` từ 11–15 giây còn 7 giây; ước 5–8 giây mỗi lệnh, khoảng 1.000 lệnh trong 4 ngày | Một dòng trong `gradle.properties`, sửa `hnct.build`                                 | Thấp đến vừa; lỗi lúc chạy task chưa kiểm                                            |
| 2   | Bỏ `-count=1` khỏi lệnh Go mặc định                 | Lên tới 9,6 giờ trong 4 ngày                                                           | Chỉ đổi lệnh trong spec và skill                                                     | Test phụ thuộc dịch vụ ngoài có thể cho kết quả cũ; giữ `-count=1` khi săn lỗi flaky |
| 3   | Giữ cache Nx lâu hơn, bỏ `--skip-nx-cache` mặc định | 33% giờ-task build, cộng 4,5 giờ karma                                                 | Nhỏ: tăng `maxCacheSize`, hoặc tắt source map khi build dev                          | Đĩa (còn 32–33 GB)                                                                   |
| 4   | ESLint bỏ chế độ type-aware (`projectService`)      | 263 file từ 20 giây còn 7 giây, RAM 2,8 GB còn 0,7 GB; 3 file từ 11 giây còn 0,8 giây  | Nhỏ: chỉ một rule (`consistent-type-exports`) cần chế độ này, chuyển sang lệnh riêng | Mất một cảnh báo, chỉ mức warn                                                       |
| 5   | `eb.*` dùng builder SWC của Nest                    | Chưa đo; trần 1,5 giờ-task trong 31 giờ                                                | Vừa: nâng Nest CLI, 16 service                                                       | Output SWC khác tsc ở decorator metadata; phải chạy jest và khởi động service        |
| 6   | App webpack sang Rspack                             | Chưa đo; các app này nằm trên đường dài nhất của build                                 | Lớn: Module Federation 1.205 dòng, SSR, ngx-build-plus                               | Cao: host/remote có nạp được nhau lúc chạy không, cache busting, `config.server`     |
| 7   | esbuild và Native Federation                        | Chưa đo                                                                                | Rất lớn: đổi mọi host và remote cùng lúc                                             | Cao: Nx nói đường này không hỗ trợ SSR                                               |

### Không đáng đổi lúc này

| Công cụ                             | Vì sao                                                                                                                                                                                                    |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TypeScript 7                        | Typecheck nhanh hơn 5–10 lần nhưng chỉ mất khoảng 3 giây; Angular 22.3 chỉ nhận TS từ 6.0 đến dưới 6.1                                                                                                    |
| Vitest thay karma                   | Karma tốn thời gian ở bước đóng gói, không ở Chrome (ví dụ `editor.core`: 6,2 giây đóng gói, 3,7 giây chạy test); Vitest cũng phải đóng gói; 925 file spec dùng nhiều API Jasmine; chỉ nên đổi vì bảo trì |
| oxlint, Biome                       | oxlint nhanh hơn 50 lần nhưng không đọc template Angular nên vẫn phải giữ ESLint; tổng giờ lint nhỏ                                                                                                       |
| oxfmt, Prettier CLI mới             | `prettier --check` 263 file chỉ mất 3,2 giây                                                                                                                                                              |
| Gradle 9, Kotlin 2.5                | Chưa có số cho thấy nhanh hơn; làm sau khi configuration cache ổn                                                                                                                                         |
| Nâng Nx, Playwright, pnpm, Node, Go | Đều đã rất mới; thời gian E2E nằm ở app và lúc chờ, không ở Playwright                                                                                                                                    |

Thêm một chỗ chậm không do công cụ: `editor.magh:test` chạy 58 giây cho 409 test — nên xem test nào chậm.

### Bước đầu đề xuất cho công cụ

1. Một PR nhỏ bật Gradle configuration cache và sửa `hnct.build`; đo `./gradlew help` và `:portal.backend:test`, hai lượt mỗi bên; gỡ bằng cách xoá một dòng.
2. Một ngày không tắt cache: bỏ `-count=1` và `--skip-nx-cache` khỏi lệnh mặc định trong spec và skill, trừ khi đang săn lỗi flaky; đo lại giờ lệnh.
3. Theo dõi cache Nx một ngày; nếu kết quả bị đẩy ra trong vòng một giờ thì thử 10 GB hoặc tắt source map khi build dev; đặt remote GitHub cho mọi clone để gộp hai pool cache.
4. Tắt chế độ type-aware của ESLint và đo lint `editor.core` trước/sau.
5. Rspack chỉ thử sau bốn bước trên, bắt đầu với `portal.boardpreview` trong clone riêng.

Bước 2 và 3 ở đây khớp với hướng A ở trên: cả hai cùng nhằm cho build trúng cache nhiều hơn, nên làm cùng lúc và đo chung.

## Việc cần chủ quyết

|   # | Câu hỏi                                                                                                  | Đề xuất của worker                                    | Nếu đồng ý                                             |
| --: | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------ |
|   1 | Có gom PR và câu hỏi thành hai đợt cố định mỗi ngày không? Giờ nào?                                      | Có                                                    | Điều phối gửi danh sách hai lần mỗi ngày               |
|   2 | Có đổi máy từ r7i.2xlarge sang m7i.4xlarge (+202 USD/tháng, dừng máy khoảng 10 phút) không?              | Có, thử một ngày rồi giữ hoặc trả lại                 | Chọn giờ dừng máy; worker đang chạy phải dừng          |
|   3 | Có cho làm build sẵn master (A) và lệnh chờ chung (C bước 1) không?                                      | Có, không tốn tiền                                    | Một worker làm, đo một ngày                            |
|   4 | Có cho bỏ `-count=1` và `--skip-nx-cache` khỏi lệnh mặc định một ngày, và tăng cache Nx lên 10 GB không? | Có                                                    | Sửa spec và skill, đo lại sau một ngày                 |
|   5 | Có cho mở PR nhỏ bật Gradle configuration cache và tắt chế độ type-aware của ESLint không?               | Có                                                    | Một worker làm, mỗi thay đổi một PR có số đo trước/sau |
|   6 | Có ưu tiên merge #840 (Nx thiếu cạnh phụ thuộc) không?                                                   | Có, trước khi dựa nhiều vào cache                     | Review và merge                                        |
|   7 | Có cho thử hai CCS cùng Mongo trong một cửa sổ độc quyền devlocal không?                                 | Có, sau bước 1–3                                      | Một worker thử, báo kết quả trước khi làm tiếp         |
|   8 | Có cấp sudo một lần để bật systemd cho dịch vụ người dùng không?                                         | Chỉ khi chọn hướng C                                  | Cần cho lệnh chờ và điều phối job                      |
|   9 | Có muốn dùng giờ đêm (12,7 giờ máy trống) cho việc chỉ đọc hoặc kiểm thử không?                          | Tuỳ chủ                                               | Tốn thêm token, thêm PR chờ chủ                        |
|  10 | CI (GitHub Actions) có cần không?                                                                        | Chưa, xét lại sau khi đổi máy và thử lớp phủ devlocal | —                                                      |

## Giới hạn của số đo

- Lệnh được phân loại bằng mẫu chữ; khoảng 10 giờ-phiên “chờ không rõ việc” và “script riêng” có thể chứa thêm chờ khoá.
- Khoá devlocal trong cửa sổ độc quyền không ghi giờ đầy đủ nên chờ và chạy gộp chung.
- Số “sau mốc” là ngày ít việc (2,1 worker song song); chưa có ngày nhiều việc nào sau mốc để so.
- Log trong các clone đã xoá không còn, nên số xếp hàng từ log là mức tối thiểu.
- Các mức tiết kiệm của từng hướng, khối lượng build mỗi ngày cho CI và việc hai CCS có phá nhau không đều là suy đoán, chưa đo.
- Số đo công cụ chạy 1–3 lượt khi load 7–13, chỉ cho thấy chiều hướng; Rspack, SWC, Vitest chưa đo trên repo này.
- Giá GitHub Actions lấy từ docs.github.com, giá EC2 từ instances.vantage.sh, ngày 28/12.

---
area: technology
domain: media-streaming
type: guide
title: HLS Streaming From Google Drive With Laravel
description: "Rà soát đoạn code Laravel stream file Google Drive thành HLS qua ffmpeg pipe: lỗi playlist trỏ tới segment không tồn tại, deadlock pipe, rủi ro bảo mật và thiết kế đúng bằng queue, object storage, CDN."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - laravel
  - ffmpeg
  - hls
  - streaming
  - s3
resource: https://ffmpeg.org/ffmpeg-formats.html#hls-2
---

# HLS Streaming From Google Drive With Laravel

Một đoạn code Laravel được chia sẻ để stream video từ Google Drive thành HLS ngay trong request HTTP: PHP mở một tiến trình `ffmpeg`, đẩy dữ liệu video từ Drive vào stdin của ffmpeg, rồi đọc stdout của ffmpeg trả cho client dưới dạng file playlist `.m3u8`. Bài này giải thích từng phần của đoạn code bằng lời, rà soát các lỗi, ghi lại kết quả chạy thử với ffmpeg cục bộ, rồi trình bày thiết kế thay thế hợp lý hơn và so sánh với S3.

Không chép lại nguyên văn mã nguồn trong ảnh; phần mô tả dưới đây diễn đạt lại theo từng khối logic, kèm một ví dụ viết lại ngắn gọn ở phần thiết kế đúng.

## Đoạn code làm gì, từng bước

| Khối trong ảnh     | Việc code làm                                                                                                                                                                                                        | Vấn đề chính                                                                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Khai báo hàm       | Hàm nhận `fileId` của Drive, `fileName` mặc định `stream`, `splitSeconds` mặc định 10; trả về kiểu `mixed`; ghi chú có thể ném lỗi Google API                                                                        | Kiểu trả về `mixed` che mất việc hàm có thể trả về response, `false`, hoặc lỗi giữa chừng                                                      |
| Tắt nén và buffer  | Gọi `ini_set` tắt `zlib.output_compression`, `output_buffering`, bật `implicit_flush`; gọi `apache_setenv('no-gzip', '1')` nếu có                                                                                    | Cố gắng tránh buffer để stream ngay, nhưng không kiểm soát được buffer của Nginx, ingress, PHP-FPM hay Octane; đây chỉ là chữa bề mặt          |
| Lấy nguồn từ Drive | Gọi Drive API `streamDownload` với tham số `alt=media` để lấy body video, bọc body thành PSR-7 stream (`Utils::streamFor`) để đọc từng khối 8 KB                                                                     | Toàn bộ dữ liệu đi qua PHP và qua Drive API; phụ thuộc quota, tốc độ và giới hạn tải của Drive; không có timeout hay retry                     |
| Dựng lệnh ffmpeg   | Tạo chuỗi lệnh `ffmpeg -i pipe:0 -c:v copy -c:a copy -f hls -hls_time <splitSeconds> -hls_playlist_type vod pipe:1`                                                                                                  | Chuỗi lệnh đi qua shell, không dùng dạng mảng; `-c copy` chỉ chạy với codec tương thích; xuất HLS ra `pipe:1` không kèm đường dẫn segment      |
| Mở tiến trình      | `proc_open` với ba đường ống: stdin để ghi vào ffmpeg, stdout để đọc playlist, stderr là pipe nhưng không ai đọc                                                                                                     | Không đọc stderr; pipe có giới hạn; lệnh chạy không có thư mục làm việc chỉ định; `proc_open` dạng chuỗi phụ thuộc shell                       |
| Đẩy input          | Vòng lặp đọc stream Drive đến khi hết file, ghi từng khối 8 KB vào stdin của ffmpeg, rồi đóng stdin                                                                                                                  | Ghi hết input trước khi đọc stdout/stderr có thể gây deadlock; không kiểm tra `fwrite` ghi thiếu; worker bị giữ suốt thời gian tải và xử lý    |
| Trả response       | Trả `response()->stream` với callback đọc stdout từng khối, `echo` và `flush`; hết stdout thì đóng pipe và `proc_close`; header `Content-Type: application/vnd.apple.mpegurl`, `Content-Disposition` ghép `fileName` | Ép status 200 kể cả khi ffmpeg lỗi; không kiểm tra exit code; `fileName` ghép thẳng vào header; không có xử lý client ngắt kết nối hay timeout |
| Nhánh lỗi          | Nếu `proc_open` không trả resource thì trả `false`                                                                                                                                                                   | Chỉ bắt lỗi mở tiến trình; lỗi ffmpeg, lỗi Drive, timeout, thiếu segment đều không được báo cho client                                         |

## Các lỗi chính

### 1. HLS ghi ra `pipe:1` chỉ có playlist, segment không đến tay client

Đây là lỗi nặng nhất. Một luồng HLS gồm file playlist `.m3u8` liệt kê các đoạn video `.ts` (hoặc `.m4s`) và bản thân các đoạn đó. Khi đặt output là `pipe:1` và không đặt `-hls_segment_filename`, ffmpeg lấy tên output làm gốc để đặt tên segment. Với output `pipe:1`, tên segment thành `pipe:10.ts`, `pipe:11.ts`... và ffmpeg cố mở chúng như đường dẫn file. Trong lần chạy thử cục bộ, ffmpeg báo `Failed to open file 'pipe:10.ts'`, không tạo segment nào, nhưng vẫn kết thúc với mã trả về 0 và in ra playlist có dòng `pipe:10.ts`. Code PHP không kiểm tra lỗi này nên vẫn trả HTTP 200 kèm playlist trỏ tới một file không tồn tại. Trình phát của client tải playlist xong sẽ tìm `pipe:10.ts` và thất bại.

Kể cả nếu ffmpeg có ghi được segment ra đâu đó trên đĩa, đoạn code không có endpoint nào để phục vụ các file `.ts` đó; client chỉ nhận nội dung stdout là playlist. Muốn HLS chạy được, segment phải được ghi vào thư mục riêng hoặc đưa lên object storage, và có URL truy cập được cho từng segment.

### 2. Ghi hết stdin trước khi đọc stdout/stderr có thể deadlock

Pipe là bộ đệm có giới hạn. Nếu tiến trình con ghi đủ nhiều vào stdout hoặc stderr đến khi đầy pipe, nó sẽ dừng chờ PHP đọc; trong lúc đó PHP vẫn đang ghi input vào stdin và cũng dừng khi stdin đầy. Hai bên chờ nhau mãi mãi. Tài liệu PHP về `proc_open` cảnh báo phải đóng pipe trước khi gọi `proc_close` để tránh deadlock, và các ghi chú chính thức cũng khuyên đọc stdout/stderr xen kẽ ở chế độ non-blocking. Đoạn code không đọc stderr lần nào, chỉ đọc stdout sau khi đã ghi xong toàn bộ stdin.

Trong lần thử với clip 6 giây, file input khoảng 94 KB, code chạy xong không bị deadlock vì playlist VOD nhỏ và ffmpeg chỉ ghi playlist ở cuối; stderr khoảng 1,6 KB nên chưa đầy pipe. Tuy nhiên khi ghi thử một tiến trình con ghi 256 KB vào stderr trước khi đọc stdin, mô phỏng đúng thứ tự ghi-trước-đọc-sau, tiến trình bị treo và phải dừng sau 3 giây. Với video dài, log ffmpeg nhiều, hoặc ffmpeg gặp lỗi/cảnh báo liên tục, stderr có thể đầy và gây deadlock thật.

### 3. `-c copy` không kiểm tra codec

`-c:v copy -c:a copy` nghĩa là không mã hoá lại, chỉ đóng gói lại luồng video/audio có sẵn. HLS trong MPEG-TS thường cần H.264/AAC (hoặc HEVC ở một số cấu hình); nếu file nguồn là VP9/Opus, AV1, HEVC có tham số lạ hoặc codec không tương thích, ffmpeg sẽ cảnh báo hoặc tạo luồng không phát được. Lần thử với file WebM VP9/Opus cho thấy ffmpeg in cảnh báo `vp9 ... muxed as a private data stream and may not be recognized upon reading`, vẫn trả mã 0 và playlist hỏng như trên. Code không dùng `ffprobe` để kiểm tra codec, không có nhánh chuyển sang transcode khi cần, cũng không kiểm tra keyframe nên `-hls_time` chỉ là thời lượng mục tiêu, các đoạn có thể dài ngắn khác nhau.

### 4. Một request giữ worker suốt quá trình tải và xử lý

Toàn bộ vòng lặp đọc Drive, ghi vào ffmpeg, chờ ffmpeg xử lý diễn ra bên trong một request HTTP. Với Octane, worker xử lý request theo kiểu đồng bộ nên một video dài sẽ giữ worker đó suốt thời gian xử lý; tài liệu Octane còn đặt `max_execution_time` mặc định 30 giây, đủ để cắt request trước khi xong. Với PHP-FPM, tiến trình cũng bị giữ; client ngắt kết nối giữa chừng có thể để lại tiến trình ffmpeg mồ côi. Ngoài ra `-hls_playlist_type vod` thường chỉ ghi playlist sau khi đã xử lý hết input, nên client phải chờ lâu trước khi nhận byte đầu tiên; với file lớn, proxy hoặc client có thể timeout trước khi có dữ liệu.

### 5. Bảo mật, header và xử lý lỗi

- **Lệnh shell:** `proc_open` nhận chuỗi lệnh nên đi qua shell. `splitSeconds` được khai kiểu `int` nên khó chèn lệnh trực tiếp, nhưng thói quen ghép chuỗi lệnh từ biến là nguy hiểm; tài liệu PHP khuyên dùng dạng mảng tham số (từ PHP 7.4) để không qua shell và tự escape.
- **Tên file trong header:** `$fileName` được ghép thẳng vào `Content-Disposition`. Cần kiểm tra whitelist ký tự, loại bỏ dấu nháy và ký tự xuống dòng, hoặc dùng `Str::ascii` và chỉ cho phép chữ, số, gạch ngang, gạch dưới.
- **Không đọc stderr, không kiểm tra exit code:** khi ffmpeg lỗi, client vẫn nhận status 200 và playlist rỗng/hỏng; không có log lỗi có cấu trúc để debug.
- **Không có timeout, cancel, cleanup:** không giới hạn thời gian chạy ffmpeg, không dừng tiến trình khi client ngắt, không xoá file tạm.
- **Drive API:** `streamDownload` phụ thuộc quota và độ ổn định của Drive; không retry, không resume; dùng Drive làm kho phát video công khai còn dễ bị giới hạn và không có CDN.

## Kết quả chạy thử cục bộ

Tôi dùng ffmpeg 9.0 trên macOS, tạo một clip MP4 6 giây H.264/AAC (94 KB) và một clip WebM 2 giây VP9/Opus, rồi chạy đúng lệnh ffmpeg tương đương trong code với stdin/stdout là pipe:

| Thử nghiệm                           | Kết quả                                                                                                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| MP4 H.264/AAC, lệnh giống trong code | Mã trả về 0; stdout chỉ có playlist 142 byte, dòng segment là `pipe:10.ts`; stderr báo `Failed to open file 'pipe:10.ts'`; không có file segment nào được tạo |
| WebM VP9/Opus, cùng lệnh `-c copy`   | Mã trả về 0; cảnh báo VP9 bị đóng gói thành private data stream, có thể không đọc được; segment vẫn không mở được                                             |
| Ghi hết stdin trước khi đọc stdout   | Clip nhỏ không treo vì playlist nhỏ và stderr ngắn; khi tiến trình con ghi nhiều vào stderr (mô phỏng pipe đầy), tiến trình treo và phải dừng sau 3 giây      |

Như vậy giả thuyết "code chỉ trả playlist, không có segment" đã được xác nhận bằng chạy thật; nguy cơ deadlock là thật về cơ chế nhưng không xảy ra với clip nhỏ, vì vậy không nên kết luận code chạy tốt chỉ vì thử một file ngắn.

## Thiết kế đúng: transcode một lần, lưu object storage, phát qua CDN

Cách làm phổ biến cho video theo yêu cầu (VOD) là tách hẳn xử lý media khỏi request phát video:

```text
Upload / Drive / S3 nguồn
        |
        v
[Queue job: tải nguồn về đĩa tạm] --> [ffmpeg: tạo playlist + segments HLS vào thư mục tạm]
                                              |
                                              v
                                   [Upload playlist + segments lên S3/GCS]
                                              |
                                              v
                                   [CDN / signed URL] --> Player tải playlist rồi tải từng segment
```

Các bước chính:

1. **Lưu nguồn và tạo bản ghi trạng thái.** Video gốc nằm trên S3, Google Cloud Storage hoặc Drive; database ghi `id`, trạng thái `pending/processing/ready/failed`, khoá playlist và thời lượng.
2. **Đưa việc transcode vào queue job.** Laravel Queue (Redis, SQS, database) chạy job nền, có timeout, retry và log. Job tải nguồn về đĩa tạm (hoặc stream có kiểm soát) rồi chạy ffmpeg với thư mục output riêng, ví dụ đặt `-hls_segment_filename` trỏ vào thư mục tạm và dùng codec tương thích H.264/AAC nếu cần chuyển mã.
3. **Kiểm tra mã trả về và file đầu ra.** Chỉ đánh dấu `ready` khi ffmpeg trả mã 0, playlist và đủ segment tồn tại, có thể probe lại bằng ffprobe; nếu lỗi thì lưu log, retry hoặc báo `failed`.
4. **Đưa playlist và toàn bộ segment lên object storage.** S3/GCS lưu từng object; playlist chứa đường dẫn tương đối hoặc URL được ký; bật cache header phù hợp cho segment (immutable, cache lâu).
5. **Phát qua CDN.** API Laravel chỉ trả thông tin video và URL playlist có chữ ký (hoặc set cookie ký); player tải playlist, sau đó tải từng segment trực tiếp từ CDN. Request PHP không giữ worker lâu, không stream video qua ứng dụng.
6. **Quản lý vòng đời.** Xoá bản tạm sau khi upload, đặt lifecycle cho bản gốc/segment cũ, theo dõi dung lượng và chi phí egress; với video dài có thể chia nhiều chất lượng (ABR) hoặc dùng dịch vụ transcode như AWS Elemental MediaConvert, Cloudflare Stream, Mux nếu không muốn tự vận hành ffmpeg.

Một khung job viết lại ngắn gọn, tránh các lỗi trên (không phải code hoàn chỉnh để chạy ngay):

```php
// Trong job chạy nền, không chạy trong HTTP request
$tmp = storage_path('app/hls/'.$video->id);
File::ensureDirectoryExists($tmp);

$args = [
    'ffmpeg', '-y', '-i', $sourcePath,
    '-c:v', 'libx264', '-preset', 'veryfast', '-c:a', 'aac',
    '-f', 'hls', '-hls_time', '6', '-hls_playlist_type', 'vod',
    '-hls_segment_filename', $tmp.'/seg_%05d.ts',
    $tmp.'/index.m3u8',
];

$process = proc_open($args, [
    0 => ['file', '/dev/null', 'r'],
    1 => ['file', $tmp.'/ffmpeg.out.log', 'a'],
    2 => ['file', $tmp.'/ffmpeg.err.log', 'a'],
], $pipes);

if (! is_resource($process) || proc_close($process) !== 0) {
    throw new RuntimeException('Transcode failed, xem ffmpeg.err.log');
}

// Sau đó upload index.m3u8 và các seg_*.ts lên S3, cập nhật trạng thái video.
```

Ví dụ trên dùng dạng mảng của `proc_open`, ghi output/error ra file thay vì pipe không ai đọc, và kiểm tra mã trả về. Trong production cần thêm giới hạn thời gian, dọn thư mục tạm, kiểm tra dung lượng đĩa, retry job và bảo vệ file nguồn.

## S3 so với Google Drive trong vai trò lưu trữ video

Ý "S3 bản chất tương tự" chỉ đúng ở chỗ cả hai đều là nơi lưu file. Về kiến trúc phát video, chúng khác nhau nhiều:

| Tiêu chí           | Google Drive                                                                 | Amazon S3 (hoặc GCS)                                                            |
| ------------------ | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Mục đích chính     | Lưu trữ và cộng tác tài liệu cá nhân/nhóm                                    | Object storage cho ứng dụng, có API và phân quyền chi tiết                      |
| Phát video HLS     | Không tối ưu; tải qua API hoặc link chia sẻ, phụ thuộc quota và giới hạn tải | Lưu playlist/segment như object, có URL ký, HTTP range, lifecycle, tích hợp CDN |
| CDN                | Khó gắn CDN chính thức, link chia sẻ dễ bị giới hạn                          | CloudFront hoặc CDN bên thứ ba lấy S3 làm origin, cache segment rất tốt         |
| Kiểm soát truy cập | Chia sẻ theo tài khoản hoặc link công khai                                   | IAM, bucket policy, URL ký hết hạn, signed cookie                               |
| Transcode          | Không có sẵn                                                                 | Không tự transcode; cần ffmpeg trên job hoặc MediaConvert/dịch vụ khác          |
| Chi phí            | Tiện cho file cá nhân                                                        | Trả theo lưu trữ, request và egress; cần theo dõi vì phát video tốn băng thông  |

S3 không tự sinh HLS và không phải dịch vụ transcode; nó là kho chứa playlist/segment và là origin cho CDN. Lợi ích lớn nhất là tách được việc xử lý media khỏi PHP, phát video trực tiếp từ hạ tầng tối ưu cho file tĩnh, và kiểm soát quyền bằng URL ký. Với video công khai ít thay đổi, cách này rẻ và ổn định hơn nhiều so với việc mỗi request mở một tiến trình ffmpeg và bắt worker PHP chờ.

## Liên hệ trong vault

Bài này liên quan tới [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS) ở chỗ request dài giữ worker và bị giới hạn `max_execution_time`; liên quan tới [Scaling A File Storage Backend](/Technology/System Design/Practices/Scaling A File Storage Backend) ở kiến trúc lưu file và CDN; và là ví dụ cho điểm 11 và điểm 26 trong [System Design Interview Study Path](/Technology/System Design/Resources/System Design Interview Study Path).

## Nguồn tham khảo

- [Laravel Octane: worker, max_request, max_execution_time](https://laravel.com/docs/13.x/octane)
- [Laravel Queues: job nền, timeout, retry](https://laravel.com/docs/13.x/queues)
- [FFmpeg Formats Documentation: HLS muxer](https://ffmpeg.org/ffmpeg-formats.html#hls-2)
- [PHP Manual: proc_open (pipe, deadlock, dạng mảng lệnh)](https://www.php.net/manual/en/function.proc-open.php)
- [AWS S3: presigned URLs và object storage](https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html)
- [FFmpeg Documentation](https://ffmpeg.org/documentation.html)

> **See also:** [Laravel Octane 10k RPS](/Technology/Backend And Database/Practices/Laravel Octane 10k RPS) · [Scaling A File Storage Backend](/Technology/System Design/Practices/Scaling A File Storage Backend) · [System Design Interview Study Path](/Technology/System Design/Resources/System Design Interview Study Path)

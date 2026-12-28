---
area: technology
domain: file-sync
type: guide
title: Two Way File Sync Flows
description: "Phân tích thiết kế đồng bộ hai chiều theo trạng thái trước và hiện tại: phân loại add, edit, rename, move, delete, ghép cặp, xử lý xung đột và các khoảng trống so với rclone bisync."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - file-sync
  - distributed-systems
  - design
  - rclone
resource: https://rclone.org/bisync/
---

# Two Way File Sync Flows

Một sơ đồ thiết kế đồng bộ hai chiều giữa hai drive được tóm tắt như sau: mỗi lần đồng bộ, so sánh trạng thái lần trước (PS, previous state) với trạng thái hiện tại (CS, current state) của từng drive; phân loại thay đổi thành add, edit, rename, move, delete; rồi áp dụng các thay đổi đó sang drive kia. Nếu hai drive có cùng đường dẫn nhưng nội dung khác nhau thì hiển thị lựa chọn cho người dùng. Bài này giải thích sơ đồ bằng một ví dụ nhỏ và rà soát các khoảng trống so với thực tế, có đối chiếu với cách rclone bisync làm.

## Cách sơ đồ hoạt động

Sơ đồ dùng các nhãn trạng thái trông như cờ bit: 1p, 2p, 4p, 8p cho một file tại một đường dẫn, và 16p, 32p cho cặp file đã bị xoá ở đường dẫn cũ và xuất hiện ở đường dẫn mới. Cụ thể:

- **Added (1p):** file có trong trạng thái hiện tại nhưng không có trong trạng thái trước đó.
- **Deleted (2p):** file có trong trạng thái trước nhưng biến mất ở hiện tại.
- **Edited (4p):** file có ở cả hai trạng thái nhưng khác về modtime, kích thước hoặc checksum.
- **Not changed (8p):** file có ở cả hai trạng thái và giống nhau cả ba thuộc tính.
- **Moved (16p):** một file biến mất ở đường dẫn cũ và xuất hiện ở đường dẫn mới với cùng tên, cùng modtime, kích thước và checksum, nhưng khác thư mục.
- **Renamed (32p):** tương tự moved nhưng cùng thư mục, khác tên.

Sau khi phân loại, nếu đường dẫn không xung đột giữa hai drive (SD và DD), hệ thống copy file added/edited theo cả hai chiều, xoá file deleted ở cả hai chiều, thực hiện move/rename tương ứng. Nếu cùng một đường dẫn có thay đổi khác nhau ở hai drive, hệ thống hiển thị cho người dùng chọn.

## Ví dụ nhỏ

Giả sử lần đồng bộ trước, cả hai drive đều có thư mục `docs` gồm `a.pdf`, `b.txt`, `old.txt`, `report.docx`.

| Thay đổi từ lần trước đến hiện tại                                        | Phân loại      | Việc đồng bộ                                              |
| ------------------------------------------------------------------------- | -------------- | --------------------------------------------------------- |
| `docs/new.txt` xuất hiện trên drive A, chưa có trên B                     | Added trên A   | Copy `new.txt` sang B                                     |
| `docs/old.txt` bị xoá trên A, vẫn còn trên B                              | Deleted trên A | Xoá `old.txt` trên B                                      |
| `docs/report.docx` sửa nội dung trên B, A vẫn bản cũ                      | Edited trên B  | Copy bản mới từ B sang A                                  |
| `docs/b.txt` biến mất, `archive/b.txt` xuất hiện trên A với cùng metadata | Moved trên A   | Chuyển `b.txt` sang `archive/` trên B (hoặc copy rồi xoá) |
| `docs/a.pdf` đổi tên thành `docs/a-final.pdf` trên B, cùng metadata       | Renamed trên B | Đổi tên tương ứng trên A                                  |
| `docs/plan.md` được sửa trên A và cũng được sửa khác nội dung trên B      | Xung đột       | Không tự ghi đè; hiển thị lựa chọn hoặc tạo bản conflict  |

## Các khoảng trống của thiết kế

### Lần chạy đầu tiên

Nếu chưa có trạng thái trước (PS rỗng), mọi file hiện có trên cả hai drive đều bị phân loại là Added. Nếu hai drive có cùng tên file với nội dung khác nhau, thiết kế không nói xử lý thế nào; nếu khác tên file, hệ thống có thể copy chéo để cả hai có đủ, nhưng đó là lựa chọn cần khai báo rõ. Cần một chế độ khởi tạo (giống `--resync` của rclone bisync): chọn một bên làm chuẩn, hợp nhất hai bên, hoặc hỏi người dùng từng xung đột. Không có baseline thì không thể phân biệt "file mới thêm" với "file bị xoá ở bên kia rồi xuất hiện lại".

### Xung đột giữa xoá và sửa

Giả sử `report.docx` bị xoá trên drive A nhưng lại được sửa trên drive B. So với PS, A thấy Deleted, B thấy Edited; đây là xung đột cùng đường dẫn. Thiết kế nói hiển thị lựa chọn cho người dùng, nhưng cần định nghĩa rõ các trường hợp:

- Một bên xoá, bên kia không đổi: có nên lan truyền việc xoá không? Thường là có, nhưng nếu đó là xoá nhầm hoặc do ransomware thì lan truyền xoá sẽ mất dữ liệu cả hai bên.
- Một bên xoá, bên kia sửa: luôn coi là xung đột, không tự xoá bản đã sửa.
- Cả hai bên cùng sửa khác nội dung: xung đột, cần giữ cả hai bản hoặc cho người dùng chọn.
- Cả hai bên cùng xoá: hoàn tất, không cần làm gì.
- Một bên thêm file mới, bên kia cũng thêm cùng đường dẫn với nội dung khác: xung đột; cùng nội dung thì có thể coi là đã đồng bộ.

Nên có bảng quyết định xung đột rõ ràng và một chính sách mặc định an toàn (giữ cả hai bản với hậu tố conflict, không xoá bản đã sửa).

### Cùng nội dung ở nhiều file làm hỏng nhận diện move/rename

Cách nhận diện moved/renamed dựa vào việc ghép một cặp file biến mất (Deleted) với một file xuất hiện (Added) có cùng modtime, size, checksum, name hoặc folder path. Nếu trong thư mục có nhiều file giống hệt nhau (ví dụ nhiều bản copy của cùng một ảnh, hoặc hai file rỗng cùng tên khác thư mục), sẽ có nhiều cách ghép cặp và hệ thống có thể ghép sai, dẫn tới đổi tên/xoá nhầm. Một số trường hợp khác:

- File vừa bị sửa vừa bị đổi tên hoặc di chuyển: metadata đã khác nên không ghép được thành moved/renamed; nó thành một cặp Deleted + Added, làm mất nội dung lịch sử hoặc mất liên kết.
- Đổi cả tên lẫn thư mục cùng lúc cũng thành xoá + thêm mới.
- Thư mục bị đổi tên hoặc di chuyển chứa nhiều file: mỗi file bị xử lý riêng lẻ, có thể thành hàng loạt Deleted + Added; không có khái niệm rename/move thư mục.
- Nếu hai drive hỗ trợ ID ổn định (Google Drive có file ID, hệ thống file có inode), nên dùng ID để nhận diện move/rename thay vì đoán bằng metadata; rclone bisync có tuỳ chọn `--track-renames` nhưng tài liệu ghi rõ nó không dùng được trong `--resync`, và việc đổi tên thư mục mặc định vẫn bị thấy là xoá toàn bộ rồi copy lại.

### Checksum, modtime và kích thước

Sơ đồ dùng cả modtime, size và checksum. Thực tế:

- **Checksum không phải lúc nào cũng có.** Google Drive cung cấp MD5 cho file nhị phân thông thường nhưng không có cho Google Docs/Sheets/Slides; file shortcut hoặc một số loại file đặc biệt có thể không có checksum. Trên máy cục bộ, tính checksum phải đọc toàn bộ file, tốn thời gian với ổ lớn; API S3 có ETag nhưng không phải lúc nào cũng là MD5 của nội dung khi multipart.
- **modtime có thể bị thay đổi khi copy.** Một số công cụ copy không giữ nguyên modtime; hai drive có độ phân giải thời gian khác nhau hoặc lệch múi giờ. Nếu chỉ so modtime, một file sửa cùng kích thước trong cùng giây có thể bị bỏ qua; nếu chỉ so checksum, chi phí đọc file tăng cao.
- **Kiểm tra sau khi copy.** Cần xác nhận file đích có size/checksum khớp trước khi đánh dấu đồng bộ xong; nếu chỉ tin vào lệnh copy thành công, file hỏng giữa chừng có thể lan ngược lại ở lần sau.

### Thư mục, đường dẫn và hệ thống file

- Thư mục rỗng không được mô tả trong sơ đồ; cần quyết định có đồng bộ thư mục rỗng hay không (rclone bisync mặc định không đồng bộ thư mục rỗng, có flag riêng).
- Khác biệt phân biệt hoa thường (macOS/Windows không phân biệt, Linux có phân biệt) và Unicode NFC/NFD (tên tiếng Việt có thể tồn tại hai dạng) có thể làm hai file tưởng giống nhau hoặc khác nhau. Cần chuẩn hoá tên và có chính sách khi trùng sau chuẩn hoá.
- Ký tự đường dẫn, giới hạn độ dài, ký tự cấm trên từng nền tảng có thể làm move/rename thất bại.
- Symlink, quyền file, file đang mở, file bị khoá: cần quy tắc bỏ qua hay xử lý riêng.

### Lỗi giữa chừng và mất trạng thái

Đồng bộ hai chiều có nhiều bước: tải danh sách, so sánh, copy/xoá/đổi tên ở hai phía, lưu trạng thái mới. Nếu mạng rớt giữa chừng hoặc ứng dụng bị tắt:

- Một số file đã copy, một số chưa; nếu vẫn lưu CS làm PS mới thì lần sau có thể tưởng đã đồng bộ trong khi thực tế lệch.
- Cần ghi nhật ký (journal) từng thao tác, thực hiện idempotent, có thể chạy lại; chỉ cập nhật PS sau khi xác nhận cả hai phía khớp.
- Nên có lock để hai lần đồng bộ không chạy chồng nhau; rclone bisync dùng file lock và cảnh báo có thể mất dữ liệu nếu hai tiến trình chạy đồng thời hoặc file thay đổi đúng lúc đang đọc.
- Không nên để thao tác xoá chạy trước thao tác copy mà không có backup; một lỗi logic có thể xoá cả hai phía. Thêm giới hạn an toàn kiểu `--max-delete` (rclone bisync mặc định chặn nếu xoá quá 50% file) và chế độ dry-run.

### Kiểm tra với rclone bisync

rclone bisync cũng dùng mô hình hai danh sách (trước và hiện tại) như sơ đồ, nhưng có thêm nhiều cơ chế mà thiết kế cần học:

- Lần đầu chạy bắt buộc `--resync` (hoặc `--resync-mode`) để thiết lập baseline; không dùng `--resync` mỗi lần vì nó chỉ copy, không lan truyền xoá.
- So sánh mặc định theo size và modtime; có thể bật checksum bằng `--compare size,modtime,checksum` hoặc `--checksum`, có tuỳ chọn bỏ qua checksum chậm.
- Xung đột mặc định giữ cả hai bản và đổi tên với hậu tố `.conflict1`, `.conflict2`; có thể chọn bên thắng theo newer/older/larger/smaller/path1/path2 hoặc xoá bản thua (nguy hiểm).
- Cảnh báo khi xoá quá `--max-delete` (mặc định 50%); kiểm tra cuối kỳ `--check-sync`; lock file; tuỳ chọn `--resilient`, `--recover`, `--backup-dir`.
- Hỗ trợ `--track-renames` để giảm việc copy lại khi đổi tên, nhưng tài liệu ghi rõ không dùng trong `--resync`; đổi tên thư mục vẫn bị nhìn như xoá + tạo mới nếu không có xử lý riêng.
- Tài liệu rclone bisync tự gọi đây là lệnh nâng cao, cảnh báo phải đọc hết phần Limitations trước khi dùng vì có thể mất dữ liệu nếu cấu hình sai.

So với rclone bisync, sơ đồ trong ảnh có điểm mạnh là cố gắng nhận diện move/rename và hiển thị xung đột cho người dùng, nhưng còn thiếu baseline khởi tạo, bảng quyết định xung đột, journal chống crash, giới hạn an toàn khi xoá, xử lý thư mục và chiến lược khi checksum không có sẵn. Nếu triển khai thật, nên mượn các cơ chế an toàn của rclone bisync và bổ sung ID ổn định cho file nếu backend hỗ trợ.

## Đề xuất cải tiến sơ đồ

1. Thêm trạng thái khởi tạo riêng: lần đầu chọn nguồn, hợp nhất, hoặc hỏi từng xung đột; lưu baseline sau khi xác nhận.
2. Định nghĩa rõ ma trận xung đột (một bên xoá, một bên sửa; hai bên sửa; hai bên thêm cùng đường dẫn) và mặc định giữ cả hai bản.
3. Dùng file ID/inode khi có thể; nếu không, ghép cặp move/rename một-một, xử lý trường hợp mơ hồ bằng cách báo xung đột thay vì đoán.
4. Thêm kiểm tra sau copy, journal thao tác, lock, dry-run và giới hạn số file bị xoá.
5. Xử lý thư mục (kể cả đổi tên thư mục), khác biệt hoa thường/Unicode, và trường hợp checksum không có sẵn.
6. Ghi rõ giới hạn của move/rename: file vừa sửa vừa đổi tên sẽ thành xoá + thêm mới; quyết định có giữ lịch sử hay không.

## Nguồn tham khảo

- [rclone: bisync manual](https://rclone.org/bisync/): baseline, resync, compare, conflict, max-delete, giới hạn rename thư mục, concurrent modifications, case/unicode.
- [rclone: hướng dẫn track-renames](https://rclone.org/docs/#track-renames): nhận diện rename khi sync.

> **See also:** [3 2 1 Backup Strategy](/Technology/System Design/Practices/3 2 1 Backup Strategy) · [System Design Interview Study Path](/Technology/System Design/Resources/System Design Interview Study Path)

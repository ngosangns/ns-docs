---
area: technology
domain: developer-tools
type: resource
title: Chrome DevTools From Friction To Flow
description: "Tóm tắt bài nói Chrome DevTools: From Friction to Flow tại DevFest Vietnam 2024: override network, mock API, inspect phần tử biến mất, ignore list, ẩn nhiễu extension và bài học về ma sát khi dùng công cụ."
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - devtools
  - chrome
  - debugging
  - talk
---

# Chrome DevTools From Friction To Flow

Tóm tắt bài trình bày "Chrome DevTools: From Friction to Flow" tại DevFest Vietnam 2024, theo bộ slide 29 trang (chủ yếu là ảnh chụp giao diện DevTools, một số trang chỉ có vài chữ). Nội dung nói về cách các tính năng của Chrome DevTools giúp bớt ma sát trong lúc debug và phát triển giao diện, và cả những ma sát còn tồn tại khi công cụ quá nhiều thông tin. Bài này không đính kèm PDF hay ảnh từ slide; người đọc có thể tham khảo các liên kết chính thức được nhắc trong bài.

## Ý chính: công cụ tốt phải kéo người dùng lại gần công việc

Mở đầu, bài nói đặt vấn đề "too far away": khi thông tin hoặc thao tác cần thiết nằm quá xa màn hình đang làm việc, người phát triển phải mở nhiều cửa sổ, sửa code rồi build lại chỉ để kiểm tra một trạng thái nhỏ. Ma sát đó làm chậm vòng lặp học và sửa lỗi. Chủ đề "From Friction to Flow" là dùng DevTools để rút ngắn vòng lặp đó, biến việc kiểm tra và sửa thành mượt hơn.

### Override network response và mock API, header

Một ví dụ được đưa ra là cần kiểm tra giao diện khi API trả lỗi, trả dữ liệu rỗng, trả dữ liệu khác thường hoặc header khác. Thay vì sửa backend hoặc dựng server giả, DevTools cho phép ghi đè nội dung response (local overrides) hoặc ghi đè header, mock API và header ngay trong tab Network. Nhờ vậy có thể thử các trạng thái khó tái hiện (lỗi 500, quyền bị từ chối, payload lớn, thiếu trường) chỉ trong vài thao tác, rồi tắt override đi khi xong. Liên kết được nhắc: `goo.gle/devtools-overrides`.

### Xem phần tử biến mất khi tương tác

Một khó khăn quen thuộc là dropdown, popover hoặc tooltip biến mất ngay khi bấm ra ngoài để mở DevTools, nên không thể chọn phần tử đó trong tab Elements. Bài nói giới thiệu cách mô phỏng trạng thái focus hoặc giữ trang ở trạng thái focused để "đóng băng" phần tử đang hiển thị, rồi inspect nó. Phần demo dùng popover của Bootstrap: một nút mở popover, popover tự đóng khi click ra ngoài; DevTools giữ trạng thái để xem cấu trúc HTML/CSS của popover. Liên kết: `goo.gle/devtools-emulate-focused-page`.

## Noise = Friction: khi DevTools quá ồn

Nửa sau bài nói chuyển sang một loại ma sát khác: quá nhiều cảnh báo và request không liên quan làm loãng thông tin. Console có thể đầy lỗi source map từ extension trình duyệt hoặc từ thư viện, khiến lỗi thật khó thấy và debugger dừng liên tục ở code không phải của mình. Tiêu đề một slide là "Noise = Friction".

### Ignore list

DevTools có Framework Ignore List trong Settings: bỏ qua content script do extension chèn vào, bỏ qua third-party script đã biết từ source map, hoặc thêm pattern tuỳ chỉnh như `/node_modules/` và `/bower_components/`. Khi debug một ứng dụng Next.js, cây nguồn trong tab Sources hiện đầy đủ `node_modules`, webpack và các thư mục build; bật ignore list giúp ẩn bớt những phần đó, làm console ngắn hơn, ít lỗi hơn và debugger ít dừng nhầm hơn. Liên kết: `goo.gle/ignore-list`.

### Ẩn request của extension và cột Waterfall

Với tab Network, có thể lọc bỏ request từ extension bằng cú pháp `-scheme:chrome-extension` để chỉ thấy request của trang. Một ví dụ khác là cột Waterfall chiếm nhiều chỗ ngang trên màn hình nhỏ; bài nói cho thấy người dùng đã hỏi cách ẩn cột này từ nhiều năm, có câu hỏi trên Stack Overflow được xem rất nhiều lần, và một issue trên trình theo dõi lỗi Chromium về việc cho phép ẩn Waterfall. Một ảnh minh họa khác nhắc tới việc ẩn resource của extension trong Network tab; đề xuất là thêm tuỳ chọn để cột Waterfall có thể ẩn được.

### Kiên nhẫn, hỏi lại và đóng góp

Bài nói không hứa mọi đề xuất được sửa ngay. Thông điệp ở phần cuối là: kiên nhẫn, hỏi và hỏi tiếp, hoặc đóng góp bản sửa cho mã nguồn DevTools nếu có thể; liên kết tới hướng dẫn đóng góp cho DevTools frontend. Đây là góc nhìn thực tế về công cụ mã nguồn mở: một số ma sát tồn tại nhiều năm vì giới hạn không gian, ưu tiên phát triển hoặc thiết kế, và phản hồi người dùng cần thời gian mới thành thay đổi.

## Học thêm và kết luận

Các trang cuối liệt kê nguồn để tiếp tục học:

- **Nội dung viết:** tài liệu DevTools (`goo.gle/devtools`), What's New (`goo.gle/devtools-wndt`), engineering blog (`goo.gle/devtools-blog`).
- **Video:** I/O 2024 (`goo.gle/devtools-io24`), What's New (`goo.gle/devtools-youtube`), DevTools Tips & Tutorials (`goo.gle/devtools-tips`).
- **Đóng góp mã nguồn:** hướng dẫn đóng góp DevTools frontend.

Bài nói kết thúc bằng hình ảnh "Less frowning moment, More wow and yay!" và lời cảm ơn. Thông điệp tổng hợp: DevTools mạnh nhờ khả năng rút ngắn vòng lặp thử nghiệm và ẩn bớt tiếng ồn; nhưng công cụ vẫn còn ma sát, và người dùng có thể chủ động cấu hình ignore list, bộ lọc Network, override để làm việc sạch hơn, đồng thời báo lỗi hoặc đóng góp cải tiến.

## Ghi chú về nguồn

Bộ slide có 29 trang; nhiều trang là ảnh minh họa giao diện nên phần chữ trích xuất được khá ít. Tóm tắt trên dựa trên việc đọc toàn bộ 29 trang, gồm cả ảnh minh họa; không sao chép ảnh hoặc PDF vào vault.

## Nguồn tham khảo

- Slide gốc: "From Friction to Flow - DevFest Vietnam 2024" (PDF, 29 trang), dùng làm tài liệu tham khảo nội bộ; không lưu bản sao trong repo.
- [Chrome DevTools documentation](https://developer.chrome.com/docs/devtools)
- [Chrome DevTools: What's New](https://developer.chrome.com/docs/devtools/news)
- [Chrome DevTools Tips](https://developer.chrome.com/docs/devtools/tips)

> **See also:** [System Design Interview Study Path](/Technology/System Design/Resources/System Design Interview Study Path)

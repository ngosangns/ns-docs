---
area: technology
domain: ai
type: tool
title: Oh My OpenAgent
description: "Oh My OpenAgent (code-yeongyu/oh-my-openagent, gọi là OmO) là coding agent chạy bằng lệnh omo, nền là senpi, fork của pi; license SUL-1.0 cho phần không thuộc bên thứ ba; release v5.1.209 ngày 01/01/2027, 71.682 sao; kiểm tra ngày 02/01/2027, chưa cài, chưa chạy."
timestamp: "2027-01-02T00:00:00.000Z"
tags:
  - technology
  - ai
  - agents
  - coding-agents
  - opencode
  - typescript
resource: https://github.com/code-yeongyu/oh-my-openagent
---

# Oh My OpenAgent

[Oh My OpenAgent](https://github.com/code-yeongyu/oh-my-openagent) (repo `oh-my-openagent`, sản phẩm gọi là OmO) là coding agent với một lệnh `omo`. README mô tả OmO biến token thành công việc đã xong: nghiên cứu, slide, backend, frontend và code. OmO chạy trên senpi, fork của [pi](https://github.com/badlogic/pi-mono).

Ngày 02/01/2027: đã đọc README tiếng Anh, `LICENSE.md` và GitHub API của repo. Theo API: tạo ngày 03/12/2025, 71.682 sao, 5.868 fork, push gần nhất 01/01/2027, release mới nhất v5.1.209 ngày 01/01/2027. **Chưa cài, chưa chạy `omo`, chưa đọc mã nguồn hay bộ test.**

## Tính năng theo README

- Cài bằng `curl -fsSL https://get.omo.dev/install.sh | bash`, rồi chạy `omo` trong thư mục dự án.
- Từ khóa `ultrawork` hoặc `ulw`: agent đọc codebase trước khi sửa, lập kế hoạch, kiểm tra từng bước và dừng khi xong.
- Từ khóa `mass ulw`: chia việc lớn thành đồ thị nhiều agent chạy song song, mỗi phần dùng model được chọn cho nó.
- Kibitzer: bộ nhớ là một repo git chứa file markdown; một model nhỏ chạy cạnh agent chính và nhắc trước khi agent lặp lại lỗi cũ.
- `/login` cho thuê bao Claude, ChatGPT, Kimi và GLM. Mỗi model đi kèm system prompt riêng.
- Skill được nạp theo nhu cầu của tác vụ, gồm cả browser use.
- Lệnh trong session: `/thinking`, `Shift+Tab`, `/efforts`, `/resume`, `/sessions`; từ shell: `omo -c` (tiếp tục phiên gần nhất), `omo -r` (chọn phiên).
- `omo setup` chuyển cấu hình từ bản OpenCode hoặc LazyCodex. `omo doctor` và `omo doctor --models` cho biết provider nào chạy được task nào và model nào chạy theo thứ tự nào.
- Cấu hình nằm ở `~/.omo/omo.jsonc`; một project có thể thêm `.omo/omo.jsonc`, file gần hơn được dùng.
- `/bug` trong session gửi báo cáo lỗi gồm log gần nhất, cấu hình đã xóa secret, transcript và dòng nhận diện. README nói khi báo từ app desktop, báo cáo còn kèm thông tin tài khoản để đội phản hồi. Người dùng có thể xem trước nội dung trước khi gửi.

## Giấy phép

GitHub API ghi license là "Other". `LICENSE.md` nói: phần mã không thuộc bên thứ ba dùng Sustainable Use License 1.0; các thành phần bên thứ ba theo giấy phép gốc của chúng. Chưa đọc hết điều khoản SUL-1.0, nên chưa kết luận về một cách dùng cụ thể.

## Chưa kiểm chứng

- Số sao, fork, ngày release và các mô tả "tốt nhất" là số và lời tự mô tả tại thời điểm đọc.
- README nói gói npm `omo-ai` còn ở 5.1.164 và gói `omo` trên npm là của người khác. Chưa kiểm tra.
- Các trích dẫn đánh giá trong README là của người được trích, chưa kiểm chứng.

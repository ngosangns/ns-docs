---
area: technology
domain: tools-and-utilities
type: tool
title: Everything
description: "The Everything Project (HeyPuter/everything) gom hơn 50 ứng dụng web viết lại từ đầu để thay phần mềm thương mại như Excel, Photoshop, AutoCAD, Slack. JavaScript thuần, dùng Puter.js làm backend. Giấy phép chung là MIT, nhưng 15 ứng dụng ghi AGPL-3.0."
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - open-source
  - office
  - saas-alternatives
  - puter
resource: https://github.com/HeyPuter/everything
---

# Everything

[Everything](https://github.com/HeyPuter/everything) là kho chung của nhóm Puter, chứa các ứng dụng web viết lại từ đầu để thay phần mềm thương mại: văn phòng, chat, đồ hoạ, CAD, kế toán, CRM, vài trò chơi. Phần lớn mở thử được ngay trên trình duyệt.

Đọc README chung, README và `package.json` của các ứng dụng, giấy phép và GitHub API ngày 27/12/2026. **Chưa cài, chưa dùng thử ứng dụng nào**: tính năng dưới đây là lời tác giả.

|           |                                                                                               |
| --------- | --------------------------------------------------------------------------------------------- |
| Quy mô    | 52 mục trong README. 51 thư mục trong `src/`, riêng AI Site Builder nằm ở repo khác           |
| Giấy phép | MIT cho cả repo "trừ khi ghi khác". 15 ứng dụng ghi AGPL-3.0 (xem bên dưới)                   |
| Tuổi      | Repo tạo ngày 13/10/2026, commit gần nhất ngày 18/12/2026. Không có bản phát hành đánh số     |
| Cộng đồng | 12.746 sao, 1.368 fork (27/12/2026)                                                           |
| Công nghệ | JavaScript, Vite. Không ứng dụng nào khai báo React, Vue hay Svelte trong `package.json`      |
| Backend   | [Puter.js](https://developer.puter.com): đăng nhập, lưu file, cơ sở dữ liệu dạng khoá–giá trị |

## Có những gì

| Nhóm       | Ứng dụng (thay cho)                                                                                                                                                                                                                                 |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Văn phòng  | Spreadsheet (Excel), Documents (Word), Presentation (PowerPoint), Whiteboard (Miro), PDF (Acrobat), Notes (OneNote), Records (Airtable), AI Site Builder (Lovable, v0)                                                                              |
| Cộng tác   | Meetings (Zoom), Teamchat (Slack), Email (Gmail), Contacts, Calendar, Signatures (DocuSign)                                                                                                                                                         |
| Sáng tạo   | Photo Studio (Photoshop), Video Studio (CapCut, Premiere), Vector Studio (Illustrator), Audio Studio (Audition), Music Studio (FL Studio), 3D Studio (Maya, SketchUp)                                                                               |
| Kỹ thuật   | CAD (AutoCAD), Parametric (SolidWorks), Circuits (Altium), Building Design (Revit)                                                                                                                                                                  |
| Năng suất  | Tasks (Todoist), Projects (Trello, Asana), Wiki (Notion), Time Tracking (Toggl), Surveys (Google Forms)                                                                                                                                             |
| Tài chính  | Accounting (QuickBooks), Invoicing (FreshBooks), Expenses (Expensify), Cap Table (Carta)                                                                                                                                                            |
| Kinh doanh | CRM (HubSpot), Help Desk (Zendesk), Contracts (Juro), Point of Sale (Square), Inventory (Sortly), Assets, Hiring (Greenhouse), Shifts (Deputy), Childcare (brightwheel), Field Service (Jobber), Legal (Clio), Fleet (Fleetio), Property Management |
| Khác       | API Client (Postman); Chess, Backgammon, Checkers, Solitaire, Sudoku                                                                                                                                                                                |

Expenses, Assets và Property Management chưa có link dùng thử trong README.

Độ sâu của từng ứng dụng khác nhau. Ví dụ, README của Spreadsheet kể hơn 510 hàm và lưu thẳng file `.xlsx`; CAD đọc ghi DWG và DXF.

## Chạy thử

Cần Node.js 22.12 trở lên. Mỗi ứng dụng là một dự án riêng:

```sh
git clone https://github.com/HeyPuter/everything.git
cd everything/src/spreadsheet
npm install
npm run dev
```

Hoặc mở bản có sẵn, như [spreadsheet.puter.com](https://spreadsheet.puter.com/) và [cad.puter.com](https://cad.puter.com/). Theo README, Spreadsheet cho dùng ngay, chỉ yêu cầu đăng nhập khi lưu hoặc mở file.

## Cần biết trước khi dùng

- **Dữ liệu nằm trên Puter.** Các ứng dụng gọi Puter.js để đăng nhập và lưu trữ, nên chạy mã nguồn trên máy mình chưa có nghĩa là tự giữ dữ liệu. Muốn tách khỏi Puter thì phải thay phần này.
- **Người dùng trả phí tài nguyên.** Theo mô hình "user-pays" của Puter, dung lượng và lượt gọi tính vào tài khoản của từng người dùng, không phải của người làm ứng dụng.
- **Giấy phép không đồng nhất.** README chung ghi MIT, nhưng các thư mục sau có file AGPL-3.0 riêng: `3d`, `audio-studio`, `building-design`, `cad`, `circuits`, `email`, `notes`, `parametric`, `pdf`, `photo-studio`, `presentation`, `spreadsheet`, `vector-studio`, `video-studio`, `whiteboard`. AGPL yêu cầu công khai mã nguồn đã sửa khi cho người khác dùng qua mạng. Đọc giấy phép của đúng thư mục trước khi lấy mã.
- **Còn rất mới.** Dự án hơn hai tháng tuổi, chưa có bản phát hành. Chưa nên giao sổ sách kế toán, hợp đồng hay chữ ký cho nó khi chưa tự kiểm tra.

## Khi nào nên dùng

- Đáng thử: cần nhanh một công cụ nhẹ trên trình duyệt, hoặc muốn xem cách viết một ứng dụng lớn (bảng tính, CAD, sửa ảnh) bằng JavaScript thuần.
- Chưa nên: cần tự lưu dữ liệu hoàn toàn, cần hỗ trợ lâu dài, hoặc cần mở file Office phức tạp mà không được sai định dạng.

## Liên quan

- [Media Editors](Media%20Editors.md): các công cụ sửa ảnh, video, PDF khác.

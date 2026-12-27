---
area: technology
domain: frontend
type: tool
title: svelcharts
description: "svelcharts (thangdevalone/svelcharts, MIT, 0.9.0) là thư viện biểu đồ và bản đồ SVG cho Svelte 3, 4, 5, giữ tên component và prop của Recharts 3, vẽ sẵn trên máy chủ. Mới vài ngày tuổi, một người viết, số đo tốc độ do tác giả công bố."
timestamp: "2026-12-27T00:00:00.000Z"
tags:
  - technology
  - frontend
  - charts
  - maps
  - svelte
  - recharts
resource: https://github.com/thangdevalone/svelcharts
---

# svelcharts

[svelcharts](https://github.com/thangdevalone/svelcharts) ([tài liệu](https://svelcharts.modern-ui.org/docs/)) mang cách viết của [Recharts](https://github.com/recharts/recharts) sang Svelte: ghép biểu đồ từ các component như trục, lưới, đường, cột. Nó vẽ bằng SVG và render được trên máy chủ.

Đọc README, tài liệu trong repo, GitHub API và npm ngày 27/12/2026. **Chưa cài, chưa chạy**: số đo dưới đây do tác giả công bố.

|           |                                                                                     |
| --------- | ----------------------------------------------------------------------------------- |
| Phiên bản | npm `svelcharts` 0.9.0, ngày 25/12/2026                                             |
| Giấy phép | MIT, có mã chuyển từ Recharts (cũng MIT). Không thuộc dự án Recharts                |
| Tuổi      | Repo tạo ngày 22/12/2026. Từ 0.0.1 đến 0.9.0 chỉ trong bốn ngày                     |
| Cộng đồng | 2 sao, một người đóng góp (27/12/2026). 2.147 lượt tải npm trong tuần 20–26/12/2026 |
| Yêu cầu   | Svelte 5.58.1 trở lên, hoặc Svelte 3.55+/4 qua `svelcharts/legacy`                  |

## Ví dụ

```bash
npm install svelcharts
```

```svelte
<script>
  import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "svelcharts"

  const data = [
    { day: "Mon", orders: 12 },
    { day: "Tue", orders: 19 },
    { day: "Wed", orders: 9 },
  ]
</script>

<ResponsiveContainer width="100%" height={300}>
  <BarChart {data} title="Orders per day">
    <XAxis dataKey="day" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="orders" fill="#ff3e00" radius={[6, 6, 0, 0]} />
  </BarChart>
</ResponsiveContainer>
```

## Vẽ được gì

- **Như Recharts:** đường, cột, vùng, điểm, kết hợp, tròn, radar, phễu, treemap, Sankey, sunburst.
- **Thêm so với Recharts:** nến, box plot, heatmap, lịch heatmap, và bản đồ trong `svelcharts/map`.
- **Giao diện:** `lightTheme`, `darkTheme`, `autoTheme`, hoặc tự thay tooltip, điểm, cột bằng snippet.
- **Bàn phím và trình đọc màn hình:** đi từng điểm bằng phím mũi tên, đọc giá trị, tôn trọng thiết lập giảm chuyển động.
- **MCP server** để agent tạo biểu đồ, trả về SVG.

## Chuyển từ Recharts

Tên component, prop và giá trị mặc định bám theo Recharts 3.11.3. Các chỗ phải sửa chính:

- Hàm hoặc element truyền vào `content`, `dot`, `shape`... đổi thành snippet.
- `onClick` thành `onclick`, `className` thành `class`.
- Hook trả về object, đọc giá trị ở `.current`.
- Thang `time` và vài thang hiếm phải đăng ký trước.

## Tốc độ, theo tác giả

Đo trên Chrome 159, máy để bàn. Chưa thấy ai đo lại độc lập.

|                                       | svelcharts | Recharts 3.11.3 |
| ------------------------------------- | ---------: | --------------: |
| Đường 1.000 điểm                      |     8,9 ms |         22,4 ms |
| Đường 10.000 điểm                     |    26,4 ms |        211,2 ms |
| Dung lượng biểu đồ đường đầy đủ, gzip |    53,5 KB |        117,7 KB |

So với thư viện khác cho Svelte, khoảng cách nhỏ hơn nhiều. Trong bảng của chính tác giả, TanStack Charts nhẹ hơn (36 KB so với 50 KB) và vẽ 1.000 điểm nhanh hơn (18,2 ms so với 28,6 ms). svelcharts nhỉnh hơn ở 10.000 điểm.

## Giới hạn

- Trước 1.0, API còn có thể đổi giữa các bản. Nên ghim phiên bản.
- Chưa thử trên điện thoại thật và trình đọc màn hình thật, theo tác giả.
- Chỉ một người bảo trì và gần như chưa có người dùng ngoài.
- Vẽ bằng SVG, nên dữ liệu rất lớn vẫn cần gộp bớt ở máy chủ.

## Khi nào nên dùng

- Đáng thử: dự án Svelte cần biểu đồ render sẵn trên máy chủ, hoặc đang chuyển từ React và quen Recharts.
- Chưa nên: sản phẩm cần thư viện ổn định lâu dài. LayerChart hoặc TanStack Charts có cộng đồng lớn hơn.
- Dùng React thì ở lại với Recharts.

## Liên quan

- [Bklit TanStack Charts](Bklit%20TanStack%20Charts.md): biểu đồ React dựng trên TanStack Charts.

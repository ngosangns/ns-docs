---
area: technology
domain: frontend
type: tool
title: Anime Meadow
description: Anime Meadow (andrewtdiz/anime-meadow, MIT) là cảnh đồng cỏ kiểu anime dựng hoàn toàn bằng mã TypeScript, shader GLSL và three.js trên Clay Engine, đáng đọc để học đồ hoạ procedural.
timestamp: "2026-12-31T00:00:00.000Z"
tags:
  - technology
  - frontend
  - graphics
  - shader
  - threejs
  - procedural-generation
  - game
resource: https://github.com/andrewtdiz/anime-meadow
---

# Anime Meadow

[andrewtdiz/anime-meadow](https://github.com/andrewtdiz/anime-meadow) là một cảnh đồng cỏ kiểu hoạt hình Nhật, đi dạo được, dựng bằng mã trên [Clay Engine](https://clayengine.com): cỏ, cây, đá, mây, ánh sáng và âm thanh đều do script trong repo sinh ra, không dùng Blender, model tải về hay texture vẽ tay (theo README). Mở đầu là một sân xám thử nghiệm, rồi một làn sóng lan ra biến nó thành đồng cỏ.

Ngày 31/12/2026: khoảng 250 sao, 35 fork, repo tạo ngày 28/12/2026, mới có một commit (ghi đồng tác giả là Claude Opus 5.6), nhánh mặc định `mainline`, chủ yếu là TypeScript, có thêm Python và Go cho công cụ sinh tài nguyên.

Đã đọc README, LICENSE, cây thư mục và một phần mã nguồn. **Chưa chạy**, chưa xem cảnh thật; mọi nhận xét về hình ảnh và tốc độ là của tác giả.

## Cảnh gồm gì

- Cỏ lay theo gió và rẽ ra khi đi qua.
- Cây sáu dáng, lá rải trên các khối cầu chồng nhau.
- Đá tính từ một công thức.
- Trời, đồi xa, sương, thác, chim, bướm, cánh hoa bay.

## Chạy

README ghi làm bằng Clay 0.5.11. Cài Clay (tải từ clayengine.com), rồi ở thư mục repo:

```sh
clay run
```

WASD hoặc phím mũi tên để đi, Shift chạy, kéo chuột để nhìn, con lăn hoặc Q và E để hạ, nâng tầm nhìn, Space xem lại màn mở đầu, M bật tắt tiếng. Máy yếu thì đặt `rich: false` trong `src/settings.ts`. Tác giả đo khoảng 9 ms một khung hình ở 1920 × 1080 trên Radeon RX 9060 XT.

File đá `assets/models/rocks.glb` được commit sẵn vì bake mất khoảng năm phút (`clay bake models/rocks.ts`). Chỉ khi muốn đổi texture hay âm thanh mới cần các script trong `tools/` (Python với Pillow, riêng `rockface` cần Go).

## Kỹ thuật đáng chú ý

**Cỏ** (`src/field/grass.ts`)

- Hai lớp `InstancedMesh`: gần 11.000 bụi (mỗi bụi 7 lá), xa 9.000 bụi (6 lá, ít đoạn hơn).
- Mỗi lớp là một ô vuông trượt theo camera: bụi ra khỏi mép này thì quay lại mép kia, đúng toạ độ cũ trong thế giới, nên cỏ không "trôi" và script gần như không tốn gì.
- Gió, độ nghiêng và việc rẽ quanh chân người đều tính trong vertex shader.
- Lá trong bụi đặt theo xoắn ốc góc 2,399 rad (góc vàng). Bụi được rải theo thứ tự xáo (`i * 7919`) để giảm số lượng vẫn thưa đều.

**Làn sóng mở màn** (`src/field/wave.ts`, `src/reveal.ts`)

- Mọi shader dùng chung hai uniform `uWave` và `uFrom`, tự hỏi "sóng đi qua chỗ này được bao lâu" để mọc lên. Cả màn chuyển cảnh chỉ cần chạy một đồng hồ.
- Mép sóng bị nhiễu và kéo thành lưỡi xoáy để không thành vòng tròn đều.
- Vài khung hình đầu vẫn vẽ (thu gọn lại) để shader biên dịch xong trước khi sóng chạy.
- Hàm hash không dùng `sin()`, vì sai số làm tròn của nó để lại mép vuông giữa các ô.

**Đá** (`models/boulder.ts`)

- Đá là một hàm khoảng cách có dấu: vài khối nghiêng cắt bằng mặt phẳng, thêm lớp địa tầng, vết vỡ và khe nứt.
- Đổi ra tam giác bằng cách đặt một đỉnh trong mỗi ô có bề mặt đi qua (cùng ý với surface nets), rồi kéo đỉnh về đúng mặt và lấy pháp tuyến từ công thức.
- Độ lồi, lõm và độ hở trời được tính sẵn vào màu đỉnh cho shader dùng.

**Ánh sáng và hậu kỳ** (`src/field/air.ts`, `src/fx/screen.ts`)

- Quy tắc tô kiểu tranh: chỗ nắng là màu gốc, chỗ râm là chính màu đó ngả xanh mòng két, xa thì tan vào sương xanh nhạt.
- Ở chế độ `rich`: bloom, vẽ mịn gấp 1,5 lần kích thước cửa sổ rồi thu nhỏ bằng shader riêng cho mép cỏ và lá đỡ răng cưa.

**Cây và tài nguyên**

- Tán cây là danh sách khối cầu; lá là các tấm phẳng quay về phía nhìn, được chiếu sáng theo khối cầu chứ không theo tấm, nên ra mảng sáng tối mềm.
- Cây dùng bộ sinh số có hạt giống nên lần nào chạy cũng giống nhau.
- Mây được vẽ từ cụm cầu mọc chồng (`tools/paint_clouds.ts`), âm thanh tổng hợp bằng thư viện chuẩn của Python (`tools/make_audio.py`).

## Giấy phép

Repo dùng [MIT](https://github.com/andrewtdiz/anime-meadow/blob/mainline/LICENSE), bản quyền 2026 Andrew DiZenzo.

MIT chỉ áp cho repo này. Mã import `clay`, `clay/modeling`, `clay/test` nên cần Clay Engine để chạy. Theo [điều khoản của Clay](https://clayengine.com/terms) (đọc ngày 31/12/2026), engine là phần mềm độc quyền, cấm dịch ngược; hiện miễn phí nhưng điều khoản ghi là có thể đổi. Trang chủ liệt kê bản cho macOS arm64, Windows x64 và Linux x64. Trang điều khoản cũng ghi Andrew DiZenzo là đại diện bản quyền của Clay, nên repo có lẽ là bản trình diễn của chính bên làm engine (đây là suy đoán).

## Điểm đáng học

- Chia rõ một việc một file, `main.ts` chỉ 27 dòng ghi thứ tự cập nhật trong một khung hình.
- Một biến thời gian dùng chung cho mọi shader điều khiển được cả màn chuyển cảnh lớn.
- Ô cỏ trượt theo camera là mẹo dùng lại được trong three.js thuần.
- Việc nặng (đá) bake trước, việc động (gió, mọc) để GPU.
- `tests/look.ts` chụp ảnh ở năm vị trí cố định, `tests/reveal.ts` chụp chuỗi khung hình: cách kiểm tra bằng mắt có lặp lại được cho đồ hoạ.
- Cái giá phải để ý: vài công thức bị chép ở hai nơi (`tools/make_edges.py` lặp lại nhiễu của shader bằng Python, `tools/make_field.py` lặp `pathX` của `land.ts`), sửa một bên phải sửa bên kia.

## Chưa kiểm chứng

- Chưa chạy nên chưa biết hiệu năng, hình ảnh, hay bản Clay mới hơn 0.5.11 có còn chạy được không.
- Chưa đọc kỹ `models/lighten.ts`, `land.ts`, `rocks.ts`, `flowers.ts`, `butterflies.ts`, `magic.ts` và phần lớn `graybox/`.
- Chưa rõ khi bỏ Clay thì chuyển sang three.js thuần tốn bao nhiêu công.

Liên quan: [Canvas And 3D Graphics Libraries](Canvas%20And%203D%20Graphics%20Libraries.md), [PixiJS](PixiJS.md).

---
area: technology
domain: frontend
type: tool
title: PixiJS
description: PixiJS (pixijs/pixijs, MIT) là engine vẽ 2D cho web bằng WebGL và WebGPU, dùng làm game, ứng dụng và nội dung tương tác.
timestamp: "2026-12-28T00:00:00.000Z"
tags:
  - technology
  - frontend
  - webgl
  - webgpu
  - graphics
resource: https://github.com/pixijs/pixijs
---

# PixiJS

[PixiJS](https://github.com/pixijs/pixijs) ([pixijs.com](https://pixijs.com/)) là engine vẽ 2D cho web, dùng WebGL hoặc WebGPU, giấy phép MIT, viết bằng TypeScript. Ngày 28/12/2026: khoảng 49 nghìn sao, bản mới nhất v8.24.0 (18/12/2026). Mới đọc README và GitHub API, chưa chạy thử.

## Có gì

- Sprite, văn bản, vẽ hình và SVG, texture động, mask, filter, blend mode.
- Bộ tải asset, hỗ trợ chuột và đa điểm chạm.
- 3D qua gói chính thức `@pixi/3d`: nạp glTF, vật liệu PBR, đèn, bóng, chuyển động xương, dùng chung renderer với phần 2D.

## Bắt đầu

`npm create pixi.js@latest` cho dự án mới, hoặc `npm install pixi.js`.

Với TypeScript 6 và 7, một số bản thiếu vài kiểu WebGPU trong `"dom"`; README khuyên thay bằng `@types/web` và bỏ `@webgpu/types`.

## Khi nào dùng

Hợp khi có rất nhiều đối tượng 2D chuyển động hoặc cần hiệu ứng GPU. Giao diện thường (nút, biểu mẫu) nên để DOM, vì nội dung trên canvas phải tự lo phần trợ năng. So với thư viện khác: [Canvas And 3D Graphics Libraries](Canvas%20And%203D%20Graphics%20Libraries.md).

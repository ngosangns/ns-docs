---
area: technology
domain: frontend
type: tool
title: Libraries.dev
description: "Libraries.dev (libraries.dev, Jakubantalik/Libraries.dev, MIT) gồm 9 thư viện hiệu ứng UI cho React (có bản SwiftUI/React Native) và 3 model on-device; thư viện miễn phí MIT trên npm, model và Studio theo Pro trả phí."
timestamp: "2026-12-29T00:00:00.000Z"
tags:
  - technology
  - frontend
  - react
  - animation
  - ai-ui
  - swiftui
resource: https://libraries.dev/
---

# Libraries.dev

Libraries.dev, by Jakub Antalik, bán thư viện hiệu ứng cho interface AI và model chạy on-device. Kiểm ngày 29/12/2026 qua trang chủ, `/llms.txt`, `/pro` và GitHub API. Không cài package nào.

## Facts

| Item      | Observed                                                                                                                                                                                                                                                                                                  |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site      | https://libraries.dev/                                                                                                                                                                                                                                                                                    |
| Source    | [Jakubantalik/Libraries.dev](https://github.com/Jakubantalik/Libraries.dev), TypeScript, MIT; 9 package trong `packages/`.                                                                                                                                                                               |
| Libraries | Border Beam, Thinking Orbs, Gooey, Voice Glow, Voice Ring, Distortion Waves, Bot Avatars, Liquid Metal, Image FX. Package npm như `border-beam`, `thinking-orbs`, `bot-avatars`, `liquid-gooey`, `voice-glow`, `metal-fx`, `img-fx`, `voice-ring`, `distortion-waves`.                                      |
| Stack     | React 18+, mỗi thư viện là một package độc lập không dependency runtime (Image cần `three` là peer); một số có bản SwiftUI và React Native; có CLI skill `npx libraries-dev skill`.                                                                                                                      |
| Models    | Mood recognition (beta), Voice position (beta), Magnetic UI – tải bằng tài khoản miễn phí, giấy phép Libraries.dev Model License: miễn phí cho dev/non-commercial, app thương mại cần Pro (tới 10.000 người dùng/tháng) hoặc Business (50.000) trở lên.                                                    |
| License   | 9 thư viện theo MIT; 3 model và kit theo Libraries.dev Model License; nội dung Pro theo license của gói đã mua.                                                                                                                                                                                          |
| Price     | Free cho thư viện và model dùng phi thương mại; Pro $9/tháng, Business $29/tháng (trang pricing còn toggle năm/lifetime nhưng giá các mức đó không đọc được). Trang chủ ghi 20,8 triệu+ install, chưa kiểm.                                                                                                |

## Notes

- Mỗi trang thư viện có nút "Copy prompt" để đưa cả prompt vào Claude Code, Cursor hoặc Codex; skill dạy agent cả 9 thư viện và 3 model.
- Related: [Motion Animation Libraries](/Technology/Frontend/Tools/Motion%20Animation%20Libraries), [Transitions.dev](/Technology/Frontend/Tools/Transitions.dev).

## Trong catalog

Nguồn `libraries-dev` trước chỉ có record trang; nay có 9 item lấy từ `packages/*/package.json` của repo, mỗi item theo MIT, cộng record nguồn. Ba model chưa có item riêng vì không nằm trong repo.

---
area: technology
domain: frontend
type: tool
title: Motion Animation Libraries
description: "Four saved GitHub repositories for motion on the web: Motion (JavaScript, React, Vue), Motion Canvas (code-driven vector animation), transitions.dev (CSS transition snippets and agent skill) and gifenc (fast GIF encoder)."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - frontend
  - animation
  - typescript
  - javascript
  - css
resource: https://github.com/motiondivision/motion
---

# Motion Animation Libraries

Saved GitHub references for motion on the web, checked with the GitHub API and each README on 22 December 2026. Star counts are from that check. For other tweening engines, see [Animation And Tweening Engines](/Technology/Frontend/Tools/Animation And Tweening Engines). For CSS-only libraries, see [CSS Tools](/Technology/Frontend/Tools/CSS Tools).

| Repo                                                                            | Language   | License                      | Stars  | Description                                                                                                                                                                     |
| ------------------------------------------------------------------------------- | ---------- | ---------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [motiondivision/motion](https://github.com/motiondivision/motion)               | TypeScript | MIT                          | 37,168 | Open source animation library for JavaScript, React and Vue. The README says Framer Motion is now Motion: import from `motion/react` instead of `framer-motion`.                |
| [motion-canvas/motion-canvas](https://github.com/motion-canvas/motion-canvas)   | TypeScript | MIT                          | 21,508 | A TypeScript library that uses generators to program animations, plus an editor with a real-time preview. Aimed at informative vector animations synchronized with voice-overs. |
| [Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev) | HTML       | Custom (GitHub: NOASSERTION) | 7,301  | Interactive collection of reusable CSS transitions, each with a copy-ready snippet. Also ships a CLI and an installable agent skill.                                            |
| [mattdesl/gifenc](https://github.com/mattdesl/gifenc)                           | JavaScript | MIT                          | 694    | Fast, lightweight pure-JavaScript GIF encoder for the browser and Node.js.                                                                                                      |

## Motion

- Hybrid engine: JavaScript combined with native browser APIs, with gestures, springs, layout transitions, scroll-linked effects and timelines.
- Install: `npm install motion` for React and JavaScript, `npm install motion-v` for Vue.
- Site: https://motion.dev. Arc, in [Motion UI Component Libraries](/Technology/Frontend/Tools/Motion UI Component Libraries), uses Motion springs.

## Motion Canvas

- Monorepo with packages `core`, `2d` (default renderer), `ui` (editor), `player` (custom element for the browser) and `create` (project bootstrap).
- Built on Vite. Docs: https://motion-canvas.io. The last push to the repository was 2 July 2026.

## transitions.dev

- Each transition is a self-contained CSS snippet with semantic custom properties on `:root`, rules namespaced under `t-*` classes and a `prefers-reduced-motion` guard.
- Install: `npx transitions-dev add card-resize` (free) or `npx skills add Jakubantalik/transitions.dev` for the agent skill. The README also describes Pro transitions unlocked after a browser sign-in.
- License: the LICENSE file has two parts. The transitions and skills may be used in personal and commercial projects and modified freely, but not redistributed as a competing product. The tooling is MIT.

## gifenc

- About 9 KB before gzip. Supports animation and transparency, per-frame palettes, a built-in quantizer (PnnQuant.js port) and use across web workers. ESM and CJS.
- The README marks it experimental, and the last push was 19 September 2024. The README compares it with GIF.js: lower level, often more than twice as fast.

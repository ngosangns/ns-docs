---
area: technology
domain: frontend
type: tool
title: Motion UI Component Libraries
description: "Two saved GitHub repositories for copy-the-source React component libraries with built-in motion: Arc (uiarc) and beUI (starc007/ui-components). Both install through the shadcn CLI."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - frontend
  - react
  - ui
  - animation
  - shadcn
resource: https://github.com/kuratlielia/uiarc
---

# Motion UI Component Libraries

Saved GitHub references for React component libraries where you own the source and motion is built in. Checked with the GitHub API and each README on 22 December 2026. For similar registries, see [Looseleaf](/Technology/Frontend/Tools/Looseleaf), [Prestige UI](/Technology/Frontend/Tools/Prestige UI) and [Audiocn](/Technology/Frontend/Tools/Audiocn).

| Repo                                                                | Language   | License | Stars | Description                                                                                      |
| ------------------------------------------------------------------- | ---------- | ------- | ----- | ------------------------------------------------------------------------------------------------ |
| [kuratlielia/uiarc](https://github.com/kuratlielia/uiarc)           | TypeScript | MIT     | 1,617 | Arc: free open source React components and blocks with motion built in. Site: https://uiarc.dev. |
| [starc007/ui-components](https://github.com/starc007/ui-components) | TypeScript | MIT     | 2,262 | beUI: animated components for React, Next.js and React Native. Site: https://beui.dev.           |

## Arc (uiarc)

- README (updated 21 December 2026) lists 122 free components and 15 free blocks, built on one token set for color, radius, type and motion, in light and dark.
- Uses Motion springs from shared presets, with a reduced-motion path for each animation. Plain CSS modules, so it works in Next.js and Vite with or without Tailwind.
- Install through the shadcn registry `@uiarc`. The README also lists an MCP server, an agent skill, llms.txt and Markdown docs. Some items are in a paid Arc Pro and are not in the repository.
- Arc v2 is the main branch. v1 is frozen on the `v1` branch and has its own registry.

## beUI

- Web build uses React, TypeScript, Tailwind CSS and Framer Motion. beUI Native brings 41 components to Expo and React Native.
- Collections listed in the README: components, blocks, AI agent UI (chat, prompt inputs, approvals, tool results), charts, casino games, micro interactions and interface sounds built on Web Audio.
- Install in a shadcn project: `npx shadcn@latest add @beui/animated-toast-stack`. The README says components include keyboard behavior and reduced-motion support where applicable, and that an accessibility test suite exists. llms.txt is published at https://beui.dev/llms.txt.

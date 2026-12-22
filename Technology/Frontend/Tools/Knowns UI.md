---
area: technology
domain: frontend
type: tool
title: Knowns UI
description: "Knowns UI (knowns-ui.com, knowns-dev/knowns-ui) is a React and Tailwind UI kit for AI products: agent views, chat, app screens and marketing blocks, installed with the shadcn CLI or an MCP server. Free tier plus a Pro lifetime license."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - frontend
  - react
  - shadcn
  - mcp
  - ai-ui
resource: https://knowns-ui.com/
---

# Knowns UI

Knowns UI is "the UI kit for AI products". Checked on 22 December 2026 with the site, its pricing page, the GitHub API and the repository README. This check did not install the kit or call the MCP server.

## Facts

| Item     | Observed                                                                                                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Site     | https://knowns-ui.com/                                                                                                                                                                                                   |
| Source   | [knowns-dev/knowns-ui](https://github.com/knowns-dev/knowns-ui), TypeScript, 40 stars, last push 20 December 2026. GitHub reports the license as NOASSERTION, so read the repository license text before reuse.          |
| Delivery | A [shadcn registry](https://ui.shadcn.com/docs/registry): the CLI copies component source into your project. React 19, Tailwind CSS v4, shadcn/ui theme tokens.                                                          |
| Contents | Agent views, chat, app screens, marketing sections, backgrounds, 28 full templates and a Motion library of 340+ clips with prompts for React, SwiftUI, React Native and HTML.                                            |
| Agents   | `npx knowns-ui@latest skill add --motion` installs a skill. MCP server at `https://knowns-ui.com/mcp` with tools such as `search_components` and `get_component`. Claude Code, Cursor, Codex and Antigravity are listed. |
| Pricing  | Free: 265 components, 12 Motion skills, 5 prompt copies per day, a free MCP key. Pro: $69 one payment, struck-through $110, shown as a winter sale. Team plans are listed on the pricing page.                           |

## Notes

- The README says the kit feeds agent events into one run store, and the graph, lanes, traces, approvals and chat views read from it.
- Sale prices change. The $69 figure is the price on 22 December 2026.
- Similar products: [Kobra](/Technology/Frontend/Tools/Kobra), [Bencho](/Technology/Frontend/Tools/Bencho), [Motion UI Component Libraries](/Technology/Frontend/Tools/Motion UI Component Libraries).

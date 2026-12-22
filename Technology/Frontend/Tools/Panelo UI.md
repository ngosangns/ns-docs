---
area: technology
domain: frontend
type: tool
title: Panelo UI
description: "Panelo UI (paneloui.com, raycanvas-ai/paneloui, MIT for free parts) is a shadcn registry of 52 React and Tailwind dashboard components, pages and charts, in a Base UI edition and a Vercel UI SDK edition that AI agents can operate. 29 items are free. Pro is a one-time purchase."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - frontend
  - react
  - shadcn
  - dashboard
  - ai-ui
resource: https://www.paneloui.com/
---

# Panelo UI

Panelo UI offers dashboard components, whole pages, sidebars and charts that you copy into a shadcn/ui project. Checked on 22 December 2026 with the home page, `/llms.txt` and the GitHub API. This check did not run the shadcn CLI or buy Pro. The `/pricing` path returned a 404 page. Prices come from the home page and `/llms.txt`.

## Facts

| Item     | Observed                                                                                                                                                                                           |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site     | https://www.paneloui.com/                                                                                                                                                                          |
| Source   | [raycanvas-ai/paneloui](https://github.com/raycanvas-ai/paneloui), TypeScript, MIT, 104 stars, last push 20 December 2026                                                                          |
| Makers   | Raycanvas, backed by Shadcn Labs according to `/llms.txt`. The home page says "From the makers of snapcn and Ruixen UI".                                                                           |
| Contents | 52 items: 29 free, the rest Pro. The home page lists 20 pages (stock research, bookkeeping, CRM, analytics), 5 sidebars, tables, charts and a free CRM app template.                               |
| Editions | Base UI (`@panelo/<item>-base`) and Vercel UI SDK (`@panelo/<item>`). In the UI SDK edition, controls expose themselves so an agent reads and acts on them through the same component API.         |
| Stack    | React 19, Next.js 16, Tailwind CSS v4, light and dark themes                                                                                                                                       |
| Install  | `npx shadcn@latest add @panelo/<item>`. The shadcn MCP server can also browse and install items.                                                                                                   |
| Pricing  | Starter free. 1 Year of Updates $129 once. Lifetime $149 once. Unlimited for Startups $249 once (up to 5 developers). The page showed a Christmas sale with code XMAS22 and struck-through prices. |

## Notes

- GitHub says the free parts are MIT and Pro pages are sold separately. Read the license for Pro before reuse.
- Sale prices change. The figures are from 22 December 2026.
- Related: [Knowns UI](/Technology/Frontend/Tools/Knowns UI), [Kobra](/Technology/Frontend/Tools/Kobra), [Agent UI And Chart Components](/Technology/Frontend/Tools/Agent UI And Chart Components).

---
area: technology
domain: frontend
type: tool
title: Kobra
description: "Kobra (kobra.systems) is a commercial set of 120+ React components for shadcn/ui, built on Base UI and Tailwind CSS, with motion, sound, keyboard support and RTL. Free tier of 11 components; Pro is a one-time purchase."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - frontend
  - react
  - shadcn
  - motion
  - ai-ui
resource: https://kobra.systems/
---

# Kobra

Kobra Systems sells motion components for React. The site describes them as "120+ drop-in shadcn/ui components with thoughtfully engineered motion, microinteractions, and accessibility out of the box". Checked on 22 December 2026 with the home page and the pricing page. This check did not install the components. A GitHub repository for the product was not found from the site, so the source license is unverified.

## Facts

| Item          | Observed                                                                                                                                                                   |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site          | https://kobra.systems/ (pricing at /pricing)                                                                                                                               |
| Stack         | React, shadcn/ui, Base UI, Tailwind CSS                                                                                                                                    |
| Contents      | Agent UI (conversation, reasoning steps, trace waterfall, plan card, composer), data views (Kanban, charts, CRM table), forms, pickers, overlays and navigation components |
| Accessibility | The pricing page says components are screen reader tested and WCAG 2.1 AA                                                                                                  |
| Free          | 11 components, no account, personal use only, Figma kit, light and dark themes, interface sound design                                                                     |
| Individual    | One-time $199 (launch discount from $249): all 120+ components, commercial use, lifetime updates, MCP server, 3 agent skills                                               |
| Teams         | One-time $599 listed, "priced per seat", 4 seats, 2 to 25 seats on one license. How the price scales with seats was not clear on the page.                                 |

## Notes

- The home page has a `agent:endpoint` meta tag that points to a search API at `/.well-known/search?q={query}` for agents.
- Prices are launch prices and can change.
- Related: [Knowns UI](/Technology/Frontend/Tools/Knowns UI), [Motion UI Component Libraries](/Technology/Frontend/Tools/Motion UI Component Libraries).

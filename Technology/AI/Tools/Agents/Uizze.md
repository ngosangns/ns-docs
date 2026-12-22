---
area: technology
domain: coding-agents
type: tool
title: Uizze
description: "Uizze (uizze.com, uizze/uizze, MIT skills) gives coding agents real web and iOS UI references, fonts and icons so generated UI looks designed. Free skills install with the skills CLI. A paid plan unlocks a hosted MCP with 800,000+ screens."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - coding-agents
  - skills
  - mcp
  - ui-design
resource: https://uizze.com/
---

# Uizze

Uizze is "UI taste for AI agents". The site says: "Give Claude Code, Codex and Cursor real app references, fonts and icons, so the UI they build looks designed, not generic." Checked on 22 December 2026 with the home page, pricing page, `/llms.txt` and the GitHub API. This check did not install the skills, buy access or call the MCP.

## Facts

| Item        | Observed                                                                                                                                                                                                       |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site        | https://uizze.com/ (pricing at /pricing, docs at /docs)                                                                                                                                                        |
| Source      | [uizze/uizze](https://github.com/uizze/uizze), "Design skills for coding agents", MIT, 429 stars, last push 22 December 2026                                                                                   |
| Free skills | `npx skills add https://uizze.com --skill ui-design` and `--skill anti-ui-slop`. Claude Code plugin: `/plugin marketplace add uizze/uizze`. According to `/llms.txt`, the free skill works without an account. |
| Paid        | Hosted MCP at https://uizze.com/mcp with three tools: `find_ui_references`, `find_ui_materials`, `get_ui_flow`. Needs full access and an agent token (bearer header).                                          |
| Catalogue   | The site claims 800,000+ real web and iOS screens, plus colors and fonts of real products. This check did not verify the count.                                                                                |
| Pricing     | Quarterly $36 (shown as $12 a month), yearly $85 (about $7 a month), lifetime $199 once                                                                                                                        |
| Agents      | Claude Code, ChatGPT, Cursor, GitHub Copilot, DeepSeek and Gemini are listed. A GitHub Action PR gate is documented.                                                                                           |

## Notes

- The `/llms.txt` guidance tells agents to treat references as evidence for structure and density, and never to copy another product's branding or copy.
- Pages compare it with Mobbin ("Mobbin alternatives").
- Related: [Impeccable](/Technology/Frontend/Tools/Impeccable), [Hallmark](/Technology/Frontend/Tools/Hallmark).

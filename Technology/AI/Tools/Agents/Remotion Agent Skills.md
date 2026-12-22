---
area: technology
domain: coding-agents
type: tool
title: Remotion Agent Skills
description: "remotion-dev/skills is the official set of Agent Skills for Remotion, the React framework for making videos with code. Skills cover project creation, markup, Studio, rendering, captions and maps."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - coding-agents
  - skills
  - video
  - remotion
  - typescript
resource: https://github.com/remotion-dev/skills
---

# Remotion Agent Skills

remotion-dev/skills holds the official [Remotion](https://www.remotion.dev/) Agent Skills. Checked with the GitHub API and the README on 22 December 2026: TypeScript, 10,005 stars, last push 21 December 2026. GitHub reports no license for this repository. The README points to the `/remotion-license` skill for Remotion license terms.

## Install

- In a Remotion project: `npx remotion skills add`.
- Without Remotion installed: `npx skills add remotion-dev/skills` (the `skills` CLI) or `gh skill install remotion-dev/skills`.
- New projects: `npx create-video@latest --skills` installs all skills without a prompt.

## Skills in the repository

The `skills/` folder has 14 skills: `remotion-best-practices` (covers the others, for when you are unsure which to use), `remotion-captions`, `remotion-create`, `remotion-docs`, `remotion-elements`, `remotion-interactivity`, `remotion-license`, `remotion-maps`, `remotion-markup`, `remotion-multimedia`, `remotion-render`, `remotion-saas`, `remotion-studio` and `remotion-upgrade`.

Examples from the README: `/remotion-create Make a promo video for a record store`, `/remotion-render` (render a video or still, or export an editable OpenTimelineIO timeline) and `/remotion-captions Add captions to ~/Downloads/IMG_0001.mov`.

## Integration notes

- The README names Claude Code, Codex, Grok Build, Kimi Code and OpenCode as target agents. Skills follow the Agent Skills format at https://agentskills.io.
- The README describes agentic, interactive and programmatic video, and automation such as batch rendering.
- For web motion without video, see [Motion Animation Libraries](/Technology/Frontend/Tools/Motion Animation Libraries).

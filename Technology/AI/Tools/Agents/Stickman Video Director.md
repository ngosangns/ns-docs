---
area: technology
domain: coding-agents
type: tool
title: Stickman Video Director
description: "Stickman Video Director (doorlessai/stickman-video-director, MIT) is an agent skill that turns a topic or script into stickman and whiteboard videos, via video-model prompts or local code rendering."
timestamp: "2026-12-23T00:00:00.000Z"
tags:
  - technology
  - coding-agents
  - skills
  - video
  - animation
  - ffmpeg
  - python
resource: https://github.com/doorlessai/stickman-video-director
---

# Stickman Video Director

[Stickman Video Director](https://github.com/doorlessai/stickman-video-director) is a skill (`directing-stickman-videos`) for Claude Code, Codex and other agents that can read files and run commands. Checked with the README, `SKILL.md`, the manual install guide and the GitHub API on 23 December 2026. Not installed; the bundled scripts were not reviewed. See also [Remotion Agent Skills](/Technology/AI/Tools/Agents/Remotion Agent Skills) and [Video Generation](/Technology/AI/Tools/GenAI/Video Generation).

## When to use

- Explainer or short story videos in a stickman style, 16:9 or 9:16.
- 20 styles in two modes. A (Model Engine) produces storyboards and prompts or clips from a video model such as Google Flow, which costs credits. B (Code Engine) draws assets and renders locally with code and FFmpeg.

## Install

```sh
npx skills add doorlessai/stickman-video-director --skill directing-stickman-videos
```

## Cautions

- The skill makes an agent write and run code, and it can drive a browser. Review it before installing and keep approvals on.
- It contains third-party promotion: sponsored API partners in the README, referral links, and a default recommendation of paid OpenSpeaker voices in `SKILL.md`. Choose providers yourself.
- Check the terms of each voice, image, video and audio source before publishing.

## Maturity and license

- MIT. Created August 2026, release v2026.12.21, about 13,300 stars and 2,200 forks. Frequent date-versioned releases. Star count does not show quality.

---
area: technology
domain: agent-infrastructure
type: tool
title: DeskDive
description: "DeskDive (lymvista/DeskDive, MIT OR Apache-2.0) is a Rust desktop-control CLI, MCP server and agent skill for Linux, macOS and Windows. Checked 23 December 2026, the newest release is v0.4.2, main is 0.5.0, and it was not installed or run for this note."
timestamp: "2026-12-23T00:00:00.000Z"
tags:
  - technology
  - agent-infrastructure
  - agents
  - computer-use
  - mcp
  - desktop
  - rust
resource: https://github.com/lymvista/DeskDive
---

# DeskDive

[DeskDive](https://github.com/lymvista/DeskDive) ([deskdive.dev](https://deskdive.dev/)) lets a model or a coding agent see the screen and control the mouse and keyboard. It is one native Rust binary for Linux (X11 and Wayland), macOS and Windows, and presents itself as an open alternative to OpenAI Skydive. Checked on 23 December 2026 with the README, the skill, `SECURITY.md`, `docs/macos.md`, `Cargo.toml` and the GitHub API. This check did not install or run it.

## Ways to use it

| Way        | How                                                                                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CLI        | `deskdive doctor --json` for readiness checks. The README lists 19 commands with `--json`.                                                                     |
| MCP        | `deskdive connect <claude-code\|codex\|opencode\|cursor\|antigravity\|github-copilot>` registers `deskdive mcp`. `deskdive mcp --print-config` only prints it. |
| Skill      | `npx skills add lymvista/DeskDive`. The skill installs a pinned release, checks `SHA256SUMS` and asks before changing a host config.                           |
| Standalone | `deskdive ui` or `deskdive run --text-only`, with your own model: hosted API, LAN server or local Ollama.                                                      |

MCP tools: `desktop_observe`, `desktop_act`, `overlay_annotate`, `session_status`, `session_resume`, `session_stop`.

## Safety and privacy

These are the project's claims, not audited here.

- Moving the mouse or pressing a key pauses automation. Pressing `Escape` twice or clicking `Stop` ends the session.
- Risky actions wait for a local `Confirm` click that an MCP client cannot give. With `--headless`, those actions are refused.
- Through MCP, screenshots and window metadata go to the host agent, so they can reach that agent's model provider.
- `SECURITY.md` says there is no background analytics or crash upload. It keeps local usage and session-history files under `~/.config/deskdive/`.

## Install

Release archives with `SHA256SUMS` are on [GitHub Releases](https://github.com/lymvista/DeskDive/releases). The README also offers a `curl | sh` installer, while the skill tells agents not to pipe remote scripts into a shell. On macOS the binary is not notarized yet, and it needs Screen Recording and Accessibility permission.

## Maturity and license

- MIT OR Apache-2.0 according to the README and `Cargo.toml`. The GitHub API reports only Apache-2.0.
- Very young: repository created 15 December 2026, release v0.4.2 on 21 December 2026, 5,746 stars.
- `main` is already version 0.5.0, so its docs can describe features that are not in the v0.4.2 release.

## Related

- [OpenMausBot](/Technology/AI/Tools/Agents/OpenMausBot)
- [Awesome Skydive Alternatives](/Technology/AI/Tools/Agents/Awesome%20Skydive%20Alternatives)
- [AXTree Accessibility Tree](/Technology/AI/Tools/Agents/AXTree Accessibility Tree)

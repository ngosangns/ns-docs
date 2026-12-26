---
area: technology
domain: cloud-and-devops
type: tool
title: Gocker
description: "Gocker (boracomet/gocker) is a self-hosted deployment panel in one Go binary for Linux, macOS, Windows and FreeBSD: Git to running app with TLS, backups and a firewall. Apache-2.0, v0.4.1, days old."
timestamp: "2026-12-26T00:00:00.000Z"
tags:
  - technology
  - cloud-and-devops
  - self-hosting
  - paas
  - docker
  - deployment
  - go
resource: https://github.com/boracomet/gocker
---

# Gocker

[Gocker](https://github.com/boracomet/gocker) ([website](https://gocker.org)) puts apps online from a web panel on your own machine, in the style of Coolify or Dokploy. Repository files and the GitHub API read on 2026-12-26. Nothing was installed or run.

|          |                                                                                               |
| -------- | --------------------------------------------------------------------------------------------- |
| Version  | v0.4.1, published 2026-12-26. Public repository created 2026-12-22, five releases in two days |
| Licence  | Apache-2.0 (the name is excluded)                                                             |
| Language | Go 1.27, plain HTML/CSS/JS pages embedded in the binary                                       |
| Adoption | 235 stars, 10 forks, essentially one author. 395 Go test files                                |
| Hosts    | Linux, macOS, Windows, FreeBSD on amd64 and arm64                                             |

## What it does

- Deploys from GitHub, GitLab, Gitea, any Git server, a folder or a zip. It writes a Dockerfile for common languages, or uses yours, or Compose.
- Switches traffic only when the new version is healthy, keeps five versions for rollback. Apps with volumes are stopped first, so they have a short gap.
- Built-in reverse proxy with automatic certificates, DNS records at Cloudflare and others, Cloudflare tunnels.
- Database and app backups, encrypted to S3 or SFTP, previews for pull requests, roles, 2FA, an MCP key for AI assistants.
- Manages other servers over SSH, and imports from Coolify or Dokploy.

One binary holds the panel, API, proxy, build engine and SQLite (or PostgreSQL). The panel listens on `127.0.0.1` by default, and secrets are sealed with XChaCha20-Poly1305.

## Use

```sh
# read the script before running it; without sudo it runs only for the current user
curl -fsSL https://github.com/boracomet/gocker/releases/latest/download/install.sh | sudo sh
gocker login https://panel.example.com
gocker create shop .     # app from the current folder, no Git needed
gocker deploy shop .
gocker logs shop
```

Container apps need Docker or Podman; on a Mac it can open or install Docker Desktop or OrbStack. From source: `go run ./cmd/gocker` with Go 1.27.

## Limits

- Very young. Treat it as unproven for anything you cannot lose.
- Owners and administrators, and roles allowed to run apps without a container, have the full power of the Gocker process on that machine.
- Apps on one panel share a private network, so do not mix apps of people who must not reach each other.
- All visitors enter through the panel machine unless a server is set to take them directly.
- No mailbox hosting. Closing unused ports is Linux only.
- Both the installer and the updater compare SHA-256 sums from `checksums.txt` of the same release. That catches damage, not a taken-over release account.

## Memory claim

45 MB idle against 354 MB for Dokploy and 649 MB for Coolify (PSS, Ubuntu on GitHub runners, two machines each), 18 MB on a Mac. The script and workflow are in the repository; not reproduced here. With three apps installed the totals are 1,034, 1,410 and 1,697 MB, since the apps dominate.

## Fit

A candidate for trying on a Mac mini used as a server, since it runs natively on macOS and is small. Wait for it to age before trusting it with data. No use for Cloudflare Workers deployments.

Alternatives: Coolify, Dokploy (both made for Linux servers), Kamal, Dokku, CapRover.

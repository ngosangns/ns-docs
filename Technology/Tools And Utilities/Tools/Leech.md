---
area: technology
domain: tools
type: tool
title: Leech
description: "Leech (cyriltovena/leech, MIT) is a native disk explorer written in the Blood language: it draws a disk as a map, marks rebuildable folders such as node_modules and build caches, moves the ones you confirm to the Trash and reviews Git worktrees."
timestamp: "2027-01-02T00:00:00.000Z"
tags:
  - technology
  - tools
  - macos
  - disk-usage
  - cleanup
  - git-worktree
resource: https://github.com/cyriltovena/leech
---

# Leech

[Leech](https://github.com/cyriltovena/leech) is a native disk explorer by cyriltovena, written in [Blood](https://github.com/anomalyco/blood). It draws a disk as a map (flat or 3D) while it scans, so you can find large files, clear build caches and review Git worktrees. The GitHub description calls it a macOS app; the README also covers Linux and a Windows preview. It renders with Metal on macOS, Vulkan on Linux and Direct3D 12 on Windows.

Checked 2 January 2027 through the GitHub API, the README and parts of the source (`disk.blood`, `bloat.blood`, `bulk.blood`, `worktrees.blood`, `main.blood`, `package.blood`): MIT license, created 23/12/2026, last push 02/01/2027, latest release v0.1.13 (02/01/2027), about 580 stars. GitHub reports Shell as the main language, but the app code is in `.blood` files. Not installed, built or run, and its tests were not run.

## Install

- macOS 15 or later: `brew install cyriltovena/tap/leech && leech --link-app`. The app has an ad hoc signature and no Apple notarization, so macOS can block the first launch.
- Linux: Nix (`nix run .`), or a tarball or AppImage for x86_64 and arm64 from Releases. It needs a Vulkan driver and Wayland or X11; the x86-64 build needs x86-64-v3.
- Windows 10 or 11: an unsigned preview ZIP that needs x86-64-v3. Some releases omit Windows.

## What it does

- Marks folders a tool can create or download again: `node_modules`, Rust, web, Java, Flutter and CMake builds, Python environments, Go caches, Terraform, package downloads, Xcode data, local AI models, app caches, Trash and Git worktrees. The rules in `bloat.blood` go by folder names and neighbouring files, so check each path before removing it.
- Search and filters by category, size and age; a rescan shows net growth and the three largest gains.
- A macOS menu bar item shows free space and a cleanup estimate. It never schedules a background scan.

## Cleanup and safety

- Cleanup moves items to the Trash (`/usr/bin/trash` on macOS, `gio trash` on Linux) after a confirmation, and never empties the Trash. On Windows it does not delete anything.
- Before a move, the code re-checks the device, inode and modification time. A source comment notes that the path can still change between that check and the external Trash command.
- Git worktrees are inspect-only. The checks run `git` with hooks and fsmonitor disabled and never fetch, push or delete; an optional GitHub check calls an authenticated `gh` CLI. The README says to run Git checks only on repositories you trust.
- macOS updates check GitHub releases. The README says no scan data goes to GitHub; automatic updates are off by default.

## Not checked

Scan speed and accuracy, the released binaries and their checksums or attestations, the update code (`updates.blood`, `updates.m`), the scanner (`scan.blood`) in detail, and the [demo site](https://leech-mac.vercel.app/). Network traffic was not inspected, so the privacy statement is the author's.

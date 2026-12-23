---
area: technology
domain: frontend
type: tool
title: zgui
description: "zgui (zxvnme/zgui, MIT) is a C++17 immediate-mode GUI whose default branch, legacy, last moved on 9 September 2019. The README says it is aimed at people starting with game hacking, and at other users too. Dear ImGui bindings for Zig are zig-gamedev/zgui. A retained-mode Rust UI with the same short name is zortax/zgui. Checked 13 November 2026. GitHub lists 430 stars, no releases, and topics that include game-hacking and windows. The legacy header sets ZGUI_VER to 1.4.9."
timestamp: "2026-11-13T00:00:00.000Z"
tags:
  - technology
  - frontend
  - cpp
  - gui
  - immediate-mode
resource: https://github.com/zxvnme/zgui
---

# zgui

[zxvnme/zgui](https://github.com/zxvnme/zgui) is a small immediate-mode GUI written in C++17. GitHub's description is "zxvnme's graphical user interface". The maintainer account is [zxvnme](https://github.com/zxvnme). The default branch is named `legacy`. The last push was 9 September 2019. Checked 13 November 2026 from the public repo, without a clone or a build.

This repository is not [egui](/Technology/Frontend/Tools/Egui). egui is a Rust library. It is also not the Zig package that binds Dear ImGui. That package is [zig-gamedev/zgui](https://github.com/zig-gamedev/zgui).

## Snapshot

|                |                                                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Repo           | Created 22 February 2019. Not a fork. Not archived. Homepage field is empty                                                                   |
| Default branch | `legacy` at `4bb9bbc5ede959195c950a00dd06dae3dd2191ae`, commit date 8 August 2019                                                             |
| Other branch   | `zgui-2.0` at `fb899713`, commit date 9 September 2019. `zgui.json` on that branch says version `2.0.0 P-0.13` and `version_type` `PROTOTYPE` |
| License        | MIT, `Copyright (c) 2019, zxvnme`. GitHub SPDX id `MIT`                                                                                       |
| Counts         | 430 stars, 53 forks, 14 open issues. A search for open pull requests returned 0. No GitHub releases                                           |
| Topics         | `cpp`, `game-hacking`, `gui`, `immediate-gui`, `lightweight`, `menu`, `msvc`, `windows`, `zgui`                                               |
| Language       | C++. The tree has no `build.zig` and no Dear ImGui sources                                                                                    |

`updated_at` on 10 November 2026 is metadata activity. It is not a new commit. The newer of the two branch tips is `zgui-2.0`, which is why `pushed_at` is 9 September 2019 while `legacy` HEAD is a month older.

## What the library is

The README on `legacy` calls it a two-file immediate-mode framework. The stated audience is people who are starting with game hacking, and other users as well. This note does not describe how to draw the UI into another program.

The public header is `src/zgui.hh`, 385 lines. It defines `ZGUI_VER` as `"1.4.9"`. It includes `windows.h` and exports with `__declspec(dllexport)`. The comment at the top names `begin_window` and `end_window` as the calls that open and close a window. The host is expected to supply drawing. The library does not ship a Vulkan, Metal, DirectX, or OpenGL backend of its own. The README still says it works on those APIs because the host does the drawing. That claim was not built or run here.

`CMakeLists.txt` on `legacy` asks for CMake 3.14 and C++17. It compiles eleven files under `src/controls/`: `button.cc`, `checkbox.cc`, `combobox.cc`, `groupbox.cc`, `key_bind.cc`, `listbox.cc`, `slider.cc`, `text.cc`, `text_input.cc`, `toggle_button.cc`, and `window.cc`. It does not list `src/utils` or `src/misc`.

`zgui_packer.py` is the thing that produces the two files the README talks about. It asks for a yes or no, then writes `dist/zgui.cc` and copies `src/zgui.hh` to `dist/zgui.hh`. The generated `.cc` defines `zgui::functions` and `zgui::globals::window_ctx`, then appends every `src/**/*.cc` except `dllmain.cc`. A CMake build of the committed tree does not run that packer, so it is not the two-file library the README describes.

The README links a [wiki](https://github.com/zxvnme/zgui/wiki). On 24 December 2026 it was up, with a home page and links to First steps, Embedding guide, and Example implementation. This check did not read those pages.

## The other branch

`zgui-2.0` is a recode. Its README says version 2.0 is a rewrite and that the old code is on `legacy`. The version file marks it a prototype. The branch has an `examples/` directory. GitHub still serves `legacy` as the default branch, so the prototype is not the tree a visitor sees first. Both branches stopped in 2019.

## Other projects named zgui

These showed up in a GitHub name search on 13 November 2026. They are separate repositories.

| Repo                                                    | What it is                                             | Snapshot                                                              |
| ------------------------------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------- |
| [zig-gamedev/zgui](https://github.com/zig-gamedev/zgui) | Zig build package and bindings for Dear ImGui          | 173 stars, MIT, created 3 November 2024, pushed 26 September 2026     |
| [zortax/zgui](https://github.com/zortax/zgui)           | Reactive retained-mode UI in Rust, site zgui.zortax.de | 350 stars, Apache-2.0, created 2 August 2026, pushed 12 November 2026 |

`booksbyus/zguide` also matches a substring search. It is a ZeroMQ guide, not a GUI library.

## See also

- [egui](/Technology/Frontend/Tools/Egui), the Rust immediate-mode library
- [wgpu](/Technology/Frontend/Tools/Wgpu), a Rust GPU API, unrelated to this C++ tree

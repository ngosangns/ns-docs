---
area: technology
domain: frontend
type: tool
title: egui
description: "egui (emilk/egui, MIT OR Apache-2.0) is Emil Ernerfeldt's immediate-mode GUI library for Rust. The same app can run on the web and in a native window through eframe. Checked 13 November 2026 on main c61b45f. crates.io egui and eframe are both 0.37.0, published 15 October 2026, and the workspace on main still says 0.37.0 with Rust 1.95 and edition 2024. GitHub lists 32,260 stars. eframe's default features turn on the wgpu painter and leave glow off. A comment in the workspace Cargo.toml says the lockfile holds wgpu 30.0.0."
timestamp: "2026-11-13T00:00:00.000Z"
tags:
  - technology
  - frontend
  - rust
  - gui
  - immediate-mode
resource: https://www.egui.rs/
---

# egui

[egui](https://www.egui.rs/) is an immediate-mode GUI library for Rust. Emil Ernerfeldt ([emilk](https://github.com/emilk)) maintains it, and the README says [Rerun](https://www.rerun.io/) sponsors the work. You call it again every frame. The click result comes back from that same call. There is no widget object left behind and no click callback. The README's own example is `if ui.button("Save file").clicked() { save(file); }`.

The library was named Emigui and was renamed egui in 2020. The README says to pronounce it "e-gooey" and not to spell it EGUI. Dear ImGui is the C++ library the README names as the inspiration. egui is not a binding to that library. Checked 13 November 2026 against the public repo, without a clone or a build. `main` was `c61b45f6570465f6445d6fc4251d1395db440223`.

## Snapshot

|               |                                                                                                                                                                              |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repo          | [emilk/egui](https://github.com/emilk/egui), created 13 January 2019, default branch `main`                                                                                  |
| Release       | GitHub `0.37.0` on 15 October 2026. crates.io `egui` 0.37.0 and `eframe` 0.37.0 the same day. Both report Rust 1.95 and `MIT OR Apache-2.0`                                  |
| Tree          | Workspace `Cargo.toml` on this commit still says version 0.37.0, edition 2024, `rust-version` 1.95. `rust-toolchain` pins channel 1.95.0 and target `wasm32-unknown-unknown` |
| License files | `LICENSE-MIT` and `LICENSE-APACHE`. GitHub's license API returns only `Apache-2.0`                                                                                           |
| Counts        | 32,260 stars, 2,371 forks. `open_issues_count` is 1,155, and that GitHub field counts pull requests too                                                                      |
| Docs          | <https://docs.rs/egui>. Web demo at <https://www.egui.rs/#demo>                                                                                                              |

`crates/egui/src/lib.rs` says you need Rust 1.95.0 or later. That file has no `forbid(unsafe_code)` attribute of its own, but the workspace `Cargo.toml` sets the lint `unsafe_code = "deny"` and the `egui` crate inherits the workspace lints. The README lists "no unsafe code in egui" as a goal, and the same section says the project has not met every goal yet.

Update, 24 December 2026: crates.io `egui` and `eframe` are now 0.38.1, published 15 December 2026. `eframe` 0.38.1 still turns on `wgpu` and not `glow` by default, and still depends on `wgpu` 30. The rest of this note describes the 13 November commit.

## What you call each frame

egui lays out widgets. It does not know the operating system and it does not paint the screen. An integration does four things every frame. It gathers pointer, touch, keyboard, and screen size. It runs your UI code. It applies egui's output, such as the cursor, a paste, and texture allocations. It paints the triangle mesh. The README points at `crates/egui_glow/src/painter.rs` for one painter.

Your app struct holds the model, such as the text in a field or a counter. egui keeps a smaller set of chrome across frames. Window position, window size, and scroll offset are stored under an id. By default the window title is that id. Two windows with one title need another id. Two buttons may share a label. The README contrasts that with Dear ImGui, where a repeated label is the id.

A window's size is a problem for immediate mode. The library needs the size before it can center the window, and it learns the size by laying the window out. egui stores the size and uses it on the next frame. The first frame can flicker. `Context::request_discard` can run a second pass. The README says most frames stay single-pass because the second pass costs CPU.

The README says a typical frame spends 1 to 2 ms in egui, and that the author had not focused on that cost. It also says egui repaints on input or on an animation, so an idle app does not keep laying out. This check did not measure a frame.

Calling `.await` inside the UI function blocks the UI thread. The README's FAQ says to keep that thread free and to pass results in with `try_recv`, a mutex, or a watch channel.

Coordinates are screen points with the origin at the top left. Colors are premultiplied alpha unless a comment says otherwise. `Context` data sits behind one `RwLock`. Callers use a closure, as in `ctx.input(|i| ...)`, so a lock is not held across other UI code.

## eframe and the other crates

`eframe` is the framework. egui is the library. The README says the word "frame" means both the window and "framework". One `eframe` app targets the web, Linux, macOS, Windows, and Android. New web apps are pointed at [emilk/eframe_template](https://github.com/emilk/eframe_template/).

On this commit, `crates/eframe/Cargo.toml` default features are `accesskit`, `clipboard`, `default_fonts`, `links`, `system_fonts`, `wayland`, `web_screen_reader`, `wgpu`, `winit/default`, and `x11`. `glow` is not in that list. A comment in the same file calls wgpu the default painter and says switching to glow can shrink the binary. The workspace `Cargo.toml` depends on `wgpu` version `30.0` and comments that `Cargo.lock` holds 30.0.0, because 30.0.1 would force a `wasm-bindgen` bump. This check did not open the lockfile. The same file pins `glow` at 0.17.0 because wgpu 30's `wgpu-hal` does.

The official painters and platform crates are `egui-wgpu`, `egui_glow`, and `egui-winit`. `egui-wgpu` paints with [wgpu](https://github.com/gfx-rs/wgpu). `ARCHITECTURE.md` still links `grovesNL/wgpu`, which is a fork of `gfx-rs/wgpu`. `egui_glow` paints with [glow](https://github.com/grovesNL/glow). `egui-winit` turns winit events into egui input.

`emath` is the small 2D math crate. `epaint` turns shapes and text into textured triangles. `epaint_default_fonts` holds the embedded fonts so a caller can turn the default fonts off. Those font files use their own licenses, including SIL OFL, MIT, and the Ubuntu font licence. `egui_extras` adds more widgets and image loading. `egui_kittest` is the AccessKit test harness. `egui_demo_lib` and `egui_demo_app` are the public demo.

The workspace `members` list on this commit does not include `crates/eframe`, `crates/egui_plot`, or `crates/egui_web`, even though those directories exist and `eframe` is still a path dependency. `ARCHITECTURE.md` is also behind the tree. Its opening list omits crates that are in `crates/`.

AccessKit is in eframe's default features. The README says native accessibility currently covers Windows and macOS, and that the web demo has an experimental built-in screen reader under the Backend tab. The guide is `docs/accessibility.md`.

The README says the demo needs a browser with Wasm and WebGL. It also says the native demo uses `egui-wgpu`, and that Linux needs system packages such as GTK, XCB, xkbcommon, and OpenSSL. Those packages are for the demo. The README says egui itself is platform agnostic.

This vault's [RustGIS](/Technology/Tools And Utilities/Tools/RustGIS) note says the ribbon front end is the crate `rustgis-ui-egui`. That was checked on 4 November 2026, not again here.

## What the README asks you not to assume

The README says egui is still in flux. A new release can break callers. It says egui is the wrong library if you need a native-looking toolkit, or if an upgrade must not break the app. It also says people already ship real tools with it, and it names the Rerun Viewer. This check did not open that viewer.

Non-Latin text, in the FAQ on this commit, needs `Context::set_fonts` with your own `.ttf` or `.otf`. Colors, spacing, and sizes go through `Context::set_style`.

## See also

- [wgpu](/Technology/Frontend/Tools/Wgpu), the GPU library the default eframe painter uses
- [zgui](/Technology/Frontend/Tools/Zgui), a different immediate-mode library, in C++, dormant since 2019
- [RustGIS](/Technology/Tools And Utilities/Tools/RustGIS)
- [Ely GPUI](/Technology/Frontend/Tools/Ely GPUI), a Rust component library on GPUI, which is a different UI stack

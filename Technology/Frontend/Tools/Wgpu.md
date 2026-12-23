---
area: technology
domain: frontend
type: tool
title: wgpu
description: "wgpu (gfx-rs/wgpu, MIT OR Apache-2.0) is a pure-Rust graphics API shaped like the WebGPU standard. It runs on Vulkan, Metal, D3D12, and OpenGL, and on WebGPU or WebGL2 in wasm. Checked 13 November 2026. crates.io 30.0.2 and GitHub release v30.0.2 are both 12 November 2026. Trunk HEAD c92258f still sets the workspace version to 30.0.0. The wgpu crate MSRV is 1.87. Trunk's workspace rust-version is 1.95, and rust-toolchain.toml pins channel 1.96.1."
timestamp: "2026-11-13T00:00:00.000Z"
tags:
  - technology
  - frontend
  - rust
  - graphics
  - webgpu
resource: https://wgpu.rs/
---

# wgpu

[wgpu](https://wgpu.rs/) is a cross-platform graphics library in Rust. The API follows the [WebGPU standard](https://gpuweb.github.io/gpuweb/) and adds native-only extensions. It is a Rust library, not a JavaScript binding. `wgpu/src/lib.rs` on trunk says Firefox, Servo, and Deno use it as the core of their WebGPU integration. Checked 13 November 2026 from the public repo, without a clone or a build.

The default branch is `trunk`, not `main`. Trunk HEAD was `c92258fcae03572ced056fa9162370d3ebcf8143`, commit date 11 November 2026, message `Update Cargo.lock (#10889)`.

## Snapshot

|                 |                                                                                                                                                                                                           |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repo            | [gfx-rs/wgpu](https://github.com/gfx-rs/wgpu), created 13 September 2018                                                                                                                                  |
| Published crate | crates.io `wgpu` 30.0.2, created 12 November 2026, `rust_version` 1.87.0, license `MIT OR Apache-2.0`                                                                                                     |
| GitHub release  | `v30.0.2`, published 12 November 2026, not a prerelease. The tag commit is `2b38d994b38d` with message `Release v30.0.2`. That tag's workspace version is 30.0.2 and its workspace `rust-version` is 1.93 |
| Trunk manifest  | Workspace version `30.0.0`, edition 2021, workspace `rust-version` 1.95. `wgpu/Cargo.toml` overrides the crate MSRV to 1.87.0                                                                             |
| Toolchain       | `rust-toolchain.toml` on trunk pins channel 1.96.1. That pin is for people building the repo. It is not the crate MSRV                                                                                    |
| License files   | `LICENSE.MIT` and `LICENSE.APACHE`. GitHub's license API returns only `Apache-2.0`                                                                                                                        |
| Counts          | 18,529 stars, 1,647 forks. `open_issues_count` is 1,344, and that GitHub field counts pull requests too                                                                                                   |
| Docs            | Release docs at <https://docs.rs/wgpu/>. Trunk docs linked from the README at <https://wgpu.rs/doc/wgpu/>                                                                                                 |

`gh api repos/gfx-rs/wgpu/compare/v30.0.2...trunk` returned status `diverged`, with trunk 737 commits ahead of the tag and the tag 16 commits ahead of trunk. Trunk's `30.0.0` version string is the development checkout. It is not the published crate.

Update, 24 December 2026: crates.io `wgpu` is now [31.0.1](https://github.com/gfx-rs/wgpu/releases/tag/v31.0.1), published 5 December 2026. Its crate MSRV is still 1.87. 31.0.0 is a breaking release. For example, it removes the `parking_lot` feature. The rest of this note describes 30.0.2 and the trunk commit above.

## How a program uses it

`wgpu/src/lib.rs` says `Instance` is the entry point. From an instance you create an `Adapter`, a `Device`, and a `Surface`. Handles are reference counted. Cloning a handle keeps the resources it depends on alive. The same file says coordinates follow D3D and Metal, and that depth runs from 0 to 1. It also repeats the crate MSRV as 1.87.

The README splits shader translation into three paths.

- Native code uses [Naga](https://github.com/gfx-rs/wgpu/tree/trunk/naga) to translate WGSL into the shading language of Vulkan, Metal, D3D12, or OpenGL.
- Wasm without the `webgl` feature passes WGSL through to the browser's WebGPU implementation.
- Wasm with the `webgl` feature uses Naga to emit GLSL.

The README calls WebGPU and WGSL working drafts. On 24 December 2026 the W3C pages for both said Candidate Recommendation Draft. The README also says wgpu and the WGSL it accepts can lag the specification while the implementation catches up. There is no single list of those differences in the README.

On trunk, `wgpu/Cargo.toml` default features are `std`, `dx12`, `metal`, `gles`, `vulkan`, `wgsl`, and `webgpu`. `webgl` is not a default. The README's platform table treats Vulkan, Metal, D3D12, and browser WebGPU as first-class on the platforms where they exist. OpenGL is best effort. Windows wants GL 3.3+ or ANGLE. Linux and Android want GL ES 3.0+. macOS and iOS need the `angle` feature. Vulkan on macOS needs MoltenVK.

`WGPU_BACKEND`, `WGPU_ADAPTER_NAME`, and `WGPU_DX12_COMPILER` select a backend, an adapter name fragment, and a DX12 compiler for tests, examples, and `from_env()` helpers. `dxc` needs `dxcompiler.dll`. Otherwise the README says the compiler falls back to `fxc`.

## Where the crates live

The public crate is the `wgpu/` directory. Neighbors in the same workspace do the work under it.

`wgpu-hal` is the backend layer. `wgpu-core` is the native implementation used by browsers and by other language bindings. `naga` is the shader translator. `wgpu-types` holds the shared WebGPU-shaped types. `deno_webgpu` is an in-repo Deno integration. `wgpu-native` is a separate repository. The README calls it the C bindings, for C and for other languages.

Examples are under `examples/`. The README says to run them with `cargo run --bin wgpu-examples <example>`. This check did not run one. The learning links in the README are [Learn Wgpu](https://sotrh.github.io/learn-wgpu/) and [WebGPU Fundamentals](https://webgpufundamentals.org/).

## Versions and MSRV

The README's MSRV policy, on this trunk commit, is three numbers.

The `wgpu` crate stays on Rust 1.87. An MSRV bump is a breaking change. `wgpu-core`, and with it `wgpu-hal`, `naga`, `naga-types`, and `wgpu-types`, also stay on 1.87. The rest of the workspace is on 1.95. The published 30.0.2 crate metadata agrees with 1.87.0. The v30.0.2 tag's workspace `rust-version` is 1.93, which is the workspace floor on that tag, not the crate floor. Trunk has since moved the workspace floor to 1.95 and the contributor toolchain to 1.96.1.

The README says a breaking release happens about every three months. Patch releases sit between those breaks.

## What this check did not do

No clone, no `cargo` build, no CTS run, and no browser session on wgpu.rs. Bevy and egui are not named as embedders in the README pages read here. [egui](/Technology/Frontend/Tools/Egui) does depend on wgpu. That fact is in egui's own `Cargo.toml`, which pins `wgpu` 30.0 and comments that the lockfile holds 30.0.0.

## See also

- [egui](/Technology/Frontend/Tools/Egui), whose default `eframe` painter is `egui-wgpu`
- [Web And Desktop Frameworks](/Technology/Frontend/Tools/Web And Desktop Frameworks)

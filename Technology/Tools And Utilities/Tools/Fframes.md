---
area: technology
domain: tools-and-utilities
type: tool
title: fframes
description: "fframes (dmtrKovalenko/fframes) is a Rust framework that renders video from code: each frame is an SVG tree, encoded with ffmpeg, with a native preview and an agent skill. MIT, v1.5.0."
timestamp: "2026-12-26T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - video
  - rust
  - rendering
  - motion-graphics
  - agent-skill
resource: https://github.com/dmtrKovalenko/fframes
---

# fframes

[fframes](https://github.com/dmtrKovalenko/fframes) ([website](https://fframes.studio/)) is a programmatic video framework, a Rust alternative to Remotion that needs no browser to render. Repository files and the GitHub API read on 2026-12-26. Nothing was installed or run.

|          |                                                                                           |
| -------- | ----------------------------------------------------------------------------------------- |
| Version  | 1.5.0, published 2026-12-16 (crates.io)                                                   |
| Licence  | MIT. Linked codecs keep their own: the `libav-agree-gpl` feature (x264) builds GPL FFmpeg |
| Language | Rust, with a TypeScript and ReScript web editor                                           |
| Age      | Repository created 2021-11-22, last commit 2026-12-26                                     |
| Adoption | 7,829 stars, 319 forks, 52 open issues and pull requests. Mostly one author               |

## How it works

A video is a struct implementing `Video`; `render_frame` returns SVG written with the `svgr!` macro. Timelines and springs animate values, an audio map places sound. Frames are drawn on the CPU (tiny-skia) or GPU (Skia on Metal or Vulkan) and encoded by statically linked FFmpeg libraries. Lottie, shaders, 3D and captions are supported.

## Use

```sh
cargo install --locked cargo-fframes
cargo fframes new my-video
cd my-video && cargo run --release -- preview
```

For agents: `npx skills add https://fframes.studio`. The preview window lets you pause, draw on a frame and send the comment to the agent as JSON.

```rust
fn render_frame(&self, frame: Frame, ctx: &FFramesContext) -> fframes::Svgr<'_> {
    fframes::svgr!(<svg viewBox="0 0 1920 1080"><text x="100" y="440">{frame.index}</text></svg>)
}
```

## Limits

- Needs system codec libraries. The first build downloads prebuilt Skia and FFmpeg on macOS and Linux; other targets compile them, up to about 20 minutes.
- Windows links a shared FFmpeg 9.0 build and needs LLVM.
- The `--backend cpu` project template has no preview window.

## Speed claim

"Over 30x faster than Remotion" rests on one stress scene (99,000 moving circles, 4K, 300 frames, one run each) in [`render-bench/vs-remotion`](https://github.com/dmtrKovalenko/fframes/tree/main/render-bench/vs-remotion). The published table shows the GPU backend at 26.8x against Remotion with FFmpeg and 29.7x against Remotion with MediaBunny, with the GPU run on a different chip; on the same M4 Max the gaps are about 29x and 32x. The CPU backend is only about 1.6x faster than Remotion with FFmpeg. The project itself calls it an overdraw test, not a claim about all videos. Not reproduced here.

## Fit

Only if a product or demo video is needed: then it is a good fit for someone who already writes Rust. It does not help with gpui UI, since frames are SVG.

Alternatives: Remotion (React), Motion Canvas.

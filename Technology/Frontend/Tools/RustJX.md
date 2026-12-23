---
area: technology
domain: frontend
type: tool
title: RustJX
description: "RustJX (RustJX/rustjx, MIT, v0.3.2) is a Rust framework for server-rendered React: TSX pages, data loaded in Rust, deployed as one executable. About two weeks old."
timestamp: "2026-12-23T00:00:00.000Z"
tags:
  - technology
  - frontend
  - rust
  - react
  - tsx
  - ssr
  - web-framework
resource: https://github.com/RustJX/rustjx
---

# RustJX

[RustJX](https://github.com/RustJX/rustjx) ([docs](https://rustjx.com/docs)) lets you write pages and layouts in TSX, load their data in Rust, and ship the app as a single executable. The server sends HTML on the first request and React handles navigation in the browser. Checked with the README, `docs/rendering.md`, `docs/handlers.md`, `SECURITY.md` and the GitHub API on 23 December 2026. Not installed or run.

## When to use

- You want a React UI with server rendering but a Rust server instead of a Node.js one.
- Rendering uses V8 snapshot workers by default. The `boa` feature builds without V8, for apps with few HTML requests and tight idle memory.

## Start

```sh
cargo install cargo-rustjx --locked
cargo rustjx new my-app
```

The README says the CLI downloads a pinned standalone esbuild and starter React packages and verifies their checksums. The first V8 build also downloads a native archive.

## Maturity and license

- MIT. Created 6 December 2026, latest release v0.3.2 (22 December 2026), 348 stars.
- Young and pre-1.0. TypeScript API handlers are marked Experimental, and their docs say the API is not a security boundary, so run only trusted code in them.
- The README advertises a hosted RJX Cloud (early access waitlist). Not checked.

---
area: technology
domain: programming-languages
type: tool
title: Forge
description: Forge (0xtlt/forge) is a Rust code generation backend plus a `forge` CLI that wraps Cargo, compiling without LLVM and sharing compiled crates through one copy-on-write store. MIT or Apache-2.0, v0.2.4 on 2026-12-25, about six weeks old. In our own test of v0.2.3 on GPUI desktop apps, clean release builds took about half the time, while one-line edits were about the same as Cargo.
timestamp: "2026-12-26T00:00:00.000Z"
tags:
  - technology
  - programming-languages
  - rust
  - compiler
  - build-cache
  - cargo
resource: https://github.com/0xtlt/forge
---

# Forge

[Forge](https://github.com/0xtlt/forge) ([website](https://forge.prismsdk.dev/)) replaces LLVM as the code generator of `rustc` and wraps Cargo: type `forge` where you would type `cargo`. `Cargo.toml`, `Cargo.lock` and workspaces stay as they are. It is not Foundry's `forge` for Solidity, and not a Git forge. README and GitHub API read on 2026-12-26. The numbers under "Own test" come from running v0.2.3 on 2026-12-24.

|           |                                                                                                                       |
| --------- | --------------------------------------------------------------------------------------------------------------------- |
| Version   | v0.2.4, published 2026-12-25. Repository created 2026-11-14                                                           |
| License   | MIT or Apache-2.0 (GitHub shows only Apache-2.0)                                                                      |
| Adoption  | 706 stars, 56 forks, 77 open issues and pull requests on 2026-12-26                                                   |
| Toolchain | Prebuilt for stable Rust 1.101.0, 1.100.1, 1.99.1 and `nightly-2026-11-13`                                            |
| Hosts     | macOS on Apple Silicon, Linux glibc on x86-64 and arm64. Intel Mac from source. Windows x64 experimental, or use WSL2 |
| Targets   | x86-64, AArch64 and WebAssembly, including iOS, Android and static `linux-musl`                                       |

## How it works

- It lowers rustc's MIR to its own IR, optimizes it and emits machine code directly.
- Each compiled crate goes into a content-addressed store in `~/.forge/store`. Another checkout that needs the same build gets a copy-on-write clone (APFS, reflink, ReFS), or a plain copy elsewhere. An S3-compatible remote cache is optional.
- A crate it cannot compile falls back to LLVM, one crate at a time, with a `forge: warning:` line. Build scripts always use LLVM, and proc-macros do by default.
- On stable Rust it sets `RUSTC_BOOTSTRAP=1`, only for the rustc calls that load its backend.

## Install and use

```sh
curl --proto '=https' --tlsv1.2 -fsSL https://raw.githubusercontent.com/0xtlt/forge/main/install.sh | sh
forge doctor                   # check the installation
forge build --release          # cargo build with the Forge backend and the store
forge test --fast              # each test in its own process, in parallel
forge watch                    # check again when a source file changes
forge build --llvm             # compile everything with LLVM instead
forge store gc                 # prune old store entries
```

The script checks the SHA-256 of the archive. `forge setup` also checks the release signature. With Foundry installed, use the `rforge` alias or install with `--bin-name rforge`.

The same binary also has `docker`, `size`, `timings`, `audit`, `unused`, `outdated`, `dist` and `cross`, which cover the ground of cargo-chef, cargo-bloat, cargo-audit, cargo-machete, cargo-outdated and cargo-dist.

## What the project claims

Measured by the author on an Apple M4 Pro, not reproduced here: binaries 20% to 52% smaller and 21% to 28% faster than LLVM 23.1.5 on the headline benchmarks, a second git worktree built in 0.17 s against 7.11 s with Cargo, and warm one-line edits 2.2 times faster. The broader set in the same README is closer: 13 single-file programs ran at 0.955 times LLVM's time.

## Own test

Forge 0.2.3 with rustc 1.100.1 on three GPUI desktop apps, Apple Silicon with 8 cores and 16 GB. Medians of two or three runs on a machine that was busy with other work, so treat them as rough.

| Build                                      | Cargo           | Forge        |
| ------------------------------------------ | --------------- | ------------ |
| Clean release, empty store                 | 243 to 294 s    | 126 to 136 s |
| Clean debug, empty store                   | 85 to 95 s      | 80 to 87 s   |
| Clean release, store filled by another app | 209 s (sccache) | 56 s         |
| One-line edit, debug                       | 2.1 to 3.0 s    | 2.6 to 2.7 s |
| One-line edit, release                     | 6.8 to 8.8 s    | 7.1 to 7.7 s |
| Release binary                             | 39 to 43 MB     | 25 to 28 MB  |

- Unit tests and scripted window tests of the three apps passed in debug and release. No fallback to LLVM was seen outside build scripts.
- Start-up time was about the same as with Cargo.
- Not tested: runtime speed, debugger and backtraces, `FORGE_TURBO`, Linux and Windows.

## When to use it

- Good fit: clean release builds, several checkouts or apps that share dependencies, CI with a shared store.
- Little gain: the edit and run loop of one app.
- Keep plain Cargo for binaries you ship until the project is older, and keep a separate target folder so that both can be used.

Risks: the project is very young, with frequent releases. A new Rust version works only after Forge ships a matching plugin. The install script is piped into a shell, so read it first or install a pinned release.

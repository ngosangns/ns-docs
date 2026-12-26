---
area: technology
domain: programming-languages
type: tool
title: Blood
description: "Blood (anomalyco/blood) is Anomaly's pre-alpha systems language that compiles to native code and WebAssembly, with ownership checking, built-in property tests and a verify library. MIT, v0.0.23, two weeks old."
timestamp: "2026-12-26T00:00:00.000Z"
tags:
  - technology
  - programming-languages
  - language
  - compiler
  - webassembly
  - property-testing
  - model-checking
resource: https://github.com/anomalyco/blood
---

# Blood

[Blood](https://github.com/anomalyco/blood) ([website](https://blood-lang.org)) is a new systems programming language from Anomaly, with its own self-hosting compiler and libraries in one repository. Repository files and the GitHub API read on 2026-12-26. Nothing was installed or run.

|          |                                                                                                          |
| -------- | -------------------------------------------------------------------------------------------------------- |
| Version  | v0.0.23, published 2026-12-25. Public repository created 2026-12-12, default branch `dev`                |
| Licence  | MIT, with third-party notices                                                                            |
| Language | Written in Blood; GitHub does not know it, so it shows C and other languages                             |
| Adoption | 12,525 stars, 463 forks, 2,598 open issues and pull requests. No outside pull requests are accepted      |
| Hosts    | macOS 15+ on Apple Silicon, Linux x86-64 and arm64 (glibc 2.27+, Clang 16+). Windows x86-64 experimental |

## What it aims to solve

Fast feedback and testable code in a compiled language, mainly for work done by coding agents:

- `blood check` reuses earlier results and `blood test` skips tests whose results cannot have changed.
- Functions declare the services they need (`needs { std.sys.Fs }`), and tests swap them with `provide`. The compiler resolves the calls at compile time.
- Ownership is checked at compile time, with no garbage collector and no lifetime parameters.
- Tests can take a seed and random input, shrink failures and replay them. [`pkg/verify`](https://github.com/anomalyco/blood/tree/dev/pkg/verify) adds exhaustive state exploration, liveness under fairness, linearizability and conformance against a real implementation.
- Structured concurrency, `@derive` code generation, and first-party packages for GPU-drawn UI, terminals, SQL, HTTP, gRPC and more.

## Use

```sh
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh && sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
blood new hello && cd hello
blood test
blood run
```

```rust
test "all rows fit on the pages" (seed: u64, mut random: std.Tape) {
    let rows = random.pick(1000)
    assert page_count(rows) * 25 >= rows
}
```

The installer checks SHA-256 sums before extracting.

## Limits and maturity

- Early pre-alpha, no backward compatibility before 1.0.
- The security policy says the ownership checker **still accepts some unsafe programs**.
- Cryptography and TLS are unaudited; terminate TLS in front of a Blood server.
- `requires` and `ensures` are run-time checks, not proofs. A `verify` result marked `Bounded` or `Sampled` is not a proof either.
- WebAssembly targets exist, but the repository has no Cloudflare Workers binding or guide.
- Claims not reproduced here: a one-line change in its 3.6 million lines checks in about 0.2 s; benchmark WebAssembly is 25% to 27% smaller than Rust after gzip (six workloads, Blood 0.0.18).

## Blood Native

[Blood Native](/Technology/Programming%20Languages/Tools/Blood%20Native.md) is a separate project by another author that uses this language to write phone apps. It is not part of Blood and not affiliated with Anomaly.

## Fit

Worth watching, not for production work yet. It overlaps with Rust, and its `ui` library is its own, not gpui. The `verify` package is worth reading as a design for property tests and model checking in one API.

Alternatives: Rust, Zig, Go.

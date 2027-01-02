---
area: technology
domain: testing
type: tool
title: Kitesurf
description: "Kitesurf (cloudflare/kitesurf, Apache-2.0) is an experimental browser engine that runs on Cloudflare Workers: it parses HTML, runs page JavaScript and renders screenshots without Chrome, and speaks the Chrome DevTools Protocol to clients such as Puppeteer and Playwright."
timestamp: "2027-01-02T00:00:00.000Z"
tags:
  - technology
  - testing
  - browser
  - cloudflare
resource: https://github.com/cloudflare/kitesurf
---

# Kitesurf

[Kitesurf](https://github.com/cloudflare/kitesurf) is an experimental browser engine from Cloudflare. It parses HTML, applies CSS, runs page JavaScript and renders screenshots without Chrome or a browser container. It speaks the [Chrome DevTools Protocol (CDP)](https://chromedevtools.github.io/devtools-protocol/), so CDP clients such as Puppeteer and Playwright can connect to it.

Read on 02/01/2027: the README, `AGENTS.md`, `package.json`, `Cargo.toml`, `packages/engine/wrangler.jsonc` and the GitHub metadata (Apache-2.0 license, TypeScript as the main language, created 30/09/2026, about 3,400 stars, last push 01/01/2027, no GitHub release). The Rust and TypeScript engine source was not read. Not installed, built, run or tested. The project site is [kitesurf.dev](https://kitesurf.dev/), not checked.

## What it needs

- Running on Cloudflare requires a Workers Paid plan, because each page runs in a Dynamic Worker.
- Local development needs Bazelisk (installed as `bazel`), Node.js 22 or newer, and pnpm 9.15.4. Bazel downloads the pinned Rust toolchains and other build tools itself.
- The Docker image `ghcr.io/cloudflare/kitesurf` starts the engine without a Cloudflare account. The README puts it at about 350 MiB at idle and about 550 MiB after it runs pages.

## How it works

- Parsing, layout and painting come from Blitz, CSS from Stylo, and page JavaScript runs in Boa inside WebAssembly.
- Each CDP WebSocket session runs in one engine Worker, and each page runs its scripts in its own sub-isolate.
- `pnpm run dev` builds the WebAssembly and bundles with Bazel, then starts `wrangler dev` on `127.0.0.1:8787`.

## Deploying

- `pnpm run deploy` uploads it to your Cloudflare account. The engine has no authentication of its own and the `workers.dev` URL is public by default, so the README says to put Cloudflare Access or another authentication layer in front of it.
- Each `Page.navigate` loads a fresh page worker and stops the previous one. A browser session lasts as long as its CDP WebSocket, and nothing persists across connections.
- Code evaluation (`Runtime.evaluate`, `eval`, `new Function`) runs on Boa on Cloudflare. The Docker image defaults to native V8 evaluation, so a test can pass there and fail on Cloudflare.

## Limits

- The project calls itself a proof of concept. Many parts are incomplete, so the code should be read before assuming standards compliance.
- The README warns not to open untrusted sites with a local Kitesurf: locally it runs page JavaScript in `workerd`, which is not a hardened sandbox.
- Not checked: the cost of a Workers Paid plan, the build time on a fresh machine, and the project's own test results.

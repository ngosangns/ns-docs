---
area: technology
domain: frontend
type: resource
title: Web And Desktop Frameworks
description: A curated list of newer frameworks, toolchains and scaffolding tools for web (frontend and backend) and desktop apps.
timestamp: "2026-09-24T00:00:00.000Z"
tags:
  - technology
  - frameworks
  - frontend
  - desktop
resource: https://github.com/voidzero-dev/vite-plus
---

# Web And Desktop Frameworks

Framework choices now reach past the browser into desktop and terminal apps. This list collects newer entry points, from vite-plus as a unified toolchain and vinext rebuilding the Next.js API on Vite to electrobun and MyGo for desktop binaries. Each entry links the repository and notes the stack, license or release date where the source states it, so a reader can judge fit before cloning.

- https://github.com/voidzero-dev/vite-plus — Unified toolchain and entry point for web development; manages runtime, package manager, and brings Vite, Vitest, Rolldown, tsdown, Oxlint, and Oxfmt together with a built-in task runner.
- https://github.com/cloudflare/vinext — Reimplements the Next.js API surface on Vite; deployable to Cloudflare Workers and other platforms.
- https://github.com/blackboardsh/electrobun — Cross-platform desktop app framework using TypeScript, Bun, and Zig with tiny ~12MB bundles.
- https://github.com/egoist/mygo — MyGo: desktop apps in pure Go (no cgo), each window either a system webview page with a TypeScript client generated from Go, or native UI drawn on the GPU; MIT, v0.6.2 (2026-10-21), Go 1.27+. See [MyGo](/Technology/Frontend/Tools/MyGo).
- https://github.com/AkkalDhami/servercn — Backend component registry for Node.js & TypeScript; Shadcn-style CLI for scaffolding production-ready backend code.
- https://github.com/carbon-design-system/carbon — IBM's open-source design system with React, Web Components, styles, icons, and themes.
- https://github.com/Curbob/LobsterBoard — Self-hosted drag-and-drop dashboard builder with 60+ widgets, template gallery, and zero cloud dependencies.
- https://github.com/lochie/web-haptics — Haptic feedback library for the mobile web; supports React, Vue, and Svelte.
- https://github.com/0xGF/boneyard — Boneyard (`boneyard-js`): auto-generates pixel-perfect skeleton loading screens from your real UI, with no hand-measured placeholders. On the web, a headless-browser CLI (with watch mode or a Vite plugin) visits the app, finds each `<Skeleton>` wrapper, and snapshots its layout at breakpoints (375/768/1280px by default). In React Native the component auto-scans in dev by walking the fiber tree via UIManager. Both output a shared `.bones.json` format. Supports React, Preact, Vue, Svelte 5, Angular, and React Native; pulse/shimmer/solid animations, stagger/transitions, `darkColor` for dark mode, and `fixture` data for build-time extraction. MIT; demo at https://boneyard.vercel.app/
- https://github.com/macaly/almostnode — Lightweight browser-native Node.js runtime; install npm packages and run Vite/Next.js dev servers entirely in the browser.
- https://github.com/Avaiga/taipy — Python framework for turning data and AI algorithms into production-ready web applications without leaving Python.
- https://github.com/typv/nest-turbo-starter — NestJS monorepo starter kit for building scalable microservices with Turborepo and pnpm.
- https://github.com/facebook/astryx — Open-source, fully customizable, agent-ready React design system from Meta; 150+ TypeScript components, theme-as-CSS-variables system, 7 ready-made themes, and a CLI so people and AI assistants build the same way from the same reference.
- https://21st.dev/ — Community registry of 12,000+ production-ready React/Tailwind CSS components, templates, and themes built by design engineers; live preview, one-command install that copies code into your repo (no dependency lock-in), aimed at both developers and AI coding agents.
- https://github.com/vercel-labs/native — Vercel Labs experiment: toolkit for building native desktop apps with a declarative `.native` markup and TypeScript compiled to native code (Zig engine); renders every pixel directly to real OS windows with no browser/WebView/JS runtime in the binary.
- https://github.com/TheOrcDev/shadscan — Deterministic UI audits for shadcn/ui apps, runnable from the terminal, CI, or an AI agent.
- https://flutterinit.com/ — CLI (`npx create-flutterinit`) to scaffold a full Flutter app: choice of state management (Riverpod/Bloc), routing (GoRouter), architecture (Clean/MVVM/MVC), and integrations (Supabase, Firebase, Dio); also emits AGENTS.md/DESIGN.md/.cursorrules for AI-assisted coding. Open source.
- https://nativephp.com/ — Build native desktop (macOS/Windows/Linux via Electron) and mobile (iOS/Android via Swift/Kotlin shells) apps from a Laravel/PHP codebase; bundles PHP with the app and exposes native APIs (menus, notifications, filesystem, SQLite) to Blade/Vue/React front-ends.
- https://github.com/NativePHP/jump — Companion iOS/Android app for NativePHP mobile development. Scan a QR code to stream and hot-reload your Laravel (PHP 8.4+/Laravel 13.x) app straight onto a physical phone over LAN (mDNS discovery), no Xcode/Android Studio build step required. It renders native UI via SwiftUI/Jetpack Compose and exposes device APIs (camera, biometrics, push, geolocation, scanner, media player) from Blade/native-ui components. New/niche (MIT, ~8 stars as of Sept 2026).
- https://namethatui.com/ — Visual dictionary for naming UI elements; describe a component in plain language ("the dots under the slideshow") and get its official name, API/class references, and ready-to-use coding prompts. Covers 80+ macOS (AppKit/SwiftUI) and 50+ web elements with cross-platform translation tables, plus a companion "Name That Vibe" section for design tokens/aesthetics. Useful for bridging design/dev vocabulary and writing more precise AI coding prompts.
- https://github.com/longbridge/gpui-kit — Rust component library for GPUI (Zed's GPU-accelerated Rust UI framework); 75+ components across three layers (`gpui-component` for styled controls, `gpui-base` for unstyled behavior/infra, `gpui-shell` for a JS runtime). Rendering is GPU-accelerated and targets 120 FPS, with virtual-scrolling data tables, a built-in code editor (Tree-sitter, LSP diagnostics, 200K+ lines), AccessKit accessibility, WASM target, and headless UI testing. Powers Longbridge Pro in production. macOS/Windows/Linux.
- https://github.com/zed-industries/awesome-gpui — Curated list of ~150 projects built with or for GPUI (Zed's Rust UI framework, gpui.rs). It is grouped into dev tools (editors, DB clients, API testers, terminal emulators, AI coding agent UIs), productivity apps, media apps, system utilities, and libraries. Entries are tagged by activity (active/quiet/dormant/archived) and star count — a good discovery point for GPUI-based desktop apps and component libraries.
- https://elygpui.com/ — Ely, an MIT component library for GPUI (about 1,279 components in 44 chapters, live WebAssembly gallery); weeks old, single author, git-only from a self-hosted forge, pinned to `gpui-pre =0.3.8`, macOS-tested only. See [Ely GPUI](/Technology/Frontend/Tools/Ely GPUI).
- https://www.egui.rs/ is egui, Emil Ernerfeldt's immediate-mode GUI for Rust (emilk/egui, MIT OR Apache-2.0, crates.io 0.37.0). eframe's default painter is wgpu. See [egui](/Technology/Frontend/Tools/Egui).
- https://wgpu.rs/ is wgpu, a pure-Rust graphics API shaped like WebGPU (gfx-rs/wgpu, MIT OR Apache-2.0). crates.io 30.0.2 was published 12 November 2026. See [wgpu](/Technology/Frontend/Tools/Wgpu).
- https://github.com/zxvnme/zgui is zgui, a C++17 immediate-mode GUI whose default branch last moved in September 2019. The Zig Dear ImGui package with the same name is zig-gamedev/zgui. See [zgui](/Technology/Frontend/Tools/Zgui).

- https://github.com/longbridge/nsh — NSH (Native Shell): Rust engine that renders TSX or Rust UI with each platform's own native views (UIKit, Android views, AppKit, Win32/Direct2D, GTK 4, GPUI, HTML). It targets AI-generated screens and signed, sandboxed TSX plugins delivered to host apps. Apache-2.0, v0.1.1 (2026-10-18), weeks old. See [NSH](/Technology/Frontend/Tools/NSH).
- https://github.com/organui/organui — OrganUI: shadcn-compatible registry of editable React components for healthcare and life sciences (42 three.js organ models, molecule viewer, ECG trace, dermatome map, CT/MRI slice viewer); MIT, v0.4.0 (2026-10-21), Base UI styles only. See [OrganUI](/Technology/Frontend/Tools/OrganUI).
- https://github.com/gr8rstudio/gr8r-studio — Gr8r Studio: project-management UI in Vite and plain ES modules with no framework; front-end-only demo with mock login, no license file. See [Gr8r Studio](/Technology/Frontend/Tools/Gr8r Studio).
- https://github.com/slide-ng/slide.ng — slide.ng: Slidev port for Angular; one `slides.md` compiled into one standalone Angular component per slide, with Angular templates inside, presenter view, PDF/PNG/PPTX (pictures) export, offline builds and an MCP server. MIT, `@slide-ng/core` 1.0.0 (2026-10-18), days old, single main author. See [slide.ng](/Technology/Frontend/Tools/Slide Ng).
- https://github.com/vue-terminal/vue-termui — Vue TermUI: Vue 3 terminal UI on OpenTUI's native Zig renderer (real flexbox, patched updates, `Box`/`Text`/forms, Vite dev with HMR in the terminal); MIT, posva, npm `vue-termui` 0.3.0; runtime needs Node ≥ 26.3 with `--experimental-ffi` or Bun. Rewrite from the pre-2026 Yoga stack in `old/`. See [Vue TermUI](/Technology/Frontend/Tools/Vue TermUI).

> **See also:** [React Next](/Technology/Frontend/Tools/React Next) · [Vue And Nuxt](/Technology/Frontend/Tools/Vue And Nuxt) · [CSS Tools](/Technology/Frontend/Tools/CSS Tools)

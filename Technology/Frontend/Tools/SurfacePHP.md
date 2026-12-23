---
area: technology
domain: frontend
type: tool
title: SurfacePHP
description: "SurfacePHP (SurfacePHP/surface, MIT, v0.6.0) is a PHP SDK for desktop and mobile apps, with native screens through the NSH renderer or packaged web apps. Preview stage."
timestamp: "2026-12-23T00:00:00.000Z"
tags:
  - technology
  - frontend
  - php
  - native-ui
  - desktop
  - mobile
  - laravel
resource: https://github.com/SurfacePHP/surface
---

# SurfacePHP

[SurfacePHP](https://github.com/SurfacePHP/surface) ([surfacephp.com](https://surfacephp.com)) builds desktop and mobile apps in plain PHP or with a PHP framework. You can build native screens, package a web app (system WebView with an embedded PHP backend), or combine both. Native rendering uses [NSH](/Technology/Frontend/Tools/NSH). Checked with the README, roadmap, v0.6.0 release notes and the GitHub API on 23 December 2026. Not installed or run.

## When to use

- A PHP team wants a desktop or mobile app without switching language.
- Targets in the roadmap: Linux x64, Windows x64, macOS ARM64, Android, and iOS.

## Parts

- CLI `surface` (PHP 8.4.1+), installed with `composer global require surfacephp/surface` or an install script.
- Surface Studio, a local dashboard at `http://127.0.0.1:8731/` for creating, running and building projects.
- Surface Go, an Android app for live preview.
- Optional plugins added with Composer (the README badge says 34).

## Maturity and license

- MIT for the SDK. The repository also has `NSH-LICENSE` (Apache-2.0, Longbridge) for the renderer.
- Created 7 December 2026, latest release v0.6.0 (20 December 2026), 128 stars. The top contributor list shows one person.
- Preview. The roadmap says native API coverage is incomplete, physical iOS devices are not validated, and the release notes call physical iOS signing experimental.
- The `curl -fsSL https://surfacephp.com/install | bash` path runs a remote script. Read it first, or use Composer.

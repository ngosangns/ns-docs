---
area: technology
domain: backend
type: tool
title: Halogen
description: "Halogen (halogenhq.dev, halogenhq/halogen, MIT) is an open-source admin panel framework for Laravel Rust and Laravel Go. Resources bind to models and policies, and an embedded React renderer draws the panel through Inertia. Official plugins are listed on the author page."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - backend
  - laravel
  - rust
  - go
  - admin-panel
resource: https://halogenhq.dev/plugins/authors/halogenhq
---

# Halogen

The saved URL is the author page of `@halogenhq` in the Halogen plugin directory. Checked on 22 December 2026 with that page, the halogenhq.dev home page, the GitHub API and the repository README. This check did not install Halogen or run the demo.

## Facts

| Item        | Observed                                                                                                                                                                                |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Author page | https://halogenhq.dev/plugins/authors/halogenhq: "Open-source admin panels for Laravel. Maintains Halogen and its official plugins." Listing since December 2026. 8 listings.           |
| Source      | [halogenhq/halogen](https://github.com/halogenhq/halogen), Rust, MIT, 114 stars, latest release v0.5.1 (22 December 2026)                                                               |
| Targets     | Laravel Rust and Laravel Go. The README says Laravel PHP is next on the roadmap. These are not the PHP Laravel framework.                                                               |
| Install     | Rust: `cargo add halogen halogen-react`, then `laravel halogen:install`. Go: `go get halogenhq.dev/halogen@v0.5.0`. The npm package `@halogenhq/react` is also referenced.              |
| Model       | A resource binds a model and a policy. Typed code defines form fields and table columns. The panel sends the schema and authorized data through Inertia to the embedded React renderer. |
| Features    | Record actions, dashboards, notifications, imports, exports, tenant panels and plugins. The panel can be served without a frontend build. A demo is at demo.halogenhq.dev.              |
| Plugins     | All 8 official listings are free: Backup, Health, Media Library, Operations, Permissions, Settings, Tags and Translatable. Several wrap Spatie packages (media library, roles, tags).   |

## Notes

- The home page quotes a Laravel Daily video and a Laravel News mention. This check did not review them.
- The project is new: the author listing dates from December 2026 and the plugins show 0 stars.

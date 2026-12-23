---
area: technology
domain: frontend
type: tool
title: SmoothEditor
description: "SmoothEditor (hnanh90/smooth-editor, Apache-2.0, v0.1.0) is a block-based rich text editor on Tiptap with first-class Blazor support, plus web component and React packages."
timestamp: "2026-12-23T00:00:00.000Z"
tags:
  - technology
  - frontend
  - javascript
  - blazor
  - dotnet
  - react
  - rich-text-editor
  - tiptap
resource: https://github.com/hnanh90/smooth-editor
---

# SmoothEditor

[SmoothEditor](https://github.com/hnanh90/smooth-editor) is a block-based rich text editor built on [Tiptap](https://tiptap.dev). It writes clean HTML with `se-*` classes or inline styles. Blocks: badge, callout, steps, image grid, slider, image with text, and table. Checked with the README and the GitHub API on 23 December 2026. Not installed or run. For another editor note, see [Text Editor React](/Technology/Frontend/Tools/Text Editor React).

## When to use

- A Blazor Server or Blazor Web App (.NET 10, interactive server rendering) needs a content editor without an npm build.
- Blazor WebAssembly is not supported by the package.

## Packages

| Package                              | Use                                                                                |
| ------------------------------------ | ---------------------------------------------------------------------------------- |
| `SmoothEditor` (NuGet)               | Blazor components and a C# sanitizer allow-list                                    |
| `@hnanh90/smooth-editor` (npm)       | Framework-free core and `<smooth-editor>` web component (also for Vue and Angular) |
| `@hnanh90/smooth-editor-react` (npm) | React component                                                                    |

## Security

Sanitize the HTML on the server when you save it. `<SmoothContent>` does not sanitize. The package provides the allow-list, not a replacement for that step.

## Maturity and license

- Apache-2.0. Bundled Tiptap and ProseMirror are MIT (see `THIRD-PARTY-NOTICES.md`).
- Created 7 December 2026, release v0.1.0 (13 December 2026), 16 stars, one contributor.
- While the version is 0.x, a minor release may break the public API.

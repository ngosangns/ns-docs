---
area: technology
domain: frontend
type: tool
title: SVG And CSS Spinner Collections
description: "Three saved GitHub repositories of drop-in loading indicators: svg-spinners (24 dp SVG, CSS and SMIL), SVG-Loaders (pure SVG) and SpinKit (CSS animations), all MIT."
timestamp: "2026-12-22T00:00:00.000Z"
tags:
  - technology
  - frontend
  - svg
  - css
  - loading
resource: https://github.com/tobiasahlin/SpinKit
---

# SVG And CSS Spinner Collections

Saved GitHub references for loading indicators you copy or link, with no framework needed. Checked with the GitHub API and each README on 22 December 2026. For a comparison of these with ldrs, loaders.css, css-loaders and the React libraries, including accessibility and Solid, see [Loaders Spinners And Skeletons](/Technology/Frontend/Tools/Loaders Spinners And Skeletons).

| Repo                                                                  | Language | License | Stars  | Last push  | Description                                                     |
| --------------------------------------------------------------------- | -------- | ------- | ------ | ---------- | --------------------------------------------------------------- |
| [tobiasahlin/SpinKit](https://github.com/tobiasahlin/SpinKit)         | CSS      | MIT     | 19,304 | 1 Aug 2020 | Simple loading spinners animated with CSS.                      |
| [n3r4zzurr0/svg-spinners](https://github.com/n3r4zzurr0/svg-spinners) | SVG      | MIT     | 7,044  | 5 May 2023 | Collection of 24 x 24 dp SVG spinners in CSS and SMIL variants. |
| [SamHerbert/SVG-Loaders](https://github.com/SamHerbert/SVG-Loaders)   | HTML     | MIT     | 7,033  | 2 Jan 2025 | Loading icons and small animations built with pure SVG.         |

## SpinKit

- Uses only `transform` and `opacity` animations. Spinners have no shared classes or animations, so you can copy a single one.
- Defaults are 40px and `#333`. Override the CSS variables `--sk-size` and `--sk-color`. The `sk-center` class centers a spinner. Remove the variables if you need older browsers.
- Install: `npm install spinkit` or `bower install spinkit`, or copy CSS and HTML from `spinkit.css` or `examples.html`. Demo: http://tobiasahlin.com/spinkit/.

## svg-spinners

- Each spinner sits in a 24 x 24 dp view box with a 22 dp live area. The preview lists file sizes for the CSS and SMIL versions.
- README caveats: SMIL animations do not start until the page has loaded, while CSS animations start during load. In WebKit browsers, SVGs referenced through an `img` tag behave oddly at zoom levels other than 100%.
- A React port by dephraiim is linked in the README. Author: Utkarsh Verma.

## SVG-Loaders

- Use as `<img src="svg-loaders/puff.svg" />`. Change color through the `fill` attribute in the SVG file. Preview: http://samherbert.net/svg-loaders.
- The icons use SMIL. The README notes that Chrome suspended its plan to deprecate SMIL, and tells you to check caniuse and add a fallback for browsers without animated SVG.

---
area: technology
domain: frontend
type: tool
title: Loaders Spinners And Skeletons
description: "Eight loading-indicator libraries compared (SpinKit, loaders.css, css-loaders, svg-spinners, SVG-Loaders, ldrs, react-spinners, react-loading-skeleton): format, install, licence, maintenance, size, reduced motion, and which work in Solid."
timestamp: "2026-12-24T00:00:00.000Z"
tags:
  - technology
  - frontend
  - css
  - svg
  - react
  - solidjs
  - accessibility
  - loading
resource: https://github.com/GriffinJohnston/ldrs
---

# Loaders Spinners And Skeletons

Eight saved libraries for loading states. Checked on 24 December 2026 from each repo's source, the GitHub API and the npm registry. Nothing was run in a browser.

## Which one to pick

- **Solid or plain HTML, one spinner:** copy one SVG from svg-spinners, or one spinner's CSS from SpinKit. No runtime dependency.
- **Solid, many styles with size, color and speed settings:** ldrs (web components).
- **React app:** react-spinners for spinners, react-loading-skeleton for skeletons.
- **Skeleton screens in Solid:** none of the eight does it without React. Write a small CSS shimmer and switch it off for reduced motion.
- **loaders.css, css-loaders, SVG-Loaders:** use when you want one of their particular animations. They are old or barely change.

## Comparison

| Library                                                                   | Form                                  | Without React (Solid) | Install                              | Licence                                              | Stars  |
| ------------------------------------------------------------------------- | ------------------------------------- | --------------------- | ------------------------------------ | ---------------------------------------------------- | ------ |
| [SpinKit](https://github.com/tobiasahlin/SpinKit)                         | 12 CSS spinners                       | Yes                   | `npm install spinkit`, or copy       | MIT                                                  | 19,312 |
| [loaders.css](https://github.com/ConnorAtherton/loaders.css)              | CSS (31 animation files)              | Yes                   | `npm i loaders.css`, or bower        | MIT (README and `package.json`; GitHub detects none) | 10,219 |
| [css-loaders](https://github.com/lukehaas/css-loaders)                    | 8 single-element CSS spinners         | Yes                   | Copy CSS (not found on npm)          | MIT                                                  | 7,052  |
| [svg-spinners](https://github.com/n3r4zzurr0/svg-spinners)                | 46 SVGs, each in CSS and SMIL         | Yes                   | Copy the SVG                         | MIT                                                  | 7,053  |
| [SVG-Loaders](https://github.com/SamHerbert/SVG-Loaders)                  | 12 SMIL SVGs                          | Yes                   | Copy, or `bower install svg-loaders` | MIT                                                  | 7,040  |
| [ldrs](https://github.com/GriffinJohnston/ldrs)                           | 44 web components, plus React exports | Yes                   | `npm install ldrs`                   | MIT                                                  | 2,251  |
| [react-spinners](https://github.com/davidhu2000/react-spinners)           | React components                      | No                    | `npm install react-spinners`         | MIT                                                  | 3,365  |
| [react-loading-skeleton](https://github.com/dvtng/react-loading-skeleton) | React skeleton component              | No                    | `npm install react-loading-skeleton` | MIT                                                  | 4,224  |

The npm package named `svg-spinners` points to a different repository (`rayliwell/svg-spinners`), so do not install it expecting this collection.

## Maintenance and size

Sizes are of single files as shipped, not of a bundled app.

| Library                | Last activity                                      | State               | Size                                                   |
| ---------------------- | -------------------------------------------------- | ------------------- | ------------------------------------------------------ |
| react-spinners         | 0.18.0 on 21 December 2026, commits on 22 December | Active              | `ClipLoader.js` about 0.9 kB gzip, plus shared helpers |
| ldrs                   | 1.1.9 on 22 October 2025                           | Quiet for 14 months | Ring element and base class about 1.6 kB gzip          |
| react-loading-skeleton | 3.5.0 and last commit in September 2024            | Stable, quiet       | JS about 1.6 kB and CSS 0.5 kB gzip                    |
| css-loaders            | Last commit February 2025 (README)                 | Rarely changes      | 1 to 6 kB raw CSS per spinner                          |
| SVG-Loaders            | Last commit January 2025                           | Rarely changes      | 0.7 to 2.8 kB raw per SVG                              |
| svg-spinners           | Last commit March 2023                             | Dormant             | 0.3 to 2.5 kB raw per SVG                              |
| loaders.css            | Last commit June 2018; npm 0.1.2 from January 2016 | Dormant             | `loaders.min.css` 4 kB gzip                            |
| SpinKit                | 2.0.1 in October 2019, last commit February 2020   | Dormant             | `spinkit.min.css` 1.6 kB gzip for all 12               |

None of the eight is archived. For copied CSS or SVG, dormancy matters little.

## Accessibility

| Library                                         | Reduced motion                                             | Screen readers                                                                  |
| ----------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------- |
| react-loading-skeleton                          | Built in: the shimmer stops under `prefers-reduced-motion` | Sets `aria-live="polite"` and `aria-busy`                                       |
| react-spinners                                  | None in the components                                     | None by default; passes `aria-*` and other HTML props through                   |
| ldrs                                            | None found in the source                                   | None found in the elements; the README wraps one in `aria-live` and `aria-busy` |
| css-loaders                                     | None found                                                 | Each `div` holds "Loading..." text, moved off screen with `text-indent`         |
| SpinKit, loaders.css, svg-spinners, SVG-Loaders | None found                                                 | None found                                                                      |

For every library except react-loading-skeleton, handle reduced motion yourself: show static text or a still icon, or slow the animation. CSS on the page cannot reach an animation inside an SVG loaded with `img`, so swap the file or inline the SVG. Announce the state with a container that stays in the DOM, for example `role="status"` with visually hidden "Loading" text, and mark the spinner `aria-hidden="true"`.

## Notes per library

- **SpinKit:** animates only `transform` and `opacity`. Spinners share no classes, so one can be copied alone. Set `--sk-size` (40px) and `--sk-color` (`#333`).
- **loaders.css:** add a class such as `ball-pulse` and the right number of child `div`s. An optional jQuery helper adds them. Resize with `transform: scale()`.
- **css-loaders:** one `div` per spinner, sized in `em`, so `font-size` scales it. The files use white, so change the color on a light background.
- **svg-spinners:** 24 x 24 view box. SMIL versions start only after the page has loaded. The README reports odd behaviour in WebKit for `img` references at zoom levels other than 100%; inline SVG is fine.
- **SVG-Loaders:** `<img src="puff.svg">`, color through the `fill` attribute in the file. Animation is SMIL.
- **ldrs:** `import { ring } from 'ldrs'; ring.register()`, or `import 'ldrs/ring'`. Attributes include `size`, `color`, `speed` and, per loader, `stroke` and `bg-opacity`. Client only, so keep it out of server rendering.
- **react-spinners:** props `loading`, `color`, `size`, `speedMultiplier`, `cssOverride`. The published 0.18.0 accepts React 16.0 to 19; the unreleased `main` branch raises the minimum to 16.14.
- **react-loading-skeleton:** import `react-loading-skeleton/dist/skeleton.css`. Put `<Skeleton />` where the content goes so it takes that element's font size. `SkeletonTheme` sets colors.

### ldrs in Solid

In Solid 1.x, a hyphenated prop on a custom element is set as a camel-case property. So write `attr:bg-opacity` and `attr:stroke-length`, or those settings are ignored. This comes from reading Solid 1.9.20 and ldrs source, not from a run.

```tsx
import "ldrs/ring"
;<l-ring size="24" color="currentColor" attr:bg-opacity="0.2" />
```

ldrs declares its element types for the global `JSX` namespace, so a TypeScript Solid project needs its own `declare module "solid-js"` entry.

## Related

- [SVG And CSS Spinner Collections](/Technology/Frontend/Tools/SVG And CSS Spinner Collections): longer notes on SpinKit, svg-spinners and SVG-Loaders.

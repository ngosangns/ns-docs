---
area: technology
domain: programming-languages
type: tool
title: Blood Native
description: "Blood Native (erkamyaman/blood-native) is an independent library for writing iOS and Android apps in the Blood language, drawn with React Native's Fabric renderer through Expo. MIT, 0.2.1, early alpha, not tried on a real phone by its own table."
timestamp: "2026-12-26T00:00:00.000Z"
tags:
  - technology
  - programming-languages
  - mobile
  - expo
  - react-native
  - ios
  - android
resource: https://github.com/erkamyaman/blood-native
---

# Blood Native

[Blood Native](https://github.com/erkamyaman/blood-native) lets you write a whole phone app, screens, logic, motion and tests, in [Blood](/Technology/Programming%20Languages/Tools/Blood.md). Repository files and the GitHub API read on 2026-12-26. Nothing was installed or run.

|          |                                                                                               |
| -------- | --------------------------------------------------------------------------------------------- |
| Version  | 0.2.1, published 2026-12-25 (npm `blood-native`). Repository created 2026-12-24               |
| Licence  | MIT                                                                                           |
| Language | TypeScript host, Blood library                                                                |
| Adoption | 315 stars, 37 forks, a handful of contributors with one main author. Last commit 2026-12-25   |
| Needs    | Node 22.13+, Blood 0.0.23, a clang that writes WebAssembly. Xcode for iOS builds. Expo SDK 58 |

## Relation to Blood

It depends on the Blood compiler, pinned to 0.0.23 and downloaded when missing. It is by Erkam Yaman, **not by Anomaly**, and says it is not affiliated with Anomaly, Expo or Meta. The Blood repository does not mention it.

## How it works

`State`, `Msg`, `on` and `draw` are Blood. Blood diffs the view tree and sends a short list of operations to a small host, which calls Fabric. React never renders, so React components cannot be used; Expo native modules can.

| Build                            | Code form                       |
| -------------------------------- | ------------------------------- |
| Expo Go, hot reload, OTA updates | JavaScript (`wasm2js`)          |
| Release build                    | Native static or shared library |
| Browser preview                  | WebAssembly                     |

## Use

```sh
npx blood-native doctor
npx blood-native new my-app
cd my-app
npx expo start
```

```blood
pub fn draw(s: State, mut v: native.View<Msg>) {
    v.col("page", native.Style { flex: 1.0, justify: .Center, gap: 16.0 }) { v =>
        v.text("count", "${s.taps}", native.Style { font_size: 90.0 })
        v.button("tap", "Tap me", .Tap, BUTTON)
    }
}
```

`npm test` runs UI tests without a phone.

## Limits

- Early alpha on top of a pre-alpha language; names can change. Do not build anything that must be safe.
- Tried on an iOS simulator and an Android emulator only. The README also links a video in Expo Go on a real iPhone, while its "Where it runs" table still says no real phone was tried.
- Compiled code on Android is arm64 only; other devices run the slower JavaScript copy. iOS 17+, Android 9+.
- A drag does not work inside a scrolling view.

## Speed claim

The repository description says up to 13x faster than React Native. The table behind it is from release builds on an iPhone 18 Pro **simulator**: 13x is typing into a search of 50,000 names against `memo` (7.2 against 93.7 ms). Hand-tuned React Native is much closer, and wins on removing one row. In development mode Blood Native is 2 to 3.5 times slower than React Native. Not reproduced here.

## Fit

No for current work: it replaces the web UI, so it does not help a Capacitor app, and it is days old. The idea of driving Fabric without React is worth knowing.

Alternatives: React Native with Expo, [ng-native](https://github.com/coralogix/ng-native) (Angular on Fabric), Capacitor for web-based apps.

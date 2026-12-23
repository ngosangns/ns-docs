---
area: technology
domain: tools-and-utilities
type: tool
title: Vela Maps
description: "Vela Maps (PimpinPumpkin/Vela, GPL-3.0, beta) is an Android maps and navigation app without Google Play Services, using open map data plus optional anonymous Google lookups."
timestamp: "2026-12-23T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - android
  - maps
  - navigation
  - openstreetmap
  - privacy
resource: https://github.com/PimpinPumpkin/Vela
---

# Vela Maps

[Vela Maps](https://github.com/PimpinPumpkin/Vela) ([velamaps.org](https://velamaps.org/)) is a native Android app (Kotlin, Jetpack Compose, MapLibre). The map and places come from open data (OpenStreetMap, Overture Maps, AllThePlaces). Search, place details and traffic-aware driving routes are asked from Google's public web endpoints by the phone itself. Checked with the README and the GitHub API on 23 December 2026. Not installed.

## When to use

- Degoogled phones such as GrapheneOS, or stock Android without a Google account in the maps app.
- Offline maps, search and routing after downloading a region. A "Use Vela without Google" switch sends nothing to Google.
- Also: lane guidance, on-device voice, public transit, and warnings or avoidance for mapped Flock license plate cameras.

## Privacy and risk

- By default, searches, route endpoints and tapped places do reach Google (without an account). Read `PRIVACY.md`. These are the project's claims, not audited here.
- It relies on Google web endpoints with no API key, and recent commits set a Chrome user agent. Google can break this at any time, and it may conflict with Google's terms.

## Install

Obtainium, the project's own F-Droid repository (not the f-droid.org catalog), or APKs from GitHub Releases. The README gives the signing certificate fingerprint to verify.

## Maturity and license

- GPL-3.0. Beta. Created June 2026, stable v0.5.3476 (21 December 2026), 3,121 stars, mostly one developer.

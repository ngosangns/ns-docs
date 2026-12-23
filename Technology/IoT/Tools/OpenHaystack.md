---
area: technology
domain: iot
type: tool
title: OpenHaystack
description: "OpenHaystack (seemoo-lab/openhaystack, AGPL-3.0) is a TU Darmstadt research framework for tracking your own Bluetooth devices through Apple's Find My network. The macOS app is old."
timestamp: "2026-12-23T00:00:00.000Z"
tags:
  - technology
  - iot
  - bluetooth
  - ble
  - find-my
  - firmware
  - privacy
  - macos
resource: https://github.com/seemoo-lab/openhaystack
---

# OpenHaystack

[OpenHaystack](https://github.com/seemoo-lab/openhaystack) turns a Bluetooth device into a tag located through Apple's Find My network. It comes from the Secure Mobile Networking Lab at TU Darmstadt and their analysis of offline finding ([PoPETs 2021 paper](https://doi.org/10.2478/popets-2021-0045)). Checked with the README, the latest release, open issues and the GitHub API on 23 December 2026. Not installed or run.

## When to use

- Studying how Find My offline finding works, or building a tag for your own property with a BBC micro:bit v1, ESP32 or Linux HCI device.
- Not a good first choice for a tracker you need to rely on today (see below).

## How it works

A key pair is generated on the Mac. The tag broadcasts the public key over BLE, nearby iPhones upload encrypted location reports, and the macOS app downloads and decrypts them. Downloading needs a custom Apple Mail plugin. OpenHaystack Mobile (Flutter, Android and iOS) needs a proxy server on Mac hardware.

## Warnings

- The install steps say to disable Gatekeeper (`sudo spctl --master-disable`) to load the Mail plugin. This weakens macOS security. Do not do it on your main machine.
- The latest release v0.5.3 (October 2023) lists support for macOS 13.0 to 13.6. An issue open since September 2023 says macOS 14 removes Mail plugins, which would stop the app from working. Not tested here.
- The authors call it experimental, untested and incomplete. The bundled firmware broadcasts a fixed public key, so nearby devices can track the tag.
- Tracking a person without consent is unsafe and often illegal. Not affiliated with Apple.

## Maturity and license

- AGPL-3.0. 15,315 stars. Created February 2021. The last commit (17 August 2026) edits the README; the two before it are CI changes from July 2024.

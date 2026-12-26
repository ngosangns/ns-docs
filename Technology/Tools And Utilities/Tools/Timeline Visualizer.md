---
area: technology
domain: tools-and-utilities
type: tool
title: Timeline Visualizer
description: "Timeline Visualizer (mahlernim/google-timeline-visualizer, MIT) turns a Google Maps Timeline.json export into an MP4 travel animation, in an Android app, a web app or a Python script. The file is not uploaded, but CARTO sees the map areas and the hosted web app carries Google Analytics and AdSense."
timestamp: "2026-12-26T00:00:00.000Z"
tags:
  - technology
  - tools-and-utilities
  - maps
  - location-history
  - video
  - travel
  - privacy
resource: https://github.com/mahlernim/google-timeline-visualizer
---

# Timeline Visualizer

[Timeline Visualizer](https://github.com/mahlernim/google-timeline-visualizer) ([web app](https://ahn-lab.org/google-timeline-visualizer/)) animates your own Google Maps Timeline as a travel video. Repository files and the GitHub API read on 2026-12-26. Nothing was installed or run, and no network traffic was observed: the privacy notes come from the source and the project's policies.

|          |                                                                       |
| -------- | --------------------------------------------------------------------- |
| Version  | v3.2.0, 2026-12-24 (GitHub release with APK; also on Google Play)     |
| Licence  | MIT (`LICENSE`, © 2025 mahlernim). Bundled GeoNames data is CC BY 4.0 |
| Language | Kotlin (Android), TypeScript (web), Python (desktop script)           |
| Age      | Repository created 2025-12-16, last commit 2026-12-25                 |
| Adoption | 3,081 stars, 418 forks, no open issues. Mostly one author             |

## Problem and approach

Timeline now lives on the phone and Google offers no shareable replay of a year of travel. You export `Timeline.json`, pick months or exact dates, and the tool parses the points, drops isolated GPS outliers, moves a camera over a Mercator basemap and encodes an MP4. Sparse legs such as flights are drawn along a great circle. The web app parses in a worker and encodes with WebCodecs. The Android app also keeps a local "Travel Journal" that merges later exports and finds trips.

## Use

Export on Android: Settings → Location → Location services → Timeline → Export Timeline data. On iPhone: Google Maps → profile → Settings → Location & Privacy → Export Timeline data. Then choose the file in the web or Android app, or run the script:

```sh
python -m pip install -r requirements.txt   # needs Python 3.9+ and FFmpeg
python visualizer.py --input Timeline.json --year 2025 --camera-movement steady \
  --long-trip-compression balanced --output my_trip_2025.mp4
```

## Where the location data goes

| Who               | What it gets                                                                                                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Your device       | The file, coordinates, journal and video. There is no application server and no upload                                                                                           |
| CARTO (map tiles) | Tile or vector requests for the areas shown, with IP and user agent, so it can infer where you travelled. Its terms: IP truncated, logs kept 30 days in the United States        |
| Geocoding         | None online. Android names destinations from a bundled GeoNames file                                                                                                             |
| Hosted web app    | Cloudflare Web Analytics, Google Analytics 4 and AdSense. Analytics events pass through an allow-list with no coordinates, dates or file names                                   |
| Android app       | No analytics or ads. The CARTO key sends the package name and certificate fingerprint. The GitHub APK also checks `github.com` for updates; the Play build uses Google Play APIs |

- The web page asks for consent before loading map tiles. A file can be imported and inspected without it.
- The AdSense and Analytics scripts run on the same page that reads your file. Keeping the data out of them rests on the code and on trusting those scripts. To avoid that, use the Android app, build the web app yourself or use the Python script.
- The README says the basemap is the only network feature and there is no analytics. That describes the Android app, not the hosted web app, and it omits the GitHub APK's update check.

## Limits

- Old Google Takeout formats (`timelineObjects`, `locations`) are rejected. It reads the current on-phone export and `semanticSegments`, with raw points as a fallback.
- The web app takes at most 100,000 selected points, previews at 640 px and 15 fps, and needs H.264 WebCodecs for export. Output is capped at 256 MiB (64 MiB without OPFS).
- Needs CARTO basemaps; building it yourself needs a CARTO API key.
- It draws the past. It does not plan trips, edit places or export routes.

## Fit

Good for making a recap video of your own travels. For a trip planning app it is only a reference: how to stream-parse a large Timeline export, filter outliers, fly a camera in MapLibre and encode MP4 in the browser. The web code is plain TypeScript with no React or Solid.

Alternatives, not compared here: the Timeline view in Google Maps, Google Earth Studio for hand-made flyovers, Dawarich to self-host a location history.

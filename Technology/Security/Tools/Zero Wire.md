---
area: technology
domain: security
type: tool
title: Zero Wire
description: Zero Wire is Cloudflare Radar's vulnerability intelligence hub, with curated briefings grouped by urgency, a page for each published CVE, tags, search and an RSS feed.
timestamp: "2027-01-02T00:00:00.000Z"
tags:
  - technology
  - security
  - cloudflare
  - vulnerabilities
resource: https://radar.cloudflare.com/zero-wire
---

# Zero Wire

[Zero Wire](https://radar.cloudflare.com/zero-wire) is a vulnerability intelligence hub inside [Cloudflare Radar](https://radar.cloudflare.com). It opened without a sign-in in this check.

Read on 02/01/2027: the briefings page (page 1 of 20 briefings) and its feed and search controls. Not verified: the CVE pages, the "Cloudflare coverage" sections, the tag pages, and the launch date and traffic-data claims in search results. No feed was subscribed and nothing was installed.

## What the page shows

- **Briefings** are dated by "Last reviewed" and marked "Mitigation available". Each has a risk summary, recommended actions with links to the vendor's advisory, and tags such as RCE, Memory corruption or VPN.
- **Page 1 at the time of reading** listed five briefings, from 9 to 18 December 2026: Node.js 26 JSON.parse memory corruption (CVE-2026-143945), PHP's December 2026 security release, an exploited Microsoft IIS flaw in ASP.NET Forms authentication, Citrix NetScaler ADC and Gateway memory flaws, and an exploited F5 BIG-IP APM flaw. The page marks the F5 and IIS flaws as exploited and says Citrix reported no exploitation.
- **CVEs** have their own section (`/zero-wire/cves`), and each CVE named in a briefing links to its own page.
- **Search and tags**: the briefings can be searched by CVE, name or tag, and each tag has its own page.
- **Feed**: an RSS feed of all briefings, which can be filtered by tag, at `/zero-wire/feed`.
- **Sources**: the same page links to the Cloudflare blog's vulnerability posts.

## How to use it

Use it to see which recent vulnerabilities have a mitigation, then read the vendor advisory each briefing links to before you act. Check your own systems against the affected versions the briefing names. The page is a summary; its recommendations come from the vendors it links to.

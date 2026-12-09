---
schema_version: 13
name: "Dante Virtual Soundcard"
slug: audinate-dante-virtual-soundcard
developer: Audinate
developer_note: "Sydney company behind Dante, the audio-over-IP network used in thousands of mixing desks, stageboxes and interfaces"
category: utilities/routing
platforms: [macOS, Windows]
platforms_note: "Windows 10 or 11 (ASIO and WDM) · macOS with Core Audio, Apple silicon supported since 4.2.3 · needs a wired 1 Gb Ethernet port or a CDC-NCM USB 3.0 adapter (no Wi-Fi) · Dante Controller (free) is needed on the network to route channels · virtual machines only with DVS Pro"
formats: [Standalone]
price_model: paid
prices:
  - { label: "Single Machine", usd: 49.99, note: "permanent licence locked to one computer" }
  - { label: "Transferable", usd: 79.99, note: "moves between computers; checks in online every 30 days" }
  - { label: "DVS Pro", usd: 124.99, note: "per year; up to 128x128 channels, virtual machines" }
price_note: "Prices from Audinate's store and product pages as shown in search results (getdante.com, not reachable from this session) and Mix (DVS Pro launch, Jan 2025: $99.99 first-year intro) · 30-day trial · some Dante hardware ships with a DVS licence"
difficulty: intermediate
difficulty_reason: "Installing and starting it is simple, but routing channels in Dante Controller and setting latency and clocking needs basic networked-audio knowledge."
first_release: "2010-07"
first_release_confidence: low
last_update: "2025"
last_update_note: "4.5.x user guide published 7 Jan 2025 (DVS Pro); search results show v4.5.2.3 as the current download, date not read"
added: 2026-12-08
keywords:
  - k: live
    why: "Widely used to multitrack-record and play back to Dante-equipped live mixing consoles over one network cable."
  - k: real-time
    why: "Streams audio with selectable network latency down to 4 ms on Windows."
  - k: transparent
    why: "Carries the audio digitally over the network, with no processing of the signal."
differentiators:
  - text: "Sends and receives audio over the computer's Ethernet port as a device on a Dante network, rather than linking apps on one computer."
    vs: &peers [bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, pipewire, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
  - text: "Handles up to 64x64 channels, or 128x128 with the DVS Pro subscription, at sample rates up to 192 kHz."
    vs: *peers
  - text: "Sold as a single-machine, transferable or yearly Pro licence; only Pro may be installed on virtual machines."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.audinate.com/dante-virtual-soundcard
stores: []
links:
  - label: "Developer"
    url: https://www.audinate.com/dante-virtual-soundcard
  - label: "User guide (PDF, v4.5)"
    url: https://dev.audinate.com/GA/dvs/userguide/pdf/latest/AUD-MAN-DanteVirtualSoundcard_4.5.x-v1.0.pdf
images:
  - src: /images/tools/audinate-dante-virtual-soundcard/ui-1.webp
    alt: "Dante Virtual Soundcard on Windows, Settings tab: ASIO audio interface, 128 x 128 channels, 4 ms Dante latency, network interface and status"
    source: "Image: Audinate"
    permission: "official documentation, Dante Virtual Soundcard User Guide 4.5.x PDF, https://dev.audinate.com/GA/dvs/userguide/pdf/latest/AUD-MAN-DanteVirtualSoundcard_4.5.x-v1.0.pdf, extracted 2026-12-08"
  - src: /images/tools/audinate-dante-virtual-soundcard/ui-2.webp
    alt: "Dante Virtual Soundcard ASIO Options window: buffer size, encoding bit depth and ASIO latency"
    source: "Image: Audinate"
    permission: "official documentation, Dante Virtual Soundcard User Guide 4.5.x PDF, https://dev.audinate.com/GA/dvs/userguide/pdf/latest/AUD-MAN-DanteVirtualSoundcard_4.5.x-v1.0.pdf, extracted 2026-12-08"
demos:
  - title: "Getting Started with Dante: 4. Dante Virtual Soundcard"
    youtube_id: "K36uBZXnWhk"
    source: "Dante (YouTube)"
    official: true
  - title: "Pro Tools Tech Tip — Dante Virtual Soundcard"
    youtube_id: "r0x3HMfRY7E"
    source: "Avid (YouTube)"
    official: false
  - title: "Dante Virtual Sound Card: Beginner's Guide for Live Sound Engineers"
    youtube_id: "vzzJQm-NGs8"
    source: "Technically Church (YouTube)"
    official: false
  - title: "Use Dante To Turn your Mixer Into A Soundcard"
    youtube_id: "vI3vtMrozD4"
    source: "Offshore Audio (YouTube)"
    official: false
  - title: "Yamaha DM3-D recording in Logic Pro with Dante Virtual Soundcard"
    youtube_id: "W0hlNTrkVUw"
    source: "Rob Lee (YouTube)"
    official: false
mentions:
  - outlet: "Mix"
    title: "Audinate Introduces Dante Virtual Soundcard Pro for High-Performance Audio Applications"
    url: https://www.mixonline.com/the-wire/audinate-introduces-dante-virtual-soundcard-pro-for-high-performance-audio-applications
    date: "2025-01"
    note: "Launch of the Pro subscription: up to 128x128 channels, virtual-machine installs, $124.99 a year."
  - outlet: "Mix"
    title: "Audinate announces transferable DVS license"
    url: https://www.mixonline.com/technology/news-products/audinate-announces-transferable-dvs-license
    date: "2023"
    note: "News of the transferable licence alongside the single-machine licence."
  - outlet: "ProSoundWeb"
    title: "Dante Virtual Soundcard Now Available Online"
    url: https://www.prosoundweb.com/dante-virtual-soundcard-now-available-online/
    note: "Early news that DVS could be bought online."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@audinate
  sentiment: "Gearspace and ProSoundWeb users report it stable for multitrack recording; some find the 4 ms minimum latency too high for live processing (forum threads, via search)."
used_by: []
---

## Summary
Software that turns a Mac or Windows PC into a device on a Dante audio network, using its normal wired Ethernet port. It appears to your DAW or other apps as an audio interface (Core Audio, ASIO or WDM) with up to 64 channels in and out, or 128 with the Pro subscription, and you route its channels to Dante consoles, stageboxes and interfaces with Audinate's free Dante Controller. It's for engineers who record or play back many channels from Dante-equipped mixers, in live sound, churches, studios and broadcast.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- networked, audio-over-ip → not on the Feels list

## Missing / to check
- Network: www.audinate.com answers this session with a Cloudflare 403; my.audinate.com redirects to getdante.com (not reachable). Facts come from the official 4.5.x user guide (dev.audinate.com) and search-result excerpts. Audinate now brands its site as getdante.com; check whether `url` should move there.
- Prices: single-machine $49.99 and transferable $79.99 from search excerpts of getdante.com pages (one page showed different temporary-licence prices); Pro $124.99/year from Mix. Recheck on the official store.
- Channel counts for the standard licence (64x64 at 48 kHz, fewer at higher rates) from search excerpts of the official spec list; Pro 128x128 from the user guide.
- First release: July 2010 is when Audinate announced online purchase (press release via search); the app's About box says "Copyright © 2007-2024", so it may be older. Low confidence.
- Images are from the user guide PDF (Windows screenshots); no macOS screenshot without annotations was available.
- Famous use: none found (searched Mix, ProSoundWeb, Production Expert).

## History
- 2026-12-08 created and published by agent (batch 11b, thin shelves), requested by Gad; filed under Utilities › Routing: the user guide describes it as software that "turns your PC or Mac into a Dante-enabled device", sending and receiving audio over the Ethernet port. Facts from the official DVS 4.5.x user guide (dev.audinate.com), search results (getdante.com, Mix, ProSoundWeb, Gearspace) and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peers (tobias-erichsen-loopmidi); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `bome-midi-translator-pro` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (sameset); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peer `offscript-plugin-viewer` after merging main: still hold, `vs` updated (Claude).

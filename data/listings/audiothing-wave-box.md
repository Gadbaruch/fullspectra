---
schema_version: 14
name: "Wave Box"
slug: audiothing-wave-box
developer: AudioThing
category: effects/saturation-distortion
platforms: [macOS, Windows, Linux, iOS]
platforms_note: "macOS 10.13+ (Universal 2) · Windows 7+ · Ubuntu 20.04+ (VST2, VST3, CLAP) · 64-bit · also VST2 · iOS/iPadOS 12+ (AUv3 and standalone) · no iLok, up to 3 computers"
formats: [VST3, AU, AAX, CLAP, AUv3, Standalone]
prices:
  - { label: "Desktop", platforms: [macOS, Windows, Linux], usd: 49, note: "plug-in" }
  - { label: "iPhone and iPad", platforms: [iOS], usd: 9.99, note: "App Store" }
price_model: paid
price_note: "$49 is the regular price in Synthtopia's launch report; AudioThing's page hid prices during its Dec 2026 holiday sale · App Store price read 15 Dec 2026 · free demo (3 seconds of silence every 45, no saving)"
difficulty: intermediate
difficulty_reason: "Presets and the randomiser work straight away; shaping your own curve helps if you know how symmetry affects harmonics."
first_release: "2017-09"
first_release_confidence: high
last_update: "2025-05"
last_update_note: "v1.5.3 (15 May 2025, AudioThing changelog), when the iOS version also arrived"
added: 2026-12-15
differentiators:
  - text: "You build the distortion curve itself: two waveshapers, each set to one of 12 maths functions (tanh, sine, floor, gauss and more), blended and drawn on a scope."
  - text: "An asymmetrical mode shapes the positive and negative halves of the wave with different functions, adding even harmonics instead of only odd ones."
  - text: "Two LFOs and an envelope follower move the curves, bias, filter and levels, so the distortion changes over time or with the input."
  - text: "Runs on Linux and on iPhone and iPad as well as Mac and Windows."
peers_checked: 2026-12-15
keywords:
  - k: aggressive
    why: "Goes up to harsh digital distortion."
  - k: gritty
    why: "Adds harmonics from mild overdrive upward."
  - k: visual
    why: "The resulting curve is drawn on a scope."
  - k: evolving
    why: "LFOs and an envelope follower keep the shape moving."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-15
url: https://www.audiothing.net/effects/wave-box/
stores:
  - label: "App Store"
    url: https://apps.apple.com/us/app/wave-box/id6745450025
links:
  - label: "Developer"
    url: https://www.audiothing.net/effects/wave-box/
images:
  - src: /images/tools/audiothing-wave-box/interface.webp
    alt: "Wave Box interface: two shaping functions, a curve on a blue scope, master controls, two LFOs, an envelope follower and a filter"
    source: "Image: AudioThing"
    permission: "official App Store page, https://apps.apple.com/us/app/wave-box/id6745450025, downloaded 2026-12-15 (cropped to the interface)"
demos:
  - title: "Wave Box v1.5 - Dynamic Dual Waveshaper (Overview)"
    youtube_id: "d5leZEQOWCM"
    source: "AudioThing (YouTube)"
    official: true
  - title: "Wave Box - Dynamic Dual Waveshaper (Overview)"
    youtube_id: "IgG78jNmTwU"
    source: "AudioThing (YouTube)"
    official: true
  - title: "Audiothing Wavebox // Walkthrough & Review"
    youtube_id: "usId5Qt2O7w"
    source: "Gavinski’s Tutorials (YouTube)"
  - title: "WAVE BOX - Demo in context with Logic Pro for iPad"
    youtube_id: "gZT8yUqavxg"
    source: "The Sound Test Room (YouTube)"
  - title: "AudioThing Wave Box Dual Waveshaper - Demo / Tutorial"
    youtube_id: "k9zVG5SKElI"
    source: "SoundForMore MusicTech Tutorials (YouTube)"
mentions:
  - outlet: "Gearnews"
    title: "AudioThing Wave Box: no distortion gets more brutal than waveshaping!"
    url: https://www.gearnews.com/audiothing-wave-box-no-distortion-gets-brutal-waveshaping/
    date: "2017-09"
    note: "Launch news, with a short explanation of waveshaping."
  - outlet: "MusicRadar"
    title: "AudioThing’s Wave Box plugin contains dual waveshapers and a multitude of distortion delights"
    url: https://www.musicradar.com/news/audiothings-wave-box-plugin-contains-dual-waveshapers-and-a-multitude-of-distortion-delights
    date: "2017-09"
    note: "Launch news."
  - outlet: "Synthtopia"
    title: "AudioThing Intros Wave Box Dynamic Dual Waveshaper Effect"
    url: https://www.synthtopia.com/content/2017/09/23/audiothing-intros-wave-box-dynamic-dual-waveshaper-effect/
    date: "2017-09"
    note: "Launch news with features and price."
community:
  channels: []
used_by: []
---

## Summary
A distortion built on waveshaping, where the incoming signal is mapped through a curve to add harmonics. You pick and combine two mathematical functions, then let LFOs or the signal level move them, with a filter before or after. It covers mild overdrive to harsh digital noise, for producers who want to design a distortion rather than pick an amp.

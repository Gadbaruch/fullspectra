---
schema_version: 14
name: "CloudReverb"
slug: cloudreverb
developer: "xunil-cloud"
category: effects/reverb
platforms: [macOS, Windows, Linux]
platforms_note: "Zip downloads on GitHub Releases · macOS build is universal and tested on 10.15 or later · Windows and Linux builds are 64-bit x86"
formats: [VST3, AU, LV2, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source; downloads on GitHub Releases, no account needed"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "Presets work straight away, but shaping your own space means understanding taps, diffusion stages and delay lines."
first_release: "2022-07"
first_release_confidence: medium
last_update: "2026-04"
last_update_note: "v0.5, 14 Apr 2026 (GitHub Releases): clears the reverb buffers on bypass or reset"
added: 2026-12-27
peers_checked: 2026-12-30
keywords:
  - k: spacey
    why: "Multitap echoes and long modulated tails for large, unreal spaces."
  - k: evolving
    why: "Separate modulation on early diffusion, late diffusion and late delay keeps the tail moving."
  - k: detailed
    why: "Every stage of the reverb, from taps to the tail EQ, has its own controls."
differentiators:
  - text: "Carries on CloudSeed, Valdemar Erlingsson's Windows-only reverb, rewritten in JUCE for Linux, macOS and Windows, with nine of its factory presets."
  - text: "Shows the reverb as building blocks: a multitap delay, early diffusion, and up to 12 parallel delay lines with their own diffusion and EQ."
  - text: "Seed numbers set the random tap and delay patterns, and Cross Seed sets how far the left and right channels differ."
  - text: "A route switch puts the late diffusion before or after the delay in the feedback loop."
tags: [open-source]
industry_use: none found
risk_label: use at your own risk
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-27
url: https://github.com/xunil-cloud/CloudReverb
stores: []
links:
  - label: "Developer (GitHub)"
    url: https://github.com/xunil-cloud/CloudReverb
  - label: "Downloads (GitHub Releases)"
    url: https://github.com/xunil-cloud/CloudReverb/releases
  - label: "CloudSeed manual (the original plug-in)"
    url: https://github.com/ValdemarOrn/CloudSeed/blob/legacy-v1/Documentation/readme.md
images:
  - src: /images/tools/cloudreverb/ui-1.webp
    alt: "CloudReverb: panels for multitap delay, early and late diffusion, late delay, shelf EQ, input, route and mixer"
    source: "Image: xunil-cloud"
    permission: "official GitHub repository, https://github.com/xunil-cloud/CloudReverb (screenshots/CloudReverb.png), downloaded 2026-12-27; cropped to the window"
demos:
  - title: "CloudReverb | Free & Open Source Reverb | Factory Presets Demo | No Talking"
    youtube_id: "8aGVY8x_MpA"
    source: "satyatunes (YouTube)"
    official: false
  - title: "Free Reverb - CloudReverb by xunil (No Talking)"
    youtube_id: "GWDQl2S31a4"
    source: "Elektronick Musick (YouTube)"
    official: false
mentions:
  - outlet: "Gearnews"
    title: "8TT, CloudReverb, Sotto Spindown: Free Plugins of the Week"
    url: https://www.gearnews.com/8tt-cloudreverb-sotto-spindown-free-plugins/
    date: "2025-10"
    note: "One of three free plug-ins picked that week, described as a versatile algorithmic reverb."
  - outlet: "Synth Anatomy"
    title: "Xunil-cloud CloudReverb, an open-source free cross-platform reverb plugin"
    url: https://synthanatomy.com/2025/08/xunil-cloud-cloudreverb-an-open-source-free-reverb-designer-plugin.html
    date: "2025-08"
    note: "Walks through the signal chain and how it revives the older CloudSeed."
used_by: []
---

## Summary
CloudReverb is a free, open-source algorithmic reverb for Mac, Windows and Linux, based on the CloudSeed plug-in. Sound passes through a multitap delay and early diffusion into a network of modulated delay lines, and each stage has its own panel. It's for people who want to build their own spaces, from rooms to long ambient tails.

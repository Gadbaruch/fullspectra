---
schema_version: 13
name: "TAL-Drum"
slug: tal-software-tal-drum
developer: TAL Software
developer_note: "TAL Software GmbH, maker of TAL-U-NO-LX, TAL-Sampler and other plug-ins"
category: instruments/drums-percussion/drum-samplers
platforms: [macOS, Windows, Linux]
platforms_note: "macOS 10.11 or later (Universal Binary, Intel and Apple Silicon) · Windows 10 or later (64-bit host) · Linux 64-bit (Ubuntu 18 or similar) · AAX needs Pro Tools 10.3.6+ · also VST2"
formats: [VST3, AU, AAX, CLAP]
price_usd: 80
price_model: paid
price_note: "$80 plus VAT; shown reduced to $64 plus VAT on the product page (8 Dec 2026) · the demo adds a rising white-noise sound every minute and includes one kit"
difficulty: intermediate
difficulty_reason: "Dragging samples onto pads is quick; mappings, voice groups, the mod matrix and slicing need some sampler knowledge."
first_release: "2022-03"
first_release_confidence: high
last_update: "2026-12"
last_update_note: "4.2.0 on 4 Dec 2026 (changelog on the product page); public beta 0.9.32 on 7 Mar 2022; KVR reported the release on 13 Apr 2022 (search result)"
added: 2026-12-08
differentiators:
  - text: Unlike the other plug-ins on this shelf, it runs on Linux as well as macOS and Windows, and comes as a CLAP plug-in.
    vs: [decomposer-sitala, native-instruments-battery, steinberg-backbone, steinberg-groove-agent-6, wave-alchemy-triaz, waves-intrigger-drum-replacer, xfer-nerve, xln-audio-xo, gforce-icondrum, klevgrand-oneshot, spectrasonics-stylus-rmx, hydrogen, excite-audio-bloom-drum-machine, nimble-kick]
  - text: A lo-fi resampler lowers its internal sample rate and bit depth, next to a 'Vintage AK4I Cycle' time-stretch mode for drum loops.
    vs: [decomposer-sitala, native-instruments-battery, steinberg-backbone, steinberg-groove-agent-6, wave-alchemy-triaz, waves-intrigger-drum-replacer, xfer-nerve, xln-audio-xo, gforce-icondrum, klevgrand-oneshot, spectrasonics-stylus-rmx, hydrogen, excite-audio-bloom-drum-machine, nimble-kick]
  - text: Loads Battery 4 kits and REX (rx2) loop files, and slices loops onto pads with BPM detection.
    vs: [decomposer-sitala, native-instruments-battery, steinberg-backbone, steinberg-groove-agent-6, wave-alchemy-triaz, waves-intrigger-drum-replacer, xfer-nerve, xln-audio-xo, gforce-icondrum, klevgrand-oneshot, spectrasonics-stylus-rmx, hydrogen, excite-audio-bloom-drum-machine, nimble-kick]
keywords:
  - k: lo-fi
    why: "Built-in lo-fi effects change the internal sample rate and bit depth, and TAL pitches it as a 'lo-fi resampler'."
  - k: vintage
    why: "Factory kits are sampled classic drum machines, with a vintage cycle time-stretch mode."
  - k: lightweight
    why: "TAL calls it 'super lightweight': the installer only copies the plug-in."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://tal-software.com/products/tal-drum
stores: []
links:
  - label: "Developer"
    url: https://tal-software.com/products/tal-drum
images:
  - src: /images/tools/tal-software-tal-drum/ui-1.webp
    alt: "TAL-Drum in 16-pad view: coloured waveform pads for an 808 kit, the sample browser on the left and pad controls along the bottom"
    source: "Image: TAL Software"
    permission: "official site, https://tal-software.com/products/tal-drum (tal-drum-40.jpg), downloaded 2026-12-08; not cropped"
  - src: /images/tools/tal-software-tal-drum/ui-2.webp
    alt: "TAL-Drum mapping editor: sample waveform with start and end markers, filter, amp and pitch envelopes and time-stretch settings"
    source: "Image: TAL Software"
    permission: "official site, https://tal-software.com/products/tal-drum (tal-drum-41.jpg), downloaded 2026-12-08; not cropped"
  - src: /images/tools/tal-software-tal-drum/ui-3.webp
    alt: "TAL-Drum in 64-pad view with a large kit of named, colour-coded pads"
    source: "Image: TAL Software"
    permission: "official site, https://tal-software.com/products/tal-drum (tal-drum-45.jpg), downloaded 2026-12-08; not cropped"
demos:
  - title: "TAL Drum Overview"
    youtube_id: "LTt3sjsPrDE"
    source: "TAL Software (YouTube)"
    official: true
  - title: "TAL Drum Overview"
    youtube_id: "LRjW0N6_vj4"
    source: "TAL Software (YouTube)"
    official: true
  - title: "TAL DRUM - Slice Editor"
    youtube_id: "YhP7cSAOtzg"
    source: "TAL Software (YouTube)"
    official: true
  - title: "TAL DRUM - Record Sample, FX, Mod Matrix"
    youtube_id: "Cs1ml3towVQ"
    source: "TAL Software (YouTube)"
    official: true
  - title: "TAL DRUM - Time Stretch"
    youtube_id: "vU-xNqkyXyo"
    source: "TAL Software (YouTube)"
    official: true
  - title: "MMTV: TAL-Drum  - First Look"
    youtube_id: "mld7eROlDl0"
    source: "Eric Burgess | Music Marketing TV (YouTube)"
    official: false
mentions:
  - outlet: KVR Audio
    title: "TAL Software releases TAL-Drum for macOS, Windows and Linux"
    url: https://www.kvraudio.com/news/tal-software-releases-tal-drum-for-macos-windows-and-linux-54593
    date: "2022-04-13"
    note: "Release news for the drum sampler on all three desktop systems."
  - outlet: gearnews.com
    title: "SP-1200 alternatives"
    url: https://www.gearnews.com/sp-1200-alternatives/
    note: "Lists TAL-Drum among software routes to the gritty 12-bit sampler sound; linked from TAL's own review tab."
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@talsoftware
used_by: []
---

## Summary
A drum sampler plug-in with up to 64 pads, each holding up to eight sample mappings with its own EQ, filter, envelopes and modulation. Drag in samples, kits or loops, slice loops onto pads, record audio straight into it, and send pads to up to 16 stereo outputs; lo-fi controls change the sample rate and bit depth, and several time-stretch modes handle drum loops. It comes with 20+ kits of sampled drum machines and suits beatmakers who mostly use their own samples and want a quick, light sampler.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- No standalone version listed on the product page.
- The product page's review tab cites soundbytesmag.net; not read (only the gearnews link was followed via search).
- No sourced famous use found.
- Factory kits: TAL credits Goldbaby, emptyvessel, Solidtrax and Saif Sameer.
- Screenshots may predate the v4.0.2 colour mode added in Nov 2026.

## History
- 2026-12-08 created and published by agent (batch 9, thin shelves), requested by Gad; filed under Drums & percussion › Drum samplers: TAL describes "sample, pad, and mapping drag and drop" with 64 pads and "a unique lo-fi resampler". Facts from tal-software.com (product page, requirements and changelog), search results (KVR release date) and YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `steinberg-backbone` (batch 11b): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peers (gforce-icondrum, klevgrand-oneshot) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `hydrogen` (batch 15B): Hydrogen also runs on Linux but is a standalone app, so "Unlike the others on this shelf" became "Unlike the other plug-ins on this shelf"; the rest still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (excite-audio-bloom-drum-machine); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (nimble-kick); still hold, `vs` updated (Claude).

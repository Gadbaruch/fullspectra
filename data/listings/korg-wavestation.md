---
schema_version: 13
name: "WAVESTATION"
slug: korg-wavestation
developer: KORG
developer_note: "Japanese synth maker; its KORG Collection recreates its own classic synths in software"
category: instruments/synths/wavetable
platforms: [macOS, Windows, iOS]
platforms_note: "Mac and Windows plug-in (KORG Collection WAVESTATION V2) · AU on Mac only · macOS 12+ and Windows 11 per the KORG Collection spec page · internet connection needed · iPad and iPhone app iWAVESTATION (iOS/iPadOS 13+), standalone and AUv3, also usable inside KORG Gadget"
formats: [VST3, AU, AAX, AUv3, Standalone]
price_model: paid
prices:
  - { label: "Mac and Windows", platforms: [macOS, Windows], usd: 99.99, note: "KORG Collection WAVESTATION V2 plug-in" }
  - { label: "iPad and iPhone (iWAVESTATION)", platforms: [iOS], usd: 29.99, eur: 34.99, note: "App Store · Expansion Card Pack is an in-app purchase" }
price_note: "Free desktop demo (KORG ID, 20 minutes per session, no saving) · also in KORG Collection 6 · $49.99 upgrade for KORG Legacy Collection owners · free upgrade for owners of the earlier KORG Collection WAVESTATION · desktop and iOS versions are separate purchases"
difficulty: intermediate
difficulty_reason: "The program browser gets you playing at once; building wave sequences and vector mixes is where it gets deep."
first_release: "2004"
first_release_confidence: high
last_update: "2026-01"
last_update_note: "iWAVESTATION 1.2.2 on the App Store (27 Jan, after 1.2.1 of 22 Dec 2025; 1.2.0 added AUv3 in Dec 2025). Desktop V2 first came with KORG Collection 2; KVR lists 2.5.0.0 (Windows) and 2.4.2.0 (Mac), dates not shown. First software version in the 2004 KORG Legacy Collection"
added: 2026-12-08
tags: [emulation]
differentiators:
  - text: "The only wave-sequencing synth on this shelf: each source steps through a timed chain of PCM waves, cross-fading from one to the next."
    vs: &peers [arturia-prophet-vs-v, arturia-sq80-v, minimal-audio-current, moog-animoog-galaxy, native-instruments-massive, native-instruments-massive-xl, rob-papen-vecto, tonecraft-tokyo-locus-wave, u-he-hive-2, u-he-zebra-3, u-he-zebracm, u-he-zebralette-3, vital, waldorf-blofeld-plugin, waldorf-largo-2, waves-codex-wavetable-synth, kamisaka-lab-fdsynthesizer]
  - text: "KORG's own recreation of its 1990 WAVESTATION: about 1,500 programs, 700+ waveforms and 55 effects, expansion-card sounds included."
    vs: *peers
  - text: "Four sources are mixed and morphed with a vector joystick, and a random sequence engine generates new sounds on demand."
    vs: *peers
  - text: "Also sold as iWAVESTATION for iPad and iPhone, a standalone and AUv3 app that also works as a gadget inside KORG Gadget."
    vs: *peers
keywords:
  - k: evolving
    why: "Wave sequences change the timbre step by step as a note holds."
  - k: vintage
    why: "Recreation of a 1990 KORG digital synth, presets included."
  - k: lush
    why: "Known for its moving pads and layered textures."
  - k: hardware-like
    why: "Reproduces the original's PCM memories, programs and effects."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.korg.com/us/products/software/kc_wavestation/
stores:
  - label: KORG Shop
    url: https://korg.shop/software/korg-collection-series/korg-collection-wavestation.html
  - label: App Store (iWAVESTATION)
    url: https://apps.apple.com/us/app/korg-iwavestation/id1118072618
links:
  - label: Developer
    url: https://www.korg.com/us/products/software/kc_wavestation/
  - label: iWAVESTATION (iPad and iPhone)
    url: https://www.korg.com/us/products/software/korg_iwavestation/
  - label: KORG Collection
    url: https://www.korg.com/us/products/software/korg_collection/
images:
  - src: /images/tools/korg-wavestation/browser.webp
    alt: "WAVESTATION V2 interface: vector joystick on the left, program browser with ROM and card banks, keyboard below"
    source: "Image: KORG"
    permission: "official site, https://www.korg.com/us/products/software/kc_wavestation/, downloaded 2026-12-08"
  - src: /images/tools/korg-wavestation/wave-sequence.webp
    alt: "WAVESTATION V2 wave sequence editor with a list of steps (wave, duration, cross-fade, level) and a bar graph of the sequence"
    source: "Image: KORG"
    permission: "official site, https://www.korg.com/us/products/software/kc_wavestation/, downloaded 2026-12-08"
demos:
  - title: "Korg Wavestation Plugin (Demonstration) - HST Video Snapshots"
    youtube_id: "zC16SwcCQm0"
    source: "HOME STUDIO TRAINER (YouTube)"
    official: false
  - title: "Korg Wavestation VST - Quick Overview + Sound Demos + Preset Info"
    youtube_id: "39hTyOcPBfE"
    source: "David Thom Creations (YouTube)"
    official: false
  - title: "Enjoying the remarkable sounds of KORG WAVESTATION"
    youtube_id: "b9gTpA0F0qU"
    source: "Woody Piano Shack (YouTube)"
    official: false
mentions:
  - outlet: "Sound On Sound"
    title: "Korg Legacy Collection (Part 1)"
    url: https://www.soundonsound.com/reviews/korg-legacy-collection-part1
    date: "2004-06"
    note: "Gordon Reid's review of the first software Wavestation: graphical editing of wave sequences and a sound he found effectively identical to the hardware, but no audio inputs and no SysEx."
  - outlet: "Synthtopia"
    title: "Korg Wavestation Hardware vs Software"
    url: https://www.synthtopia.com/content/2017/09/16/korg-wavestation-hardware-vs-software/
    date: "2017-09"
    note: "The same MIDI played through a 1991 Wavestation EX and the Legacy plug-in; readers mostly heard only subtle differences."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@KorgOfficial
used_by: []
used_by_note: "Artists who used the hardware Wavestation aren't counted for the software. Equipboard lists software users (Disclosure, Mat Zo, Clarence Clarity, Dreamkid, Keith Rankin and others), but their primary sources weren't read yet."
---

## Summary
KORG's software recreation of the WAVESTATION, its 1990 synth built on vector synthesis and wave sequencing. Wave sequences chain PCM waves in time with cross-fades, and a joystick mixes and morphs four sources, so a single held note can change shape as it plays. The V2 plug-in has a scalable interface, a tagged program browser and a random sequence engine; the iWAVESTATION app brings the same instrument to iPad and iPhone. For producers after moving digital pads, rhythmic sequences and classic early-90s textures.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none)

## Missing / to check
- Shelf: KORG calls it a "wave sequence synthesizer" with vector synthesis on PCM waves; KVR files it as a wavetable instrument, and the vector-synth peer (Prophet-VS V) is on Wavetable. Alternative: Hybrid (PCM samples plus synthesis), where the M1, TRINITY and D-50 sit.
- Desktop price: $99.99 is the KORG Shop regular price (seen in search results; the shop page redirect-looped for the fetch tool) and Plugin Boutique's list price; both showed a 50% sale on 8 Dec 2026. No official euro list price read (Plugin Boutique showed €114.07 regular).
- iWAVESTATION price: on 8 Dec 2026 the App Store showed $14.99 (US) and €17.99 (DE), about half the $29.99 / €34.99 seen in earlier App Store search results, which looks like a sale (KORG runs app sales up to 50% off). Recheck the list price after the sale.
- Expansion Card Pack in-app purchase: $2.99 / €2.99; not clear whether the full 1,500 programs on iOS need it.
- Formats: the KORG Collection spec page lists AU, VST3 and AAX only; Standalone is set for the iOS app. Gearnews (2020) said the Collection also runs standalone on desktop; check.
- Demos are independent and may show the older Legacy (V1) plug-in; no WAVESTATION-specific KORG video found.
- Used by: Equipboard leads (Disclosure Twitch stream 2CEMow3fLso at 56:20; Dreamkid's own Short 3dJJvtES0cQ; Mat Zo email, Feb 2017; Keith Rankin project walkthrough; Mark Kelly of Marillion on marillion.com) not read at source. Sound On Sound and producer-column searches found no sourced use of the software.
- No press review of V2 found; mentions cover the earlier software. Reddit, Instagram and TikTok not checked.
- Peer check: arturia-prophet-vs-v says "The only vector synth here"; WAVESTATION is also vector synthesis, so that claim needs rewriting (not edited in this run).

## History
- 2026-12-08 created and published by Claude from the agent-loop queue (scout: Plugin Boutique catalogue + press mentions); filed under Wavetable: KORG describes a wave sequence and vector synthesizer that cross-fades PCM waveforms in time, KVR lists it as a wavetable instrument, and the vector peer Prophet-VS V is on this shelf.
- 2026-12-08 differentiators re-checked against new shelf peers (moog-animoog-galaxy) after merging main; still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (rob-papen-vecto); still hold, `vs` updated (Claude).
- 2026-12-08 differentiators re-checked against new shelf peers (tonecraft-tokyo-locus-wave); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (waldorf-largo-2); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (kamisaka-lab-fdsynthesizer); still hold, `vs` updated (Claude).

---
schema_version: 13
name: "VAELIS"
slug: tensorpunk-vaelis
developer: Tensorpunk
developer_note: "One-person company (per the MACE page); also makes MACE"
category: instruments/experimental
platforms: [Windows, macOS]
platforms_note: "Windows 10/11 64-bit (VST3 and standalone) · macOS 13.5 or later on Apple Silicon only (VST3, AU and standalone) · 16 GB RAM minimum, 32 GB recommended · full quality wants an NVIDIA RTX card with 12 GB+ or an M2-or-later Mac with 16 GB+; smaller machines run the Small engines · internet to install and activate"
formats: [VST3, AU, Standalone]
price_usd: 99
price_model: paid
price_note: "Launch price $99 one-time through 20 Dec 2026, then $149 through 31 Dec, $199 from 1 Jan 2027 · 14-day free trial with every feature (free Tensorpunk account, no card) · licence activates on 2 computers"
difficulty: advanced
difficulty_reason: "Morphing, LatentFX, trainable directions, refine, inpaint and DJ mode make for a deep instrument, on top of GPU and engine choices."
first_release: "2026-12"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Version 1.0.0; announced on Tensorpunk's YouTube channel on 7 Dec 2026 (product page first published 8 Nov 2026)."
added: 2026-12-09
keywords:
  - k: experimental
    why: "Reshapes sounds inside a generative model's latent space, with effects that act before the audio is decoded."
  - k: evolving
    why: "Morphs up to four samples into each other on a crossfader or XY pad, and pushes sounds along named directions such as Air or Warmth."
  - k: generative
    why: "Can generate a sample from a text prompt in your key and tempo, and regenerate or extend parts of a render."
  - k: live
    why: "DJ mode runs two decks of full songs through the engine bar by bar, on the beat."
differentiators:
  - text: "Encodes your own samples into a Stable Audio 3 model's latent space and lets you morph, push and effect them there before decoding, all on your own GPU."
    vs: &peers [alexander-zolotov-virtual-ans-3, audiothing-noises, magenta-ddsp-vst, neutone-morpho, semilla-ai, sonic-charge-synplant-2, spitfire-audio-artist-collaborations, spitfire-audio-mercury, spitfire-audio-resonate, spitfire-audio-tenebra, tensorpunk-mace, u-and-i-software-metasynth, u-he-triple-cheese, newfangled-audio-generate, raylib-rfxgen, vesperplatte, vendaval, nu-cat, tekit-audio-dubsiren, sfxengine, jsm-digital-engineering-rippusion]
  - text: "Trainable 'directions': give it two folders of your own samples and it learns a new path between them to use like the built-in ones."
    vs: *peers
  - text: "A DJ mode that streams two full tracks through the model bar by bar, keeping the original underneath."
    vs: *peers
  - text: "Also runs as a standalone app, captures your own VST3 instruments across key zones, and can split renders into stems."
    vs: *peers
tags: [ai]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://tensorpunk.com/product/vaelis/
licence: "Paid licence; runs Stability AI's Stable Audio 3.0 Small Music, Small SFX and Medium engines locally."
stores: []
links:
  - label: "Developer"
    url: https://tensorpunk.com/product/vaelis/
  - label: "Free 14-day trial"
    url: https://tensorpunk.com/vaelis-trial/
  - label: "Compatibility guide"
    url: https://tensorpunk.com/vaelis-compatibility/
  - label: "FAQ"
    url: https://tensorpunk.com/faq/
images:
  - src: /images/tools/tensorpunk-vaelis/ui-1.webp
    alt: "VAELIS main window: the refine system and latent monitor on the left, a rendered waveform and two sample slots at the top, and a LatentFX chain of distortion, field distortion, directions, wavelet and morph modules below"
    source: "Image: Tensorpunk"
    permission: "official site, https://tensorpunk.com/product/vaelis/ (vaelis-app-v1-2216.webp), downloaded 2026-12-09"
  - src: /images/tools/tensorpunk-vaelis/ui-2.webp
    alt: "VAELIS DJ mode: two decks with macros and EQ either side of the refine and prompt section"
    source: "Image: Tensorpunk"
    permission: "official site, https://tensorpunk.com/product/vaelis/ (dj-1600.webp), downloaded 2026-12-09"
demos:
  - title: "Announcing VAELIS - Neural Re-Sampler and DJ software"
    youtube_id: "EpsvDkLXnkQ"
    source: "Tensorpunk (YouTube)"
    official: true
  - title: "Vaelis Quick Look: A Neural Sampler in 5 Minutes"
    youtube_id: "8AIZyMvI7rg"
    source: "Tensorpunk (YouTube)"
    official: true
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: Instagram
      url: https://www.instagram.com/tensorpunk/
    - label: YouTube
      url: https://www.youtube.com/channel/UCdFT5AKkZVPeBSSwZDiCOgg
---

## Summary
A neural resampler: an instrument and effect that takes any sound into the latent space of a Stable Audio 3 model, lets you reshape it there and plays back what comes out. You morph up to four samples into each other, run LatentFX and named or self-trained "directions", refine or inpaint parts of a render, or generate a new sample from a prompt, then play it across the keyboard or drag it into the DAW; a DJ mode runs whole songs through the engine. It's for producers and sound designers with a capable GPU or Apple Silicon Mac.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- latent space / neural resampling → suggest: new (method; covered by the ai tag)

## Missing / to check
- Research limits: tensorpunk.com VAELIS, compatibility, trial and FAQ pages read on 2026-12-09; Tensorpunk's YouTube channel feed for dates. KVR has a product page (https://www.kvraudio.com/product/vaelis-by-tensorpunk), blocked from this session.
- Demos: only the two official videos so far (released two days ago); no independent reviews found yet. Recheck in a few weeks.
- Launch prices change on 20 Dec and 31 Dec 2026; update price_usd to $199 after 1 Jan 2027.
- Exact release date: page published 8 Nov 2026, announcement video 7 Dec 2026.
- Reddit not searchable from this session. Famous use: none found.

## History
- 2026-12-09 created and published by agent (batch 14), requested by Gad (sent the maker link); filed under Instruments › Experimental (AI instrument): Tensorpunk calls it a "neural resampler", "an instrument that takes sounds into a neural latent space". Tagged ai.
- 2026-12-09 differentiators re-checked against new shelf peer `newfangled-audio-generate` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (raylib-rfxgen, vesperplatte, vendaval, nu-cat, tekit-audio-dubsiren); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): sfxengine joined the shelf; differentiators still hold, added to `vs`.
- 2026-12-09 differentiators re-checked against new shelf peer(s) jsm-digital-engineering-rippusion (Steam round): still hold, `vs` updated (Claude).

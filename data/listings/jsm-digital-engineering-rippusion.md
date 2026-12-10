---
schema_version: 13
name: "Rippusion"
slug: jsm-digital-engineering-rippusion
developer: JSM Digital Engineering
developer_note: "No website found; the Steam curator page is its only public presence"
category: instruments/experimental
platforms: [Windows]
platforms_note: "Windows 10/11 64-bit; NVIDIA GPU with 8 GB VRAM for CUDA, or slower CPU mode; 16 GB RAM, 12 GB disk; fully offline after install"
formats: [Standalone]
price_usd: 10.99
price_model: paid
price_note: "$10.99 on Steam (9 Dec 2026) · first run asks you to accept the Stability AI Community License for the bundled model"
tags: [ai]
licence: "Paid app. Bundles Stable Audio 3 Small (Music) from Stability AI under the Stability AI Community License (accepted at first run). The developer says you own what you generate and may use it commercially; every output is tagged as AI-generated with a C2PA Content Credential (can be turned off)."
difficulty: beginner
difficulty_reason: "Type a prompt and press Generate; steps, CFG scale and seeds are optional."
first_release: "2026-09"
first_release_confidence: high
last_update: "2026-10"
last_update_note: "Steam release 27 Sep 2026; 5 Oct 2026 news announces 2.5 in development (Infinite Radio, SFX generator, model upgrade)"
added: 2026-12-09
differentiators:
  - text: "Generates whole tracks up to two minutes long from a text prompt, as a standalone Windows app rather than a plug-in."
    vs: &peers [alexander-zolotov-virtual-ans-3, audiothing-noises, magenta-ddsp-vst, neutone-morpho, newfangled-audio-generate, nu-cat, raylib-rfxgen, semilla-ai, sonic-charge-synplant-2, spitfire-audio-artist-collaborations, spitfire-audio-mercury, spitfire-audio-resonate, spitfire-audio-tenebra, tekit-audio-dubsiren, tensorpunk-mace, tensorpunk-vaelis, u-and-i-software-metasynth, u-he-triple-cheese, vendaval, vesperplatte, sfxengine]
  - text: "Marks every file as AI-generated in its audio tags and with a signed C2PA Content Credential, for distributors that ask."
    vs: *peers
  - text: "Queues batches of variations of one prompt, each with its own seed, with negative prompts, key, tempo and genre settings."
    vs: *peers
keywords:
  - k: generative
    why: "Every track is written by a diffusion model from your prompt and seed."
  - k: automatic
    why: "A full two-minute piece renders in about a second on a fast GPU."
  - k: high-level
    why: "You describe the music in words rather than playing or programming it."
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://store.steampowered.com/app/5065060/
stores:
  - label: "Steam"
    url: https://store.steampowered.com/app/5065060/
links:
  - label: "Stable Audio (Stability AI)"
    url: https://stability.ai/stable-audio
images:
  - src: /images/tools/jsm-digital-engineering-rippusion/ui-1.webp
    alt: "Rippusion main window: prompt and negative prompt, generation steps, CFG and seed, style, key, tempo and duration, batch variations and output settings"
    source: "Image: JSM Digital Engineering"
    permission: "official store page, https://store.steampowered.com/app/5065060/ (screenshot), downloaded 2026-12-09"
  - src: /images/tools/jsm-digital-engineering-rippusion/ui-2.webp
    alt: "Rippusion rendering a batch of five variations of a lo-fi hip hop prompt on the GPU"
    source: "Image: JSM Digital Engineering"
    permission: "official store page, https://store.steampowered.com/app/5065060/ (screenshot), downloaded 2026-12-09"
demos: []
mentions: []
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
      note: "Steam has its own discussion board for the app"
  channels: []
  sentiment: "No Steam reviews yet (9 Dec 2026)."
used_by: []
---

## Summary
A Windows app that turns a text prompt into an original music track on your own PC. It ships with Stability AI's Stable Audio 3 Small (Music) model and runs it offline on an NVIDIA GPU or, more slowly, on the CPU, rendering up to two minutes per track as 16-bit WAV at up to 48 kHz. You can add negative prompts, genre, key and tempo, fix seeds and save presets. It's for creators who want royalty-free background music without a cloud service or subscription.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- text-to-music → suggest: generative (used)

## Missing / to check
- Risk label: new app (Sep 2026) from a developer with no website, other products or track record found; bundles a third-party model. Revisit once reviews or a developer site exist.
- Shelf: a finished app around an AI model, so not Code › AI music models; filed beside Tensorpunk MACE (prompt-to-sample generation). It makes full tracks rather than playable sounds; Workstations › New & experimental is the alternative.
- No YouTube videos found (Steam trailer only). Mentions: none found.
- Stability AI Community License terms (free under US$1M annual revenue) are the model's; check whether they reach users of the app.
- Used by: none found; not expected.

## History
- 2026-12-09 created and published by agent from Steam (Audio Production tag / 'make music' search) sent by Gad. Filed under Instruments › Experimental: the developer calls it "your personal AI music engine"; generation by a neural model rather than conventional synthesis. Facts from the Steam page, API, AI disclosure and system requirements.
- 2026-12-09 peer re-check (Steam round): sfxengine joined the shelf; differentiators still hold, added to `vs`.
- 2026-12-10 audit: removed a stray `</content>` line left in the file when it was written; it showed as text on the page (mechanical, Claude).

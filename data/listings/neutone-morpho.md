---
schema_version: 13
name: "Neutone Morpho"
slug: neutone-morpho
developer: Neutone
developer_note: "Japanese AI audio company that began as a project inside Tokyo's Qosmo lab; also makes the free Neutone FX host"
category: instruments/experimental
tags: [ai]
platforms: [macOS, Windows]
platforms_note: "macOS 12.0 or later · Windows 10 and 11 · Apple M1 or equivalent CPU recommended · tested in Ableton Live, Logic Pro, Bitwig Studio, Studio One, Cubase and Reaper"
formats: [VST3, AU]
price_model: freemium
prices:
  - { label: "Free", usd: 0, note: "five models, plus a 7-day trial of the full model library" }
  - { label: "Starter", usd: 39, note: "one-time; lets you train custom models" }
  - { label: "Full Bundle", usd: 99, note: "one-time; 32+ models and custom training" }
price_note: "Prices from neutone.jp (via search results, 8 Dec 2026), tax included · the free version is downloaded from the Morpho page · custom model training needs a paid licence"
difficulty: intermediate
difficulty_reason: "Load a model and play audio through it; getting musical results means choosing source sounds and shaping four macros or the advanced controls, and training your own models is a further step."
first_release: "2024-04"
first_release_confidence: medium
last_update: "2024"
last_update_note: "Free public beta Feb 2024 and V1 on 26 Apr 2024 (Sonicstate, via search); version 1.1 added custom model training and KVR lists v1.1.4, dates not read"
added: 2026-12-08
keywords:
  - k: experimental
    why: "Turns any incoming sound into the timbre of a trained AI model, such as taiko drums or a voice."
  - k: real-time
    why: "Neutone calls it a 'real-time Tone Morphing plugin': it re-synthesises live input as it plays."
  - k: playful
    why: "A Serendipity macro and models like 'Epic taiko drums with the flip of a coin' invite trial and accident."
differentiators:
  - text: "A free tier with five models, and paid one-time licences that unlock 32+ models and custom training."
    vs: &peers [alexander-zolotov-virtual-ans-3, audiothing-noises, magenta-ddsp-vst, semilla-ai, sonic-charge-synplant-2, spitfire-audio-artist-collaborations, spitfire-audio-mercury, spitfire-audio-resonate, spitfire-audio-tenebra, tensorpunk-mace, tensorpunk-vaelis, u-and-i-software-metasynth, u-he-triple-cheese, newfangled-audio-generate, raylib-rfxgen, vesperplatte, vendaval, nu-cat, tekit-audio-dubsiren, sfxengine, jsm-digital-engineering-rippusion]
  - text: "Trains custom models from your own recordings through Neutone's service, with no code or GPU needed."
    vs: *peers
  - text: "Its models include taiko drums made with player Isaku Kageyama, and Roland's Project LYDIA pedal prototype runs Morpho models."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://neutone.jp/morpho
stores: []
links:
  - label: "Neutone Morpho (free version and plans)"
    url: https://neutone.jp/morpho
  - label: "Morpho FAQ"
    url: https://neutone.jp/morpho/faq
  - label: "Neutone store"
    url: https://neutone.jp/store
images:
  - src: /images/tools/neutone-morpho/ui-1.webp
    alt: "Neutone Morpho with a model loaded: input and output meters, a central model display (with a video caption 'English Voice' over it), noise gate, limiter and Global Mix controls"
    source: "Image: Neutone"
    permission: "official video thumbnail, https://www.youtube.com/watch?v=YmQv9Fs87eE (Neutone channel), cropped to the plug-in window, downloaded 2026-12-08; neutone.jp not reachable from this session"
demos:
  - title: "Neutone Morpho, real-time Tone Morphing plugin, has arrived!"
    youtube_id: "CI79qnstFN0"
    source: "Neutone (YouTube)"
    official: true
  - title: "Introduction to Tone Morphing with Neutone Morpho"
    youtube_id: "mOTUNL3XOqs"
    source: "Neutone (YouTube)"
    official: true
  - title: "Train your own tone morphing models with Neutone Morpho"
    youtube_id: "RRgKWE44k4o"
    source: "Neutone (YouTube)"
    official: true
  - title: "Morphing Drums"
    youtube_id: "YmQv9Fs87eE"
    source: "Neutone (YouTube)"
    official: true
  - title: "This TRAINABLE plugin is the future of sound design"
    youtube_id: "L9xd4fZoPRM"
    source: "Neutone (YouTube)"
    official: true
  - title: "Neutaiko Drums | Neutone Morpho & Isaku Kageyama"
    youtube_id: "Sg2w2t030H8"
    source: "Isaku Kageyama (YouTube)"
    official: false
  - title: "Noisy cable #sounddesign with Neutone Morpho"
    youtube_id: "kYLDtQi6pYg"
    source: "Neutone (YouTube)"
    official: true
    kind: short
mentions:
  - outlet: "Sonicstate"
    title: "Neutone Morpho V1 Released"
    url: https://sonicstate.com/news/2024/04/26/neutone-morpho-v1-released/
    date: "2024-04-26"
    note: "Version 1 launch after a free public beta in February 2024."
  - outlet: "MusicTech"
    title: "Guilt-Free AI: These 6 AI music tools actually pay the artists behind them"
    url: https://musictech.com/guides/buyers-guide/best-ethical-ai-music-plugins/
    note: "Buyer's guide listing Morpho among AI music tools that pay the artists behind their models."
  - outlet: "Gearnews"
    title: "Roland Project LYDIA Phase 2: The AI Pedal That Makes Your Guitar Sound Like a Trumpet - in Realtime!"
    url: https://www.gearnews.com/roland-project-lydia-synths/
    note: "Roland's prototype pedal built on Neutone's tone-morphing models."
community:
  places:
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@neutone_jp
used_by: []
---

## Summary
An AI effect plug-in that re-synthesises whatever you feed it in the timbre of a trained neural model: beatbox into taiko drums, a voice into an instrument, noise into texture. You pick a model, then shape it with four macro knobs (such as Serendipity for randomness) or advanced controls, with a noise gate, limiter and dry/wet mix around it. Paid licences add a larger model library and let you train models from your own sounds through Neutone's service. It's for sound designers and producers who want to turn one sound into another live.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- timbre-transfer, tone-morphing → not on the Feels list

## Missing / to check
- Network: neutone.ai redirects to neutone.jp, which this session can't reach (proxy block). Prices, system requirements and model counts come from search-result excerpts of neutone.jp pages, which disagree in places (store showed the Starter tier at $29 against $39; an older blog post said the free demo had four models). Re-read neutone.jp/morpho and the store.
- Formats: VST3 and AU on Mac, VST3 on Windows (Plugin Boutique listing via search); KVR also lists a standalone app; not confirmed on the official page.
- Shelf: it processes incoming audio, so it works as an effect; filed under Instruments › Experimental as assigned, next to DDSP-VST and Semilla, which also re-synthesise audio through neural models. Effects › Spectral & granular would be the effects alternative.
- Last update date not read (v1.1.4 on KVR, via search).
- Image is a cropped frame from an official video thumbnail; a caption overlay ("English Voice") sits over the model display. Replace with a clean screenshot from neutone.jp.
- Community: Discord or forum not checked on the official site (blocked).
- Famous use: none found; the Isaku Kageyama taiko models are a developer collaboration.

## History
- 2026-12-08 created and published by agent (batch 11b, thin shelves), requested by Gad; filed under Instruments › Experimental (tag ai): described as "a real-time Tone Morphing plugin" that transforms timbre with AI models. Facts from search results (neutone.jp pages, Sonicstate, MusicTech, Gearnews, KVR, Plugin Boutique), YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peers (audiothing-noises) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `alexander-zolotov-virtual-ans-3` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (tensorpunk-mace, tensorpunk-vaelis); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peer `newfangled-audio-generate` after merging main: still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (raylib-rfxgen, vesperplatte, vendaval, nu-cat, tekit-audio-dubsiren); still hold, `vs` updated (Claude).
- 2026-12-09 peer re-check (Steam round): sfxengine joined the shelf; differentiators still hold, added to `vs`.
- 2026-12-09 differentiators re-checked against new shelf peer(s) jsm-digital-engineering-rippusion (Steam round): still hold, `vs` updated (Claude).

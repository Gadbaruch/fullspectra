---
schema_version: 13
name: "HeartMuLa"
slug: heartmula
developer: HeartMuLa
developer_note: "Research team led by Dongchao Yang (The Chinese University of Hong Kong) with contributors from Peking University and Scale Global / Ario (arXiv paper 2601.10547)"
category: code/ai-music-models
platforms: [Linux, Windows, macOS]
platforms_note: "Python package (Python 3.10 recommended) with inference scripts; a CUDA GPU is assumed (the README's tips cover splitting the model across two GPUs) · weights on Hugging Face and ModelScope · demo Spaces on Hugging Face and ModelScope · community ComfyUI node"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free: code and model weights on GitHub, Hugging Face and ModelScope · the team also runs a separate hosted web app (heartmula.com) with free daily credits"
licence: "Code and model weights: Apache-2.0 (since 20 Jan 2026, per the README)"
difficulty: advanced
difficulty_reason: "You install a Python package, download several checkpoints and run generation scripts with lyrics and tag files; a capable GPU is needed."
first_release: "2026-01"
first_release_confidence: high
last_update: "2026-09"
last_update_note: "16 Sep 2026: MuLaCover cover and remix model released (README news); the recommended song model is HeartMuLa-oss-3B-happy-new-year (13 Feb 2026). First release of HeartMuLa-oss-3B, HeartCodec-oss and HeartTranscriptor-oss on 14 Jan 2026; paper revised 7 Jul 2026 (arXiv v3)."
added: 2026-12-09
tags: [ai, open-source]
differentiators:
  - text: "Released as a family: the song model plus a 12.5 Hz music codec, a lyrics-transcription model and an audio–text matching model, HeartCLAP."
    vs: &peers [ace-step, audioldm-2, basic-pitch, demucs, diffrhythm, magenta-realtime, musicgen, rave, spleeter, stable-audio-open, yue]
  - text: "Code and all model weights are Apache-2.0, with no non-commercial or revenue limits on the licence."
    vs: *peers
  - text: "A companion model, MuLaCover (Sep 2026), makes cover versions and remixes from reference audio or melody and chord MIDI, keeping or replacing the lyrics."
    vs: *peers
keywords:
  - k: generative
    why: "Generates whole songs with vocals from lyrics and style tags."
  - k: automatic
    why: "A script turns a lyrics file and a tag file into a finished MP3 with no further input."
  - k: high-level
    why: "You describe the song in words and tags rather than writing notes or sounds."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://github.com/HeartMuLa/heartlib
stores: []
links:
  - label: "Code (GitHub)"
    url: https://github.com/HeartMuLa/heartlib
  - label: "Project page and audio demos"
    url: https://heartmula.github.io/
  - label: "Paper (arXiv)"
    url: https://arxiv.org/abs/2601.10547
  - label: "Weights (Hugging Face)"
    url: https://huggingface.co/HeartMuLa/HeartMuLa-oss-3B-happy-new-year
  - label: "Demo Space (Hugging Face)"
    url: https://huggingface.co/spaces/HeartMuLa/heartmula
  - label: "MuLaCover (GitHub)"
    url: https://github.com/HeartMuLa/MuLaCover
images: []
demos:
  - title: "HeartMuLa: A Family of Open Sourced Music Foundation Models"
    youtube_id: "QebE-jVc0Ic"
    source: "xyx (YouTube; embedded on the official project page)"
    official: false
  - title: "This Shouldn’t Be Possible… Open Source AI Music (SUNO LEVEL)"
    youtube_id: "ff1SwJAwGM8"
    source: "MattVidPro (YouTube)"
    official: false
  - title: "HeartMuLa Installation Guide | Open-Source Music Generator"
    youtube_id: "2ItjbAyvF3s"
    source: "TheAIHobbyGuy | Get Going Fast (YouTube)"
    official: false
  - title: "HeartMula Music AI Model In ComfyUI - The Next Level AI Music And It's Fun!"
    youtube_id: "F9LFAeUbBIs"
    source: "Benji’s AI Playground (YouTube)"
    official: false
mentions:
  - outlet: arXiv
    title: "HeartMuLa: A Family of Open Sourced Music Foundation Models"
    url: https://arxiv.org/abs/2601.10547
    date: "2026-01"
    note: "The team's paper on the codec, song model, transcriber and HeartCLAP, with benchmarks against other systems."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/Nf7SRkmWAE
      note: "Linked from the GitHub README; a WeChat group is also mentioned"
    - type: Issue tracker
      status: official
      url: https://github.com/HeartMuLa/heartlib/issues
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
---

## Summary
An open-source family of music models whose main model, HeartMuLa, generates full songs with vocals from lyrics and style tags, in many languages and up to several minutes long. You install the Python package, download the 3B checkpoint and the HeartCodec decoder, and run a script that renders an MP3; the family also includes a lyrics transcriber, an audio–text embedding model and a cover/remix model. It's for developers, researchers and tinkerers who want to run or build on song generation locally.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- song generation / text-to-music → suggest: new (function words, probably not Feels)

## Missing / to check
- Images: none. The model has no interface of its own; the project page shows only an architecture figure and the logo, and the Hugging Face demo Space wasn't screenshotted in this session. Official places checked: GitHub README, heartmula.github.io.
- heartmula.com (the team's hosted web app, linked from the README) wasn't reachable here and isn't listed.
- Hardware: the README gives no minimum VRAM; YouTube creators mention 8–12 GB for the 3B model (not verified).
- The README claims an internal 7B version is comparable with Suno; that's a self-reported claim about an unreleased model, so it isn't repeated in the listing.
- Demo QebE-jVc0Ic is embedded on the official project page but posted by the channel "xyx", so it's marked unofficial.
- Reddit, Instagram and TikTok: not checked beyond web search. Famous use: none found.

## History
- 2026-12-09 created and published by agent (batch 13b, thin shelves), requested by Gad. Replaces Tencent SongGeneration (LeVo), whose GitHub files returned 404 from this session. Filed under Code › AI music models: a raw model family run from Python code and checkpoints. Facts from the GitHub README and LICENSE (via raw.githubusercontent.com), heartmula.github.io, arXiv 2601.10547 (abstract and HTML paper: authors, revision dates) and YouTube oEmbed.

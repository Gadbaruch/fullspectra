---
schema_version: 13
name: RAVE
slug: rave
developer: ACIDS team, IRCAM
developer_note: "Research group at IRCAM in Paris (Antoine Caillon and Philippe Esling's team); also behind nn~ for Max and Pure Data"
category: code/ai-music-models
platforms: [Linux, macOS, Windows]
platforms_note: "Python/PyTorch for training (GPU) · trained models run live in Max and Pure Data via nn~, in a DAW via the RAVE VST beta (Forum IRCAM), and on small boards like Raspberry Pi"
formats: [Library]
price_usd: 0
price_model: free
price_note: "Free; code licensed CC BY-NC 4.0 (non-commercial). Pretrained models are downloadable from the ACIDS site"
licence: "Code and models: CC BY-NC 4.0 (non-commercial; repository licence — the pretrained-models page states no separate licence)"
difficulty: expert
difficulty_reason: "Training your own model takes hours of audio, a GPU and command-line work; playing pretrained models in Max or the VST is easier."
first_release: "2021"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Repository pushed 5 Dec 2026; README refers to v2.4. Last tagged release v2.3.1 (Dec 2023, GitHub)"
added: 2026-12-07
differentiators:
  - text: "Learns a timbre from your recordings and turns any incoming sound into it, live."
    vs: &peers [ace-step, audioldm-2, basic-pitch, demucs, diffrhythm, heartmula, magenta-realtime, musicgen, spleeter, stable-audio-open, yue]
  - text: "Runs in Max, Pure Data, DAWs and small embedded boards."
    vs: *peers
keywords:
  - k: real-time
    why: "Variational autoencoder built to stream audio live, fast enough for performance."
  - k: experimental
    why: "Timbre transfer: play any sound through a model of drums, voice or strings."
  - k: low-level
    why: "Train on your own recordings and explore the model's latent space directly."
  - k: generative
    why: "Priors and latent manipulation produce new material from a trained model."
industry_use: used by notable artists
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://github.com/acids-ircam/RAVE
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/acids-ircam/RAVE
  - label: Documentation
    url: https://acids-rave.readthedocs.io/en/latest/
  - label: Pretrained models
    url: https://acids-ircam.github.io/rave_models_download
  - label: RAVE VST (Forum IRCAM)
    url: https://forum.ircam.fr/projects/detail/rave-vst/
images:
  - src: /images/tools/rave/logo.webp
    alt: "RAVE logo"
    source: "Image: ACIDS (IRCAM)"
    permission: "official repo, https://github.com/acids-ircam/RAVE (docs/rave.png), downloaded 2026-12-07"
demos:
  - title: "IRCAM Tutorials / RAVE - Neural Synthesis in a DAW"
    youtube_id: "HC0L5ZH21kw"
    source: "Ircam (YouTube)"
    official: true
  - title: "IRCAM Tutorials / RAVE - Neural Synthesis in Max"
    youtube_id: "Dy1WTc022rQ"
    source: "Ircam (YouTube)"
    official: true
  - title: "IRCAM Tutorials / RAVE - Training a model"
    youtube_id: "MlbkSMLoWBk"
    source: "Ircam (YouTube)"
    official: true
  - title: "Realtime Neural Audio Synthesis - RAVE + nn~ #1"
    youtube_id: "dMZs04TzxUI"
    source: "Acids Team - Ircam (YouTube)"
    official: true
mentions:
  - outlet: "MusicRadar"
    title: "\"Everything starts from the drums\": How Arthur Hnatek turns live drum jams into leftfield techno using Ableton, hardware samplers and self-trained AI"
    url: https://www.musicradar.com/music-tech/everything-starts-from-the-drums-how-arthur-hnatek-turns-live-drum-jams-into-leftfield-techno-using-ableton-hardware-samplers-and-self-trained-ai
    date: "2026-12"
    note: "Hnatek trained a RAVE-based model on his own drum recordings."
community:
  places:
    - type: Forum (Forum IRCAM discussion)
      status: official
      url: https://discussion.forum.ircam.fr/c/rave-vst/651
    - type: GitHub Issues
      status: official
      url: https://github.com/acids-ircam/RAVE/issues
    - type: Discord
      status: none-found
  channels: []
used_by:
  - who: "Arthur Hnatek (drummer and producer)"
    what: "Trained a RAVE-based model on his own drum recordings for his techno tracks (MusicRadar, Dec 2026)"
    source_url: https://www.musicradar.com/music-tech/everything-starts-from-the-drums-how-arthur-hnatek-turns-live-drum-jams-into-leftfield-techno-using-ableton-hardware-samplers-and-self-trained-ai
used_by_note: "Read at source."
---

## Summary
A real-time neural audio model from IRCAM's ACIDS team. You train it on a set of recordings (drums, a voice, an instrument) and it learns to turn any incoming sound into that timbre, live. Trained models run in Max and Pure Data via nn~, in DAWs through a VST, and even on small embedded boards. Free for non-commercial use.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- timbre-transfer → suggest: new

## Missing / to check
- Licence: repository LICENSE file is CC BY-NC 4.0 (read 7 Dec 2026). The pretrained-models page shows no licence text; assumed same. Confirm with IRCAM before approving.
- Developer names (Caillon, Esling) from memory of the RAVE paper, not read on a page this session.
- Overlap: Neutone and other plugins host RAVE models; maybe related links later.
- Images: official logo (code-tool rule: no official editor or interface screenshot found); replace with one if it appears.

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under AI music models; the README calls it "Realtime Audio Variational autoEncoder".
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 official logo added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer `heartmula` (batch 13b): still hold, `vs` updated (Claude).

---
schema_version: 13
name: MusicGen (AudioCraft)
slug: musicgen
developer: Meta (FAIR)
developer_note: "Released by Meta's AI research lab as part of the AudioCraft library, alongside AudioGen and EnCodec"
category: code/ai-music-models
platforms: [Linux, macOS, Windows]
platforms_note: "Python/PyTorch library; a recent NVIDIA GPU is recommended for the larger models · also runs through Hugging Face Transformers"
formats: [Library]
price_usd: 0
price_model: free
price_note: "Free to download; weights are non-commercial (CC BY-NC 4.0), code is MIT"
licence: "Weights: CC BY-NC 4.0 (non-commercial) · Code: MIT"
difficulty: advanced
difficulty_reason: "Needs Python, PyTorch and ideally a GPU; community web UIs make generating easier but setup is still technical."
first_release: "2023-06"
first_release_confidence: high
last_update: "2026-03"
last_update_note: "AudioCraft repo last pushed Mar 2026 (GitHub); MusicGen weights on Hugging Face last updated Nov 2023"
added: 2026-12-07
differentiators:
  - text: "Generates short instrumental clips from text, and can follow a melody you give it."
    vs: &peers [ace-step, audioldm-2, basic-pitch, demucs, diffrhythm, heartmula, magenta-realtime, rave, spleeter, stable-audio-open, yue]
  - text: "Model weights are non-commercial only."
    vs: *peers
keywords:
  - k: generative
    why: "Generates music from a text prompt, optionally steered by a hummed or played melody."
  - k: high-level
    why: "Describe the style in words; the model handles everything below that."
  - k: experimental
    why: "A research release: short clips, instrumental only, and outputs vary widely."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://github.com/facebookresearch/audiocraft
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/facebookresearch/audiocraft
  - label: Model weights (Hugging Face)
    url: https://huggingface.co/facebook/musicgen-large
  - label: Weights licence
    url: https://github.com/facebookresearch/audiocraft/blob/main/LICENSE_weights
images:
  - src: /images/tools/musicgen/ui-1.webp
    alt: "MusicGen demo: text prompt, optional melody upload and Generate button"
    source: "Image: screenshot of the official demo"
    permission: "screenshot of Meta's official Hugging Face Space https://huggingface.co/spaces/facebook/MusicGen, taken 2026-12-07 at Gad's request; no official image exists"
demos:
  - title: "Meta AudioCraft Tutorial  Generate Professional Royalty Free Loops and Tracks via AI"
    youtube_id: "8W3vHIOcfHY"
    source: "Everything AI (YouTube)"
    official: false
  - title: "How To Install Audiocraft Locally - Meta's FREE And Open AI Music Gen"
    youtube_id: "_OVi1sE1yiA"
    source: "Matthew Berman (YouTube)"
    official: false
  - title: "MusicGen Tutorial – Remix Any Song with this free AI Music Maker – Audiocraft Plus"
    youtube_id: "7wjNoudmdXE"
    source: "AI Voice Tutor (YouTube)"
    official: false
mentions:
  - outlet: "TechCrunch"
    title: "Meta open sources an AI-powered music generator"
    url: https://techcrunch.com/2023/06/12/meta-open-sources-an-ai-powered-music-generator/
    date: "2023-06"
    note: "Launch coverage; notes the code is MIT and the models non-commercial."
  - outlet: "MusicTech"
    title: "Meta's MusicGen AI tool has been trained on 20,000 hours of music"
    url: https://musictech.com/news/music/meta-ai-tool-trained-on-20000-hours-music-gen/
    date: "2023-06"
    note: "On the licensed training data behind the model."
  - outlet: "MusicRadar"
    title: "AI music wars: Meta takes on Google and releases its own AI music generator - but whose is better?"
    url: https://www.musicradar.com/news/meta-google-ai-music-wars-musicgen
    date: "2023-06"
    note: "Compares MusicGen with Google's MusicLM."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/facebookresearch/audiocraft/issues
    - type: Hugging Face discussions
      status: official
      url: https://huggingface.co/facebook/musicgen-large/discussions
    - type: Discord
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
Meta's open text-to-music model, part of the AudioCraft research library. Type a description (genre, mood, instruments) and it generates a short instrumental clip; it can also follow a melody you provide. The code is MIT but the model weights are non-commercial only, so it suits experiments and research rather than releases.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- text-to-music → suggest: new

## Missing / to check
- Licence read from the AudioCraft README (7 Dec 2026): "The models weights in this repository are released under the CC-BY-NC 4.0 license". Hugging Face cards tag cc-by-nc-4.0.
- TechCrunch blocks automated fetches; title and date from search results.
- Training data: Meta says 20,000 hours of licensed music (MusicTech). Not repeated on the page.
- Images: a screenshot of the official Hugging Face demo (facebook/MusicGen).

## History
- 2026-12-07 draft created by agent (Code batch), requested by Gad. Filed under AI music models; listed in the taxonomy sample for this shelf.
- 2026-12-07 published by Claude (no approval step since 7 Dec 2026)
- 2026-12-07 screenshot of the official demo Space added (Gad: fix listings with no images)
- 2026-12-08 backfilled to v13 (judgement, Claude): 2 differentiators, checked against all 9 other live listings on the shelf. Facts from the listing's own summary and fields.
- 2026-12-09 differentiators re-checked against new shelf peer `heartmula` (batch 13b): still hold, `vs` updated (Claude).

---
schema_version: 14
name: "MiniMax Music 3"
slug: minimax-music-3
developer: "MiniMax"
category: code/ai-music-models
platforms: [Linux]
platforms_note: "Python; inference needs an NVIDIA CUDA GPU · about 22 GB of VRAM with CPU offloading, or 8 GB when the language model is streamed layer by layer (slower), per the model card · weights about 57 GB · runs as a local server with SGLang-Omni, in Hugging Face Diffusers, or as a ComfyUI workflow · free demo Space on Hugging Face"
formats: [Library]
price_usd: 0
price_model: free
price_note: "Free download of the weights and inference code from Hugging Face, no account needed (read 19 Dec 2026); the licence is a custom community licence, not an open-source one"
licence: "Weights and inference code: MiniMax-Music3 Community License. Commercial use is allowed, but a commercial product or service must show \"MiniMax-Music3\" prominently in its interface, and needs MiniMax's written permission above US$20 million yearly revenue. Anyone offering generation to others must keep safeguards against infringing or prohibited uses. The Acceptable Use Policy bans, among other things, military use and posting machine-generated content publicly without clearly saying so · SGLang-Omni runtime: Apache-2.0"
difficulty: advanced
difficulty_reason: "You set up a Python serving stack or ComfyUI, download about 57 GB of weights and need a CUDA GPU; prompts work best as structured captions."
first_release: "2026-08"
first_release_confidence: high
last_update: "2026-08"
last_update_note: "Weights and Diffusers pipeline added 13 Aug 2026 (Hugging Face commit history); later edits to the model card are documentation only (last 26 Oct 2026)"
added: 2026-12-19
keywords:
  - k: generative
    why: "Writes a whole song with vocals from lyrics and a description."
  - k: high-level
    why: "You describe genre, vocals and arrangement in words; it handles the notes and sound."
  - k: automatic
    why: "One request returns a finished stereo WAV of up to five minutes."
peers_checked: 2026-12-20
differentiators:
  - text: "Takes a structured caption with separate parts for overall style, vocal details and arrangement, so you can describe how the instruments change from section to section."
  - text: "Heavy to run at home: about 57 GB of weights around an 8-billion-parameter language model, and NVIDIA CUDA GPUs only."
  - text: "Commercial use is allowed up to US$20 million in yearly revenue, provided products show the \"MiniMax-Music3\" name."
  - text: "Runs as a local server with an HTTP speech-style API (SGLang-Omni), as a Diffusers pipeline or as a ComfyUI template workflow."
tags: []
industry_use: "none found"
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-19
url: https://huggingface.co/MiniMaxAI/MiniMax-Music3
stores: []
links:
  - label: "Model weights and card (Hugging Face)"
    url: https://huggingface.co/MiniMaxAI/MiniMax-Music3
  - label: "Licence"
    url: https://huggingface.co/MiniMaxAI/MiniMax-Music3/blob/main/LICENSE
  - label: "GitHub (prompt-rewriter skill)"
    url: https://github.com/MiniMax-AI/MiniMax-Music3
  - label: "Demo Space (Hugging Face)"
    url: https://huggingface.co/spaces/MiniMaxAI/MiniMax-Music3
  - label: "Audio examples"
    url: https://minimax-ai.github.io/music3-demo/
  - label: "Announcement (MiniMax blog)"
    url: https://www.minimax.io/blog/minimax-music-3-0-next-generation-open-weights-production-ready-versatile-music-model
  - label: "Self-hosting guide (MiniMax docs)"
    url: https://platform.minimax.io/docs/guides/local-deploy-music-3
  - label: "ComfyUI tutorial"
    url: https://docs.comfy.org/tutorials/audio/minimax/minimax-music-3
images:
  - src: /images/tools/minimax-music-3/simple.webp
    alt: "MiniMax Music 3 demo, Simple mode: a one-line song idea, example prompts, an Instrumental switch and the song-length slider"
    source: "Image: MiniMax (Hugging Face Space)"
    permission: "screenshot of the official Hugging Face Space https://huggingface.co/spaces/MiniMaxAI/MiniMax-Music3, captured 2026-12-19; no official interface image exists (the model card shows only a banner and an architecture diagram)"
  - src: /images/tools/minimax-music-3/studio.webp
    alt: "MiniMax Music 3 demo, Studio mode: lyrics with section tags such as verse and chorus, and a lyrics-writing helper"
    source: "Image: MiniMax (Hugging Face Space)"
    permission: "screenshot of the official Hugging Face Space https://huggingface.co/spaces/MiniMaxAI/MiniMax-Music3 (Studio tab, the Space's own example lyrics), captured 2026-12-19"
demos:
  - title: "MiniMax-Music3: Open Music Generation Model Tested Locally"
    youtube_id: "heQ1GieWCL8"
    source: "Fahd Mirza (YouTube)"
    official: false
  - title: "Trying Minimax M3 - Best Open Weight AI Music Model Yet!"
    youtube_id: "-Ye71x8Yi3g"
    source: "MattVidPro (YouTube)"
    official: false
  - title: "The BEST local AI music generator is here!"
    youtube_id: "aUcDyeZgz_k"
    source: "AI Search (YouTube)"
    official: false
  - title: "MiniMax Music 3 on Low VRAM! Generate 6-Minute AI Songs | Full Local Setup"
    youtube_id: "wIEuEetJ2WQ"
    source: "AiThatSpeaks (YouTube)"
    official: false
mentions:
  - outlet: "ComfyUI blog"
    title: "MiniMax Music 3: State of the Art Open Weight Music Generation"
    url: https://blog.comfy.org/p/minimax-music-3-state-of-the-art
    date: "2026-08"
    note: "Comfy Org's launch post: what the model does and how to run it from the ComfyUI template workflow."
  - outlet: "GIGAZINE"
    title: "MiniMax has released 'MiniMax-Music3,' a music generation AI, for free"
    url: https://www.gigazine.net/gsc_news/en/20260814-minimax-music3
    date: "2026-08"
    note: "Tries the model with Japanese vocals; the free web demo ran out of quota quickly, while ComfyUI ran it locally."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.com/invite/DPC4AHFCBw
      note: "MiniMax's Discord, linked from the model card"
    - type: Hugging Face discussions
      status: official
      url: https://huggingface.co/MiniMaxAI/MiniMax-Music3/discussions
    - type: Subreddit
      status: none-found
used_by: []
---

## Summary
MiniMax's song-generation model, released as open weights. You give it lyrics marked with section tags such as verse and chorus, plus a description of the style, vocals and arrangement, and it renders a complete song with vocals of up to five minutes as a 32 kHz stereo WAV. A large language model plans the song's structure and a second stage turns it into audio. It's for developers and tinkerers with a capable NVIDIA GPU who want to run song generation locally, through a Python server, Diffusers or ComfyUI.

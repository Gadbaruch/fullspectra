---
schema_version: 14
name: "ACE Music V1 Flash"
slug: "ace-music-v1-flash"
developer: "ACE Studio"
developer_note: "Released under the ACE Music name; the model licence is from TimeDomain, the company behind ACE Studio"
category: "code/ai-music-models"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "Apple Silicon Macs · Windows and Linux on x64 · NVIDIA, AMD, Vulkan or CPU, from 8 GB of GPU memory · about 13 GB of disk"
formats: ["Standalone", "Library"]
price_usd: 0
price_model: "free"
price_note: "Free download from GitHub, no account (15 Dec 2026); the same team runs a hosted version at acemusic.ai"
licence: "Weights: ACE Music v1 Flash Community License (commercial use allowed up to $500,000 yearly revenue; music-generation services need a separate licence) · Code: Apache-2.0"
difficulty: "intermediate"
difficulty_reason: "Installers for each system, but a large model download and, on a Mac, a Terminal command to open it."
first_release: "2026-12"
first_release_confidence: "high"
last_update: "2026-12"
last_update_note: "v0.3.0 (GitHub release, 16 Dec 2026)"
keywords: [{"k": "generative", "why": "Writes a whole song from a description."}, {"k": "high-level", "why": "You describe style, language and lyrics; it handles notes and sound."}, {"k": "experimental", "why": "Lets you edit the written score, or change how many passes the model makes."}]
differentiators: [{"text": "Plays the song while it is still writing it, with first sound after 4 to 11 seconds on the machines its makers list."}, {"text": "Ships as a desktop app with a song library, alongside the command line and a local API."}, {"text": "Can write melody and chords as an editable score first, then sing your changed version or transpose it."}, {"text": "Open weights with limits: free to use commercially up to $500,000 in yearly revenue, but not to run a music-generation service."}]
tags: []
risk_label: "use at your own risk"
reality_confidence: "high"
peers_checked: 2026-12-19
industry_use: "none found"
url: "https://github.com/ACE-Music/ACE-Music-V1-Flash"
stores: []
links: [{"label": "Developer (GitHub)", "url": "https://github.com/ACE-Music/ACE-Music-V1-Flash"}, {"label": "Model weights (Hugging Face)", "url": "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash"}, {"label": "Licence", "url": "https://huggingface.co/ACE-Music/ACE-Music-V1-Flash/blob/main/LICENSE"}]
images: [{"src": "/images/tools/ace-music-v1-flash/compose.webp", "alt": "ACE Music V1 Flash app: compose panel, song library and the current song", "source": "Image: ACE Music", "permission": "official repo, https://github.com/ACE-Music/ACE-Music-V1-Flash (docs/images/app-page.png), 2026-12-15"}, {"src": "/images/tools/ace-music-v1-flash/prompts.webp", "alt": "ACE Music V1 Flash prompt examples filtered by language and style", "source": "Image: ACE Music", "permission": "official repo, https://github.com/ACE-Music/ACE-Music-V1-Flash (docs/images/app-prompts.png), 2026-12-15"}]
demos: [{"title": "ACE Music v1 Flash: One AI Sings the World, Locally", "youtube_id": "IuTVBPZBV9U", "source": "Fahd Mirza (YouTube)", "official": false}, {"title": "ACE Music V1 Flash in ComfyUI: NEW Local Suno That Can EDIT Your Songs!", "youtube_id": "UCwidSEGk3I", "source": "Corvo Labs (YouTube)", "official": false}, {"title": "ACE-Step 1.5 vs ACE Music V1 Flash: Enka, Same Prompt and Seed", "youtube_id": "TzGurbA8DEc", "source": "UKHYO Lab (YouTube)", "official": false}, {"title": "ACE Music V1 Flash makes full AI songs on your laptop", "youtube_id": "ooPxE1NAygE", "source": "Parth Garg (YouTube)", "official": false}]
mentions: []
community: {"places": [{"type": "Discord", "status": "official", "url": "https://discord.gg/PeWDxrkdj7", "note": "linked from the README"}, {"type": "GitHub Issues", "status": "official", "url": "https://github.com/ACE-Music/ACE-Music-V1-Flash/issues"}]}
used_by: []
used_by_note: "None found."
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-15
added: 2026-12-15
---

## Summary
A text-to-song model that runs on your own computer. Describe a song, add lyrics if you like, and it writes up to ten minutes of music with sung vocals, playing the result while it is still being made. It comes as a desktop app, a local web page and a command line.

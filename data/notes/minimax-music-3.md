# MiniMax Music 3: curator notes

For data/listings/minimax-music-3.md. Never shown on the site.

## Pending keywords
- text-to-music / song generation → suggest: new (function words, probably not Feels)

## Missing / to check
- Platforms: the model card says inference needs CUDA and MiniMax's self-hosting guide targets Linux. ComfyUI also runs on Windows with NVIDIA cards, but MiniMax doesn't say so; Windows left out until confirmed. A Japanese YouTube video title claims it works on Mac; not verified, not listed.
- Hardware: VRAM figures (about 22 GB with CPU offloading, 8 GB with layer streaming) are from the Diffusers section of the model card. MiniMax's self-hosting guide uses one H200 as its reference and publishes no VRAM minimum.
- The MiniMax blog says the Global LLM starts from "Qwen3.5-8B"; the model card and licence say Qwen3-8B. The listing names neither.
- Hosted version: a search summary said MiniMax's paid music API closed to new users on 20 Aug 2026; that page wasn't read, so nothing hosted is listed.
- The model card calls itself "high-performance" and makes quality claims; left out. No ModelScope mirror is linked by MiniMax (per its self-hosting guide, reviewed 26 Aug 2026).
- Images: no official interface image exists (the model card has a banner, a logo and an architecture diagram; the blog has a banner, a diagram and logos). Both images are screenshots of MiniMax's own Hugging Face Space, captured 19 Dec 2026, uncropped. Official places checked: Hugging Face model card, GitHub repo (figures/), MiniMax blog post.
- The Hugging Face Space runs on the `diffusers-internal-dev-minimax-music3` domain too, so it was probably built with the Hugging Face Diffusers team; it sits under the MiniMaxAI organisation, so it's treated as official.
- Reddit couldn't be searched from this session (blocked); KVR forum threads exist (kvraudio.com/forum/viewtopic.php?t=632570) but weren't read. Instagram/TikTok not checked. Famous use: none found (only a general search).
- Older MiniMax music models (Music 1.5, 2.0) were API-only and aren't listed; not duplicates. `ultimate-music-studio` already mentions this model in its licence and differentiators.

## History
- 2026-12-19 created and published by agent loop (queue: Hugging Face). Filed under Code › AI music models: a raw model (weights plus inference recipes for SGLang-Omni, Diffusers and ComfyUI) that the developer describes as "a music generation model" with "open weights"; no finished app of its own. Facts from the Hugging Face model card, LICENSE and commit history (HF API), GitHub README (raw), MiniMax blog post of 13 Aug 2026, MiniMax self-hosting guide, ComfyUI blog and docs, GIGAZINE, and YouTube oEmbed. Differentiators checked against every peer in this category (ace-step, ace-music-v1-flash, audioldm-2, basic-pitch, demucs, diffrhythm, heartmula, inspiremusic, magenta-realtime, musicgen, rave, spleeter, stable-audio-open, yue); no peer's claim is contradicted, so no peer was changed.
- 2026-12-20 peers re-checked against new listing stable-audio-3: no differentiator needed rewriting.
- 2026-12-30 peer check against MIDI-GPT: comparative claims searched, nothing to change (agent loop).
- 2026-12-30 peer check against latentscore: comparative claims searched, nothing to change (agent loop).

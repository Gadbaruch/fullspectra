# theDAW: curator notes

For data/listings/thedaw.md. Never shown on the site.

## Pending keywords
(none: all keywords are from the shared Feels list)
- audio-reactive visuals, XR → covered by `audiovisual`; `immersive` considered for the Quest 3 companion but left out (the XR part is a separate app)

## Missing / to check
- Installers: whether the Windows .exe and macOS .dmg are signed was not checked; labelled "use at your own risk" (young project, ~6 months old, nothing installed). The macOS build is Apple Silicon only (arm64 .dmg).
- No commits since 6 Oct 2026 and no app release since v0.2.0 (16 Sep 2026); a SoundFont release (soundbank-orchestra-1.0.0) followed on 30 Sep 2026. The README still says "active development". Re-check in a few months.
- The repo's LICENSE file is MIT but its copyright line names Stability AI (2026), likely carried over from Stability's stable-audio code; GitHub reports MIT.
- The USER_GUIDE says the `small` model falls back to "a public ungated mirror of the same weights" when the gated official Hugging Face repo isn't accessible. Stable Audio 3 is under the Stability AI Community License (gated on Hugging Face); whether that mirror is sanctioned by Stability AI was not checked.
- Licences read on 19 Dec 2026: Stable Audio 3 (Hugging Face LICENSE.md, stabilityai/stable-audio-3-small-music; tag `stable-audio-community`; registration for commercial use, $1M revenue cap), Magenta RealTime 2 (google/magenta-realtime-2 model card: code Apache 2.0, weights CC BY 4.0), MMS (fairseq examples/mms README: code and weights CC-BY-NC 4.0), Whisper (openai/whisper, MIT), Demucs (facebookresearch/demucs, MIT, archived; weights licence not checked). T5Gemma (text encoder shipped with SA3, LICENSE_GEMMA) and any other models the app uses (e.g. for audio-to-MIDI, LoRA training, the RAG assistant) were not checked. The docs also mention SoulX-Singer (Apache 2.0) in integration plans; whether it ships was not confirmed, so it is left out.
- gantasmo.com returned only its title ("GANTASMO — The Ghost in the Machine") to our fetch, so `url` is the GitHub repo, where the free download is visible.
- Press: one search of review/news outlets (cdm, KVR, Synthtopia, MusicRadar, Gearnews, Rekkerd, BPB, MusicTech) found nothing. The only third-party pages read: Music Hackspace Boston hackathon page (3rd place, Stability AI challenge) and Magenta's "From Hackathons to Instruments: MRT2 Out in the World" (24 Jul 2026), which links GANTASMO's magenta-rt2-nvidia port without naming theDAW. A Pinokio post by GANTASMO (developer's own text) also exists.
- Demos: only the Music Hackspace hackathon presentation was found; the GANTASMO YouTube channel's own theDAW videos (if any) were not found in search. The video title says "Winning Presentation"; the event page lists theDAW third.
- Reddit (blocked for our search), Instagram/TikTok and Equipboard not checked. Used by: none found (one search; tool is six months old).
- Industry use: none found.
- Classification alternative: the developer calls it a "Full-featured DAW, DJ, and VJ app"; it could fit workstations/full-daws, but its AI-first design and DJ/VJ/XR mix put it with the other AI-centred studios in New & experimental.

## History
- 2026-12-19 created and published by agent loop (queue: GitHub topics search)
- 2026-12-19 filed under workstations/new-experimental: GitHub description "Full-featured DAW, DJ, and VJ app" built on Stable Audio 3 and Magenta RT2; README "a free music studio that runs on your own computer"; placed beside the AI-centred studios Remiqora, Ultimate Music Studio, Resonant and Suno Studio
- 2026-12-19 differentiators written after reading all 42 live listings in workstations/new-experimental (closest: chipforge and mazetools-soniface for visuals, dj-studio for DJ mixing, ultimate-music-studio and remiqora for local AI models and LoRA training)
- 2026-12-19 images: four README screenshots (docs/readme/make.png, edit.png, dj.png, vj.png) from the official repo, resized to 1600 px and converted to WebP
- 2026-12-20 differentiators re-checked against new shelf peer `avid-sibelius`: still hold, no change (agent loop).
- 2026-12-22 differentiators re-checked against new shelf peer(s) tutteo-flat: still hold; `peers_checked` updated (agent loop).
- 2026-12-24 comparative claims checked against the new Eidolophone MELODY: still hold (agent loop).
- 2026-12-24 differentiators checked against Anklang; no change
- 2026-12-26 peers checked against MAGDA: comparative claims searched, none broken (agent loop).
- 2026-12-28 peer check against pierrecinema-ai-music-studio: comparative claims searched, nothing to change (agent loop).
- 2026-12-30 peer check against hot-step-cpp: comparative claims searched, nothing to change (agent loop).
- 2027-01-01 peer check against Blokkily: comparative claims searched, nothing to change (agent loop).
- 2027-01-01 peer check against Stratawright: comparative claims searched by script, nothing to change (agent loop).

# Code category batch — working plan

Side session for Gad, 7 Dec 2026. Code-only file; delete or archive once the drafts are approved.

Scope: draft listings (`status: draft`, schema v11) for every shelf under **Code** in `data/taxonomy.json`. Nothing under Code existed in `data/listings/` before this batch.
Branch: `claude/listings-code-360679`. One commit per shelf. Only new files: `data/listings/<slug>.md`, `public/images/tools/<slug>/`, new demo thumbs, this plan.

Sources: official sites and docs, official GitHub/Codeberg repos (licence, first commit/repo date, latest release), Hugging Face model cards for weights licences, YouTube (oEmbed-checked), independent mentions (CDM, Synthtopia, MusicRadar, SOS, KVR, Hacker News-adjacent press), Reddit where useful.
Images: official sites, official repos (README/docs images) or official docs only, converted to WebP, credited to the project.

Conventions: `formats: [Library]` for code; `price_model: open-source` with the code licence in `price_note` and `licence`; for AI models `licence` states the **model-weight licence first**, then the code licence. Slugs drop version numbers.

## Live coding (`code/live-coding`)
| Listing | Notes |
|---|---|
| Sonic Pi | Ruby-based, education focus |
| TidalCycles | Haskell pattern language (moved to Codeberg) |
| Strudel | JavaScript port of Tidal, runs in the browser |
| Orca | Esoteric 2D sequencer language (Hundred Rabbits) |
| Sardine | Python live coding |
| Renardo | Maintained FoxDot fork (Python) |
| Gibber | Browser audiovisual live coding |
| Glicol | Graph-oriented language in Rust/WASM, browser |

## Audio languages (`code/audio-languages`)
| Listing | Notes |
|---|---|
| SuperCollider | Server + language + IDE |
| Csound | One of the oldest; v7 |
| ChucK | Strongly-timed language (Stanford CCRMA) |
| Faust | Functional DSP language (GRAME) |
| Cmajor | C-family DSP language (Cmajor Software) |
| mimium | Minimal functional music language |

Not listed here: **Pure Data and Max** are visual patchers; brief/schema v5 files them under Workstations › Modular & patching (outside this batch). Vult skipped (inactive since 2022). Extempore considered (see report).

## Plugin & app frameworks (`code/plugin-app-frameworks`)
JUCE · iPlug2 · DPF · nih-plug · HISE · Dplug · Cabbage

## Web audio libraries (`code/web-audio-libraries`)
Tone.js · Elementary Audio · Howler.js · Meyda · Essentia.js · Tuna (+ Web Audio Modules if active)

## AI music models (`code/ai-music-models`)
| Listing | Weights licence to verify |
|---|---|
| MusicGen (AudioCraft) | CC-BY-NC 4.0 weights, MIT code |
| Stable Audio Open | Stability AI Community License |
| RAVE | code licence CC BY-NC; pretrained models vary |
| Magenta RealTime | Apache-2.0 code; weights licence on model card |
| Demucs | MIT |
| Basic Pitch | Apache-2.0 |
| ACE-Step | Apache-2.0 |
| YuE | Apache-2.0 |

## Progress
- [x] Live coding (8)
- [x] Audio languages (6)
- [x] Plugin & app frameworks (7)
- [x] Web audio libraries (7): dropped Essentia.js (stale since 2022) and Tuna (no licence); added wavesurfer.js and WebPd
- [x] AI music models (8): MusicGen, Stable Audio Open, RAVE, Magenta RealTime 2, Demucs, Basic Pitch, ACE-Step 1.5, YuE2
- [x] Build passes (no warnings from these listings), thumbs fetched, report

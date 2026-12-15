---
schema_version: 14
slug: "tal-sampler"
added: 2026-12-15
tags: ["emulation"]
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-15
stores: []
used_by: []
name: "TAL-Sampler"
developer: "TAL Software"
category: "instruments/sample-based/samplers"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "macOS 10.11 or later (Intel and Apple Silicon) · Windows 10 or later (64-bit host) · Linux 64-bit (Ubuntu 18 or similar) · AAX needs Pro Tools 10.3.6+ · also VST2"
formats: ["VST3", "AU", "AAX", "CLAP"]
price_usd: 80
price_model: "paid"
price_note: "$80 plus VAT; shown reduced to $64 plus VAT on the product page (15 Dec 2026) · the demo adds a rising white-noise sound every minute"
difficulty: "intermediate"
difficulty_reason: "Dragging in a sample and playing it is quick; layers, mapping and the modulation matrix need some synth knowledge."
first_release: "2015-06"
first_release_confidence: "high"
last_update: "2026-10"
last_update_note: "Version 4.9.5, 4 Oct 2026 (change log on the product page)"
keywords: [{"k": "vintage", "why": "Models the converters of old samplers such as the Emulator II and S1000."}, {"k": "lo-fi", "why": "Really lowers the sample rate and bit depth, with hiss, jitter and saturation controls."}, {"k": "gritty", "why": "The AM6070 and Sample Hold modes add audible digital artefacts."}, {"k": "warm", "why": "Analog-modelled, self-oscillating filters follow the sampler stage."}]
differentiators: [{"text": "Resamples every sound through a choice of converter models (Emu II, AM6070, S1000, Sample Hold, Linear, Clean) rather than adding a bitcrusher at the output."}, {"text": "Four sample layers feed a synth voice with a self-oscillating filter, three envelopes, three LFOs and a 15-slot modulation matrix."}, {"text": "Runs on Linux as well as macOS and Windows, in CLAP as well as VST3, AU and AAX."}, {"text": "Supports microtuning through .tun files and MTS, and imports SFZ and SF2 mappings of up to four layers."}]
url: "https://tal-software.com/products/tal-sampler"
links: [{"label": "Developer", "url": "https://tal-software.com/products/tal-sampler"}]
images: [{"src": "/images/tools/tal-sampler/ui.webp", "alt": "TAL-Sampler main view: preset browser, sample layers, resampler section with sample rate and bits, filter, LFOs, envelopes and mod matrix", "source": "Image: TAL Software", "permission": "official product page, https://tal-software.com/products/tal-sampler, downloaded 2026-12-15"}, {"src": "/images/tools/tal-sampler/mapping.webp", "alt": "TAL-Sampler sample editor: a looped waveform above key zones laid out over a keyboard", "source": "Image: TAL Software", "permission": "official product page, https://tal-software.com/products/tal-sampler, downloaded 2026-12-15"}]
demos: [{"title": "TAL Sampler Grain Engine Demo", "youtube_id": "Ohp0YJjREb4", "source": "TAL Software (YouTube)", "official": true}, {"title": "tal-sampler time stretch feature", "youtube_id": "UWaDhPHGPro", "source": "TAL Software (YouTube)", "official": true}, {"title": "TAL-Sampler Review with Tutorial", "youtube_id": "C0ZK_flTxb0", "source": "Consordini (YouTube)", "official": false}, {"title": "TAL-Sampler In Depth Review and Tutorial", "youtube_id": "et-5cHgu4is", "source": "Higher Hz (YouTube)", "official": false}, {"title": "TAL-Sampler | Tutorial/Workflow - Building a preset patch", "youtube_id": "cEknOZpx-ac", "source": "Espen Kraft (YouTube)", "official": false}, {"title": "Dive into Old Skool Jungle Music Production with TAL Sampler!", "youtube_id": "g_IxHP_Tflg", "source": "TheBizzyBScience (YouTube)", "official": false}, {"title": "Let's Look at - TAL Sampler", "youtube_id": "kernyUzZv7E", "source": "grymmjack (YouTube)", "official": false}]
mentions: [{"outlet": "Amazona.de", "title": "Test: TAL-Sampler, Software-Synthesizer (Vintage Sampler)", "url": "https://www.amazona.de/test-tal-sampler-vintage-sampler-emulation/", "date": "2015-12", "lang": "de", "note": "Four-star review: convinced by the converter models and filters, less so by the key-mapping window and the few file formats of the first version."}, {"outlet": "CDM", "title": "TAL-Sampler, Lil' Kim, and digital crunch", "url": "https://cdm.link/tal-sampler-bit-crush-lil-kim/", "date": "2015-11", "note": "Explains the sound of old samplers with 90s hip-hop and jungle examples, and how the converter controls recreate it."}, {"outlet": "MusicRadar", "title": "6 underrated sampling plugins that you need to try", "url": "https://www.musicradar.com/news/6-underrated-sampling-plugins-that-you-need-to-try", "date": "2019-03", "note": "Picked as one of six for emulating the signal paths of several hardware samplers."}, {"outlet": "MusicRadar", "title": "TAL-Sampler plugin goes back to the old school", "url": "https://www.musicradar.com/news/tech/tal-sampler-plugin-goes-back-to-the-old-school-624045", "date": "2015-06", "note": "Launch news with the first feature list."}]
community: {}
---

## Summary
A sampler that works like an analog-style synth: your samples are the oscillators, followed by modelled filters, envelopes, LFOs and a modulation matrix. Before that, each sample is resampled through a choice of converter models taken from old hardware samplers. It holds up to four layers and reads WAV, AIFF, MP3, OGG, FLAC, SFZ and SF2. For producers who want to play short samples as instruments with the sound of 80s and 90s samplers.

---
schema_version: 14
slug: "neuralnote"
added: 2026-12-15
peers_checked: 2026-12-17
tags: ["ai", "open-source"]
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
name: "NeuralNote"
developer: "Damien Ronssin"
category: "utilities/midi-tools"
platforms: ["macOS", "Windows", "Linux"]
platforms_note: "macOS 11 or later (Apple Silicon and Intel; signed) · Windows x64 (installer not code signed, so Windows may warn you) · Linux x64 · AU on macOS only · models are a separate 210 MB to 2.7 GB download inside the app"
formats: ["VST3", "AU", "Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Free download on the official site, with no account"
licence: "Code: Apache-2.0. MuScriptor model weights: CC BY-NC 4.0 (non-commercial use only)"
difficulty: "beginner"
difficulty_reason: "Drop in audio, pick the instruments, press Transcribe and drag out the MIDI."
first_release: "2023-03"
first_release_confidence: "high"
last_update: "2026-11"
last_update_note: "v2.2.1, 29 Nov 2026 (GitHub releases)"
keywords: [{"k": "automatic", "why": "The model finds the notes and the instruments for you."}, {"k": "visual", "why": "Notes appear in a piano roll under the waveform, coloured by instrument."}, {"k": "detailed", "why": "Sorts a full mix into parts, each with its own level, mute and solo."}]
differentiators: [{"text": "Transcribes a full mix in one pass, sorting the notes into up to 35 instrument groups, with no need to split it into stems first."}, {"text": "Runs on your own computer, on its graphics card or processor, with three model sizes that trade speed for accuracy."}, {"text": "Free with public code, as a plug-in inside the DAW or as its own app, on Linux too."}, {"text": "Works from recorded audio, not live input, and finds pitch, timing and instrument but not velocity, tempo or key."}]
url: "https://neuralnote.co/"
links: [{"label": "Developer", "url": "https://neuralnote.co/"}, {"label": "GitHub", "url": "https://github.com/DamRsn/NeuralNote"}, {"label": "MuScriptor model", "url": "https://github.com/muscriptor/muscriptor"}]
images: [{"src": "/images/tools/neuralnote/ui.webp", "alt": "NeuralNote 2: instrument list with guitar, bass, voice and drums, a waveform, and a piano roll of coloured notes", "source": "Image: NeuralNote", "permission": "official site, https://neuralnote.co/, downloaded 2026-12-15"}]
demos: [{"title": "Audio to MIDI in any DAW - Neural Note: a free VST Plugin (version 1)", "youtube_id": "QccK8jkQx0Y", "source": "Polarity Music (YouTube)", "official": false}, {"title": "AUDIO to MIDI in Any DAW - Super EASY (version 1)", "youtube_id": "GyA1IGlBoOk", "source": "Mattias Holmgren (YouTube)", "official": false}, {"title": "Covert Audio to Midi in Logic Pro X Using Free Plugin Neural Note (version 1)", "youtube_id": "qVp4ePNVNtk", "source": "Manna Records (YouTube)", "official": false}]
mentions: [{"outlet": "Bedroom Producers Blog", "title": "NeuralNote Is A FREE Audio to MIDI Conversion Plugin", "url": "https://bedroomproducersblog.com/2023/05/12/neuralnote-audio-midi/", "date": "2023-05", "note": "On the first version: handles clean sounds well, while live guitar and bass may need timing fixes."}, {"outlet": "CCRMA, Stanford", "title": "NeuralNote: An Audio-to-MIDI Plugin Using Machine Learning", "url": "https://ccrma.stanford.edu/events/neuralnote-audio-midi-plugin-using-machine-learning", "note": "Talk by the maker on how version 1 was built."}]
community: {"places": [{"type": "GitHub Issues", "status": "official", "url": "https://github.com/DamRsn/NeuralNote/issues", "note": "questions and bug reports"}]}
---

## Summary
A free plug-in and app that turns recorded audio into MIDI. Record or drop in anything from one instrument to a full mix, and it writes the notes into a piano roll, grouped by instrument, ready to drag into your DAW. It runs the MuScriptor AI model on your own computer, so the audio stays there. For producers and musicians who want the notes from a recording to edit, learn or replay.

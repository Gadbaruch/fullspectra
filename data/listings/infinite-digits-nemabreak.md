---
schema_version: 13
name: NEMABREAK
slug: infinite-digits-nemabreak
developer: Infinite Digits
developer_note: "Small independent maker of sample-mangling hardware (pikocore, zeptocore) and plug-ins (AMENBREAK, One-Bit Delay, oooo)"
category: instruments/sample-based/samplers
platforms: [macOS, Windows, Linux]
platforms_note: "macOS (Apple Silicon and Intel builds) · Windows x64 · Linux x86_64 · Standalone app and instrument plug-in; AU on macOS only · minimum OS versions not published"
formats: [VST3, AU, Standalone]
price_usd: 0
price_model: freemium
price_note: "Free download with every feature, limited to three source files per project (registration reminder every five minutes); no account needed · full licence $19 one-time, removes the limit, works on as many computers as you like (nemabreak.com/buy)"
difficulty: intermediate
difficulty_reason: "Import a loop and the Magic wand makes variations at once; stacking operations with chance and step patterns takes some learning."
first_release: "2026-11"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "v1.3.0 (Magic wand, live Build editing) was the current download on 9 Dec 2026; the changelog has no dates"
added: 2026-12-09
differentiators:
  - text: "Stacks up to 12 kinds of operation (retrigger, tunnel, cloud, tape stop, bitcrush…) on each clip, in order, each with its own chance and step pattern."
    vs: &peers [arturia-cmi-v, arturia-emulator-ii-v, dowfi-audio-vine, excite-audio-bloom-ensemble-mallets, native-instruments-kontakt, output-arcade, serato-sample, spitfire-audio-labs, spitfire-audio-originals, waves-cr8-creative-sampler, komorra-mksamplestorm, simplesf2]
  - text: "Operations stay separate from slices, so one chain can be swapped onto another sample, and renders can be captured back in and sliced again."
    vs: *peers
  - text: "The only tool on this shelf with Linux builds (standalone and VST3)."
    vs: *peers
  - text: "The free edition has every feature but caps a project at three source files; the full licence is $19 one-time."
    vs: *peers
keywords:
  - k: glitchy
    why: "Retriggers, jumps, tape stops and bitcrushing chop breaks into stutters."
  - k: loop-based
    why: "Built around slicing and rearranging breakbeats and other loops."
  - k: generative
    why: "Operations fire by chance and pattern, so each render can come out different."
  - k: detailed
    why: "Direct control over slice points, clip placement and the order of operations."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://nemabreak.com/downloads/
stores: []
links:
  - label: "NEMABREAK (free download)"
    url: https://nemabreak.com/downloads/
  - label: "NEMABREAK (full licence)"
    url: https://nemabreak.com/buy/
  - label: "Developer"
    url: https://nemabreak.com/
  - label: "Guide"
    url: https://nemabreak.com/docs/
  - label: "Infinite Digits"
    url: https://infinitedigits.co
images:
  - src: /images/tools/infinite-digits-nemabreak/ui.webp
    alt: "NEMABREAK workspace with the Source, Build and Render sections and the clip settings panel"
    source: "Image: Infinite Digits"
    permission: "official product guide, https://nemabreak.com/docs/, downloaded 2026-12-09"
  - src: /images/tools/infinite-digits-nemabreak/ui-operations.webp
    alt: "NEMABREAK operations panel with a stack of ten operations on a clip"
    source: "Image: Infinite Digits"
    permission: "official product guide, https://nemabreak.com/docs/, downloaded 2026-12-09"
demos:
  - title: "nemabreak - the precise and not tedious and fun sample mangler plugin | tutorial"
    youtube_id: "0QWbwyxO72Y"
    source: "infinitedigits (YouTube)"
    official: true
  - title: "nemabreak - the precise and not tedious and fun sample mangler plugin | new updates"
    youtube_id: "tP1rgCVYT3Q"
    source: "infinitedigits (YouTube)"
    official: true
mentions:
  - outlet: "Synthtopia"
    title: "Infinite Digits Intros NEMABREAK Sample Slicer And Mangling Instrument"
    url: https://www.synthtopia.com/content/2026/12/08/infinite-digits-intros-nemabreak-sample-slicer-and-mangling-instrument/
    date: "2026-12"
    note: "Launch news listing the operations and the free three-source tier."
  - outlet: "Bedroom Producers Blog"
    title: "NEMABREAK is a new sample mangler with a FREE three-source edition"
    url: https://bedroomproducersblog.com/2026/12/03/nemabreak-free/
    date: "2026-12"
    note: "Walks through Source, Build and Render, the operations and the free edition's limits."
  - outlet: "rekkerd.org"
    title: "Infinite Digits releases NEMABREAK audio slicer & mangler plugin"
    url: https://rekkerd.org/infinite-digits-releases-nemabreak-audio-slicer-mangler-plugin/
    date: "2026-12"
    note: "Release news; frames it as the precise sibling of AMENBREAK."
  - outlet: "MusicTech"
    title: "Infinite Digits takes the “tediousness” out of sample chopping with fun sample mangler, NEMABREAK"
    url: https://musictech.com/news/gear/nemabreak-vst/
    note: "Launch news."
community:
  places:
    - type: Support
      status: official
      url: https://nemabreak.com/docs/
      note: "Guide, plus a feedback form on every page of nemabreak.com"
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@infinitedigits
used_by: []
---

## Summary
A sample slicer and mangler that runs as a standalone app or an instrument plug-in. Import a loop into Source and slice it, arrange the slices in Build, then stack operations on each clip (retrigger, jump, tunnel to another sample, reverse, pitch and tape-stop ramps, granular stretch and cloud, filter, bitcrush, reverb) with chance and step patterns; Render plays the result, exports it or captures it back to be sliced again. For producers who chop breakbeats and want controlled, repeatable mangling.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
(none: all keywords are from the category feels set)

## Missing / to check
- Release date: no dated changelog. Developer page reviews start 30 Nov 2026, rekkerd's news is 1 Dec 2026, and a "NEMABREAK x MUTEMATH" video on video.infinitedigits.co is dated 19 Nov 2026. first_release set to 2026-11 (medium).
- The "NEMABREAK x MUTEMATH" video page has no description of who appears or how; not used as "used by". Check the video itself if a source ever describes it.
- Euro price: only $19 USD shown on nemabreak.com/buy (Shopify checkout); no euro list price found.
- Minimum OS versions are not published (the changelog mentions a Windows 10 LTSC 2019 install fix).
- MusicTech's article blocks fetch tools (403); title and URL from search results and the developer page's own link; date not confirmed.
- Synthtopia and Bedroom Producers Blog differ slightly on details: Synthtopia gives no OS list; BPB and the downloads page confirm Linux standalone and VST3.
- Used-by search: Synthtopia, BPB, rekkerd, MusicTech, KVR and general web search; nothing sourced. Reddit is blocked for the research tools. No independent YouTube demos found yet.
- Shelf: the developer calls it a "breakbeat slicer and sample mangler" sold as an instrument plug-in; filed under Samplers. Its operations are effects-like, but it plays and rearranges your own audio as an instrument.

## History
- 2026-12-09 created and published by agent loop (listings task; queue from scout), filed under Samplers: developer and press describe it as a sample slicer and mangling instrument (AU/VST3 instrument plus standalone) that plays and rearranges imported audio.
- 2026-12-09 differentiators re-checked against new shelf peers (excite-audio-bloom-ensemble-mallets) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (dowfi-audio-vine); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peers (komorra-mksamplestorm, simplesf2); still hold, `vs` updated (Claude).

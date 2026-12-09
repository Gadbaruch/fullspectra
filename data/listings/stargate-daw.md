---
schema_version: 13
name: "Stargate DAW"
slug: stargate-daw
developer: Stargate DAW
developer_note: "Open-source project developed mostly by one person, per its design principles"
category: workstations/new-experimental
platforms: [Windows, macOS, Linux]
platforms_note: "Windows, macOS and Linux on x86 and ARM (README) · stated minimum: Raspberry Pi 4, or a dual-core laptop with 1 GB RAM and a 720p display · optional portable install from a flash drive on Windows and macOS · Linux DEB and RPM packages on the release page (via search results) · no VST/AU/CLAP hosting by design"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free download from the project's GitHub releases"
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "A complete DAW with its own pattern workflow, routing matrix and plugin set, unlike the DAWs most people know; the project says it won't copy familiar workflows."
first_release: "2021"
first_release_confidence: medium
last_update: "2024-01"
last_update_note: "Latest release found is 24.02.2, dated 29 Jan 2024 (Softpedia changelog and release tag, via search results); main branch's version file reads 24.07.1, but no release with that number was found. No release since early 2024 (Dec 2026)."
added: 2026-12-09
differentiators:
  - text: "Doesn't host third-party plug-ins by design: every instrument and effect is built in, so a project needs nothing else installed."
    vs: &peers [1bitdragon, abc-music-maker, bosca-ceoil-blue, cacophony, chipforge, chunk-daw, cognitone-synfire, craft-forge-synth, dj-studio, five12-numerology, foreverloops-beats, helio, hooktheory-hookpad, isolated-frame-neuralbeat-studio, mazetools-mutant, mazetools-soniface, mixed-in-key-odesi, nash-audio-manhattan, nch-crescendo, ossia-score, output-creator, solid-sound-psx, sound-particles, suno-studio, tinychip-workstation, wotja, zrythm]
  - text: "Written to run on low-end machines: its stated minimum is a Raspberry Pi 4 or a 15-year-old dual-core laptop with 1 GB of RAM."
    vs: *peers
  - text: "Each mixer channel is a plugin you pick per track send, with a routing matrix for sidechains."
    vs: *peers
  - text: "No new release since 24.02.2 in January 2024."
    vs: *peers
keywords:
  - k: lightweight
    why: "Designed and tested for a Raspberry Pi 4 and old laptops, including heavy synth patches with many unison voices."
  - k: experimental
    why: "Its design principles favour new workflows over matching other DAWs, such as plugin-based mixer channels."
  - k: cheap-but-special
    why: "Free and GPL-licensed, with a full DAW, synths, sampler, effects and a wave editor in one package."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://github.com/stargatedaw/stargate
stores: []
links:
  - label: "Source and releases (GitHub)"
    url: https://github.com/stargatedaw/stargate
  - label: "Releases"
    url: https://github.com/stargatedaw/stargate/releases
  - label: "Design principles"
    url: https://github.com/stargatedaw/stargate/blob/main/docs/project_design_principles.md
  - label: "Demo projects"
    url: https://github.com/stargatedaw/stargate-v1-demo-projects
images:
  - src: /images/tools/stargate-daw/ui-1.webp
    alt: "Stargate DAW sequencer with coloured drum, bass, lead and pad items across a timeline and the item list on the right"
    source: "Image: Stargate DAW project"
    permission: "official GitHub README, https://github.com/stargatedaw/stargate (assets/sequencer.png), downloaded 2026-12-09; cropped to remove the OS taskbar"
  - src: /images/tools/stargate-daw/ui-2.webp
    alt: "Stargate VA1 virtual analog synthesizer: two oscillators, amp and filter envelopes, distortion, filter, noise and LFO sections, above the Stargate Reverb"
    source: "Image: Stargate DAW project"
    permission: "official GitHub README, https://github.com/stargatedaw/stargate (assets/va1.png), downloaded 2026-12-09; not cropped"
  - src: /images/tools/stargate-daw/ui-3.webp
    alt: "Stargate plugin rack with the Stargate Delay above a six-band parametric EQ and its spectrum display"
    source: "Image: Stargate DAW project"
    permission: "official GitHub README, https://github.com/stargatedaw/stargate (assets/plugins.png), downloaded 2026-12-09; not cropped"
demos: []
mentions:
  - outlet: Linux Today
    title: "Stargate: A New Open-Source Digital Audio Station for Linux"
    url: https://www.linuxtoday.com/developer/stargate-the-new-open-source-digital-audio-station-for-linux
    note: "Introduction to the project as a new open-source DAW."
  - outlet: KVR Audio
    title: "Stargate DAW updated to 23.12.1"
    url: https://www.kvraudio.com/news/stargate-daw-updated-to-23-12-1-59444
    note: "One of KVR's update notices for the project's year.month-numbered releases."
community:
  places:
    - type: Issue tracker
      status: official
      url: https://github.com/stargatedaw/stargate/issues
      note: "Issues and pull requests are only accepted on GitHub; source is mirrored on GitLab and Codeberg"
  channels: []
used_by: []
---

## Summary
A free, open-source DAW and plugin suite for Windows, macOS and Linux, aimed especially at electronic dance music. It combines a pattern-based sequencer, piano roll and audio items, a basic wave editor, a routing matrix with sidechaining, and its own synths, sampler and effects, with no third-party plugins needed. It's designed to run on modest hardware, down to a Raspberry Pi 4. It suits producers on low-cost or old computers and open-source users who want a self-contained studio with its own workflow.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- none

## Missing / to check
- Release dates: github.com not reachable here; 24.02.2 date (29 Jan 2024) and first appearance (late 2021 forum/KVR posts) come from search results. Whether development continues past early 2024 is unclear (main branch shows 24.07.1).
- Developer name: the project has no company name; "Stargate DAW" used, as on KVR. The author's name wasn't confirmed.
- Demos: no YouTube video found in search; none added. Screenshots may be from 2023 builds (one shows a Jan 21 date).
- Mentions: titles from search results; pages not read in full.
- Filing: a full DAW, filed under New & experimental (as requested) for its no-plugin, low-hardware design rather than under general DAWs.

## History
- 2026-12-09 created and published by agent (batch 12b, thin shelves), requested by Gad. Facts from the GitHub README, docs/project_design_principles.md and src/meta.json (via raw.githubusercontent.com), and release facts via search results.
- 2026-12-09 differentiators re-checked against new shelf peer `hooktheory-hookpad` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `five12-numerology` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (cacophony, solid-sound-psx); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `chunk-daw` (Steam round): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) 1bitdragon, chipforge, tinychip-workstation (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) abc-music-maker, mixed-in-key-odesi, nash-audio-manhattan, nch-crescendo (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer(s) foreverloops-beats, isolated-frame-neuralbeat-studio, mazetools-mutant, mazetools-soniface (Steam round): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (craft-forge-synth); still hold, `vs` updated (Claude).

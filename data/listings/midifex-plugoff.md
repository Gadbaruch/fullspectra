---
schema_version: 13
name: "Plugoff"
slug: midifex-plugoff
developer: Midifex
developer_note: "Music gear maker in Christchurch, New Zealand; also makes the Lujin MIDI controller, the Midivex MIDI router and the Miditrax drum sequencer"
category: utilities/plugin-managers
platforms: [macOS, Windows]
platforms_note: "macOS 12 or later, Windows 10 or later (per KVR and Bedroom Producers Blog) · the app itself is over 400 MB (BPB)"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free with every feature since 1.4.0 (10 Nov 2026: 'free, forever', no Pro tier); you register with an email · launched as free for a limited time, with a paid version planned, and the product page still says so (7 Dec 2026)"
difficulty: beginner
difficulty_reason: "Scan, tick the plugins you don't use, offload; UAD licence matching needs one exported profile."
first_release: "2026-03"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "1.4.0 (10 Nov 2026): plugin architecture column for Apple Silicon / Intel readiness, editing after offload, text size"
added: 2026-12-07
differentiators:
  - text: "Offloads unused plugins, or formats your DAW doesn't need, to a vault folder or external drive, and restores them with one click."
    vs: &peers [wide-blue-sound-audio-plugin-uninstaller, softube-central, pluginhub, sonic-republic-pluginize, ujam-app, native-instruments-native-access, pluginfo, owlplug, plugindex, plugpane]
  - text: "Sorts Universal Audio plugins by licence, matched from one exported UAD profile."
    vs: *peers
  - text: "An Insights dashboard charts the library by manufacturer, format and category, with a duplicate finder and an Intel/Apple Silicon column."
    vs: *peers
  - text: "Free with every feature since 1.4.0 on Mac and Windows; you register with an email."
    vs: *peers
keywords:
  - k: automatic
    why: "Pick your DAW and it flags the plugin formats you can offload; UAD plugins are sorted by licence for you."
  - k: detailed
    why: "Lists every plugin's format, version, size, path, category and architecture, with a duplicate finder."
  - k: visual
    why: "An Insights dashboard charts your library by manufacturer, format and category."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://midifex.com/plugoff
links:
  - label: "Developer"
    url: https://midifex.com/plugoff
  - label: "Support and knowledge base"
    url: https://midifex.com/support/plugoff
  - label: "Release news"
    url: https://midifex.com/news
images:
  - src: /images/tools/midifex-plugoff/ui-1.webp
    alt: "Plugoff Plugins view: 674 plugins listed with version, format, manufacturer, path, category and size, and filters by format and manufacturer"
    source: "Image: Midifex"
    permission: "official site, https://midifex.com/plugoff (plugoff-v130-main.png), downloaded 2026-12-07"
  - src: /images/tools/midifex-plugoff/ui-2.webp
    alt: "Plugoff Offloaded view: 369 offloaded plugins with restore and delete buttons"
    source: "Image: Midifex"
    permission: "official site, https://midifex.com/plugoff (Plugoff_2_Offloaded.png), downloaded 2026-12-07"
  - src: /images/tools/midifex-plugoff/ui-3.webp
    alt: "Plugoff Insights dashboard: library overview, charts by manufacturer, format and category, PDF report and DAW recommendations"
    source: "Image: Midifex"
    permission: "official site, https://midifex.com/plugoff (Plugoff_3_Insights.png), downloaded 2026-12-07"
demos:
  - title: "Plugoff -  Take control of your plugin library."
    youtube_id: "OJlgYc5PI8k"
    source: "Midifex (YouTube)"
    official: true
  - title: "【期間限定】プラグイン管理ツール無償配布！MIDIFEX/Plugoff"
    youtube_id: "fSZ5Znq_Ljs"
    source: "project AMBIVALENCE (YouTube)"
    official: false
    kind: short
mentions:
  - outlet: "Bedroom Producers Blog"
    title: "Plugoff is a FREE audio plugin manager for macOS and Windows"
    url: https://bedroomproducersblog.com/2026/04/01/plugoff-plugin-manager/
    date: "2026-04"
    note: "Walkthrough of scanning, offloading, UAD handling, the dashboard and PDF export; offloading is the highlight, the 400 MB app size a quibble."
  - outlet: "rekkerd.org"
    title: "Midifex releases Plugoff DAW plugin manager (FREE for a limited time)"
    url: https://rekkerd.org/midifex-releases-plugoff-daw-plugin-manager-free-for-a-limited-time/
    date: "2026-04"
    note: "Launch news: vault-folder offloading and DAW-based format recommendations."
  - outlet: "KVR Audio forum"
    title: "Plugoff - Plugin Manager - 100% Free"
    url: https://www.kvraudio.com/forum/viewtopic.php?p=9220181
    note: "Developer thread where users report bugs and new versions are announced (custom folders, CLAP, UAD matching)."
community:
  places:
    - type: Forum
      status: unofficial
      url: https://www.kvraudio.com/forum/viewtopic.php?p=9220181
      note: "KVR thread where Midifex answers users"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@Midifex
  sentiment: "Early KVR and blog reactions welcome the offloading and the UAD licence filter; the large download is the main gripe."
used_by: []
---

## Summary
A free plugin manager for Mac and Windows that tidies your plugin library. It scans every AU, VST, VST3 and AAX plugin, then moves the ones you don't use, or formats your DAW doesn't need, to a vault folder or external drive, where you can restore them with one click. It also sorts Universal Audio plugins by licence and shows which plugins are still Intel-only. It suits producers whose DAW plugin lists have grown out of control.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- clean / tidy / lean → suggest: existing `minimal` is close but describes the tool's sound or feature set, so not used

## Missing / to check
- Price: the 1.4.0 news post (10 Nov 2026) says "free, forever — every feature, no Pro tier", but the product page still says Plugoff "will transition to a premium paid product in the future". The newer post was used. Recheck the product page.
- System requirements (macOS 12+, Windows 10+) and the 400 MB size come from KVR and BPB via search-result text; the support "Getting Started" article wasn't opened.
- CLAP: the 1.3 screenshot lists CLAP plugins and a forum post mentions CLAP support from 1.1.0, but the product page lists only AU, VST, VST3 and AAX.
- The gearnews / Synth Journal praise appeared only in a search summary and couldn't be matched to an article, so it's left out.
- Only two demos: the official video and one Japanese short. No independent long-form review video found.
- BPB, rekkerd and KVR block automated requests; mention details come from search-result text and Midifex's own news page.
- Famous use: dedicated searches found nothing.
- Reddit, Instagram and TikTok not searchable from this session.

## History
- 2026-12-07 created and published by agent, requested by Gad; filed under Plugin managers: Midifex calls it a "DAW Plugin Manager" that "scans, organises, and offloads your audio plugins". Facts from midifex.com (/plugoff, /news, launch and 1.4.0 posts, /support/plugoff, /about), YouTube oEmbed, and search results for BPB, rekkerd and KVR.
- 2026-12-10 backfilled to v13 (judgement, Claude, audit): 4 differentiators, checked against all 10 other live listings on the shelf. Facts from the listing's own summary and fields. Comparison sentence moved from the Summary into differentiators.

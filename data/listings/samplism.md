---
schema_version: 13
name: "Samplism"
slug: samplism
developer: Audio Helper Project
developer_note: "Small Mac developer (App Store seller: Young Ho Lee); Samplism and its mini player Simplism are its products"
category: utilities/sample-management
platforms: [macOS]
platforms_note: "Mac only, from the Mac App Store · macOS 10.14.6 or later · 64-bit Audio Unit plug-ins for previews"
formats: [Standalone]
prices:
  - { label: "Samplism Lite", usd: 0, note: "free, up to 50,000 samples, fewer features" }
  - { label: "Samplism", usd: 59.99, note: "full version" }
price_model: freemium
price_note: "Both on the Mac App Store; Samplism Lite is a separate free app"
difficulty: beginner
difficulty_reason: "Drag folders in and samples are tagged automatically; browsing by tag and dragging into a DAW need no setup."
first_release: "2015"
first_release_confidence: medium
last_update: "2023-05"
last_update_note: "Samplism 1.9.10 (27 May 2023), Lite 1.3.10 the same day; no update since"
added: 2026-12-09
keywords:
  - k: automatic
    why: "Drops of whole folders are sorted into instrument and genre tags without manual work."
  - k: lightweight
    why: "A 3.4 MB native Mac app, plus a compact mini player to sit next to a DAW."
  - k: visual
    why: "Coloured tag trees and a waveform player with transient regions you can drag out."
differentiators:
  - text: "Can write its tags to the files as macOS Finder tags, so samples can be searched in Finder and Spotlight without Samplism open."
    vs: &peers [adsr-sample-manager, algonaut-atlas-2, basehead, iced-audio-audiocortex-2, loopmasters-loopcloud, output-co-producer, reason-studios-recycle, sononym, soundly, splice-desktop, tabs-labs-yoink, vibseek-studio, waves-cosmos-sample-finder]
  - text: "Finds and imports Logic, Ableton, Native Instruments, Loopcloud and Splice libraries on your Mac in one click."
    vs: *peers
  - text: "Sold only on the Mac App Store, with a free Lite app capped at 50,000 samples; no update since May 2023 (Dec 2026)."
    vs: *peers
  - text: "Simplism, a mini player built in, keeps browsing and previewing in a small window beside your DAW."
    vs: *peers
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://apps.apple.com/us/app/samplism-lite/id1006401965?mt=12
stores:
  - label: "Mac App Store: Samplism Lite (free)"
    url: https://apps.apple.com/us/app/samplism-lite/id1006401965?mt=12
  - label: "Mac App Store: Samplism"
    url: https://apps.apple.com/us/app/samplism/id1034950576?mt=12
links:
  - label: "Samplism Lite (free)"
    url: https://apps.apple.com/us/app/samplism-lite/id1006401965?mt=12
  - label: "Samplism (full)"
    url: https://apps.apple.com/us/app/samplism/id1034950576?mt=12
  - label: "Developer"
    url: https://audiohelperproject.com/products/samplism/
images:
  - src: /images/tools/samplism/ui-1.webp
    alt: "Samplism main window: library list, tag tree, sample list, sample information and the audio player with transient regions"
    source: "Image: Audio Helper Project (Mac App Store)"
    permission: "official store page, https://apps.apple.com/us/app/samplism/id1034950576 (screenshot 1, caption cropped off), downloaded 2026-12-09"
  - src: /images/tools/samplism/ui-2.webp
    alt: "Samplism tag view: a coloured tree of category tags (drum, percussion, string, synth) beside the auto tags list"
    source: "Image: Audio Helper Project (Mac App Store)"
    permission: "official store page, https://apps.apple.com/us/app/samplism/id1034950576 (tags screenshot, caption cropped off), downloaded 2026-12-09"
demos:
  - title: "Introducing Samplism"
    youtube_id: "2_HHCG6l_tk"
    source: "Audio Helper Project (YouTube)"
    official: true
  - title: "Samplism v1.5: Introducing Simplism"
    youtube_id: "QQ3yl5ppSWs"
    source: "Audio Helper Project (YouTube)"
    official: true
  - title: "Samplism v1.6: Introducing Files View"
    youtube_id: "kveScXvJNXw"
    source: "Audio Helper Project (YouTube)"
    official: true
  - title: "What's New in Samplism v1.8.13"
    youtube_id: "9DUJtVmq6EA"
    source: "Audio Helper Project (YouTube)"
    official: true
  - title: "【半額セール中】Audio Helper Project / Samplism 膨大な音サンプルをスマートに管理。必要十分な機能でサクサク動きます！ #shorts"
    youtube_id: "aTwUIzTc890"
    source: "DAW LESSON (YouTube)"
    official: false
    kind: short
mentions: []
community:
  places:
    - type: Forum
      status: none-found
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://www.youtube.com/@audiohelperproject5496
  sentiment: "Mac App Store reviewers like the automatic tagging and speed; complaints are about missing sort and scrub options, having to build a library first, and memory use."
---

## Summary
A Mac app for organising, previewing and finding your audio samples. You drag folders or installed libraries in, it tags each sample by instrument and genre automatically, and you browse by tag, preview through Audio Unit effects and drag samples, selections or transient slices into your DAW. It's for Mac producers with large sample folders who want them sorted without tagging by hand.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- tagging / sample organiser → function, not a Feel

## Missing / to check
- Replacement pick for Soundminer V7 (Cloudflare-blocked); chosen because its official Mac App Store pages load. The developer site audiohelperproject.com isn't reachable from this session (host not allowed), so it wasn't read; the Developer link comes from the App Store page.
- Not updated since May 2023; reality_confidence medium. Recheck that it still runs on current macOS.
- How the automatic tags are made isn't documented on the store page; check on the developer site.
- first_release: App IDs (Lite 1006401965, full 1034950576) date from 2015 and the copyright line reads 2014–2023; exact launch date not seen.
- Mentions: no independent reviews found (KVR has a product page, not reachable). Left empty.
- Developer name: App Store copyright and KVR say Audio Helper Project; the App Store seller is the individual Young Ho Lee.
- Famous use: none found.

## History
- 2026-12-09 created and published by agent (batch 12A, replacement for Soundminer V7), requested by Gad; filed under Sample management: the App Store calls it "a revolutionary audio file organizer that helps you quickly organize, preview and search for your audio samples". Facts from the Mac App Store pages of Samplism and Samplism Lite and YouTube oEmbed.
- 2026-12-09 differentiators re-checked against new shelf peer `basehead` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (tabs-labs-yoink, vibseek-studio); still hold, `vs` updated (agent, batch 14).

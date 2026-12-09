---
schema_version: 13
name: "Augustus Loop"
slug: expert-sleepers-augustus-loop
developer: Expert Sleepers
developer_note: "UK maker of Eurorack modules (disting, ES-9) and plug-ins; Augustus Loop is its long-running looper plug-in"
category: workstations/live-looping
platforms: [macOS, Windows]
platforms_note: "64-bit AU, AAX and VST plug-ins for macOS and Windows (current downloads: 2.5.7 on Mac, 2.5.1 on Windows) · the VST version is not stated · activation through an ilok.com account (iLok dongle, iLok Cloud or the computer itself)"
formats: [AU, AAX]
price_usd: 49
price_model: paid
price_note: "$49 (excl. VAT) in v2 release coverage; the Expert Sleepers store page couldn't be opened to confirm today's price · 7-day trial starts when you open the plug-in without a licence · paid upgrade from v1"
difficulty: intermediate
difficulty_reason: "Works as a big tape delay out of the box; tap-record looping, sync groups and scripting take reading the manual."
first_release: "2004"
first_release_confidence: medium
last_update: "2021"
last_update_note: "Latest dated news: all Expert Sleepers plug-ins updated for macOS 12 Monterey (2021); the downloads page now offers 2.5.7 for Mac (date not shown)"
added: 2026-12-08
differentiators:
  - text: "Built as a tape delay with up to an hour of delay time, so changing tape speed, direction or head gap reshapes the loop as it plays."
    vs: &peers [audio-damage-enso, circular-labs-mobius, dublive, jambl, korg-ikaossilator, loopy-pro, native-instruments-traktor-play, native-instruments-traktor-pro, quantiloop, sooperlooper, algoriddim-djay-pro, mixvibes-remixlive, tranzient]
  - text: "An FX Loop setup lets you put any other plugin inside the delay's feedback path."
    vs: *peers
  - text: "Its interface and its MIDI and OSC control are fully scriptable, and scripts can drive several synced instances from one pedalboard."
    vs: *peers
  - text: "Sends MIDI clock so other apps can follow the loop, and can set the loop length from the host's tempo."
    vs: *peers
keywords:
  - k: loop-based
    why: "Tap-record a phrase, then overdub, multiply, fade and clear loops in a performance."
  - k: vintage
    why: "Simulates an old tape echo, with a Tape Sim section for its saturation and wear."
  - k: live
    why: "Made for live looping, with footswitch control over MIDI and OSC and a record offset for latency."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.expert-sleepers.co.uk/augustusloop.html
links:
  - label: "Developer"
    url: https://www.expert-sleepers.co.uk/augustusloop.html
  - label: "What's new in version 2"
    url: https://www.expert-sleepers.co.uk/augustusnewv2.html
  - label: "Downloads (demo and manual)"
    url: https://www.expert-sleepers.co.uk/downloads.html
  - label: "Scripts"
    url: https://www.expert-sleepers.co.uk/augustusscripts/index.html
  - label: "Skins"
    url: https://www.expert-sleepers.co.uk/augustusskins/index.html
images:
  - src: /images/tools/expert-sleepers-augustus-loop/ui-1.webp
    alt: "Augustus Loop 2 plug-in window with filter, pitch and LFO sections, four feedback taps and transport, punch and fade controls"
    source: "Image: Expert Sleepers"
    permission: "official site, https://www.expert-sleepers.co.uk/augustusloop.html (augustusloop.png), downloaded 2026-12-08"
  - src: /images/tools/expert-sleepers-augustus-loop/ui-2.webp
    alt: "Augustus Loop 2 with the waveform display showing the audio on its virtual tape"
    source: "Image: Expert Sleepers"
    permission: "official site, https://www.expert-sleepers.co.uk/augustusloop.html (augustusloop2.png), downloaded 2026-12-08"
demos:
  - title: "Expert Sleepers Augustus Loop Walhthru-thru-thru-thru-thru-thru-thru-thru"
    youtube_id: "Zah4u1IZwPM"
    source: "gearwire (YouTube)"
    official: false
  - title: "Blade Runner sounds using U-he Zebra and Expert Sleepers Augustus Loop"
    youtube_id: "aDODaPC_Al8"
    source: "Lars Lentz (YouTube)"
    official: false
mentions:
  - outlet: "KVR Audio"
    title: "Expert Sleepers release Augustus Loop v2 (+skinning competition extended)"
    url: https://www.kvraudio.com/news/expert_sleepers_release_augustus_loop_v2_andskinning_competition_extended_10233
    date: "2008-10"
    note: "Version 2 release news: skinnable, scriptable interface, OSC, Tape Sim and sync groups, at $49."
  - outlet: "rekkerd.org"
    title: "Expert Sleepers Augustus Loop, tape-based delay effect now 64 bit Mac OS X VST"
    url: https://rekkerd.org/expert-sleepers-updates-augustus-loop-to-v2-3-0-now-64-bit-mac-os-x-vst/
    date: "2010-08"
    note: "Update news for 2.3.0; lists the $49 price."
  - outlet: "Audiofanzine"
    title: "Expert Sleepers Augustus Loop v2.x"
    url: https://en.audiofanzine.com/plugin-delay-echo/expert-sleepers/Augustus-Loop/news/a.play,n.1314.html
    note: "Version 2 feature news."
  - outlet: "KVR Audio"
    title: "Augustus Loop by Expert Sleepers - Reviews"
    url: https://www.kvraudio.com/product/augustus-loop-by-expert-sleepers/reviews
    note: "One user review (5/5) from a live looper using it with a foot controller."
community:
  places:
    - type: Forum
      status: official
      url: https://www.modwiggler.com/forum/viewforum.php?f=35
      note: "Expert Sleepers forum on ModWiggler, linked as 'Visit our forum' on the product page"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: YouTube
      url: https://youtube.com/expertsleepers
    - label: Instagram
      url: https://instagram.com/expertsleepers
    - label: Facebook
      url: https://facebook.com/expertsleepers
    - label: GitHub
      url: https://github.com/expertsleepersltd
  sentiment: "Little recent discussion; the few user reviews like its tape-machine character and scripting for live foot control."
used_by: []
---

## Summary
A looper plug-in built as a tape delay. Its virtual tape can hold up to an hour, and you can change its speed, reverse or stop it while recording, tap-record the first phrase to set the loop length, and add filtering, saturation and tape wear in the feedback path. It loads in a DAW or live host on Mac and Windows and suits live loopers who want a tape-echo character, MIDI or OSC foot control and scripting.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- tape delay → suggest: vintage (done)

## Missing / to check
- Still sold: the product page (2026) offers Buy Now, a demo and a 7-day trial, so not discontinued; kept as asked.
- Price: the FastSpring store (expertsleepers.onfastspring.com) is blocked from this session; $49 comes from v2-era news (KVR 2008, rekkerd 2010). Confirm today's price.
- Formats: the page says "VST" without a version; not listed in formats (VST3 not confirmed).
- Last update: release dates for 2.5.7 (Mac) and 2.5.1 (Windows) weren't shown; the newest dated news is the 2021 Monterey update. Apple silicon support: a 2022 KVR forum reply says it's native; not confirmed officially.
- First release: v1 betas were discussed on the Looper's Delight mailing list in December 2004 (search results); the exact first release isn't stated.
- Demos: only two videos found, both third-party; the gearwire walkthrough is old (v1 or early v2).
- Famous use: none found.

## History
- 2026-12-08 created and published by agent (batch 11, thin shelves), requested by Gad; filed under Live looping: Expert Sleepers describes it as a tape delay "with some extra features to facilitate its use as a looping device" and links to Looper's Delight.
- 2026-12-09 differentiators re-checked against new shelf peers (algoriddim-djay-pro) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `mixvibes-remixlive` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (tranzient); still hold, `vs` updated (Claude).

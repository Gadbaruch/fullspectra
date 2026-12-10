---
schema_version: 13
name: "Matchering"
slug: matchering
developer: sergree
developer_note: "Open-source project by Sergree; began as the closed Sound.Tools service"
category: utilities/mastering-assistants
platforms: [Windows, macOS, Linux]
platforms_note: "Python library (pip install matchering; Python 3.8+, 4 GB RAM, libsndfile, FFmpeg optional for MP3) · Docker web app with a browser interface · command-line tool (matchering-cli) · ComfyUI node · built into Ultimate Vocal Remover"
formats: [Library, Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0). Online services built on it (Songmastr, MVSEP, Moises) have their own pricing."
licence: "GPL-3.0"
difficulty: intermediate
difficulty_reason: "The Docker web app is drag-and-drop, but setting it up or using the Python library needs some command-line comfort."
first_release: "2020-01"
first_release_confidence: medium
last_update: "2022-10"
last_update_note: "2.0.6 on 19 Oct 2022 is the latest release on PyPI (PyPI release feed). Repository activity after that not checked (github.com not reachable)."
added: 2026-12-08
differentiators:
  - text: Masters a track by matching a reference song you supply, copying its loudness, frequency balance, peak level and stereo width.
    vs: [bandlab-mastering, brainworx-bx-mastering-studio, emastered, future-moments-audiomaster, izotope-ozone, landr-mastering-plugin, masterchannel, musik-hack-master-plan-2, waves-online-mastering, ik-multimedia-master-match, mastering-the-mix-faster-master, sonible-smart-limit]
  - text: Free and open source (GPL-3.0); runs as a Python library, a command-line tool or a self-hosted Docker web app.
    vs: [bandlab-mastering, brainworx-bx-mastering-studio, emastered, future-moments-audiomaster, izotope-ozone, landr-mastering-plugin, masterchannel, musik-hack-master-plan-2, waves-online-mastering, ik-multimedia-master-match, mastering-the-mix-faster-master, sonible-smart-limit]
  - text: Has no plug-in version; it processes finished audio files outside the DAW.
    vs: [bandlab-mastering, brainworx-bx-mastering-studio, emastered, future-moments-audiomaster, izotope-ozone, landr-mastering-plugin, masterchannel, musik-hack-master-plan-2, waves-online-mastering, ik-multimedia-master-match, mastering-the-mix-faster-master, sonible-smart-limit]
tags: [open-source]
keywords:
  - k: automatic
    why: "One run does the whole match: level, EQ, width and limiting."
  - k: high-level
    why: "You give it two files rather than adjusting processors."
  - k: transparent
    why: "It aims to reproduce the reference's balance rather than add its own colour."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://github.com/sergree/matchering
stores: []
links:
  - label: "PyPI"
    url: https://pypi.org/project/matchering/
images:
  - src: /images/tools/matchering/ui-1.webp
    alt: "Matchering web app: two upload areas for the target track and the reference track"
    source: "Image: Sergree (Matchering README)"
    permission: "official repository, https://github.com/sergree/matchering (README animation, raw.githubusercontent.com/sergree/matchering/master/images/animation.gif, frame 1), downloaded 2026-12-08; single frame, not cropped"
  - src: /images/tools/matchering/ui-2.webp
    alt: "Matchering web app results page with a preview player and 16-bit and 24-bit download buttons"
    source: "Image: Sergree (Matchering README)"
    permission: "official repository, https://github.com/sergree/matchering (README animation, raw.githubusercontent.com/sergree/matchering/master/images/animation.gif, frame 35), downloaded 2026-12-08; single frame, not cropped"
demos:
  - title: "Matchering 2.0 - Open Source Audio Matching and Mastering"
    youtube_id: "8Su5STDYfcA"
    source: "Sergree (YouTube)"
    official: true
  - title: "Top 3 Ways to Try Matchering WITHOUT Installation: Songmastr, Moises, etc. Online Mastering Services"
    youtube_id: "Aw0nH6QqAck"
    source: "Sergree (YouTube)"
    official: true
  - title: "We Proved It: AI Mastering Is A Waste Of Money"
    youtube_id: "wZRV2H4PK0Q"
    source: "Benn Jordan (YouTube)"
    official: false
  - title: "Master Your Music For Free with Matchering 2.0 Reference Track Mastering!"
    youtube_id: "JVPu6Wol_js"
    source: "Spawn Shepherd (YouTube)"
    official: false
  - title: "Send Your Music for Mastering? Can This be Done with Matchering 2.0, in Batch?"
    youtube_id: "I9oXE2p-cF8"
    source: "Aba Synthphony (YouTube)"
    official: false
  - title: "Matchering 2.0 Online Mastering Free at LinuxCreative"
    youtube_id: "V9xosEWywic"
    source: "LinuxCreative (YouTube)"
    official: false
mentions:
  - outlet: Rekkerd.org
    title: "Matchering open source audio matching and mastering updated to 2.0"
    url: https://rekkerd.org/matchering-open-source-audio-matching-and-mastering-updated-to-2-0/
    date: "2020-02"
    note: "Release news for version 2.0: reference-based matching as an open-source Python library and Docker app."
community:
  places: []
  channels:
    - label: "YouTube"
      url: https://www.youtube.com/@Sergree
used_by: []
---

## Summary
A free, open-source tool that masters a track by matching it to a reference song: you give it your mix and a finished track you like, and it matches the reference's loudness, frequency response, peak level and stereo width, then limits the result with its own brickwall limiter. It runs as a Python library, a command-line tool or a Docker web app in your browser, and is built into Ultimate Vocal Remover. It's for musicians who want a quick reference-based master without paying for a service.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- reference-matching → suggest: new (core idea of the tool)

## Missing / to check
- github.com is refused by the proxy (403): stars, open issues, latest commits and whether the project is still maintained could not be checked. README and images were read via raw.githubusercontent.com.
- pypi.org project page shows a client challenge; release dates come from the PyPI release feed (RSS). First release on PyPI is 2.0.0 (12 Jan 2020); earlier versions were the closed Sound.Tools service (MATLAB), date not sourced.
- MusicTech article on Benn Jordan's AI-mastering study (musictech.com/news/gear/benn-jordan-ai-mastering-study/, listed in the project's PRESS.md) not added: site not reachable, title and date not read.
- Formats: "Standalone" stands for the Docker web app.
- Used by: none sourced.

## History
- 2026-12-08 created and published by agent (batch 5); 6 demos checked with YouTube oEmbed; 2 images (frames from the README animation)
- 2026-12-08 differentiators re-checked against new shelf peers `bandlab-mastering`, `future-moments-audiomaster` (batch 10a): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peer `musik-hack-master-plan-2` (batch 11b): still true, peer added to `vs`.
- 2026-12-08 differentiators re-checked against new shelf peers (ik-multimedia-master-match, mastering-the-mix-faster-master) after merging main; still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `sonible-smart-limit` (batch 15B): still hold, peer added to `vs` (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `landr-mastering-plugin-pro` after merging main: still hold, `vs` updated (Claude).
- 2026-12-10 audit: `landr-mastering-plugin-pro` removed from `vs` (duplicate of `landr-mastering-plugin`, merged) (Claude).

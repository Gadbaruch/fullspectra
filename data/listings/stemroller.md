---
schema_version: 14
name: "StemRoller"
slug: stemroller
developer: StemRoller
developer_note: "Open-source project credited to 'StemRoller Developers'; built on Meta's Demucs separation models"
category: utilities/stem-separation
platforms: [macOS, Windows]
platforms_note: "Installers for Mac and Windows (the Windows build is labelled CUDA, for Nvidia GPUs) · Linux works from source but isn't officially supported · current version 3.1.1"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free download from stemroller.com; no account. Donations welcome. Public domain (Unlicense) or MIT No Attribution, your choice."
difficulty: beginner
difficulty_reason: "Type a song name or drop a file, press Split, wait a few minutes; a preferences panel picks the model and file format."
first_release: "2022"
first_release_confidence: low
last_update: "2026-02"
last_update_note: "3.1.1 is the version on the site and in package.json; repository activity in Feb 2026 per a third-party listing (not confirmed)"
added: 2026-12-10
keywords:
  - k: automatic
    why: "One Split button runs the whole separation and writes the stems and an instrumental to a folder."
  - k: minimal
    why: "A search bar, a list of results with Split and Open buttons, and a small preferences panel."
  - k: high-level
    why: "No separation settings to tune: you choose a song, it chooses how."
differentiators:
  - text: "A search bar finds songs on YouTube and splits a result with one Split button; local files can also be dropped on the window."
  - text: "Released into the public domain (Unlicense) or MIT No Attribution, with no account, credits or paid tier."
  - text: "Always writes four Demucs stems (vocals, drums, bass, other) plus a mixed instrumental, as WAV, FLAC or MP3."
tags: [ai]
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-10
url: https://www.stemroller.com/
licence: "Unlicense (public domain) or MIT No Attribution, your choice"
links:
  - label: "StemRoller (free)"
    url: https://www.stemroller.com/
  - label: "Source code (GitHub)"
    url: https://github.com/stemrollerapp/stemroller
  - label: "Demucs (separation models)"
    url: https://github.com/facebookresearch/demucs
images:
  - src: /images/tools/stemroller/ui-1.webp
    alt: "StemRoller window: YouTube search results with Split and Open buttons, a split song in the queue, and Preferences, Open Source, Support and Donate links"
    source: "Image: Tutorial BR (YouTube)"
    permission: "third-party video frame, https://www.youtube.com/watch?v=ZbVwIWUfu3Y (Tutorial BR), cropped to the interface, downloaded 2026-12-10; no official image found (stemroller.com, README); credited per image policy, removed on request"
demos:
  - title: "StemRoller Full Guide: Create Karaoke Versions of Your Favorite Songs!"
    youtube_id: "dNhFYCXYIeE"
    source: "Mya Way Mal (YouTube)"
    official: false
  - title: "This Might be the CLEANEST Stem Remover from Songs | StemRoller"
    youtube_id: "-G76oQ3uL90"
    source: "Verysickbeats (YouTube)"
    official: false
  - title: "StemRoller - бесплатный софт для создания акапелл и инструменталов (минусовок) ОБЗОР"
    youtube_id: "P35_VWGt2YA"
    source: "Дмитрий Гулев (YouTube)"
    official: false
  - title: "【StemRoller】免費開源音樂去人聲程式　將音樂分為人聲/樂器/鼓/Bass｜免網路、免上傳　可在程式內直接搜尋YouTube影片"
    youtube_id: "A6uuLLdMTv8"
    source: "The walking fish 步行魚 (YouTube)"
    official: false
  - title: "🔊🎧[PASSO A PASSO] Separe a Voz e o Instrumental de Graça"
    youtube_id: "ZbVwIWUfu3Y"
    source: "Tutorial BR (YouTube)"
    official: false
  - title: "【神AI】耳コピが捗る！一瞬で楽器別に音源分離する無料ソフト「StemRoller」が凄すぎる！ #shorts #耳コピ #DTM"
    youtube_id: "gChk9clRdrs"
    source: "Constance Weelkes (YouTube)"
    official: false
    kind: short
mentions: []
community:
  places:
    - type: Discord
      status: official
      url: https://www.stemroller.com/chat
      note: "linked from stemroller.com and the README, for support and update announcements"
    - type: GitHub
      status: official
      url: https://github.com/stemrollerapp/stemroller
    - type: Subreddit
      status: none-found
  channels: []
  sentiment: "Video reviewers like that it's free, local and one click; one advises plenty of RAM (they use 16 GB)."
peers_checked: 2026-12-19
---

## Summary
A free desktop app that splits songs into stems on your own computer. You search for a song inside the app (or drop in a file), press Split, and after a few minutes it writes vocals, drums, bass and other stems plus an instrumental, using Meta's Demucs models. It's for musicians who want backing tracks, acapellas or practice stems without uploading anything or paying.

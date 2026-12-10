---
schema_version: 14
name: Demucs
slug: demucs
developer: Alexandre Défossez
developer_note: "Created at Meta AI research; now maintained by its author (who moved to Kyutai) in his own repository"
category: code/ai-music-models
platforms: [Linux, macOS, Windows]
platforms_note: "Python command-line tool and library (pip install demucs); GPU optional · also built into free GUIs such as Ultimate Vocal Remover"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT)"
licence: "Code: MIT · Weights: pretrained models are downloaded by the MIT-licensed package; no separate weights licence stated"
difficulty: intermediate
difficulty_reason: "One command splits a song, but you need Python and the command line; GUIs that bundle it are easier."
first_release: "2019"
first_release_confidence: medium
last_update: "2026-07"
last_update_note: "4.1.0 on PyPI (11 Jul 2026); repository pushed Oct 2026"
added: 2026-12-07
differentiators:
  - text: "Splits a mix into four or six stems with a hybrid Transformer model."
  - text: "Powers several free stem-splitting apps."
peers_checked: 2026-12-09
keywords:
  - k: high-level
    why: "One command splits a mixed track into drums, bass, vocals and other."
  - k: minimal
    why: "No interface of its own: a command-line tool and Python library."
  - k: experimental
    why: "Hybrid Transformer research models you can fine-tune or retrain."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-07
url: https://github.com/adefossez/demucs
stores: []
links:
  - label: Developer (GitHub)
    url: https://github.com/adefossez/demucs
  - label: Original repository (Meta, archived)
    url: https://github.com/facebookresearch/demucs
images:
  - src: /images/tools/demucs/logo.webp
    alt: "Meta logo (Demucs comes from Meta AI research)"
    source: "Image: Meta"
    permission: "official Meta Research GitHub organisation avatar, https://github.com/facebookresearch, downloaded 2026-12-08; the developer's logo, used at Gad's request because Demucs has no logo or interface image of its own"
demos:
  - title: "FREE Stem Splitting Software that's as good as Spectralayers and RipX! Demucs GUI"
    youtube_id: "0JAzlHIZkhY"
    source: "musictechtuition (YouTube)"
    official: false
  - title: "Separate stems from any music track absolutely free (Quick Demucs setup guide)"
    youtube_id: "j13Tm_IyVNg"
    source: "Patrick Helyer (YouTube)"
    official: false
  - title: "Demucs vs. The Competition: Which AI Stem Splitter Wins?"
    youtube_id: "twt5HzrJ8nM"
    source: "Demian Turner (YouTube)"
    official: false
mentions:
  - outlet: "MusicRadar"
    title: "I tested 11 of the best stem separation tools"
    url: https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw
    note: "Tests Ultimate Vocal Remover's Demucs mode among paid tools."
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/adefossez/demucs/issues
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
used_by: []
used_by_note: "None found."
---

## Summary
An open-source model for splitting a finished mix into stems: drums, bass, vocals and everything else (a six-stem version adds guitar and piano). It runs from the command line or Python, and powers several free stem-splitting apps. Version 4 uses a hybrid Transformer model.

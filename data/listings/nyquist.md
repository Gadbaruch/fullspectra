---
schema_version: 14
name: "Nyquist"
slug: nyquist
developer: Roger Dannenberg
developer_note: "Written by Roger B. Dannenberg at Carnegie Mellon University, with support from Yamaha and IBM; successor to the Fugue language"
category: code/audio-languages
platforms: [Windows, macOS, Linux]
platforms_note: "Windows installer and macOS builds (Intel and ARM for 3.24) from SourceForge; Linux from source or distribution packages (Debian ships 3.24)"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free; source code on SourceForge"
difficulty: expert
difficulty_reason: "You write programs in Lisp or SAL syntax; the manual and a textbook help, but you need programming to get anywhere."
first_release: "1997"
first_release_confidence: low
last_update: "2025-03"
last_update_note: "Nyquist 3.24 files on SourceForge, folder dated 31 Mar 2025 (search result); release notes not seen"
added: 2026-12-08
keywords:
  - k: low-level
    why: "Sounds are built from signal functions in code, from oscillators and envelopes up."
  - k: generative
    why: "Built for algorithmic composition as well as synthesis; a textbook teaches composing with it."
  - k: educational
    why: "NyquistIDE ships with many examples, and the book Algorithmic Composition teaches with it."
differentiators:
  - text: "Offers two syntaxes for the same language: Lisp (based on XLISP) and the more conventional SAL."
  - text: "Also runs inside Audacity, where the Nyquist Prompt and Nyquist plug-ins process or generate audio in the editor."
  - text: "Comes with NyquistIDE, an editor with built-in examples, and a textbook on algorithmic composition written around it."
peers_checked: 2026-12-10
tags: [open-source]
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://www.cs.cmu.edu/~music/nyquist/
stores: []
links:
  - label: "Developer"
    url: https://www.cs.cmu.edu/~music/nyquist/
  - label: "Downloads (SourceForge)"
    url: https://sourceforge.net/projects/nyquist/files/
  - label: "Reference manual"
    url: https://www.cs.cmu.edu/~rbd/doc/nyquist/
  - label: "Book: Algorithmic Composition (Simoni & Dannenberg)"
    url: https://www.jstor.org/stable/10.3998/mpub.3702280
images: []
demos:
  - title: "Lenguaje Nyquist y complementos para Audacity"
    youtube_id: "DIVJVppCpvM"
    source: "TheRadioGea (YouTube)"
    official: false
  - title: "Stuart's Audacity Tips 014 - Plugins Nyquist and Audacity"
    youtube_id: "WAvL8X9NB-8"
    source: "Stuart's Audacity Tips (YouTube)"
    official: false
mentions:
  - outlet: "Computer Music Journal"
    title: "Machine Tongues XIX: Nyquist, a Language for Composition and Sound Synthesis"
    url: https://www.cs.cmu.edu/~music/nyquist/
    date: "1997"
    note: "Dannenberg's journal article describing the language (CMJ 21:3, pp. 50–60), cited as the standard reference on the Nyquist page."
  - outlet: "University of Michigan Press"
    title: "Algorithmic Composition: A Guide to Composing Music with Nyquist"
    url: https://www.jstor.org/stable/10.3998/mpub.3702280
    date: "2013"
    note: "Textbook by Mary Simoni and Roger Dannenberg, with 100+ Nyquist examples."
  - outlet: "Linux Journal"
    title: "The Linux Soundfile Editor Roundup"
    url: https://www.linuxjournal.com/article/7274
    note: "Covers Audacity's Nyquist Prompt for processing audio with Nyquist expressions."
community:
  places:
    - type: Forum
      status: official
      url: https://sourceforge.net/p/nyquist/
      note: "SourceForge project (discussion, wiki and files); not opened, SourceForge refuses this session"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
  channels: []
  sentiment: "Little public discussion outside academia and Audacity plug-in circles; no reviews found."
---

## Summary
A programming language for sound synthesis and composition from Carnegie Mellon University. You write code in a Lisp syntax or the SAL syntax to build sounds from signal functions and to generate scores, and NyquistIDE runs it and comes with many examples. It's for students, composers and researchers who want to compose and synthesise in code; it also powers Audacity's Nyquist plug-ins.

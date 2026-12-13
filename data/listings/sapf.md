---
schema_version: 14
name: "sapf (Sound As Pure Form)"
slug: sapf
developer: James McCartney
developer_note: "Creator of SuperCollider; sapf is published from his lfnoise GitHub account"
category: code/audio-languages
platforms: [macOS]
platforms_note: "Official build: a macOS command-line interpreter (CMake/Xcode project using Apple frameworks; binary is unsigned, so you clear the quarantine flag) · a community fork, ahihi/sapf, ports it to other systems"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: expert
difficulty_reason: "A terse postfix, stack-based language used from Terminal with a README as the main documentation."
first_release: "2025-01"
first_release_confidence: medium
last_update: "2025"
last_update_note: "Repository activity seen in 2025 (a repo index lists an October 2025 update); GitHub's own pages and API are blocked from this session"
added: 2026-12-08
differentiators:
  - text: "A Forth-like postfix language where sound and control events are lazy, possibly infinite sequences."
  - text: "Borrows APL's automatic mapping, scanning and reduction, so a short line can work on whole sequences without loops."
  - text: "The only language in this category whose official build runs on macOS only, as an unsigned command-line interpreter."
peers_checked: 2026-12-10
keywords:
  - k: low-level
    why: "You build sound from oscillators, filters and sequences in code, word by word."
  - k: experimental
    why: "A new take on sound programming that mixes Forth, APL and Haskell ideas."
  - k: real-time
    why: "An interactive read-eval-print loop plays results as soon as you enter them."
industry_use: none found
risk_label: use at your own risk
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://github.com/lfnoise/sapf
links:
  - label: "Source code (GitHub)"
    url: https://github.com/lfnoise/sapf
  - label: "README"
    url: https://raw.githubusercontent.com/lfnoise/sapf/main/README.txt
images:
  - src: /images/tools/sapf/ui-1.webp
    alt: "sapf code in a text editor: a supersaw definition built from oscillators, random detune and panning"
    source: "Image: pulusound (YouTube)"
    permission: "third-party, no official image found: video thumbnail, https://www.youtube.com/watch?v=jN5Ij3Cazh8, downloaded 2026-12-08; cropped to the code editor (webcam view removed)"
demos:
  - title: "first look at sapf (Sound As Pure Form)"
    youtube_id: "jN5Ij3Cazh8"
    source: "pulusound (YouTube)"
    official: false
  - title: "sequencing in sapf"
    youtube_id: "V2oRfXulHio"
    source: "pulusound (YouTube)"
    official: false
  - title: "sapf: New Music Language Inspired by Supercollider, APL, and Forth (Sound as Pure Form)"
    youtube_id: "FY2WYXOdXoM"
    source: "Lantertronics (YouTube)"
    official: false
  - title: "sapf: Forms and Functions (Sound as Pure Form, a new music language by the creator of Supercollider)"
    youtube_id: "defNs-v9YVk"
    source: "Lantertronics (YouTube)"
    official: false
  - title: "sapf: Language Basics and FM Synthesis (Stack Operations and Signal Generation) (Sound as Pure Form)"
    youtube_id: "KbTflDFqgnE"
    source: "Lantertronics (YouTube)"
    official: false
mentions:
  - outlet: "Bill Mill (blog)"
    title: "sapf - sound as pure form"
    url: https://notes.billmill.org/link_blog/2025/01/sapf_-_sound_as_pure_form.html
    date: "2025-01"
    note: "Link-blog note on the release, quoting the README's case for postfix syntax."
  - outlet: "austgate.co.uk"
    title: "Sound as Pure Form (sapf) – a new sound language"
    url: https://austgate.co.uk/2025/06/sound-as-pure-form-sapf-a-new-sound-language/
    date: "2025-06"
    note: "Blog introduction; notes the original is macOS-only and points to a cross-platform fork."
  - outlet: "Future of Coding (Slack archive)"
    title: "lfnoise/sapf: Sound As Pure Form, a Forth-like language"
    url: https://linen.futureofcoding.org/t/26915991/https-github-com-lfnoise-sapf-sound-as-pure-form-a-forth-lik
    note: "Programming-language community discussion of the release."
community:
  places:
    - type: GitHub issues
      status: official
      url: https://github.com/lfnoise/sapf
      note: "the repository is the only official place; no forum or Discord found"
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
  channels: []
  sentiment: "Early users on YouTube and blogs find it unusually compact and fun for live exploration; the main hurdle is that the official build is Mac-only and the syntax is unfamiliar."
used_by: []
---

## Summary
An interpreter for a small language for creating and transforming sound, written by SuperCollider's creator. Programs are postfix, stack-based "words" in the style of Forth, and audio and control events are lazy, possibly infinite sequences that operations map over automatically, as in APL. You type code into a Terminal prompt and hear it at once; it suits programmers and live coders who like terse languages.

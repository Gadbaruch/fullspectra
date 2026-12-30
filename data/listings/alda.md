---
schema_version: 14
name: "Alda"
slug: alda
developer: Dave Yarwood and contributors
developer_note: "Open-source project started by Dave Yarwood, a composer and software engineer (site © 2012–2026)"
category: code/audio-languages
platforms: [macOS, Windows, Linux]
platforms_note: "Command-line tool for macOS 10.13 or newer, Windows and Linux · its sound engine needs Java installed · an unofficial browser workspace (alda-js) exists"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (Eclipse Public License 2.0)"
licence: "EPL-2.0"
difficulty: intermediate
difficulty_reason: "The markup-like syntax is meant for musicians who don't program, but you work from a text editor and the command line, and algorithmic use needs programming."
first_release: "2012"
first_release_confidence: low
last_update: "2026-10"
last_update_note: "2.4.8 (CHANGELOG, 23 Oct 2026); Alda 2.0, a full rewrite, came out 30 Jun 2021"
added: 2026-12-10
differentiators:
  - text: "Scores are plain text in a notation-like syntax of instrument names, note letters and octave marks, aimed at musicians who don't program."
  - text: "Plays through the General MIDI instrument set (with a soundfont you can swap) rather than oscillators and filters you build yourself."
  - text: "An interactive REPL plays each line of music as soon as you enter it."
peers_checked: 2026-12-30
keywords:
  - k: high-level
    why: "You write notes, durations and instruments (\"piano: c d e\"), not signal processing."
  - k: educational
    why: "Its site and tutorial teach the language through musical examples, for musicians who don't program and programmers who don't read music."
  - k: minimal
    why: "A score is a single text file played with one command-line tool."
  - k: live
    why: "The REPL plays code as you enter it, and the site lists live coding among its uses."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-10
url: https://alda.io/
stores: []
links:
  - label: "Developer"
    url: https://alda.io/
  - label: "Install"
    url: https://alda.io/install/
  - label: "Tutorial"
    url: https://alda.io/tutorial/
  - label: "Docs"
    url: https://github.com/alda-lang/alda/blob/master/doc/index.md
  - label: "Source code (GitHub)"
    url: https://github.com/alda-lang/alda
images:
  - src: /images/tools/alda/logo.webp
    alt: "Alda logo"
    source: "Image: Alda"
    permission: "official site, https://alda.io/images/alda-logo-horizontal.svg (site logo, converted to WebP), downloaded 2026-12-10"
demos:
  - title: "Dave Yarwood - A music composition language with a functional backbone - Compose Melbourne 2018"
    youtube_id: "7nbBSwopG-E"
    source: "Compose Conference (YouTube)"
    official: false
  - title: "\"Alda's dynamic relationship with Clojure\" by Dave Yarwood"
    youtube_id: "6hUihVWdgW0"
    source: "Strange Loop Conference (YouTube)"
    official: false
  - title: "Writing music with code: Alda/Alda-tabs composition (SciArt Lab)"
    youtube_id: "3AQlRVz3S84"
    source: "SciArt Lab (YouTube)"
    official: false
  - title: "超～極簡系音樂製作法！只要打打字就可以做出專業品質的音樂？ [有英文CC字幕]"
    youtube_id: "B_hjtacHM3A"
    source: "NiceChord+ (好和弦+) (YouTube)"
    official: false
  - title: "Alda(txt) to minecraft music !!!"
    youtube_id: "zpqKIxciEgM"
    source: "藍色鬱 (YouTube)"
    official: false
mentions:
  - outlet: The Next Web
    title: "Alda lets you compose music in a text editor"
    url: https://thenextweb.com/apps/2015/09/07/alda-is-a-new-programming-language-that-lets-you-compose-music-in-a-text-editor/
    date: "2015-09"
    note: "Early news piece on composing MIDI scores in a text editor; notes features such as repeats were still missing then."
  - outlet: SD Times
    title: "SD Times GitHub Project of the Week: Alda"
    url: https://sdtimes.com/alda/sd-times-github-project-week-alda/
    note: "Picked as a GitHub project of the week."
  - outlet: Strange Loop
    title: "An introduction to text-based music with Alda"
    url: https://thestrangeloop.com/2021/an-introduction-to-text-based-music-with-alda.html
    date: "2021"
    note: "Hands-on workshop by the maintainer, covering the language and basic music theory."
  - outlet: Hacker News
    title: "Alda: A music programming language"
    url: https://news.ycombinator.com/item?id=10177716
    date: "2015-09"
    note: "Discussion thread; some commenters see it as closer to notation than programming."
community:
  places:
    - type: Slack
      status: official
      url: http://slack.alda.io
      note: "Linked from alda.io/community (10 Dec 2026)"
    - type: Subreddit
      status: official
      url: https://reddit.com/r/alda
      note: "r/alda, linked from alda.io/community"
    - type: GitHub Issues
      status: official
      url: https://github.com/alda-lang/alda/issues
  channels:
    - label: GitHub Sponsors
      url: https://github.com/sponsors/daveyarwood
used_by: []
used_by_note: "None found."
---

## Summary
A text-based programming language for writing and playing music. You type a score in a markup-like syntax (instrument names, note letters, octaves and durations) into any text editor and play it with the `alda` command-line tool, or try lines in its interactive REPL; it can also be driven from code for algorithmic pieces. It sounds through General MIDI instruments. It's for musicians who want to compose in plain text and programmers curious about music.

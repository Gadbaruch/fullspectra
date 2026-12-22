---
schema_version: 14
name: "Glitcher"
slug: glitcher
developer: Raphaël Huchet
developer_note: "Made by Raphaël Huchet, who signs the site \"Rap2h\" (GitHub rap2hpoutre)"
category: effects/multi-fx
platforms: [Web]
platforms_note: "Runs in the browser at glitcher.vercel.app; nothing to install. Processing runs locally in the page with ffmpeg compiled to WebAssembly; the site warns it can be slow and may crash the browser"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free in the browser, no account; source code on GitHub under the MIT licence (checked 14 Dec 2026)"
difficulty: beginner
difficulty_reason: "Upload a short WAV loop, enter its BPM or bar count and download the result; there are no other controls."
first_release: "2022-05"
first_release_confidence: medium
last_update: "2023-12"
last_update_note: "Last commit to the GitHub repo on 1 Dec 2023 (pushed 5 Dec 2023); no version numbers or changelog. Site live on 14 Dec 2026"
added: 2026-12-14
peers_checked: 2026-12-23
keywords:
  - k: glitchy
    why: "Built to turn a drum loop into broken, stuttering breakcore beats."
  - k: loop-based
    why: "Takes one short drum loop in and gives a longer re-cut loop back."
  - k: automatic
    why: "Picks the glitch pattern for each bar at random; you set nothing but the tempo."
  - k: chaotic
    why: "Drill rolls, reversals, pitch drops and shuffled beats land differently every run."
differentiators:
  - text: "The only tool in this category that runs in a web browser: upload a WAV, download the result, no plug-in host needed."
  - text: "Works offline on a whole loop rather than live on a track: a short 4/4 drum loop in, an eight-bar glitched WAV out."
  - text: "Each bar after the first gets a random pattern (shuffles, drill rolls down to 1/24-beat repeats, reversed beats, pitch drops, tremolo), so every run comes out different."
  - text: "Free and open source (MIT), built on ffmpeg."
industry_use: none found
risk_label: none
reality_confidence: medium
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-14
url: https://glitcher.vercel.app/
stores: []
links:
  - label: "Glitcher"
    url: https://glitcher.vercel.app/
  - label: "About"
    url: https://glitcher.vercel.app/about
  - label: "Source code (GitHub)"
    url: https://github.com/rap2hpoutre/glitcher-web
  - label: "Glitch patterns (source)"
    url: https://github.com/rap2hpoutre/glitcher-web/blob/main/utils/patterns.ts
images:
  - src: /images/tools/glitcher/ui-1.webp
    alt: "Glitcher after processing the built-in example: an Original loop player and a Broken Loop player side by side, each with a Download link, under the heading Turn a drum loop into breakcore"
    source: "Image: Glitcher (screenshot by Fullspectra)"
    permission: "screenshot of the live web app after clicking Try an example, https://glitcher.vercel.app/, taken 2026-12-14"
  - src: /images/tools/glitcher/ui-2.webp
    alt: "Glitcher start page: an Upload a WAV file button, a Try an example link and notes saying the loop must be a short trimmed WAV in 4/4 with a known BPM or bar count"
    source: "Image: Glitcher (screenshot by Fullspectra)"
    permission: "screenshot of the live web app, https://glitcher.vercel.app/, taken 2026-12-14"
demos: []
mentions: []
community:
  places:
    - type: GitHub Issues
      status: official
      url: https://github.com/rap2hpoutre/glitcher-web/issues
      note: "Linked from the About page for bug reports"
    - type: Discord
      status: none-found
    - type: Forum
      status: none-found
    - type: Subreddit
      status: none-found
  channels:
    - label: "YouTube (rap2hpoutre)"
      url: https://www.youtube.com/@rap2hpoutre
    - label: "GitHub (rap2hpoutre)"
      url: https://github.com/rap2hpoutre
used_by: []
used_by_note: "None found."
---

## Summary
A small browser tool that turns a drum loop into breakcore. You upload a short, trimmed WAV loop in 4/4, tell it the tempo or the number of bars, and it cuts the loop up beat by beat into eight bars of shuffles, rapid-fire rolls, reversals and pitch drops, ready to play back and download as a new WAV. There's also a built-in example loop to try first. For anyone who wants quick glitched breaks to chop further or drop into a track without setting up slicing by hand.

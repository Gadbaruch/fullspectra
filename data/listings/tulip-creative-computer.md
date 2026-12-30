---
schema_version: 14
name: "Tulip Creative Computer"
slug: "tulip-creative-computer"
developer: "shore pine sound systems"
category: "code/live-coding"
platforms: ["Web", "macOS", "Windows", "Linux"]
platforms_note: "In any browser (MIDI not in Safari) · macOS 10.15+ app · Windows build on GitHub, not covered in the docs · Linux built from source"
formats: ["Standalone"]
price_usd: 0
price_model: "open-source"
price_note: "Web and desktop versions free (28 Dec 2026) · optional hardware version from Makerfabs, US$59"
licence: "MIT; some bundled parts have their own licences"
difficulty: "expert"
difficulty_reason: "You make music by writing Python, though the ready-made drum machine and synth panels work without code."
first_release: "2023-07"
first_release_confidence: "medium"
last_update: "2026-12"
last_update_note: "Desktop builds dated 20 and 26 Dec 2026 on GitHub"
keywords:
  - {k: "low-level", why: "Every oscillator, filter and envelope can be set from code."}
  - {k: "playful", why: "A small pretend computer with sprites, games and a chat board next to the music tools."}
  - {k: "vintage", why: "Juno-6 and DX7 patches and 808-style drums, on a screen like a 1980s home computer."}
differentiators:
  - {text: "A whole small computer in a browser tab: Python prompt, code editor, files, graphics and synth together."}
  - {text: "Its own synth engine plays Juno-6 and DX7 style patches, a sample-free piano and drum kits, so it needs no SuperCollider or DAW."}
  - {text: "Has a drum machine, a Juno-6 panel and a voices app that stay in time with the code you write."}
  - {text: "The same programs run on a $59 touchscreen device, with a few differences from the web and desktop versions."}
url: "https://tulip.computer/run/"
links:
  - {label: "Run in the browser (free)", url: "https://tulip.computer/run/"}
  - {label: "Developer", url: "https://tulip.computer/"}
  - {label: "GitHub", url: "https://github.com/shorepine/tulipcc"}
  - {label: "Music tutorial", url: "https://github.com/shorepine/tulipcc/blob/main/docs/music.md"}
  - {label: "Tulip Desktop", url: "https://github.com/shorepine/tulipcc/blob/main/docs/tulip_desktop.md"}
images:
  - {src: "/images/tools/tulip-creative-computer/juno6.webp", alt: "Tulip’s Juno-6 panel, with sliders for oscillator, filter and envelope", source: "Image: shore pine sound systems", permission: "official GitHub repository, https://github.com/shorepine/tulipcc (docs/pics/juno6.png), downloaded 2026-12-28"}
  - {src: "/images/tools/tulip-creative-computer/drums.webp", alt: "Tulip’s drum machine, with rows of steps and sliders", source: "Image: shore pine sound systems", permission: "official GitHub repository, https://github.com/shorepine/tulipcc (docs/pics/drums.png), downloaded 2026-12-28"}
  - {src: "/images/tools/tulip-creative-computer/voices.webp", alt: "Tulip’s voices app, for choosing patches and playing an on-screen keyboard", source: "Image: shore pine sound systems", permission: "official GitHub repository, https://github.com/shorepine/tulipcc (docs/pics/voices.png), downloaded 2026-12-28"}
  - {src: "/images/tools/tulip-creative-computer/web.webp", alt: "Tulip Web in a browser: a Python editor above the Tulip screen", source: "Image: shore pine sound systems", permission: "official GitHub repository, https://github.com/shorepine/tulipcc (docs/pics/tulipweb.png), downloaded 2026-12-28"}
demos:
  - {title: "Tulip, a musical computer based on Micropython", youtube_id: "1lYFjQp7Xrw", source: "Floyd Steinberg (YouTube)", official: false}
  - {title: "The Tulip Creative Computer", youtube_id: "hNEq_5bvhxo", source: "Makerfabs (YouTube)", official: false}
  - {title: "Tulip Music Computer // AfterImage // Filmed with Chuzhao", youtube_id: "WjCR8OSxZB8", source: "Gerbil Hamster Records (YouTube)", official: false}
mentions:
  - {outlet: "Hackaday", title: "Tulip Is A Micropython Synth Workstation, In An ESP32", url: "https://hackaday.com/2024/08/08/tulip-is-a-micropython-synth-workstation-in-an-esp32", date: "2024-08", note: "Describes it as mostly software, with a command line as the main way to play."}
  - {outlet: "Aftermath", title: "The Tulip Is A Tiny, Open Source Music-Making Computer For Cheap", url: "https://aftermath.site/the-tulip-is-a-tiny-open-source-music-making-computer-for-cheap/", date: "2024-09", note: "A look at the hardware version and what it can do."}
community:
  places:
    - {type: "Discord", status: "official", url: "https://discord.com/invite/TzBFkUb8pG"}
    - {type: "GitHub Discussions", status: "official", url: "https://github.com/shorepine/tulipcc/discussions"}
    - {type: "Subreddit", status: "none-found"}
  channels:
    - {label: "Instagram", url: "https://instagram.com/shorepinesound"}
tags: []
industry_use: "none found"
risk_label: "none"
reality_confidence: "high"
status: "approved"
backfill_review: "none"
curator: "Gad"
approved_by: ["claude"]
approved_on: 2026-12-28
stores: []
used_by: []
added: 2026-12-28
peers_checked: 2026-12-30
---

## Summary
A small music computer you program in Python, usable in a browser or as a desktop app. It starts at a Python prompt with a synth engine, sequencer and code editor ready, plus a drum machine and synth panels to play along with. For people who like code and want to build their own instruments, patterns and little apps.

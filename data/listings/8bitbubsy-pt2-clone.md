---
schema_version: 14
name: "ProTracker 2 clone (pt2-clone)"
slug: 8bitbubsy-pt2-clone
developer: 8bitbubsy
developer_note: "Olav Sørensen, who also makes the Fasttracker II clone; releases on 16-bits.org"
category: workstations/trackers
platforms: [Windows, macOS, Linux]
platforms_note: "Windows 7 SP1 and later (64-bit, plus a 32-bit build), macOS 10.11 and later (Intel and Apple silicon) · Linux: distribution packages or compile from source · written in C with SDL 2 · standalone app"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free download on 16-bits.org; donations accepted · source on GitHub"
licence: "BSD-3-Clause"
difficulty: advanced
difficulty_reason: "A faithful copy of a 1990s Amiga tracker: hexadecimal effect commands, keyboard shortcuts and no modern onboarding."
first_release: "2010"
first_release_confidence: low
last_update: "2026-11"
last_update_note: "v1.94, 13 Nov 2026 (16-bits.org changelog); first stable v1.00 was 2 Dec 2019 after 37 betas; 2010 is the licence's copyright start year"
added: 2026-12-10
keywords:
  - k: vintage
    why: "Looks, behaves and sounds like ProTracker 2.3D on an Amiga, down to its fonts and buttons."
  - k: low-level
    why: "Notes, sample numbers and effects are typed as hex values into four pattern channels."
  - k: lo-fi
    why: "Amiga-style 8-bit sample playback with optional Amiga 500 low-pass filtering."
  - k: lightweight
    why: "A small C/SDL program in a zip, with no installer and no plug-in hosting."
differentiators:
  - text: "Recreates Amiga ProTracker 2.3D for modern computers, keeping its four channels, 31 samples and MOD files."
  - text: "Imitates Amiga audio hardware: F12 switches between Amiga 500 and 1200 filtering, with Amiga stereo separation and timing modes."
  - text: "Can record samples straight from your audio input in its sampler screen, and a separate palette editor recolours the interface."
peers_checked: 2026-12-08
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-10
url: https://16-bits.org/pt2.php
links:
  - label: "Developer (downloads)"
    url: https://16-bits.org/pt2.php
  - label: "Changelog"
    url: https://16-bits.org/pt2-clone-changelog.txt
  - label: "Source code (GitHub)"
    url: https://github.com/8bitbubsy/pt2-clone
  - label: "ProTracker tutorial by Wasp (linked from 16-bits.org)"
    url: https://www.youtube.com/playlist?list=PLVoRT-Mqwas9gvmCRtOusCQSKNQNf6lTc
images:
  - src: /images/tools/8bitbubsy-pt2-clone/ui-1.webp
    alt: "ProTracker 2 clone playing a module: position and sample controls, the quadrascope, and four pattern channels with VU bars"
    source: "Image: 8bitbubsy (Olav Sørensen)"
    permission: "official GitHub README / 16-bits.org, https://16-bits.org/pt2-clone-1.png (v1.17), downloaded 2026-12-10"
  - src: /images/tools/8bitbubsy-pt2-clone/ui-2.webp
    alt: "ProTracker 2 clone sampler screen with a bass waveform and the range, loop, volume and filter controls"
    source: "Image: 8bitbubsy (Olav Sørensen)"
    permission: "official GitHub README / 16-bits.org, https://16-bits.org/pt2-clone-2.png (v1.17), downloaded 2026-12-10"
demos:
  - title: "Back to Music Tracker with ProTracker 2 Clone !!!"
    youtube_id: "u4XI_qzIjhE"
    source: "DAW Hobbyist (YouTube)"
    official: false
  - title: "ProTracker 2 Clone Tutorial: Drag wav sample"
    youtube_id: "JseNrsAXAfY"
    source: "DAW Hobbyist (YouTube)"
    official: false
  - title: "BADMONCHILLER - jacobthebatchbandit on ProTracker 2 (jungle)"
    youtube_id: "rk5HYYDfGy8"
    source: "jacobthebatchbandit (YouTube)"
    official: false
  - title: "Amiga Protracker 2.3D Clone Music Module - 'Commodore Stomp'"
    youtube_id: "dQjE9bI4peU"
    source: "Ironlord2015 (YouTube)"
    official: false
  - title: "Protracker Tutorial - Episode 00 - Introduction"
    youtube_id: "S1yE2qL8UcY"
    source: "wasp amiga (YouTube), the tutorial series linked from 16-bits.org"
    official: false
mentions:
  - outlet: "LinuxLinks"
    title: "Music Trackers"
    url: https://www.linuxlinks.com/?p=210782
    note: "Roundup of trackers for Linux that includes the ProTracker 2 clone."
  - outlet: "Le Bottin des Jeux Linux"
    title: "ProTracker II clone"
    url: https://download.tuxfamily.org/sdtraces/BottinHTML/LightsOn_files/ProTracker_II_clone-15521.html
    lang: fr
    note: "Catalogue entry for the clone in a French directory of Linux software."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/VxVYXMJZ9G
      note: "Linked from 16-bits.org"
    - type: Issue tracker
      status: official
      url: https://github.com/8bitbubsy/pt2-clone/issues
    - type: Subreddit
      status: none-found
  channels: []
  sentiment: "A VOGONS forum user found it sounds the same as ProTracker on a real Amiga."
---

## Summary
A free, open-source recreation of ProTracker 2.3D, the classic Amiga tracker, for Windows, macOS and Linux. You write music the Amiga way: four channels of notes, sample numbers and effect commands in vertical patterns, with a sampler screen for editing and recording sounds, and MOD files that play in any module player. It's for chiptune and demoscene musicians, jungle and breakbeat producers who like the Amiga sound, and anyone learning trackers from the original.

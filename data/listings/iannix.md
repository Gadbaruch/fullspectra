---
schema_version: 14
name: "IanniX"
slug: iannix
developer: "IanniX Association"
category: workstations/new-experimental
platforms:
- macOS
- Windows
- Linux
platforms_note: "macOS El Capitan to Tahoe, listed as M1 compatible; a separate fork is native on Apple Silicon · Windows XP to 10 · Linux build for 64-bit Ubuntu · makes no sound itself: sends OSC and MIDI"
formats:
- Standalone
price_usd: 0
price_model: open-source
price_note: "Free download; open source (GPL-3.0)"
licence: "GPL-3.0"
difficulty: advanced
difficulty_reason: "You draw scores in space, then connect OSC or MIDI to another program that makes the sound; scripting is optional."
first_release: "2003"
first_release_confidence: low
last_update: "2017-10"
last_update_note: "Version 0.9.20, Oct 2017 (GitHub releases); its README says it is no longer actively maintained"
added: 2026-12-17
peers_checked: 2026-12-22
keywords:
- k: visual
  why: "The score is a drawing: curves, cursors and trigger points."
- k: experimental
  why: "It follows Xenakis’s idea of composing by drawing."
- k: audiovisual
  why: "The same score can drive sound, video and lights."
- k: generative
  why: "JavaScript scripts can build and change scores."
differentiators:
- text: "A score is drawn in 3D space: cursors run along curves at their own speeds and fire the trigger points they cross."
- text: "Descends from UPIC, the drawing-based composition system of Iannis Xenakis."
- text: "Makes no sound itself: it sends OSC and MIDI to Max, Pure Data, SuperCollider, Ableton Live, Processing or hardware."
- text: "No longer actively maintained: the last version is from October 2017, though the downloads are still offered."
tags: []
industry_use: used by notable artists
reality_confidence: high
risk_label: none
status: approved
backfill_review: none
curator: Gad
approved_by:
- claude
approved_on: 2026-12-17
url: https://www.iannix.org/en/download-iannix/
stores: []
links:
- label: "Download"
  url: https://www.iannix.org/en/download-iannix/
- label: "Developer"
  url: https://www.iannix.org/en/
- label: "Documentation"
  url: https://github.com/buzzinglight/IanniX/wiki
- label: "GitHub"
  url: https://github.com/buzzinglight/IanniX
- label: "Apple Silicon fork"
  url: https://github.com/languel/IanniX
images:
- src: /images/tools/iannix/ui.webp
  alt: "IanniX window: a score of straight lines forming a curve, the object inspector and the transport, with the manual’s numbered outlines"
  source: "Image: IanniX"
  permission: "official documentation on GitHub, https://github.com/buzzinglight/IanniX (Documentation/fig_1.png), downloaded 2026-12-17"
demos:
- title: "Guillaume Jacquemin and Matthieu Ranc on IanniX (MTF Paris 2014)"
  youtube_id: PaVKPCPl4Go
  source: "MTF Labs (YouTube)"
  official: false
- title: "Iannix with SuperCollider over OSC"
  youtube_id: TbBvobXA7ao
  source: "Zachary Hale (YouTube)"
  official: false
- title: "IanniX Test Score"
  youtube_id: Yv5jWBa1lzM
  source: "Niall Moody (YouTube)"
  official: false
- title: "IanniX - Case Study No.1"
  youtube_id: z10sYBr3ctg
  source: "AvantGuy1 (YouTube)"
  official: false
mentions:
- outlet: "CDM"
  title: "Music in Space and Time: Wild Geometries and Sequencing in Iannix, Free"
  url: https://cdm.link/music-in-space-and-time-wild-geometries-and-sequencing-in-iannix-free/
  date: "2011-08"
  note: "Explains the link to Xenakis and how drawn shapes become events for other software."
- outlet: "CDM"
  title: "Traversing a Score in 3D Space: Free IanniX Explores Strange, New Worlds"
  url: https://cdm.link/2012/07/traversing-a-score-in-3d-space-free-iannix-explores-strange-new-worlds
  date: "2012-07"
  note: "A later look at its 3D scores, against the history of written music."
- outlet: "eContact!"
  title: "From UPIC to IanniX"
  url: https://econtact.ca/19_3/scordato_iannix.html
  note: "A long article by Julian Scordato on its history, its objects and how it is used."
- outlet: "Synthtopia"
  title: "IanniX, A Free Open Source Graphical Music Sequencer"
  url: https://www.synthtopia.com/content/2012/07/07/iannix-a-free-open-source-graphical-music-sequencer/
  date: "2012-07"
  note: "An introduction with a feature list."
community:
  channels:
  - label: "Facebook"
    url: https://www.facebook.com/iannix.software
  - label: "Vimeo"
    url: https://vimeo.com/iannix
used_by:
- who: "Thierry Coduys and the HOLOPHONIX team, for composer Pascal Dusapin"
  what: "Moved the choirs of Dusapin’s In Nomine Lucis around the Panthéon in Paris; Coduys also leads the IanniX project"
  source_url: https://www.mixonline.com/the-wire/immersive-art-experience-revealed-in-paris-renowned-writer-maurice-genevoix-enters-the-pantheon
---

## Summary
IanniX is a sequencer where the score is a drawing: you place curves, moving cursors and trigger points in space, and they send timed messages to other programs. It makes no sound of its own, so you pair it with a synth, a patching environment or a video tool. It’s for composers and digital artists who want to shape time by drawing.

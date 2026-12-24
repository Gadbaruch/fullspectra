---
schema_version: 14
name: "Eigendrum"
slug: eigendrum
developer: "Basel Ashraf"
category: toys/musical-toys
platforms: [Web]
platforms_note: "Runs in a desktop or mobile browser with nothing to install; on iPhone and iPad the ring/silent switch mutes it"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free at eigendrum.com (18 Dec 2026); donations via Ko-fi, PayPal and Liberapay. Source on GitHub under the developer's own licence"
difficulty: beginner
difficulty_reason: "Pick a shape or draw one and tap it; the maths is explained but not needed to play."
first_release: "2026-08"
first_release_confidence: medium
last_update: "2026-12"
last_update_note: "Last push to the GitHub repo on 3 Dec 2026"
added: 2026-12-18
peers_checked: 2026-12-24
differentiators:
  - text: "Draw any outline, or type a polar or parametric equation, and it computes that drumhead's vibration modes with finite elements in the browser instead of playing samples."
  - text: "Shows each mode as a colour map of the surface with its nodal lines, and plays any of the first 16 modes on its own from a row or a key."
  - text: "Where you strike changes the sound: modes with a nodal line under the mallet stay silent, and two Kac drums show differently shaped drums that sound alike."
  - text: "Exports the drum's sound and an image, and copies a link to the shape."
keywords:
  - k: educational
    why: "Explains how a drum's shape sets its overtones."
  - k: visual
    why: "Every mode is drawn as a coloured standing-wave map."
  - k: experimental
    why: "Any shape you draw becomes a playable drum."
  - k: playful
    why: "Tap, draw and listen, with nothing to set up."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-18
url: https://eigendrum.com/
stores: []
links:
  - label: "Eigendrum"
    url: https://eigendrum.com/
  - label: "How it works"
    url: https://eigendrum.com/how-it-works
  - label: "GitHub"
    url: https://github.com/BaselAshraf81/eigendrum
images:
  - src: /images/tools/eigendrum/ui-1.webp
    alt: "Eigendrum in the browser: a circular drumhead coloured by its vibration, a list of 16 computed modes with their frequencies, shape buttons from circle to Kac drums, and pitch, ring-out and mallet sliders"
    source: "Image: Basel Ashraf"
    permission: "developer's site, https://eigendrum.com/docs/hero.png, downloaded 2026-12-18; resized, not cropped"
demos: []
mentions:
  - outlet: "kottke.org"
    title: "Eigendrum"
    url: https://kottke.org/26/08/0049489-eigendrum
    date: "2026-08"
    note: "A short link post on drawing a shape and hearing it as a drum."
community:
  places:
    - type: Discord
      status: official
      url: https://discord.gg/GYcnBG3g4q
      note: "Linked from eigendrum.com"
    - type: GitHub
      status: official
      url: https://github.com/BaselAshraf81/eigendrum
  channels: []
  sentiment: "Reached the Hacker News front page twice and r/InternetIsBeautiful, per the developer's own press list; threads not read this run."
used_by: []
---

## Summary
Eigendrum is a free browser toy that turns any shape into a drum: pick a preset outline or draw your own, tap it, and hear the drum that shape would make. It solves the physics of a vibrating drumhead for that outline, shows each overtone as a coloured pattern on the surface, and lets you change pitch, ring-out and mallet. It's for the curious, teachers and anyone who wants to hear the old question "can one hear the shape of a drum?" for themselves.

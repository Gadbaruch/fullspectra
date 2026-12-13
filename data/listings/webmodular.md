---
schema_version: 14
name: "WebModular"
slug: webmodular
developer: g200kg
developer_note: "Japanese music-software developer, also behind KnobMan and the WebMidiLink protocol for linking web synths"
category: instruments/synths/modular-synths
platforms: [Web]
platforms_note: "Runs on its page at g200kg.com in desktop browsers; played with the mouse, the computer keyboard or typed MML. The developer recommends Chrome or Firefox"
formats: [Standalone]
price_usd: 0
price_model: free
price_note: "Free on the developer's page, no sign-up (read 13 Dec 2026)"
difficulty: intermediate
difficulty_reason: "Making a sound means patching oscillators, filters and amps yourself; the preset patches in the menu give a working start."
first_release: "2012-06"
first_release_confidence: high
last_update: "2018-04"
last_update_note: "webmodular.js last modified 19 Apr 2018 (server date), page dated 2 Jan 2017; no changelog. A separate rewrite, Web Modular 2, was put on GitHub in Oct–Nov 2025"
added: 2026-12-13
keywords:
  - k: modular
    why: "Nothing sounds until you drag patch cables between the modules' jacks."
  - k: lightweight
    why: "A single web page with the synth drawn on one canvas; nothing to install."
  - k: hardware-like
    why: "Drawn as a cabinet with wooden end cheeks, knobs, sliders and a keyboard, like a 1970s modular."
  - k: minimal
    why: "A small fixed set of modules on one panel, rather than a rack you fill."
differentiators:
  - text: "The only browser synth in this category: it runs on a web page with no install, sound generated in JavaScript."
  - text: "A fixed panel of two VCOs, VCFs, VCAs, envelopes and LFOs plus ring mod, noise and sample and hold, patched by dragging cables."
  - text: "Plays melodies typed as MML text, and a patch with its melody can be saved and shared as a URL."
  - text: "Can be played from other web pages through g200kg's WebMidiLink protocol."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-13
url: https://www.g200kg.com/docs/webmodular/
stores: []
links:
  - label: "Developer (play it here)"
    url: https://www.g200kg.com/docs/webmodular/
  - label: "Web Modular 2 (2025 rewrite, in the browser)"
    url: https://g200kg.github.io/webmodular2/
  - label: "Web Modular 2 source (GitHub, MIT)"
    url: https://github.com/g200kg/webmodular2
  - label: "WebMidiLink (developer docs)"
    url: http://www.g200kg.com/en/docs/webmidilink/index.html
images:
  - src: /images/tools/webmodular/ui-1.webp
    alt: "WebModular: a black modular panel with VCO, VCF, VCA, ENV, LFO and output-mix modules joined by coloured patch cables, above a keyboard"
    source: "Image: g200kg"
    permission: "official site, screenshot of the live tool at https://www.g200kg.com/docs/webmodular/ (Sample Song 1 patch loaded), taken 2026-12-13"
demos:
  - title: "WebMidiLink Test (WebModular + WebAudioSynth)"
    youtube_id: "9-j6K5k4jiI"
    source: "aikelab (YouTube)"
    official: false
  - title: "webmodular"
    youtube_id: "-rweKHKHDcQ"
    source: "Ari Suomela (YouTube)"
    official: false
mentions:
  - outlet: KVR Audio
    title: "g200kg updates Web-based Modular synthesizer 'WebModular' with new modules"
    url: https://www.kvraudio.com/news/g200kg-updates-web-based-modular-synthesizer-webmodular-with-new-modules-19289
    date: "2012-06"
    note: "News of the update that added noise and sample-and-hold modules."
  - outlet: Synthtopia
    title: "Free Browser-Based Modular Synthesizer, WebModular"
    url: https://www.synthtopia.com/content/2012/06/10/free-browser-based-modular-synthesizer-webmodular/
    date: "2012-06"
    note: "Launch item; calls it a proof of concept and found it sluggish on their machine."
  - outlet: rekkerd.org
    title: "g200kg WebModular browser based modular synth"
    url: https://rekkerd.org/webmodular-browser-based-modular-synth/
    date: "2012-06"
    note: "Short launch news."
  - outlet: Bedroom Producers Blog
    title: "WebModular - Free Browser Based Modular Synthesizer Released By g200kg"
    url: https://bedroomproducersblog.com/2012/06/09/webmodular-free-browser-based-modular-synthesizer-released-by-g200kg/
    date: "2012-06"
    note: "Launch news on the free release."
community:
  channels:
    - label: "X (@g200kg)"
      url: https://twitter.com/g200kg
    - label: "GitHub (g200kg)"
      url: https://github.com/g200kg
used_by: []
used_by_note: "None found."
---

## Summary
A modular synthesizer that runs on a web page. Its panel holds two each of oscillators, filters, amps, envelopes and LFOs, plus ring modulator, noise, sample and hold and an output mixer, and you build a sound by dragging cables between jacks. Play it with the on-screen or computer keyboard, or type a melody in MML and press Play; a patch and melody can be saved as a link. Made in 2012 as an early HTML5 synth, it suits anyone who wants to learn patching for free.

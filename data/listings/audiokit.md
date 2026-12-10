---
schema_version: 14
name: "AudioKit"
slug: audiokit
developer: AudioKit
developer_note: "Open-source project started by Aurelius Prochazka (MIT licence, copyright 2016); the same team publishes apps as AudioKit Pro, such as AudioKit Synth One"
category: code/plugin-app-frameworks
platforms: [macOS, iOS]
platforms_note: "Swift package for iOS 13+, macOS 11+ (including Catalyst), tvOS 13+ and visionOS 1+ · built with Xcode or Swift Playgrounds on iPad · Apple platforms only"
formats: [Library]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT) · added to Xcode projects as Swift packages · optional GitHub sponsorship"
licence: "MIT"
difficulty: expert
difficulty_reason: "You build apps in Swift with Xcode; the Cookbook recipes help, but it assumes app-development experience."
first_release: "2015-01"
first_release_confidence: medium
last_update: "2026-03"
last_update_note: "AudioKit 5.7.2 (31 Mar 2026, per the Swift Package Registry)"
added: 2026-12-09
keywords:
  - k: high-level
    why: "Oscillators, samplers, effects and sequencers are Swift objects you connect in a few lines."
  - k: real-time
    why: "Built on Apple's audio units for live synthesis, processing and analysis in apps."
  - k: modular
    why: "Split into separate packages (AudioKit, SoundpipeAudioKit, AudioKitUI and more) that you add as needed."
differentiators:
  - text: "Written in Swift for Apple platforms only (iOS, macOS, tvOS and visionOS), and added to an app as Swift packages from Xcode."
  - text: "Aimed at building iPhone, iPad and Mac apps, with ready nodes for synthesis, effects, sampling, sequencing and pitch tracking."
  - text: "Can be coded on an iPad in Swift Playgrounds, and ships a Cookbook app of one-screen recipes to copy from."
peers_checked: 2026-12-10
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-09
url: https://github.com/AudioKit/AudioKit
stores: []
links:
  - label: "Source (GitHub)"
    url: https://github.com/AudioKit/AudioKit
  - label: "Documentation"
    url: https://audiokit.io/
  - label: "AudioKit Cookbook (examples)"
    url: https://github.com/AudioKit/Cookbook
  - label: "AudioKit Pro"
    url: https://audiokitpro.com/audiokit/
  - label: "Package collection"
    url: https://swiftpackageindex.com/AudioKit/collection.json
images:
  - src: /images/tools/audiokit/ui-1.webp
    alt: "AudioKit Cookbook app on iPhone: the recipe list with mini apps such as Drum Pads, Music Toy and Tuner, and effects"
    source: "Image: AudioKit (GitHub)"
    permission: "official GitHub repo, https://github.com/AudioKit/Cookbook (README image Cookbook.png), downloaded 2026-12-09"
  - src: /images/tools/audiokit/ui-2.webp
    alt: "AudioKit Cookbook Tuner recipe: frequency, amplitude and note name above live waveform and spectrum plots"
    source: "Image: AudioKit (GitHub)"
    permission: "official GitHub repo, https://github.com/AudioKit/Cookbook (README image Cookbook2.png), downloaded 2026-12-09"
demos:
  - title: "How to Make a Synth App for iOS with AudioKit | 100 Lines of Code"
    youtube_id: "OoYEYCCJyCA"
    source: "Moby Pixel (YouTube)"
    official: false
  - title: "Making a Sampler Synth with AudioKit | Nick Culbertson (Moby Pixel)"
    youtube_id: "4OsYs2M7N6Y"
    source: "The Audio Programmer (YouTube)"
    official: false
  - title: "How to Make an Instrument App with AVAudioUnitSampler for iOS + AudioKit & MIDIKit"
    youtube_id: "JT-0UDZDAsU"
    source: "Moby Pixel (YouTube)"
    official: false
  - title: "Coding a MIDITrackView with Swift and AudioKit for Mac Catalyst"
    youtube_id: "hrfQozP53RA"
    source: "Aura Audio (YouTube)"
    official: false
mentions:
  - outlet: CDM
    title: "Free AudioKit Lets iOS, Mac Developers Code Synths and Sound"
    url: https://cdm.link/2015/01/free-audiokit-lets-ios-mac-developers-code-synths-sound/
    date: "2015-01"
    note: "Launch coverage: a free toolkit for coding synths and sound into iOS and Mac apps."
  - outlet: Synthtopia
    title: "AudioKit"
    url: https://www.synthtopia.com/content/2015/01/12/audiokit-an-open-source-platform-for-audio-synthesis-processing-and-analysis/
    date: "2015-01"
    note: "Launch news for the first version, then built on Csound."
  - outlet: Synthtopia
    title: "AudioKit Update Lets You Code Audio Apps On Your iPad"
    url: https://www.synthtopia.com/content/2021/12/27/audiokit-update-lets-you-code-audio-apps-on-your-ipad/
    date: "2021-12"
    note: "Version 5.3 goes Swift-only so it runs in Swift Playgrounds on iPad."
  - outlet: CDM
    title: "AudioKit Synth One has arrived"
    url: https://cdm.link/newswires/audiokit-synth-one-has-arrived/
    note: "Launch of the free iPad synth built on AudioKit by volunteers."
community:
  places:
    - type: Forum
      status: none-found
      note: "Help is via StackOverflow (#AudioKit) and GitHub issues, per the README"
    - type: Discord
      status: none-found
    - type: Subreddit
      status: none-found
    - type: GitHub
      status: official
      url: https://github.com/AudioKit/AudioKit/issues
  channels:
    - label: X (Twitter)
      url: http://twitter.com/AudioKitPro
  sentiment: "Developer coverage and tutorials treat it as the common starting point for Swift audio apps on iOS; open-source app Synth One is its best-known showcase."
---

## Summary
An open-source Swift framework for building audio apps on iPhone, iPad and Mac. You add it to an Xcode project as Swift packages and connect oscillators, samplers, effects, sequencers and analysis nodes in code, with a Cookbook app of example recipes to start from. It's for iOS and Mac developers making synths, music toys, tuners and other sound apps.

---
path: utilities/stem-separation
title: Stem separation
summary: >-
  Stem separation splits a finished mix back into parts such as vocals, drums and bass, using software
  trained to recognise each instrument. It's used for practice, remixes, DJ sets and restoring old recordings.
read_min: 7
demos:
  - id: stems
    caption: >-
      A short song as four stems: solo and mute each one. Separation software tries to recover these parts
      from a single mixed file; listen to how each stem sounds on its own.
key_terms:
  - term: Stem
    plain: >-
      One group of sounds from a song on its own track, such as all the drums, or just the lead vocal.
  - term: Source separation
    plain: The technical name for pulling individual sound sources out of a mixture.
  - term: Model
    plain: >-
      A piece of machine-learning software trained on many songs where the separate parts were known, so it
      learns what each instrument sounds like.
  - term: Artefacts
    plain: >-
      Unwanted side effects: a watery, metallic or "phasey" sound, or leftovers of other instruments
      (called bleed) in a stem.
  - term: Spectrogram
    plain: >-
      A picture of sound with time left to right, pitch bottom to top and loudness as brightness. Many tools
      show and edit it.
  - term: Acapella / instrumental
    plain: A vocal on its own, and the music without the vocal.
benefits:
  - title: Practise and learn songs
    text: >-
      Mute the bass to play along, or solo it to hear exactly what the bass player does.
  - title: Remix and DJ
    text: >-
      Pull a vocal over another track, or drop the drums out of a song live.
  - title: Rescue old recordings
    text: >-
      When only a mixed tape survives, separation can isolate a voice from a piano or room noise.
  - title: Transcribe and analyse
    text: >-
      Hearing a part alone makes it far easier to write down chords, melodies and drum patterns.
famous:
  - artist: The Beatles
    song: "The Beatles: Get Back (documentary series)"
    year: 2021
    what: >-
      Peter Jackson's company WingNut Films built a machine-learning system, called MAL, to split the 1969
      film recordings into separate instruments, voices and conversations. Listen to studio chatter that
      was buried under the music on the original tapes.
    source: https://en.wikipedia.org/wiki/The_Beatles:_Get_Back
  - artist: The Beatles
    song: Revolver (Special Edition)
    year: 2022
    what: >-
      Giles Martin and Sam Okell remixed the 1966 album with de-mixing technology developed by WingNut Films,
      separating parts that had been recorded together on the same tape track.
    source: https://en.wikipedia.org/wiki/Revolver:_Special_Edition
  - artist: The Beatles
    song: Now and Then
    year: 2023
    what: >-
      John Lennon's voice was separated from his piano on a home demo tape using the same technology,
      making the final "Beatles" song possible. It won the Grammy for Best Rock Performance.
    source: https://en.wikipedia.org/wiki/Now_and_Then_(Beatles_song)
genres:
  - name: DJing
    how: Live separation lets DJs drop vocals or drums from a track on the fly and blend parts of different songs.
  - name: Remixes and edits
    how: Producers isolate a vocal to build a new track around it, or remove a part from a sample.
  - name: Music education
    how: Students and teachers slow down and isolate parts to learn and transcribe them.
  - name: Archive and reissue work
    how: Engineers separate old mono or mixed recordings to remix them for new releases.
try_this:
  - Pick a song you know well and run it through a free separation tool (open-source options exist for desktop).
  - Choose a four-stem model (vocals, drums, bass, other) and export the results.
  - Load the stems into four tracks in your DAW, lined up at the start.
  - Solo each stem. Listen for artefacts, especially on reverb tails and cymbals.
  - Mute the vocal and play the instrumental with all other stems; then try muting the bass and playing it yourself.
choosing:
  - Check which stems it can produce (two, four, six or more) and whether you can choose models.
  - Local (on your computer) tools keep files private; online services are easy but upload your audio.
  - Separation needs a lot of computing; a fast processor or graphics card makes local tools much quicker.
  - Some tools add spectral editing so you can clean up what the model missed.
  - Read the terms on what you may do with the results; separating a song doesn't give you the rights to it.
further:
  - label: Signal separation — Wikipedia
    url: https://en.wikipedia.org/wiki/Signal_separation
    kind: article
    note: The general problem of unmixing signals, of which music separation is one case.
  - label: Spleeter (Deezer) — GitHub
    url: https://github.com/deezer/spleeter
    kind: tool
    note: The open-source separation library Deezer released in 2019, with pretrained 2-, 4- and 5-stem models.
  - label: Demucs — GitHub
    url: https://github.com/facebookresearch/demucs
    kind: tool
    note: An open-source separation model from Meta's research team, with notes on how it works.
  - label: MUSDB18 dataset — SigSep
    url: https://sigsep.github.io/datasets/musdb.html
    kind: docs
    note: The research dataset of songs with separate stems that many models are trained and tested on.
  - label: Revolver (Special Edition) — Wikipedia
    url: https://en.wikipedia.org/wiki/Revolver:_Special_Edition
    kind: article
    note: How de-mixing made a new stereo mix of a 1966 album possible.
  - label: Spectrogram — Wikipedia
    url: https://en.wikipedia.org/wiki/Spectrogram
    kind: article
    note: The time-and-frequency picture of sound that most separation and repair tools display.
---

## What it is

When a song is mixed, all its parts are added together into one stereo file, a bit like stirring milk into coffee. For decades it was thought impossible to stir it back out. Stem separation software does a surprisingly good job of it: you give it a finished song and it returns separate files, usually vocals, drums, bass and "everything else".

Each of those files is called a **stem**. Producers have always shared stems on purpose; separation lets you make them when nobody kept the originals.

## How it works

Modern tools use **machine learning**. Researchers gather many songs where the separate parts are available, mix them, and train a model to recover each part from the mix. Over time the model learns what a voice, a snare or a bass guitar typically looks like in a spectrogram (a picture of sound over time and pitch), and how to pull it out.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: a full mix waveform goes into a separation model, which outputs four stems: vocals, drums, bass and other instruments.">
<text class="ink" font-size="14" x="90" y="88" text-anchor="middle">Full mix</text>
<rect class="panel" x="20" y="98" width="140" height="64" rx="8" stroke-width="1.5"/>
<path class="ink" fill="none" stroke-width="1.5" d="M32,130 L42,112 L52,148 L62,108 L72,152 L82,116 L92,144 L102,104 L112,156 L122,114 L132,146 L142,120 L148,130"/>
<line class="ink" x1="160" y1="130" x2="200" y2="130" stroke-width="2"/>
<path class="ink" d="M210,130 L199,124 L199,136 Z"/>
<rect class="acc-fill" x="210" y="98" width="150" height="64" rx="8"/>
<rect class="acc" fill="none" x="210" y="98" width="150" height="64" rx="8" stroke-width="2"/>
<text class="ink" font-size="14" x="285" y="126" text-anchor="middle">Separation</text>
<text class="ink" font-size="14" x="285" y="145" text-anchor="middle">model</text>
<line class="ink" x1="360" y1="130" x2="395" y2="130" stroke-width="2"/>
<line class="ink" x1="395" y1="50" x2="395" y2="215" stroke-width="1.5"/>
<line class="ink" x1="395" y1="50" x2="420" y2="50" stroke-width="1.5"/>
<path class="ink" d="M430,50 L420,45 L420,55 Z"/>
<line class="ink" x1="395" y1="105" x2="420" y2="105" stroke-width="1.5"/>
<path class="ink" d="M430,105 L420,100 L420,110 Z"/>
<line class="ink" x1="395" y1="160" x2="420" y2="160" stroke-width="1.5"/>
<path class="ink" d="M430,160 L420,155 L420,165 Z"/>
<line class="ink" x1="395" y1="215" x2="420" y2="215" stroke-width="1.5"/>
<path class="ink" d="M430,215 L420,210 L420,220 Z"/>
<rect class="panel" x="430" y="30" width="190" height="40" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="446" y="55">Vocals</text>
<rect class="panel" x="430" y="85" width="190" height="40" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="446" y="110">Drums</text>
<rect class="panel" x="430" y="140" width="190" height="40" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="446" y="165">Bass</text>
<rect class="panel" x="430" y="195" width="190" height="40" rx="8" stroke-width="1.5"/>
<text class="ink" font-size="14" x="446" y="220">Other</text>
<text class="dim" font-size="12" x="604" y="220" text-anchor="end">keys, guitars…</text>
</svg>
<figcaption>One stereo file goes in; separate stems come out. The stems add back up to roughly the original mix.</figcaption>
</figure>

## The main approaches

- **Old tricks**: before machine learning, "karaoke" effects cancelled whatever sat in the middle of the stereo image, often the vocal. It removed bass and kick too, and failed on most mixes.
- **Spectral editing**: you paint out or select parts of a spectrogram by hand. Precise, but slow.
- **Machine-learning separation**: today's standard. Models produce two stems (vocal and instrumental) up to six or more (adding piano, guitar and so on).
- **Real-time separation**: lighter models that run live, used in DJ software and practice apps.

## Getting cleaner results

The quality of the input matters. A lossless file (WAV or FLAC) usually separates better than a heavily compressed MP3, because compression removes detail the model relies on. Songs with a clear vocal and few overlapping instruments separate more cleanly than dense rock or orchestral mixes.

Choose the number of stems you actually need. If you only want an instrumental, a two-stem model (vocals and accompaniment) is often cleaner than splitting into six parts. Afterwards, a little EQ or a gate on each stem can hide leftover bleed, and blending a touch of the original mix back in can mask watery artefacts.

## A short history

Researchers worked on "the cocktail party problem", picking one voice out of many, for decades. Music separation took a big step forward in the late 2010s with deep learning and shared research datasets. In 2019 the streaming company Deezer released Spleeter as free, open-source software, and separation tools quickly appeared in DAWs, DJ apps and websites. The most famous use came from Peter Jackson's team: their system rescued dialogue and music for *The Beatles: Get Back* (2021), and later made possible a new mix of *Revolver* and the 2023 single "Now and Then".

## Common mistakes

- **Expecting studio-quality stems.** Results vary with the song. Dense rock mixes and heavy reverb are hardest; expect some artefacts.
- **Ignoring the rights.** Separating a commercial song is fine for practice, but releasing a remix still needs permission from the rights holders.
- **Using only one model.** Different models suit different material. Try two and compare on your song.
- **Forgetting to recombine-check.** If you rebuild a track from stems, listen for missing parts; anything the model couldn't place may end up in "other".

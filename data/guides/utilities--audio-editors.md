---
path: utilities/audio-editors
title: Audio editors
summary: >-
  Audio editors work on one recording at a time, in close-up: cutting, fading, cleaning up noise and
  finishing files, down to a single sample or a single frequency.
read_min: 7
demos:
  - id: editor
    caption: >-
      Select part of the waveform, then try cut, fade, normalise and reverse. Listen at the edit points:
      a fade of a few milliseconds is what stops a cut from clicking.
key_terms:
  - term: Waveform
    plain: The picture of a recording's level over time. Tall parts are loud, flat parts quiet.
  - term: Destructive editing
    plain: >-
      Changes are written into the file itself. Simple and fast, but keep a backup or rely on undo.
  - term: Fade
    plain: A smooth rise (fade in) or fall (fade out) in volume, used at edits to avoid clicks.
  - term: Normalise
    plain: Turn the whole file up (or down) so its loudest peak hits a chosen level.
  - term: Zero crossing
    plain: >-
      A point where the waveform crosses the centre line. Cutting there helps avoid a click.
  - term: Spectral editing
    plain: >-
      Editing a picture of the sound's frequencies over time, so you can remove a cough or a phone ring
      without touching the music around it.
  - term: Restoration
    plain: Removing faults such as hiss, hum, clicks, crackle and clipping from a recording.
benefits:
  - title: Precise edits
    text: >-
      Zoom in to a single sample to remove a breath, tighten a word or join two takes without a bump.
  - title: Cleaner recordings
    text: >-
      Repair tools reduce noise, hum, clicks and distortion that would be hard to fix in a mix.
  - title: Finishing and delivery
    text: >-
      Trim silence, add fades, set levels, convert formats and add track information before release.
  - title: Sound design
    text: >-
      Reverse, stretch, pitch and layer single files to make new sounds for samplers and games.
famous:
  - artist: The Beatles
    song: Strawberry Fields Forever
    year: 1967
    what: >-
      Two takes in different keys and tempos were joined with scissors and a varispeed control, about one
      minute in. Listen for the change in sound as the orchestral take begins.
    source: https://en.wikipedia.org/wiki/Strawberry_Fields_Forever
  - artist: Miles Davis
    song: In a Silent Way
    year: 1969
    what: >-
      Producer Teo Macero edited a single session into album sides, repeating the opening section at the end
      of each. On side two, the "In a Silent Way" theme returns after "It's About That Time".
    source: https://en.wikipedia.org/wiki/In_a_Silent_Way
  - artist: Ricky Martin
    song: Livin' la Vida Loca
    year: 1999
    what: >-
      Often described as the first number-one song made entirely in Pro Tools, a sign that cutting and
      editing on a computer screen had replaced tape.
    source: https://en.wikipedia.org/wiki/Livin%27_la_Vida_Loca
  - artist: Burial
    song: Untrue
    year: 2007
    what: >-
      Made using the audio editor Sound Forge, with vocal samples cut into single words and rearranged
      into new sentences. Listen to the chopped vocals on "Archangel".
    source: https://en.wikipedia.org/wiki/Untrue_(album)
genres:
  - name: Podcasts and audiobooks
    how: Editors remove mistakes, breaths and long pauses, and clean up room noise before delivery.
  - name: Mastering
    how: Album masters are assembled, faded, sequenced and exported in an audio editor.
  - name: Archive and restoration
    how: Old tapes and records are de-noised, de-clicked and repaired before reissue.
  - name: Sound design and sampling
    how: Single sounds are trimmed, layered and processed for instruments, films and games.
try_this:
  - Record yourself saying one sentence twice, with a cough or a pause in the middle of one take.
  - Open the file in a free audio editor and zoom in on the waveform until you can see individual words.
  - Select the cough or pause and delete it. Play across the edit; if you hear a click, undo and add a short fade.
  - Normalise the whole file to −1 dB and listen to how the level changes.
  - Save a copy under a new name, then try "reverse" on one word to hear what it does.
choosing:
  - Decide whether you need restoration (noise and click removal) or just clean cutting and fading.
  - Spectral editing is worth it for dialogue, field recordings and repair; simple editors are faster for basic trims.
  - Check file-format support (WAV, AIFF, FLAC, MP3) and batch processing if you handle many files.
  - For album work, look for CD/track markers, loudness meters and metadata editing.
  - Non-destructive editing or unlimited undo is reassuring while you learn.
further:
  - label: Audio editing software — Wikipedia
    url: https://en.wikipedia.org/wiki/Audio_editing_software
    kind: article
    note: An overview of what audio editors do, with the difference between destructive and non-destructive editing.
  - label: Audacity Manual
    url: https://manual.audacityteam.org
    kind: docs
    note: The full manual of a free, open-source editor, with clear pages on selecting, fading and noise reduction.
  - label: Audio restoration — Wikipedia
    url: https://en.wikipedia.org/wiki/Audio_restoration
    kind: article
    note: How hiss, clicks and hum are removed from old recordings, and the techniques used.
  - label: Noise reduction — Wikipedia
    url: https://en.wikipedia.org/wiki/Noise_reduction
    kind: article
    note: The principles behind noise reduction, from tape systems to digital processing.
  - label: Pro Tools — Wikipedia
    url: https://en.wikipedia.org/wiki/Pro_Tools
    kind: article
    note: The history of the editing system that grew out of Digidesign's early sound editors.
  - label: Spectrogram — Wikipedia
    url: https://en.wikipedia.org/wiki/Spectrogram
    kind: article
    note: The frequency-over-time view that spectral editors let you draw on.
---

## What it is

An audio editor is a workbench for a single recording. A DAW is built for arranging many tracks into a song; an audio editor is built for zooming into one file and working on it in fine detail. It's like the difference between a film's timeline and a photo editor: one arranges, the other perfects a single picture.

You'll use one to trim a recording, remove a cough, clean up hiss, join the best parts of two takes, or prepare finished songs for release.

## How it works

The editor shows your recording as a **waveform**. You select a part with the mouse and apply an action to it: cut, copy, delete, fade, change volume, reverse or apply an effect. Many editors change the file directly (**destructive editing**), so undo and backups matter.

<figure class="g-fig">
<svg viewBox="0 0 640 230" role="img" aria-label="Diagram: a waveform that fades in at the start and fades out at the end, with a highlighted selection in the middle that can be cut, copied or reversed.">
<rect class="panel" x="20" y="40" width="600" height="140" rx="8" stroke-width="1.5"/>
<rect class="acc-fill" x="250" y="44" width="120" height="132"/>
<line class="acc" x1="250" y1="44" x2="250" y2="176" stroke-width="2"/>
<line class="acc" x1="370" y1="44" x2="370" y2="176" stroke-width="2"/>
<line class="dim" x1="30" y1="110" x2="610" y2="110" stroke-width="1"/>
<path class="ink" fill="none" stroke-width="1.5" d="M30,110 L38,116 L46,102 L54,127 L62,91 L70,137 L78,79 L86,145 L94,65 L102,149 L110,51 L118,147 L126,50 L134,146 L142,51 L150,153 L158,53 L166,159 L174,57 L182,164 L190,63 L198,168 L206,69 L214,170 L222,76 L230,170 L238,71 L246,168 L254,65 L262,165 L270,59 L278,161 L286,54 L294,155 L302,51 L310,148 L318,50 L326,145 L334,51 L342,152 L350,53 L358,158 L366,57 L374,163 L382,62 L390,167 L398,68 L406,169 L414,75 L422,170 L430,72 L438,169 L446,66 L454,166 L462,60 L470,161 L478,55 L486,156 L494,52 L502,149 L510,50 L518,144 L526,50 L534,149 L542,61 L550,145 L558,75 L566,139 L574,88 L582,130 L590,99 L598,119 L606,108"/>
<text class="acc" font-size="13" x="310" y="30" text-anchor="middle">selection</text>
<text class="dim" font-size="13" x="70" y="205" text-anchor="middle">fade in</text>
<text class="dim" font-size="13" x="310" y="205" text-anchor="middle">cut, copy, reverse…</text>
<text class="dim" font-size="13" x="570" y="205" text-anchor="middle">fade out</text>
</svg>
<figcaption>Select a region and act on it; short fades at the start and end keep edits free of clicks.</figcaption>
</figure>

## The main kinds

- **Simple waveform editors**: fast tools for trimming, fading, normalising and converting files. Ideal for samples, voice notes and quick fixes.
- **Spectral editors**: show sound as a spectrogram, where time runs left to right and pitch bottom to top. You can see a cough or a siren as a shape and paint it out.
- **Restoration suites**: collections of repair tools (de-noise, de-hum, de-click, de-clip) aimed at dialogue, archives and live recordings.
- **Mastering editors**: add track markers, crossfades between songs, loudness meters and export to the formats a distributor or pressing plant asks for.

## Editor or DAW?

Every DAW can cut and fade audio too, so when is a separate editor worth it? A DAW is best when the edit depends on the rest of the song: tightening a drum part against the bass, or choosing between vocal takes. An audio editor is best when the file stands on its own: cleaning an interview, preparing a sample, fixing a noisy field recording or assembling an album master. Many people use both, sending a single clip from the DAW to the editor and back.

Noise and repair work deserves a special mention. Old tools could only turn down a whole frequency band, which dulled everything. Modern restoration learns the "fingerprint" of a noise, such as hum or air conditioning, and removes mostly that, leaving the voice or instrument in place.

## A short history

From the late 1940s, when studios adopted magnetic tape, editing meant cutting magnetic tape with a razor blade and joining it with splicing tape. Engineers marked edit points with a grease pencil and listened by rocking the tape across the playback head. *Strawberry Fields Forever* (1967) and Teo Macero's work on Miles Davis albums show how creative this could be. From the mid-1980s, computer editors such as Digidesign's Sound Designer and Sound Tools let people see the waveform on screen and undo mistakes. By 1999, a number-one hit could be made entirely on a computer, and cheap and free editors soon put the same tools in everyone's hands.

## Common mistakes

- **Cutting without fades.** An edit in the middle of a wave makes a click. Use a short fade or cut at a zero crossing.
- **Working on your only copy.** Destructive edits are permanent once saved. Duplicate the file first.
- **Over-cleaning.** Too much noise reduction leaves a watery, "underwater" sound. Remove a little, then listen.
- **Normalising everything to 0 dB.** Leave a little headroom, especially if the file will be converted to MP3 or AAC later.

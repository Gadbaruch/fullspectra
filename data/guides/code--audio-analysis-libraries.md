---
path: code/audio-analysis-libraries
title: Audio & analysis libraries
summary: >-
  Audio and analysis libraries are code toolkits that read, process and measure sound and music: finding the tempo, the key, the notes and chords, or applying effects to thousands of files at once.
read_min: 8
demos:
  - id: analyzer
    caption: >-
      Switch between kick, bass, voice, hats and the full mix and watch the spectrum. Analysis libraries start from pictures like this one, then turn them into numbers such as pitch or tempo.
key_terms:
  - term: Sample
    plain: One number describing the air pressure at one instant. Digital audio is a long list of them, often 44,100 or 48,000 per second.
  - term: Spectrum and spectrogram
    plain: A spectrum shows how much of each frequency is in a sound right now. A spectrogram stacks spectra over time into a picture.
  - term: Feature
    plain: A number or label measured from audio, such as loudness, brightness, tempo, key or pitch.
  - term: Onset
    plain: The start of a new note or hit. Finding onsets is the first step to finding beats.
  - term: MIR (music information retrieval)
    plain: The research field that teaches computers to understand music, from beat tracking to recommendation.
  - term: Symbolic music
    plain: Music stored as notes rather than sound, such as MIDI files or sheet music. Some libraries work only with this.
  - term: Python
    plain: A programming language popular in science and data work. Many analysis libraries are written for it.
benefits:
  - title: Answer questions about your music
    text: Find the tempo and key of a sample, the pitch of a vocal, or where every drum hit lands.
  - title: Work on thousands of files at once
    text: Batch-convert, trim, normalise or tag a whole sample library with a short script instead of hours of clicking.
  - title: Build your own tools
    text: Tuners, beat detectors, chord finders, visualisers and sample organisers all start with these libraries.
  - title: Study music with data
    text: Compare the harmony of a hundred songs or chart how tempos changed over a decade.
famous:
  - artist: ISMIR community
    song: International Society for Music Information Retrieval
    year: 2000
    what: >-
      An annual research conference since 2000 where much of the work behind these libraries (beat tracking, chord recognition, audio features) is first published.
    source: https://en.wikipedia.org/wiki/International_Society_for_Music_Information_Retrieval
  - artist: Avery Wang (Shazam)
    song: An Industrial-Strength Audio Search Algorithm
    year: 2003
    what: >-
      The paper describing how Shazam recognises a song from a short phone recording, by matching peaks in a spectrogram. A famous example of audio analysis in everyday use.
    source: https://www.ee.columbia.edu/~dpwe/papers/Wang03-shazam.pdf
  - artist: The Echo Nest and LabROSA (Columbia University)
    song: Million Song Dataset
    year: 2011
    what: >-
      Audio features and metadata for one million songs, released free for research. It contains no audio, only measurements such as tempo, key and timbre.
    source: http://millionsongdataset.com/
  - artist: Brian McFee and colleagues
    song: "librosa: Audio and Music Signal Analysis in Python"
    year: 2015
    what: >-
      The paper introducing librosa, a Python library for loading audio, making spectrograms and estimating tempo, beats and pitch, presented at the SciPy conference.
    source: https://proceedings.scipy.org/articles/Majora-7b98e3ed-003
  - artist: MetaBrainz and the Music Technology Group (UPF)
    song: AcousticBrainz
    year: 2015
    what: >-
      Between 2015 and 2022 this project crowd-sourced audio analysis of millions of tracks, computed on volunteers' computers with the open-source Essentia toolkit.
    source: https://acousticbrainz.org/
genres:
  - name: Music research and musicology
    how: Scholars measure rhythm, harmony and timbre across large collections of recordings and scores.
  - name: Sample-based production
    how: Producers sort, tag and slice big sample libraries by tempo, key and loudness with scripts.
  - name: Music apps and services
    how: Recognition, recommendation, tuners and practice apps run on these kinds of analysis.
  - name: Interactive and audiovisual art
    how: Visuals and installations react to beats, pitch and loudness measured live.
try_this:
  - Install Python and one analysis library, following its official install guide.
  - Run the short tempo example above on a drum loop you made in any DAW at a known BPM.
  - Compare the result with the real tempo. Is it exact, half, or double?
  - Try a song with no drums and notice how much harder the job becomes.
  - Save a spectrogram image of the same file and find the kick, snare and hi-hats in it.
choosing:
  - Decide whether you work with sound (audio files) or notes (MIDI and scores); libraries usually focus on one.
  - Check the language. Python has the widest choice; there are also C++ and JavaScript options for apps and the web.
  - For effects and batch processing, look for libraries that read and write many file formats and can host plugins.
  - Read the licence and model details if the library uses trained models, especially for commercial use.
further:
  - label: Music information retrieval — Wikipedia
    url: https://en.wikipedia.org/wiki/Music_information_retrieval
    kind: article
    note: An overview of the field, its typical tasks and its methods.
  - label: Spectrogram — Wikipedia
    url: https://en.wikipedia.org/wiki/Spectrogram
    kind: article
    note: What the picture at the heart of most audio analysis shows, and how it is made.
  - label: Fundamentals of Music Processing notebooks (AudioLabs Erlangen)
    url: https://www.audiolabs-erlangen.de/resources/MIR/FMP/C0/C0.html
    kind: course
    note: Free interactive notebooks by Meinard Müller covering the core ideas with code.
  - label: musicinformationretrieval.com
    url: https://musicinformationretrieval.com/
    kind: course
    note: Short, practical Python notebooks on onsets, tempo, pitch and features.
  - label: librosa documentation
    url: https://librosa.org/doc/latest/index.html
    kind: docs
    note: Reference and examples for one of the most common Python audio libraries.
  - label: music21 documentation
    url: https://www.music21.org/music21docs/
    kind: docs
    note: A toolkit for working with notes, chords and scores rather than audio.
---

## What these libraries are

When you listen to a song you instantly know a lot about it: the speed, whether it is happy or sad, where the beat falls, which instrument is playing. A computer only sees a long list of numbers. Audio and analysis libraries are ready-made code that turns those numbers into useful answers, or changes the sound in bulk.

Some work on **audio** (recordings): they load files, make spectrograms, detect pitch and tempo, or apply effects such as EQ and compression to thousands of files. Others work on **symbolic music** (notes, as in MIDI files or sheet music): they name chords, find keys, transpose parts or analyse a whole score. If you have never programmed, think of them as a set of very patient lab assistants who measure exactly what you ask, as many times as you like.

## How analysis works

Most audio analysis follows the same path. First the library cuts the sound into short overlapping slices, a few hundredths of a second each. For each slice it works out which frequencies are present, using a mathematical tool called the Fourier transform. Stacked together, these slices form a spectrogram: a picture with time across, frequency up, and brightness showing loudness. From that picture the library measures features.

<figure class="g-fig">
<svg viewBox="0 0 640 240" role="img" aria-label="Diagram: on the left a waveform labelled audio samples, an arrow to a grid of cells labelled spectrogram with some cells highlighted, and an arrow to a list of features: tempo 120 BPM, key A minor, beat times, notes and chords.">
<path class="ink" fill="none" stroke-width="1.5" d="M20 120 L28 104 L36 138 L44 92 L52 146 L60 100 L68 134 L76 110 L84 128 L92 114 L100 124 L108 98 L116 142 L124 106 L132 132 L140 116 L148 124 L156 112 L164 128 L172 118 L180 120"/>
<path class="ink" fill="none" stroke-width="1.5" d="M192 120 H226 M218 115 L226 120 L218 125"/>
<rect class="panel" x="240" y="60" width="160" height="120" stroke-width="1.5"/>
<rect class="acc-fill" x="240" y="160" width="20" height="20"/>
<rect class="acc-fill" x="280" y="160" width="20" height="20"/>
<rect class="acc-fill" x="320" y="160" width="20" height="20"/>
<rect class="acc-fill" x="360" y="160" width="20" height="20"/>
<rect class="acc-fill" x="260" y="120" width="20" height="20"/>
<rect class="acc-fill" x="340" y="120" width="20" height="20"/>
<rect class="acc-fill" x="240" y="100" width="20" height="20"/>
<rect class="acc-fill" x="300" y="100" width="20" height="20"/>
<rect class="acc-fill" x="380" y="100" width="20" height="20"/>
<rect class="acc-fill" x="260" y="60" width="20" height="20"/>
<rect class="acc-fill" x="300" y="60" width="20" height="20"/>
<rect class="acc-fill" x="340" y="60" width="20" height="20"/>
<rect class="acc-fill" x="380" y="60" width="20" height="20"/>
<path class="dim" fill="none" stroke-width="1" d="M260 60 V180 M280 60 V180 M300 60 V180 M320 60 V180 M340 60 V180 M360 60 V180 M380 60 V180 M240 80 H400 M240 100 H400 M240 120 H400 M240 140 H400 M240 160 H400"/>
<text class="dim" font-size="12" x="320" y="50" text-anchor="middle">time → · frequency ↑</text>
<path class="ink" fill="none" stroke-width="1.5" d="M410 120 H444 M436 115 L444 120 L436 125"/>
<text class="acc" font-size="14" x="458" y="82">tempo: 120 BPM</text>
<text class="ink" font-size="14" x="458" y="108">key: A minor</text>
<text class="ink" font-size="14" x="458" y="134">beat times</text>
<text class="ink" font-size="14" x="458" y="160">notes, chords</text>
<text class="dim" font-size="13" x="100" y="210" text-anchor="middle">audio samples</text>
<text class="dim" font-size="13" x="320" y="210" text-anchor="middle">spectrogram</text>
<text class="dim" font-size="13" x="520" y="210" text-anchor="middle">features</text>
</svg>
<figcaption>From sound to answers: samples become a spectrogram, and the spectrogram is measured to find tempo, key, beats and notes.</figcaption>
</figure>

Here is a real example in Python using librosa. It loads a file and estimates its tempo:

```python
import librosa

y, sr = librosa.load("drum_loop.wav")
tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
print(tempo)
```

`y` is the list of samples and `sr` is the sample rate. The third line finds the beats and the tempo in beats per minute. Three lines of code do what would take a while by ear, and they can run on a thousand files as easily as on one.

## The main kinds

- **Feature and analysis toolkits**: spectrograms, tempo, beats, pitch, key and many lower-level measurements.
- **Specialised detectors**: focused tools for one job, such as tracking the pitch of a voice or finding beats and downbeats, often using trained models.
- **Processing and effects libraries**: read and write audio and apply effects or plugins to files in bulk.
- **Symbolic music toolkits**: read and write MIDI and scores, name chords and scales, analyse harmony.
- **Real-time engines**: process live input for performance, installations and apps.

## A short history

Computers have analysed music for decades, but the field took shape around 2000, when researchers started the annual ISMIR conference. In 2003 Avery Wang published how Shazam recognises songs from a noisy phone recording by matching peaks in a spectrogram. In 2011 The Echo Nest and Columbia University's LabROSA released the Million Song Dataset, measurements of a million tracks for researchers. Free, open-source libraries grew alongside: Essentia from the Music Technology Group in Barcelona, which powered the AcousticBrainz project (2015–2022), librosa in Python (presented in 2015), and music21 from MIT for scores and MIDI. More recent tools add trained machine-learning models for jobs like pitch tracking and transcription.

## Common mistakes

- **Trusting every number.** Tempo is often found at half or double speed, and key detection can confuse relative major and minor. Always check by ear.
- **Mixing up sample rates.** Some libraries quietly resample audio when loading it. Know which rate you are working at before comparing results.
- **Analysing the full mix for everything.** Pitch tracking works best on a single voice or instrument; separate or solo parts first.
- **Overwriting originals.** When batch processing, always write to a new folder.

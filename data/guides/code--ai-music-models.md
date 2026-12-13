---
path: code/ai-music-models
title: AI music models
summary: >-
  AI music models are trained programs that generate or transform audio: making music from a text prompt, splitting a song into stems, turning audio into MIDI or changing one sound into another.
read_min: 9
demos:
  - id: ai-pipeline
    caption: >-
      Step through the diagram from prompt to model to audio. No sound here: the point is to see where the training data, the model weights and your own input each come in.
key_terms:
  - term: Model
    plain: A program whose behaviour was learned from examples rather than written by hand. For music, the examples are usually recordings.
  - term: Training data
    plain: The recordings (and often text descriptions) a model learned from. Where they came from, and whether their owners agreed, is a central question.
  - term: Weights
    plain: The file of numbers that holds what the model learned. "Open weights" means you can download and run it yourself.
  - term: Inference
    plain: Using a trained model to make something new. It is much cheaper than training, but often still needs a capable graphics card (GPU).
  - term: Prompt and conditioning
    plain: What you give the model to steer it, such as a text description, a melody, a reference recording or lyrics.
  - term: Licence
    plain: The legal terms for using the code, the weights and what you make with them. Code and weights often have different licences.
  - term: Stem separation
    plain: Splitting a finished mix into parts such as vocals, drums and bass. One of the most widely used AI audio tasks.
benefits:
  - title: Tasks that used to be impossible
    text: Separating a vocal from a finished mix or turning a hummed melody into MIDI is now a short command.
  - title: Sketches and raw material
    text: Generated textures, loops or variations can be a starting point to edit, resample and make your own.
  - title: New instruments
    text: Some models turn one sound into another in real time, such as a voice into a violin-like tone, which is a new kind of instrument.
  - title: Running it yourself
    text: Open-weight models run on your own computer, so you control the files, the settings and your data.
famous:
  - artist: Lejaren Hiller and Leonard Isaacson
    song: Illiac Suite
    year: 1957
    what: >-
      A string quartet composed with rules and chance on the ILLIAC computer at the University of Illinois. Generally regarded as the first score composed by a computer.
    source: https://en.wikipedia.org/wiki/Illiac_Suite
  - artist: Holly Herndon
    song: PROTO
    year: 2019
    what: >-
      An album made with Mathew Dryhurst, programmer Jules LaPlace and "Spawn", a singing AI trained largely on Herndon's own voice and on live "training ceremonies" where groups sang to it.
    source: https://en.wikipedia.org/wiki/Holly_Herndon
  - artist: Google Magenta and Google PAIR
    song: Bach Doodle
    year: 2019
    what: >-
      Google's first AI-powered Doodle: you wrote a two-bar melody and a model trained on 306 Bach chorale harmonisations harmonised it in his style, running in the browser.
    source: https://blog.google/innovation-and-ai/products/honoring-js-bach-our-first-ai-powered-doodle/
  - artist: OpenAI
    song: Jukebox
    year: 2020
    what: >-
      A research model that generated raw audio, including rough singing, in the style of named genres and artists. It raised early questions about training on commercial recordings.
    source: https://openai.com/index/jukebox/
  - artist: Holly Herndon and Mathew Dryhurst
    song: Holly+
    year: 2021
    what: >-
      A model of Herndon's voice that others could use to sing through, set up as a response to deepfakes: an experiment in consent and shared control of an artist's identity.
    source: https://en.wikipedia.org/wiki/Holly_Herndon
  - artist: Ghostwriter977
    song: Heart on My Sleeve
    year: 2023
    what: >-
      A song with AI-imitated vocals of Drake and the Weeknd, made without their involvement. It spread widely before being taken down, and became a reference point in the debate on voice cloning.
    source: https://en.wikipedia.org/wiki/Heart_on_My_Sleeve_(Ghostwriter977_song)
  - artist: Grimes
    song: Open invitation to use her AI voice
    year: 2023
    what: >-
      Grimes said anyone could use an AI version of her voice in songs, offering to split royalties 50/50: an artist choosing to consent rather than object.
    source: https://www.engadget.com/grimes-invites-ai-artists-to-use-her-voice-promising-50-percent-royalty-split-165659578.html
genres:
  - name: Experimental and electronic
    how: Artists use models as strange new instruments and texture generators, often pushing their errors on purpose.
  - name: Remix and DJ culture
    how: Stem separation lets DJs and producers make acapellas, instrumentals and edits from finished tracks.
  - name: Media and game sound
    how: Models generate or vary background music and sound effects, mostly as drafts for a human to finish.
  - name: Music education and transcription
    how: Audio-to-MIDI and source separation help students learn parts by ear and by sight.
try_this:
  - Start with a separation model. Split a song you own into vocals, drums, bass and other.
  - Load the stems into any DAW, mute the vocal and play along, or slow the drums down to study them.
  - Try an audio-to-MIDI model on a simple melody you hum, then fix the notes it got wrong.
  - Then try a text-to-music model with a short, concrete prompt (instruments, tempo, mood) and generate a few takes.
  - Treat the results as raw material. Chop, resample and arrange them, and keep notes on which model and licence you used.
choosing:
  - Read the licence for the weights, not only the code. Many are non-commercial, some limit company size, and a few are fully permissive.
  - Look for what the developers say about training data, and whether the rights holders agreed. Some projects document this clearly; many don't.
  - Check the hardware it needs. Some models run on a laptop, others need a recent GPU or a cloud service.
  - Prefer models that do one clear job for your workflow (separation, transcription, timbre transfer, generation).
  - Be careful with voice models of real people; use them only with permission.
further:
  - label: Music and artificial intelligence — Wikipedia
    url: https://en.wikipedia.org/wiki/Music_and_artificial_intelligence
    kind: article
    note: A broad history, from rule-based composition to today's audio models, with the main debates.
  - label: Magenta
    url: https://magenta.tensorflow.org/
    kind: docs
    note: Google's research project on music and machine learning, with papers, demos and code.
  - label: AudioCraft (MusicGen) on GitHub
    url: https://github.com/facebookresearch/audiocraft
    kind: docs
    note: Code and documentation for a well-known open model, including its separate code and weights licences.
  - label: MusicGen — Hugging Face documentation
    url: https://huggingface.co/docs/transformers/model_doc/musicgen
    kind: docs
    note: How to run the same model through a common machine-learning library.
  - label: Diffusion model — Wikipedia
    url: https://en.wikipedia.org/wiki/Diffusion_model
    kind: article
    note: The technique behind many recent audio and image generators, explained.
  - label: Copyright and Artificial Intelligence — U.S. Copyright Office
    url: https://www.copyright.gov/ai/
    kind: article
    note: Official reports on training data, authorship and AI output under US law.
  - label: Fairly Trained
    url: https://www.fairlytrained.org/
    kind: article
    note: A certification for AI companies that train only on data they have consent or a licence to use.
  - label: Holly+
    url: https://holly.plus/
    kind: tool
    note: An artist's own voice model, set up with rules for how others may use it.
---

## What an AI music model is

An AI music model is a program that learned to do something with sound by studying many examples, rather than being written step by step. Show a model thousands of songs with their separate vocal tracks and it can learn to pull vocals out of new songs. Show it many recordings paired with text descriptions and it can learn to produce audio from a description.

On this category you will find models you can download, run or build on: text-to-music generators, stem separators, audio-to-MIDI converters and models that change one sound into another. They are usually used through code or a simple web interface, and most need a reasonably powerful computer.

## How it works

There are two stages, and it helps to keep them apart.

<figure class="g-fig">
<svg viewBox="0 0 640 270" role="img" aria-label="Diagram in two rows. Top row, training: training data of recordings and text goes into training, which produces model weights with a licence. Bottom row, using the model: your prompt goes into inference, which uses the weights and produces new audio.">
<text class="dim" font-size="13" x="20" y="24">1. training (done once, by the developer)</text>
<rect class="panel" x="20" y="36" width="170" height="56" stroke-width="1.5"/>
<text class="ink" font-size="14" x="105" y="60" text-anchor="middle">training data</text>
<text class="dim" font-size="13" x="105" y="79" text-anchor="middle">recordings + text</text>
<rect class="panel" x="235" y="36" width="150" height="56" stroke-width="1.5"/>
<text class="ink" font-size="14" x="310" y="60" text-anchor="middle">training</text>
<text class="dim" font-size="13" x="310" y="79" text-anchor="middle">many GPUs, weeks</text>
<rect class="acc-fill" x="430" y="36" width="190" height="56"/>
<text class="ink" font-size="14" x="525" y="60" text-anchor="middle">model weights</text>
<text class="ink" font-size="13" x="525" y="79" text-anchor="middle">+ a licence</text>
<path class="ink" fill="none" stroke-width="1.5" d="M190 64 H231 M223 59 L231 64 L223 69"/>
<path class="ink" fill="none" stroke-width="1.5" d="M385 64 H426 M418 59 L426 64 L418 69"/>
<text class="dim" font-size="13" x="20" y="148">2. using it (every time you generate)</text>
<rect class="panel" x="20" y="160" width="170" height="56" stroke-width="1.5"/>
<text class="ink" font-size="14" x="105" y="184" text-anchor="middle">your input</text>
<text class="dim" font-size="13" x="105" y="203" text-anchor="middle">text, melody, audio</text>
<rect class="panel" x="235" y="160" width="150" height="56" stroke-width="1.5"/>
<text class="ink" font-size="14" x="310" y="184" text-anchor="middle">inference</text>
<text class="dim" font-size="13" x="310" y="203" text-anchor="middle">your GPU or cloud</text>
<rect class="panel" x="430" y="160" width="190" height="56" stroke-width="1.5"/>
<text class="ink" font-size="14" x="525" y="193" text-anchor="middle">new audio</text>
<path class="ink" fill="none" stroke-width="1.5" d="M190 188 H231 M223 183 L231 188 L223 193"/>
<path class="ink" fill="none" stroke-width="1.5" d="M385 188 H426 M418 183 L426 188 L418 193"/>
<path class="acc" fill="none" stroke-width="2" d="M480 92 L340 158 M348 150 L340 158 L351 160"/>
<text class="dim" font-size="13" x="320" y="250" text-anchor="middle">Questions of consent and licensing start in the top row.</text>
</svg>
<figcaption>Training turns a large collection of recordings into a weights file; you then run those weights with your own input to make new audio.</figcaption>
</figure>

**Training** happens once, usually at a company or lab. The model looks at a large collection of audio, often with text labels, and adjusts millions or billions of internal numbers until it gets good at its task. The result is the weights file.

**Inference** is what you do: load the weights, give the model your input, and get audio back. Here is a real example using Meta's MusicGen through its AudioCraft library in Python. It writes an eight-second sketch to a file:

```python
from audiocraft.models import MusicGen
from audiocraft.data.audio import audio_write

model = MusicGen.get_pretrained("facebook/musicgen-small")
model.set_generation_params(duration=8)
wav = model.generate(["warm lo-fi piano with soft rain, 80 bpm"])
audio_write("sketch", wav[0].cpu(), model.sample_rate, strategy="loudness")
```

Note the licences: the AudioCraft code is MIT-licensed, but the MusicGen weights are released under CC BY-NC 4.0, which does not allow commercial use. That split between code and weights is common, and it is why listings in this category show both.

## The main kinds

- **Text-to-music and song generators**: make instrumental music or full songs (sometimes with vocals) from a description or lyrics.
- **Source separation**: split a mix into stems such as vocals, drums and bass.
- **Transcription**: turn audio into MIDI notes or other symbolic data.
- **Timbre transfer and neural synthesis**: change one sound into another, often in real time, as an instrument or plugin.
- **Symbolic generators**: write melodies, chords or drum patterns as MIDI rather than audio.

## A short history

Composing with computers is as old as computers in music. Lejaren Hiller and Leonard Isaacson's *Illiac Suite* (1957) used rules and chance to write a string quartet. Over the following decades researchers built systems that imitated styles from notes and rules. Machine learning on raw audio grew in the late 2010s: Google's Magenta project (2016) released tools and models, the 2019 Bach Doodle let millions harmonise a melody with a model in the browser, and OpenAI's Jukebox (2020) generated raw audio with rough singing. Artists such as Holly Herndon explored training on their own voices, with *PROTO* (2019) and the shared voice model Holly+ (2021). From 2023, text-to-music models with downloadable weights became widely available, alongside commercial song generators.

## Licences, training data and consent

This is the most debated part of the field, and it is worth understanding before you use any model.

- **Training data.** Many models were trained on large collections of recordings. Some developers document licensed or consented sources; others say little. In June 2024 the major record labels, coordinated by the RIAA, sued two song-generation companies over training on their recordings. Some of those disputes later ended in licensing deals, and others were still in court in late 2026.
- **Voices.** Imitating a real singer's voice without permission, as with "Heart on My Sleeve" in 2023, raises legal and ethical problems. Some artists, such as Grimes and Holly Herndon, have chosen to offer their voices under their own terms.
- **Licences on weights.** Open weights are not the same as open use. Read whether commercial use is allowed, and whether there are revenue limits or extra conditions.
- **Ownership of output.** Rules on who, if anyone, owns AI-generated music differ by country and are still developing. The U.S. Copyright Office, for example, has published reports on this.

None of this means you can't use these tools. It means checking the licence, choosing models whose sources you are comfortable with, keeping a note of what you used, and never cloning a real person's voice without their consent.

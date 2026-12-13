---
path: code/plugin-app-frameworks
title: Plugin & app frameworks
summary: >-
  Plugin and app frameworks are the toolkits developers use to build their own effects, instruments and music apps, so one piece of code can run in many DAWs.
read_min: 8
demos:
  - id: distortion
    caption: >-
      A waveshaper is a classic first plugin: every incoming sample is bent by a simple formula. Raise the drive and watch the scope to see the maths change the shape.
    params: { source: keys }
  - id: fx-chain
    caption: >-
      Switch effects on and off and reorder them. Each box is what a DAW sees: a plugin that takes audio in and hands audio back.
key_terms:
  - term: Plugin
    plain: A small program that runs inside a DAW to add an effect or an instrument, rather than running on its own.
  - term: Host
    plain: The program that loads the plugin, usually a DAW. It sends audio to the plugin and plays what comes back.
  - term: Plugin format (VST3, AU, AAX, CLAP, LV2)
    plain: Agreed ways for hosts and plugins to talk. Different DAWs support different formats, which is why frameworks matter.
  - term: Framework
    plain: A ready-made toolkit that handles the shared, tedious parts (formats, windows, knobs, presets) so you write only the sound.
  - term: Audio buffer (block)
    plain: A small batch of samples, often a few hundred, that the host hands to your plugin to process at a time.
  - term: SDK
    plain: Software development kit. The official files and rules a format owner publishes so others can build for it.
  - term: Compile
    plain: Turning human-written code (often C++) into a program the computer can run.
benefits:
  - title: Build the tool you can't find
    text: A specific effect, a strange instrument or a utility for your own workflow is within reach.
  - title: One codebase, many formats
    text: Frameworks export the same plugin as VST3, AU and more, for macOS, Windows and sometimes Linux and iOS.
  - title: Learn how sound really works
    text: Writing even a simple gain or distortion plugin shows you what every effect does to the numbers.
  - title: Share or sell your work
    text: Many released plugins, free and commercial, are built on these frameworks.
famous:
  - artist: Steinberg
    song: VST (Virtual Studio Technology)
    year: 1996
    what: >-
      Steinberg published the VST specification and SDK alongside Cubase 3.02, which shipped the first VST effects. It made third-party plugins a normal part of music software.
    source: https://en.wikipedia.org/wiki/Virtual_Studio_Technology
  - artist: Julian Storer
    song: JUCE
    year: 2004
    what: >-
      A C++ framework split out from the code behind the Tracktion DAW and first released in 2004. It later passed to ROLI (2014) and PACE (2020) and is used by many plugin makers.
    source: https://en.wikipedia.org/wiki/JUCE
  - artist: Claes Johanson (Vember Audio) and the Surge team
    song: Surge (now Surge XT)
    year: 2018
    what: >-
      A commercial synth whose creator released its source code in September 2018. A volunteer team has developed it in the open since, later moving it onto JUCE.
    source: https://github.com/surge-synthesizer/surge
  - artist: Pascal Gauthier
    song: Dexed
    what: >-
      A free, open-source plugin closely modelled on the Yamaha DX7 FM synth. Its README describes using JUCE as the plugin and app wrapper around the sound engine.
    source: https://github.com/asb2m10/dexed
  - artist: u-he and Bitwig
    song: CLAP (CLever Audio Plug-in)
    year: 2022
    what: >-
      An open plugin standard published by two Berlin companies, free for anyone to implement, adding a newer option alongside VST3 and AU.
    source: https://en.wikipedia.org/wiki/CLever_Audio_Plug-in
genres:
  - name: Electronic music production
    how: Producers who code build custom synths, effects and MIDI tools for their own tracks.
  - name: Open-source music software
    how: Community projects share synths and effects built on free frameworks.
  - name: Mobile music apps
    how: Some frameworks also build standalone apps and iOS plugins from the same code.
  - name: Research and education
    how: Universities and courses use frameworks to teach digital signal processing with real, playable results.
try_this:
  - Pick a free framework and follow its official "first plugin" tutorial to build a simple gain (volume) plugin.
  - Load the result in any DAW on a track with a drum loop and check that the volume knob works.
  - Change the code so the knob also flips the left and right channels, then rebuild and listen.
  - Replace the gain maths with a soft-clipping formula to make a first distortion.
  - Keep each working version in a separate folder or version-control history, so you can always go back.
choosing:
  - Choose by language first. C++ is the most common; some frameworks use Rust, D, Python-like languages or visual tools.
  - Check which formats it exports (VST3, AU, AAX, CLAP, LV2) and which platforms, since that decides which DAWs can load your plugin.
  - Read the licence before you plan to sell anything. Some are free for open-source work but need a paid licence for closed products.
  - Look for active tutorials, examples and a forum; you will have many questions early on.
further:
  - label: Audio plug-in — Wikipedia
    url: https://en.wikipedia.org/wiki/Audio_plug-in
    kind: article
    note: What plugins are and how the main formats came about.
  - label: Virtual Studio Technology — Wikipedia
    url: https://en.wikipedia.org/wiki/Virtual_Studio_Technology
    kind: article
    note: The history of VST, from 1996 to VST3.
  - label: JUCE tutorials
    url: https://juce.com/learn/tutorials/
    kind: course
    note: Official step-by-step lessons, from a first plugin to synths and effects.
  - label: CLAP
    url: https://cleveraudio.org/
    kind: docs
    note: The open plugin standard's home, with the specification and developer links.
  - label: The Audio Programmer
    url: https://www.theaudioprogrammer.com/
    kind: course
    note: A community with videos, meetups and a forum for people learning audio coding.
  - label: musicdsp.org
    url: https://www.musicdsp.org/
    kind: article
    note: A long-running collection of audio algorithms and code snippets shared by developers.
---

## What a plugin framework is

When you load a reverb or a synth into a track in your DAW, you are using a plugin: a small program that runs inside the DAW. Someone had to write it, and to make it work in many different DAWs on different computers they almost certainly used a framework.

A framework is a toolkit that does the shared, repetitive work for you. Think of building a house: you don't make your own bricks, pipes and wiring, you buy standard parts and spend your time on the design. A plugin framework gives you the standard parts (talking to the DAW, drawing knobs, saving presets, exporting to each plugin format) so you can spend your time on the sound.

## How a plugin works

The DAW, called the host, plays your project in small batches of audio called buffers. Many times a second it hands your plugin a buffer of a few hundred samples and asks for it back, processed. Your code does its maths on those numbers and returns them, fast enough that nothing stutters.

<figure class="g-fig">
<svg viewBox="0 0 640 260" role="img" aria-label="Diagram: a DAW host on the left sends a block of 512 samples to a plugin on the right, whose code processes them and sends 512 samples back. Underneath, a wide box labelled framework handles plugin formats, knobs and presets.">
<rect class="panel" x="30" y="40" width="180" height="120" stroke-width="1.5"/>
<text class="ink" font-size="15" x="120" y="92" text-anchor="middle">DAW (the host)</text>
<text class="dim" font-size="13" x="120" y="114" text-anchor="middle">plays the project</text>
<rect class="panel" x="410" y="40" width="200" height="120" stroke-width="1.5"/>
<rect class="acc" fill="none" x="410" y="40" width="200" height="120" stroke-width="2"/>
<text class="ink" font-size="15" x="510" y="80" text-anchor="middle">your plugin</text>
<text class="acc" font-size="14" x="510" y="104" text-anchor="middle">processBlock()</text>
<text class="dim" font-size="13" x="510" y="126" text-anchor="middle">your sound code</text>
<path class="ink" fill="none" stroke-width="1.5" d="M210 75 H406 M398 70 L406 75 L398 80"/>
<text class="dim" font-size="13" x="308" y="65" text-anchor="middle">512 samples in</text>
<path class="ink" fill="none" stroke-width="1.5" d="M410 125 H214 M222 120 L214 125 L222 130"/>
<text class="dim" font-size="13" x="312" y="148" text-anchor="middle">512 samples out</text>
<rect class="panel" x="30" y="190" width="580" height="50" stroke-width="1.5"/>
<text class="ink" font-size="14" x="320" y="220" text-anchor="middle">the framework: VST3, AU, CLAP and other formats · knobs · presets</text>
</svg>
<figcaption>The host and the plugin trade small blocks of audio many times a second. The framework underneath translates between your code and each plugin format.</figcaption>
</figure>

Here is the heart of a very simple plugin in JUCE, a widely used C++ framework. It turns the volume down by half:

```cpp
void processBlock (juce::AudioBuffer<float>& buffer, juce::MidiBuffer&) override
{
    for (int channel = 0; channel < buffer.getNumChannels(); ++channel)
    {
        auto* samples = buffer.getWritePointer (channel);
        for (int i = 0; i < buffer.getNumSamples(); ++i)
            samples[i] *= 0.5f; // half the level, about -6 dB
    }
}
```

Read it like a recipe: for each channel (left, right), go through every sample and multiply it by 0.5. Swap that one line for a different formula and you have a different effect. Everything else, from the plugin window to loading in a DAW, comes from the framework.

## The main kinds

- **Full C++ frameworks**: cover plugins, standalone apps, user interfaces and many formats from one codebase.
- **Lightweight or format-specific kits**: smaller libraries focused on getting a plugin into one or a few formats.
- **Frameworks in other languages**: Rust, D and other languages, for developers who want their safety or style.
- **Visual and script-based builders**: tools where you design instruments with modules, sample maps or simple scripts and export a plugin.
- **Official SDKs and standards**: the format specifications themselves (VST3, CLAP, LV2), plus shared tools such as tempo sync between apps.

## A short history

In 1996 Steinberg released VST alongside Cubase 3.02 and published the specification, so other developers could write plugins that ran inside it. VST spread to many other DAWs. Apple later introduced Audio Units on macOS, Avid has its own AAX format for Pro Tools, and the Linux world developed LV2. Supporting every format by hand was a lot of work, so frameworks appeared. JUCE, which grew out of the Tracktion DAW's code, was released in 2004 and became one of the most common. In 2022 u-he and Bitwig published CLAP, an open format that anyone can implement free of charge.

## Common mistakes

- **Starting with a dream synth.** Build a gain knob, then a filter, then a delay. Big projects come after small ones work.
- **Doing slow things in the audio code.** Loading files, allocating memory or waiting on the network inside the processing function causes clicks and dropouts.
- **Skipping the licence.** Framework and format licences decide whether you can sell your plugin and whether you must share your code.
- **Testing in only one DAW.** Hosts behave differently. Test in at least two before sharing.
- **Not protecting your ears.** A bug can output full-scale noise. Keep your monitors low while testing.

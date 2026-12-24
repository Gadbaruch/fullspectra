---
title: "Build your own plugin: frameworks and SDKs"
status: approved
group: tech
premise: "From C and C++ to Rust, D, JavaScript and DSP languages: the toolkits people use to make their own instruments and effects."
how_picked: "Open-source frameworks, SDKs and languages that export real plugin formats (VST3, AU, CLAP and more) or web plugins. We note the licence where it decides what you can ship."
updated: 2026-12-24
sections:
  - heading: C++ frameworks
    picks:
      - tool: juce
        why: "The most widely used C++ audio framework: one codebase builds VST3, AU, AAX and LV2 plugins and apps for desktop and mobile. Free under AGPLv3 or for small developers."
      - tool: iplug2
        why: "A lightweight C++ framework that targets CLAP, VST3, AU, AUv3 and AAX, and compiles to WebAssembly so the same plugin runs in a web page. Free for closed-source use."
      - tool: dpf
        why: "A small framework popular in Linux audio: exports LV2, VST, CLAP and more, with a standalone JACK mode for testing without a host. Permissive ISC licence."
      - tool: vst3-sdk
        why: "Steinberg's official VST 3 toolkit, with a validator and test host. MIT-licensed since 3.8, so closed-source plugins need no separate agreement."
      - tool: yup
        why: "A young C++20 framework grown from JUCE 7’s permissive parts: CLAP and VST3 on Mac and Windows, Audio Unit on Mac. ISC licence, so closed-source plugins are fine."
  - heading: Other languages
    picks:
      - tool: cplug
        why: "Plain C and very little of it: wraps VST3, Audio Unit and CLAP, and leaves sound and graphics to you. MIT or public domain, apart from the VST3 files."
      - tool: nih-plug
        why: "Build VST3 and CLAP plugins in Rust with a deliberately small API. The original author keeps it in maintenance mode; a community fork continues."
      - tool: dplug
        why: "Plugins in the D language: one codebase exports VST3, AU, AAX, CLAP, LV2 and FL Studio's native format. Used to ship commercial plugins."
      - tool: elementary-audio
        why: "Describe sound declaratively in JavaScript and the same code runs in the browser or natively in plugins."
  - heading: Write the DSP, export the plugin
    picks:
      - tool: faust
        why: "Describe the signal flow in a few lines and the compiler turns it into C++, WebAssembly or Rust, wrapped as a plugin or app. A browser IDE plays code as you type."
      - tool: cmajor
        why: "A C-style language only for DSP, from the creator of JUCE. Hear changes instantly in VS Code or your DAW, then export to C++ or WebAssembly."
      - tool: cabbage
        why: "Turns Csound code into VST3, CLAP or AU plugins, with interfaces built in HTML, CSS and JavaScript, from inside VS Code."
  - heading: Instruments and the web
    picks:
      - tool: hise
        why: "Built for sample libraries: a streaming sampler, scripting and a visual interface designer that compile to VST, AU or AAX. A free route to Kontakt-style instruments."
      - tool: web-audio-modules
        why: "A plugin standard for the browser, often called VSTs for the web, with an SDK and over 40 community plugins. Write in JavaScript or compile C/C++."
---

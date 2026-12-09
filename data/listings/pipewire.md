---
schema_version: 13
name: "PipeWire"
slug: pipewire
developer: PipeWire
developer_note: "Community project created by Wim Taymans (Red Hat; co-creator of GStreamer), developed on freedesktop.org GitLab"
category: utilities/routing
platforms: [Linux]
platforms_note: "Linux sound and video server, installed through your distribution (default audio server in Fedora since 34 and Ubuntu since 22.10, per Wikipedia) · drop-in support for PulseAudio, JACK, ALSA and GStreamer apps"
formats: [Standalone]
price_usd: 0
price_model: open-source
price_note: "Free and open source (MIT licence)"
difficulty: advanced
difficulty_reason: "Usually works out of the box for desktop audio; low-latency music setups need knowledge of buffer settings, profiles and patchbay tools."
first_release: "2017-06"
first_release_confidence: high
last_update: "2026-11"
last_update_note: "1.6.12 (26 Nov 2026, GitLab releases); 1.0 came out in Nov 2023"
added: 2026-12-08
differentiators:
  - text: "Replaces both PulseAudio and the JACK server on Linux, so desktop apps and low-latency JACK music apps share one graph."
    vs: [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
  - text: "Routes video as well as audio, such as camera and screen capture for sandboxed Flatpak apps."
    vs: [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
  - text: "Ships as the default sound system in major Linux distributions, so most users already run it without installing anything."
    vs: [audinate-dante-virtual-soundcard, bome-midi-translator-pro, existential-audio-blackhole, jack-audio-connection-kit, rogue-amoeba-audio-hijack, rogue-amoeba-loopback, rogue-amoeba-soundsource, sameset, tobias-erichsen-loopmidi, vb-audio-vb-cable, vb-audio-voicemeeter, waves-immersive-wrapper, offscript-plugin-viewer]
keywords:
  - k: real-time
    why: "A low-latency, graph-based engine that its developers say matches JACK's latency."
  - k: low-level
    why: "System infrastructure with configuration files and APIs rather than an app window."
  - k: modular
    why: "Every app and device is a node in one graph that can be wired to any other."
industry_use: none found
risk_label: none
reality_confidence: high
status: approved
backfill_review: none
curator: Gad
approved_by: [claude]
approved_on: 2026-12-08
url: https://pipewire.org/
stores: []
links:
  - label: "Developer"
    url: https://pipewire.org/
  - label: "Documentation"
    url: https://docs.pipewire.org/
  - label: "Source code (GitLab)"
    url: https://gitlab.freedesktop.org/pipewire/pipewire
  - label: "Wiki"
    url: https://gitlab.freedesktop.org/pipewire/pipewire/-/wikis/home
images: []
demos:
  - title: "I've replaced JACK and PulseAudio with PipeWire and this is what happened"
    youtube_id: "q7XrrBXIzfg"
    source: "unfa (YouTube)"
    official: false
  - title: "Switching from PulseAudio / JACK to PipeWire on Debian Linux"
    youtube_id: "o7W-iXXAX8s"
    source: "Mindful Technology (YouTube)"
    official: false
  - title: "Linux Audio Explained (ALSA vs PulseAudio vs JACK vs Pipewire Explained)"
    youtube_id: "HxEXMHcwtlI"
    source: "Tony Tascioglu (TechnoTony) (YouTube)"
    official: false
  - title: "The PipeWire Revolution: Untangling Linux' Audio Video Mess | Fedora Podcast 13"
    youtube_id: "c7Kxw_V-6bE"
    source: "Fedora Project (YouTube)"
    official: false
  - title: "Revolutionizing the audio experience on the desktop with PipeWire - George Kiagiadakis"
    youtube_id: "8LZt4loZu64"
    source: "Linux App Summit (YouTube)"
    official: false
mentions:
  - outlet: LWN.net
    title: "PipeWire 1.0 released"
    url: https://lwn.net/Articles/952848/
    date: "2023-11"
    note: "Release news for 1.0."
  - outlet: Fedora Magazine
    title: "PipeWire: the new audio and video daemon in Fedora Linux 34"
    url: https://fedoramagazine.org/pipewire-the-new-audio-and-video-daemon-in-fedora-linux-34/
    date: "2021"
    note: "Interview with the creator when Fedora made it the default; says it could reach JACK's latency but wasn't yet as reliable."
  - outlet: Bootlin
    title: "An introduction to PipeWire"
    url: https://bootlin.com/blog/an-introduction-to-pipewire/
    note: "Technical introduction to its graph and session manager."
  - outlet: GamingOnLinux
    title: "PipeWire 1.0 is out now for modern Audio and Video on Linux"
    url: https://www.gamingonlinux.com/2023/11/pipewire-10-is-out-now-for-modern-audio-and-video-on-linux/
    date: "2023-11"
    note: "Release news for 1.0."
community:
  places:
    - type: Matrix
      status: official
      url: https://matrix.to/#/#pipewire-org:matrix.org
      note: "Named on pipewire.org, with IRC #pipewire on OFTC"
    - type: Forum
      status: unofficial
      url: https://linuxmusicians.com/
      note: "LinuxMusicians forum has long PipeWire tuning threads (seen in search results)"
    - type: Discord
      status: none-found
  channels:
    - label: "Issues (GitLab)"
      url: https://gitlab.freedesktop.org/pipewire/pipewire/-/issues
  sentiment: "Linux musicians mostly report JACK apps and DAWs working well through it, especially with the Pro Audio profile; a minority still see xruns or high CPU and stay on JACK."
used_by: []
---

## Summary
The audio and video server used by most current Linux systems. It sits between apps and sound cards as one low-latency graph, so ordinary desktop apps (PulseAudio) and pro music apps (JACK) run side by side and can be wired into each other, along with cameras and screen capture. It's for Linux musicians, streamers and anyone routing audio between programs on Linux.

<!-- Everything below is for curators and is never shown on the site. -->

## Pending keywords
- sound server → suggest: new (function, probably not a Feel)

## Missing / to check
- Images: no interface of its own; routing is done in separate patchbay apps (third-party), so `images: []` as with JACK and aubio.
- Distribution defaults (Fedora 34, Ubuntu 22.10) from Wikipedia via search results, not from pipewire.org.
- Fediverse and Bluesky accounts are linked from pipewire.org but their URLs weren't captured; add on the next refresh.
- Bootlin mention date not seen. Fedora Magazine date is approximate (Fedora 34 shipped in 2021).
- Overlap with `jack-audio-connection-kit`: PipeWire implements the JACK API, so both are listed; JACK's listing already notes that many Linux users now run JACK apps on PipeWire.
- Famous use: none found.
- Reddit not searchable from this session.

## History
- 2026-12-08 created and published by agent (batch 10a, thin shelves), requested by Gad; filed under Routing next to JACK: pipewire.org describes "a low-latency, graph-based processing engine" that handles what PulseAudio and JACK do. Facts from pipewire.org, the GitLab releases/tags API and NEWS; demos checked with YouTube oEmbed.
- 2026-12-08 differentiators re-checked against new shelf peer `audinate-dante-virtual-soundcard` (batch 11b): still true, peer added to `vs`.
- 2026-12-09 differentiators re-checked against new shelf peers (tobias-erichsen-loopmidi); still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peer `bome-midi-translator-pro` (batch 13b): still hold, `vs` updated (Claude).
- 2026-12-09 differentiators re-checked against new shelf peers (sameset); still hold, `vs` updated (agent, batch 14).
- 2026-12-09 differentiators re-checked against new shelf peer `offscript-plugin-viewer` after merging main: still hold, `vs` updated (Claude).

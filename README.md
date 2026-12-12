<p align="center">
  <img src="Resources/icon-1024.png" width="84" alt="Noon app icon">
</p>

<h1 align="center">Noon</h1>

<p align="center">
  <strong>Settle into deep flow.</strong><br>
  21 living ambient sounds, custom mixes, and a built-in Pomodoro timer in your browser and macOS menu bar —<br>
  to quiet distractions and stay productive.
</p>

<p align="center">
  <sub>A free, no-subscription alternative to Noisli, Endel, Dark Noise, Portal &amp; Brain.fm</sub>
</p>

<p align="center">
  <a href="https://docomoz.github.io/Noon/"><strong>Open Web App</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/docomoz/Noon/releases/latest/download/Noon.dmg">Download for Mac</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/docomoz/Noon/releases">Releases</a>
  &nbsp;·&nbsp;
  <a href="#installation">Homebrew</a>
</p>

<p align="center">
  <a href="https://docomoz.github.io/Noon/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/images/hero-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="docs/images/hero-light.png">
      <img src="docs/images/hero-light.png" width="840" alt="Noon in light and dark appearance showing active sound mixes and the Pomodoro timer">
    </picture>
  </a>
</p>

<p align="center">
  <sub>Light and dark appearance in the macOS menu bar · <a href="https://docomoz.github.io/Noon/">Listen right in your browser at docomoz.github.io/Noon</a></sub>
</p>

## Built for deep work

- **21 living sounds, no loops.** Rain, thunderstorm, ocean waves, stream, underwater, campfire, wind, birds, crickets, whales, street, café, train, library, keyboard, clock, heartbeat, purring cat, vinyl record, singing bowl, and white noise. Recordings never spin in a noticeable loop — a granular engine continuously rebuilds each texture from random fragments with subtle length, speed, pitch, and stereo variation. Whales layer three independent voices, every singing-bowl strike rings differently, the heartbeat breathes naturally, and white noise is synthesized in real time.
- **Living Mix & custom mixes.** Each active sound subtly shifts its balance around your slider over hours so your background stays fresh during long sessions without pulling you out of the task. Blend your own combinations and save them for one-click access alongside built-in presets (Rainy Café, Focus, Campfire, Sea, and Shuffle).
- **Built-in Pomodoro timer.** Run 15–45 minute focus blocks right from the menu bar, followed by quiet breaks. A soft singing-bowl chime marks each phase change without harsh alarms, and **⌃⌥P** pauses or resumes from any app.
- **Quiet during calls.** Automatically fades out when a Zoom, Google Meet, FaceTime, or Telegram call starts and smoothly restores your mix after you hang up — protecting your flow with zero clicks and no microphone access.
- **Even loudness.** All recordings are loudness-matched, and a master limiter keeps layered mixes clean without clipping.
- **Native macOS craft.** SwiftUI + AVAudioEngine for Apple Silicon and Intel (macOS 14+). Liquid Glass on macOS 26+, light/dark/system themes, a mix-tinted backdrop, 12 accent colors, a gently breathing menu bar icon, 10 native App Intents (Shortcuts, Spotlight, Siri), a Focus Filter, and launch at login.
- **English and Russian.** Automatically follows your Mac’s primary language.
- **Free, no account or subscription.** Anonymous usage statistics via [TelemetryDeck](https://telemetrydeck.com) (feature and sound usage only — nothing personal, no mix names, no accounts; see the [privacy policy](AppStore/PRIVACY.md)).

## Installation

Free for macOS 14 or later (Apple Silicon and Intel). Releases are signed with Developer ID, notarized by Apple, and self-update via [Sparkle](https://sparkle-project.org).

Download [`Noon.dmg`](https://github.com/docomoz/Noon/releases/latest/download/Noon.dmg) from [Releases](https://github.com/docomoz/Noon/releases) and drag Noon to **Applications**.

Or install with Homebrew:

```bash
brew install --cask docomoz/tap/noon
```

A waveform icon appears in the menu bar. If it’s hidden behind the notch, launching Noon again opens the mixer as a regular window.

## Building from source

Requires Xcode (the App Intents metadata step uses its tools):

```bash
./build.sh            # → build/Noon.app and build/Noon.dmg
```

The first build fetches [Sparkle](https://sparkle-project.org) through SwiftPM — it updates the DMG version.

Debugging: `build/Noon.app/Contents/MacOS/Noon --selftest` (levels and repetition of every sound), `--playtest`, `--snapshot <prefix>`.

Project layout, architecture and gotchas are in [HANDOFF.md](HANDOFF.md).

## Sounds and licenses

Recordings come from the open [Moodist](https://github.com/remvze/moodist) library (Pixabay Content License and CC0); details in [CREDITS.md](CREDITS.md). White noise and the heartbeat are synthesized by the app.

The code is MIT-licensed, see [LICENSE](LICENSE). The recordings are covered by their own licenses. Self-update uses [Sparkle](https://github.com/sparkle-project/Sparkle) (MIT); usage statistics use the [TelemetryDeck Swift SDK](https://github.com/TelemetryDeck/SwiftSDK) (MIT).

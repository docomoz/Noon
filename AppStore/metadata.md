# Noon — the App Store page

Everything to paste into App Store Connect. Apple's limits are in parentheses; the texts fit them
(verified with a script). The primary language is English; Russian is the second localization.

## General (language-independent)

| Field | Value |
|---|---|
| Bundle ID | `com.docomoz.noon` |
| SKU | `noon-mac` |
| Primary category | Productivity |
| Secondary category | Health & Fitness |
| Price | Free, all countries |
| Age rating | 4+ — answer "No" / "None" to every question |
| App Privacy | Data Not Linked to You: **Usage Data → Product Interaction** and **Identifiers → Device ID**, purpose Analytics, not used for tracking (TelemetryDeck; the SDK hashes the identifier) |
| Encryption | Not used (already declared in the build: `ITSAppUsesNonExemptEncryption = NO`) |
| Copyright | `2026 Maksim Berezkin` |
| Support URL | https://github.com/docomoz/Noon/issues |
| Marketing URL | https://github.com/docomoz/Noon |
| Privacy Policy URL | https://github.com/docomoz/Noon/blob/main/AppStore/PRIVACY.md |
| Sign-in required for review | No |

---

## English

**Name** (30): `Noon: Ambient Focus Sounds`

**Subtitle** (30): `Living rain, fire & café audio`

**Promotional text** (170, can be changed without a new review):
```
21 living sounds in your menu bar that never loop, gently breathe with Living Mix, and step back automatically during calls.
```

**Keywords** (100, comma-separated, no spaces):
```
white noise,rain,focus,pomodoro,ambient,study,nature,work,concentration,calm,sleep,background,sounds
```

**Description** (4000):
```
Noon is a quiet acoustic background for deep work, study and calm. It lives in your menu bar: click the icon, mix a few sounds, get back to what matters.

SOUNDS THAT NEVER LOOP
A short recording on repeat gets old fast — after a couple of minutes your brain starts to recognize the loop. Noon's granular engine continuously builds each sound from living fragments with varying length, tempo and stereo position. Rain stays rain, but it never sounds the same twice.

LIVING MIX
Turn on Living Mix (enabled by default) and each sound gently drifts around its slider over minutes — rain swells and eases, the café fills up and quiets down — without changing your saved levels.

QUIET DURING CALLS
When you join a call (Zoom, Google Meet, FaceTime, Telegram…), Noon detects active call audio through macOS Core Audio without ever opening your microphone, smoothly fades to silence, and brings your mix back once the call ends.

21 SOUNDS
• Water: rain, thunderstorm, ocean waves, stream, underwater
• Nature: campfire, wind, birds, crickets, whales
• City: street, café, train, library
• Home: keyboard, clock, heartbeat, purring cat, vinyl record, singing bowl
• White noise

Whales sing in three layers — the song, a distant pod and the deep ocean. Every strike of the singing bowl sounds like a different bowl. The heartbeat has a living, gently drifting rhythm.

MIXES & AUTOMATION
• Mix any sounds, each with its own volume
• Built-in mixes: Rainy Café, Focus, Campfire, Sea, Storm, Night Train, Library
• "Shuffle" builds a coherent scene: a summer-night campfire, a rainy café, the deep ocean with whales
• Save your own mixes — they show up first in the preset strip
• Shortcuts, Spotlight & Siri: 10 native App Intents (Play Mix, Shuffle, Play/Pause, Pomodoro, Volume) plus a Focus Filter that starts your chosen mix automatically when a Focus turns on

FOR FOCUS AND WORK
• Pomodoro timer: focus to your mix, breaks in silence, a singing-bowl strike marks every phase change
• ⌃⌥P pauses from any app
• Open at login

BEAUTIFUL AND NATIVE
• Liquid Glass, light and dark themes
• Backdrop tinted with the colors of what's playing
• 12 accent colors
• The menu bar icon gently "breathes" while sound is playing

HONEST
Free, with no accounts, ads or subscriptions. Only anonymous usage statistics (TelemetryDeck), to make the app better. All sounds work offline.

Recordings come from the open Moodist library (Pixabay License and CC0) and are synthesized in real time by Noon's granular engine.
```

**What's New** (4000): `First release on the Mac App Store.`

---

## Russian

**Name** (30): `Noon — звуки для фокуса`

**Subtitle** (30): `Живой дождь, костёр и кафе`

**Promotional text** (170):
```
21 живой звук в строке меню: не повторяются по кругу, мягко «дышат» в режиме «Живой микс» и сами стихают во время созвонов.
```

**Keywords** (100):
```
белый шум,дождь,фокус,помодоро,работа,учёба,концентрация,природа,сон,фон,ambient,тишина,шум
```

**Description** (4000):
```
Noon — тихий живой фон для глубокой работы, учёбы и отдыха. Он живёт в строке меню: нажали на значок, смешали звуки — и вернулись к делам.

ЗВУКИ, КОТОРЫЕ НЕ ПОВТОРЯЮТСЯ
Короткая запись по кругу быстро надоедает: через пару минут мозг начинает узнавать повтор. В Noon гранулярный движок непрерывно собирает звук из живых фрагментов записи — с разной длиной, темпом и панорамой. Дождь остаётся дождём, но никогда не звучит одинаково.

ЖИВОЙ МИКС
В режиме «Живой микс» (включён по умолчанию) громкость каждого звука медленно и незаметно «дышит» вокруг вашего ползунка — дождь то усиливается, то стихает, кафе наполняется и пустеет. Ваши настройки и сохранённые миксы при этом не меняются.

ТИШЕ ВО ВРЕМЯ СОЗВОНОВ
Когда начинается звонок (Zoom, Google Meet, FaceTime, Telegram…), Noon автоматически плавно стихает и возвращает микс после окончания разговора. Приложение не открывает микрофон и не просит доступ к нему — оно лишь отслеживает системное состояние аудиопроцессов macOS.

21 ЗВУК
• Вода: дождь, гроза, морской прибой, ручей, под водой
• Природа: костёр, ветер, птицы, сверчки, киты
• Город: улица, кафе, поезд, библиотека
• Дом: клавиатура, часы, сердцебиение, мурлыканье кота, виниловая пластинка, поющая чаша
• Белый шум

Киты поют в три слоя — песня, далёкая стая и толща океана. Каждый удар поющей чаши звучит как новая чаша. У сердцебиения живой, чуть плавающий ритм.

МИКСЫ И АВТОМАТИЗАЦИЯ
• Смешивайте любые звуки — у каждого своя громкость
• Готовые миксы: Дождливое кафе, Фокус, У костра, Море, Гроза, Ночной поезд, Библиотека
• «Наугад» собирает осмысленную сцену: костёр летней ночью, кафе в дождь, глубина с китами
• Сохраняйте свои миксы — они появятся первыми в строке пресетов
• «Быстрые команды», Spotlight и Siri: 10 нативных действий и фильтр фокусирования — нужный микс может включаться сам при запуске режима «Работа»

ДЛЯ ФОКУСА И РАБОТЫ
• Помодоро-таймер: фокус под ваш микс, перерыв — в тишине, смену фазы отмечает удар поющей чаши
• ⌃⌥P — пауза из любого приложения
• Запуск при входе в систему

КРАСИВО И НАТИВНО
• Liquid Glass, светлая и тёмная темы
• Подложка в цветах играющего микса
• 12 акцентных цветов
• Значок в строке меню мягко «дышит», пока играет звук

ЧЕСТНО
Бесплатно, без аккаунтов, рекламы и подписок. Только анонимная статистика использования (TelemetryDeck), чтобы делать приложение лучше. Все звуки работают офлайн.

Записи — из открытой библиотеки Moodist (Pixabay License и CC0), перерабатываются гранулярным движком Noon в реальном времени.
```

**What's New** (4000): `Первая версия в Mac App Store.`

---

## Notes for the reviewers (App Review Information → Notes)

```
Noon is a native menu bar app (LSUIElement, no Dock icon).

How to use and test:
- On first launch the mixer opens automatically under the waveform icon in the menu bar
  (or as a regular window if the menu bar icon is hidden behind the notch).
- Click the waveform icon in the menu bar to toggle the mixer panel.
- Click any sound row to play it; drag the slider line under its name to adjust volume.
- The strip under the Play button holds presets and "Shuffle" (dice), which generates a coherent scene.
- Click the Pomodoro pill at the bottom to start a focus/break cycle (breaks fade to silence with a singing-bowl cue).
- Press ⌃⌥P (registered via Carbon RegisterEventHotKey; no Accessibility permission needed) to pause/resume from any app, or Space while the mixer is open.
- Gear icon (⚙): Theme, Backdrop, Accent color, Living Mix, Quiet During Calls, Open at Login, About Noon, Quit Noon.
- Shortcuts / Spotlight / Siri: Noon provides 10 App Intents (Play Mix, Shuffle, Play/Pause, Pomodoro, Volume) and a Focus Filter (Settings → Focus → Add Filter → Noon).

Quiet During Calls (no microphone access):
- Noon never opens the microphone and requests no microphone permission.
- It reads public Core Audio HAL process state flags (kAudioHardwarePropertyProcessObjectList, kAudioProcessPropertyIsRunningInput / Output) solely to detect when another app is in a two-way call so Noon can smoothly fade out and return afterwards.

Privacy & Audio Assets:
- No accounts, ads, or in-app purchases.
- The app sends anonymous usage statistics via TelemetryDeck (matching PrivacyInfo.xcprivacy); nothing else goes over the network.
- Source audio files are bundled from the open-source Moodist library (Pixabay Content License / CC0) and are not distributed as standalone tracks: Noon's granular audio engine dynamically slices, pitch-shifts, layers, and blends fragments in real time (white noise and heartbeat are synthesized in code).
- The UI follows the system language: Russian if it is the first language, English otherwise.
```

---

## Screenshots

Mac App Store: 1 to 10 images at 16:10 — 2880×1800 (or 2560×1600 / 1440×900 / 1280×800).
Make one set per localization: the English set with the Mac in English, the Russian one with Russian as the first language.

1. Open the Noon panel and start a good-looking mix.
2. ⌘⇧4, then Space, then click the panel — macOS saves it on a transparent background with a shadow.
3. Frame the shot (from the project folder):
   ```
   swift scripts/make_screenshot.swift ~/Desktop/panel.png "Sounds that never loop" "Rain, a campfire, the sea and 18 more sounds — mix them right in the menu bar." shot1.png
   ```

Ideas for the set:
| # | On the panel | Title | Caption | Title (RU) | Caption (RU) |
|---|---|---|---|---|---|
| 1 | The Rainy Café mix | Sounds that never loop | Rain, a campfire, the sea and 18 more sounds — mix them right in the menu bar. | Звуки, которые не повторяются | Дождь, костёр, море и ещё 18 звуков — смешивайте прямо в строке меню. |
| 2 | Whales + underwater, backdrop in the mix's colors | Living Mix & three-layer whales | Sounds gently breathe around your sliders, different every minute. | «Живой микс» и киты в три слоя | Громкость мягко «дышит» вокруг ползунков — каждый раз по-новому. |
| 3 | The preset strip with your own mixes | Quiet during calls | Noon fades out automatically on Zoom or Meet and returns when you hang up. | Тише во время созвонов | Noon сам плавно стихает на созвоне и возвращается после разговора. |
| 4 | The Pomodoro menu during focus | Pomodoro focus | Breaks in silence, a singing bowl marks each change. ⌃⌥P pauses from any app. | Фокус по помодоро | Перерыв — в тишине, смену отметит поющая чаша. ⌃⌥P — пауза из любого приложения. |
| 5 | Dark theme, another accent | Liquid Glass & Shortcuts | 12 accents, Focus Filters, Siri and Shortcuts right out of the box. | Liquid Glass и Быстрые команды | 12 акцентов, фильтры фокуса, Siri и «Быстрые команды» из коробки. |

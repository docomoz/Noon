#!/bin/bash
# Generates all Mac App Store screenshots (2880×1800, opaque RGB PNG) in English (primary) and Russian,
# plus fresh English README preview images (`preview-top.png`, `preview-about.png`).
#
# Run after `./build.sh` (requires `build/Noon.app`):
#   scripts/make_all_screenshots.sh
set -euo pipefail
cd "$(dirname "$0")/.."

BIN="build/Noon.app/Contents/MacOS/Noon"
[ -x "$BIN" ] || { echo "✗ No $BIN — run ./build.sh first" >&2; exit 1; }

TMP="build/shots-raw"
rm -rf "$TMP" AppStore/screenshots
mkdir -p "$TMP/en" "$TMP/ru" AppStore/screenshots/en AppStore/screenshots/ru

echo "▸ Rendering raw English panels (3× Retina)…"
"$BIN" --appstore-shots "$TMP/en" -AppleLanguages "(en)"
echo "▸ Rendering raw Russian panels (3× Retina)…"
"$BIN" --appstore-shots "$TMP/ru" -AppleLanguages "(ru)"

echo "▸ Framing English Mac App Store screenshots (2880×1800)…"
swift scripts/make_screenshot.swift "$TMP/en/panel-01.png" \
  "Sounds that never loop" \
  "21 living textures in your menu bar — rain, campfire, ocean, café and more." \
  AppStore/screenshots/en/01-sounds.png indigo

swift scripts/make_screenshot.swift "$TMP/en/panel-02.png" \
  "Living Mix & three-layer whales" \
  "Every sound gently breathes around its slider — never the same twice." \
  AppStore/screenshots/en/02-living-mix.png ocean

swift scripts/make_screenshot.swift "$TMP/en/panel-03.png" \
  "Quiet during calls" \
  "Fades out automatically on Zoom or Meet and returns when you hang up — no mic access needed." \
  AppStore/screenshots/en/03-quiet-calls.png daylight

swift scripts/make_screenshot.swift "$TMP/en/panel-04.png" \
  "Built-in Pomodoro focus" \
  "Focus to your mix, break in silence — a singing bowl marks every transition. ⌃⌥P pauses anywhere." \
  AppStore/screenshots/en/04-pomodoro.png ember

swift scripts/make_screenshot.swift "$TMP/en/panel-05.png" \
  "Native macOS craft" \
  "Liquid Glass, 12 accents, Shortcuts, Siri and Focus Filters right out of the box." \
  AppStore/screenshots/en/05-native.png studio

echo "▸ Framing Russian Mac App Store screenshots (2880×1800)…"
swift scripts/make_screenshot.swift "$TMP/ru/panel-01.png" \
  "Звуки, которые не повторяются" \
  "21 живая текстура в строке меню: дождь, костёр, море, кафе и ещё 17 звуков." \
  AppStore/screenshots/ru/01-sounds.png indigo

swift scripts/make_screenshot.swift "$TMP/ru/panel-02.png" \
  "«Живой микс» и киты в три слоя" \
  "Громкость мягко «дышит» вокруг ползунков — каждый раз по-новому." \
  AppStore/screenshots/ru/02-living-mix.png ocean

swift scripts/make_screenshot.swift "$TMP/ru/panel-03.png" \
  "Тише во время созвонов" \
  "Noon сам плавно стихает в Zoom или Meet и возвращается после звонка — без доступа к микрофону." \
  AppStore/screenshots/ru/03-quiet-calls.png daylight

swift scripts/make_screenshot.swift "$TMP/ru/panel-04.png" \
  "Фокус по помодоро" \
  "Фокус под ваш микс, перерыв в тишине, смену фазы отметит поющая чаша. ⌃⌥P — пауза везде." \
  AppStore/screenshots/ru/04-pomodoro.png ember

swift scripts/make_screenshot.swift "$TMP/ru/panel-05.png" \
  "Liquid Glass и Быстрые команды" \
  "12 акцентов, фильтры фокусирования, Siri и «Быстрые команды» прямо из коробки." \
  AppStore/screenshots/ru/05-native.png studio

echo "▸ Updating English README previews & hero banners…"
mkdir -p docs/images
swift scripts/make_readme_hero.swift "$TMP/en/panel-readme-light-3x.png" "$TMP/en/panel-readme-dark-3x.png" \
  site/assets/dawn.webp docs/images/hero-light.png light
swift scripts/make_readme_hero.swift "$TMP/en/panel-readme-light-3x.png" "$TMP/en/panel-readme-dark-3x.png" \
  site/assets/dusk.webp docs/images/hero-dark.png dark
cp "$TMP/en/panel-readme-dark.png" preview-top.png
cp "$TMP/en/about.png" preview-about.png
rm -rf "$TMP"
echo "✓ Done: 5 EN + 5 RU screenshots in AppStore/screenshots/ and updated README hero banners in docs/images/"

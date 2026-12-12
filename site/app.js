import { NoonAudioEngine, SOUND_ORDER, SOUND_SPECS } from "./audio-engine.js";

const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const engine = new NoonAudioEngine();
const L = (ru, en) => root.lang === "ru" ? ru : en;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const touchLayout = matchMedia("(pointer: coarse), (max-width: 760px)");

const copy = {
  sounds: "Микшер",
  features: "Приложение Mac",
  download: "Скачать",
  opening: "Погрузитесь",
  ending: "в поток",
  lead: "21 живой фоновый звук, свои миксы и встроенный Pomodoro-таймер — слушайте прямо здесь или держите Noon в строке меню Mac",
  getMac: "Скачать для Mac",
  requirements: "Бесплатно в браузере и для macOS 14+ — альтернатива Noisli, Endel, Dark Noise, Portal и Brain.fm без подписок",
  living: "Живой микс",
  filterAll: "Все 21",
  clearMix: "Сбросить",
  pomoLabel: "Pomodoro",
  pomoStart: "Старт",
  libraryTitle: "Все 21 звук",
  mood: "в одном миксе",
  libraryIntro: "Нажмите на любой звук, чтобы добавить его в живой микс прямо здесь — настройте баланс, сохраните свой пресет или поделитесь ссылкой",
  featureTitle: "Ещё удобнее",
  day: "на вашем Mac",
  featuresLead: "Всё выше работает прямо в браузере. Установите бесплатное приложение для Mac ради того, что вкладка браузера не умеет",
  callTitle: "Тишина во время созвона",
  callBody: "Когда начинается звонок в Zoom, Meet, FaceTime или Telegram, приложение само приглушает микс и плавно возвращает его после разговора — без доступа к микрофону",
  menubarTitle: "Строка меню и хоткей ⌃⌥P",
  menubarBody: "Никакой вкладки браузера, которую легко потерять или случайно закрыть. Noon живёт в строке меню, запускается вместе с Mac, работает офлайн и ставится на паузу из любого окна",
  shortcutsTitle: "Siri, Shortcuts и режим «Фокус»",
  shortcutsBody: "10 встроенных команд для Быстрых команд и системный Focus Filter — любимый рабочий микс запускается сам, когда вы включаете режим «Работа» на Mac",
  quiet: "Держите поток",
  forMac: "в строке меню",
  cost: "Бесплатно для macOS 14 и новее, без регистрации и подписки",
  getNoon: "Скачать Noon для Mac",
  review: "(на проверке)",
  releases: "Релизы",
  privacy: "Приватность",
  credits: "Авторы звуков",
};

const translations = [...document.querySelectorAll("[data-copy]")].map(element => ({
  element, en: element.textContent, ru: copy[element.dataset.copy],
}));

const icons = {
  rain: "M6 14a4 4 0 0 1-.7-7.9A5.7 5.7 0 0 1 16 6h1.8a4 4 0 0 1 0 8ZM8 17l-2 3m7-3-3 5m8-5-2 3",
  cafe: "M3 9h14v4a7 7 0 0 1-14 0ZM17 10h1.6a3 3 0 0 1 0 6h-2M3 21h16M6.5 2c-2 2 2 2 0 4M10 2c-2 2 2 2 0 4M13.5 2c-2 2 2 2 0 4",
  vinyl: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-7 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM5.5 11a6.6 6.6 0 0 1 5-5.5m8 7.5a6.6 6.6 0 0 1-5 5.5",
  campfire: "M11 22c-4-.4-6.7-3.1-6.7-7 0-2.6 1.4-5.4 3.1-7.1-.1 2.9 1 4.1 2.6 4.6C12.8 9.2 12.5 5 10 2c5.8 1.9 10 7.4 10 13.1 0 4.1-3.5 6.9-7.7 6.9h-1.4M10 21.6c-2.1-3.2 2.1-4.1 2.1-7.2 2.5 1.9 4.4 5.7 1.8 7.4",
  waves: "M1.5 6.7q2.6 0 4.2-1.5 1-1 2.1 0 4.2 3.2 8.4 0 1.1-1 2.1 0 1.6 1.5 4.2 1.5m-21 6.1q2.6 0 4.2-1.5 1-1 2.1 0 4.2 3.2 8.4 0 1.1-1 2.1 0 1.6 1.5 4.2 1.5m-21 6.1q2.6 0 4.2-1.5 1-1 2.1 0 4.2 3.2 8.4 0 1.1-1 2.1 0 1.6 1.5 4.2 1.5",
  wind: "M2 8h8.5a2.8 2.8 0 1 0-2.7-3.6M2 12h16.5a3 3 0 1 0-2.7-4.3M2 16h11a2.8 2.8 0 1 1-2.7 3.6",
  crickets: "M20.5 15.6A9.2 9.2 0 0 1 9 3.4a9.3 9.3 0 1 0 11.5 12.2ZM17 2v6m-3-3h6m.5 3.5v3m-1.5-1.5h3",
  bowl: "M2 11h20a10.1 9 0 0 1-20 0Zm6 10h8M12 2v4M7.5 4 9 7m7.5-3L15 7",
  white: "M2 11v2m3-6v10m3-7v4m3-12v20m3-15v10m3-12v14m3-9v4m3-6v8",
  focus: "M3 16v-4a9 9 0 0 1 18 0v4M3 14q0-2 2-2h1q2 0 2 2v5q0 2-2 2H5q-2 0-2-2Zm13 0q0-2 2-2h1q2 0 2 2v5q0 2-2 2h-1q-2 0-2-2Z",
  storm: "M7 14H6a4 4 0 0 1-.7-7.9A5.7 5.7 0 0 1 16 6h1.8a4 4 0 0 1 0 8H17m-4-3-4 6h5l-4 5m-4-5-1 2m13-2-1 2",
  river: "M12 2C10 6 5 11 5 15a7 7 0 1 0 14 0c0-4-5-9-7-13ZM8.5 15.5q.4 2.3 2.8 3",
  underwater: "M14 15a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM20.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0ZM5 3v4M3 5h4m12 10v6m-3-3h6",
  birds: "M2 7q5 0 9 3 2-6 6-5 3 .6 3.2 4l2.3 1-3.2 1q-2 7-9 7l-6 3 2.5-5Q2 13 2 7Zm15.5.8h.1M6.5 16q3 1 6-2",
  whale: "M2 6q6 0 6 5c1.5-1.5 3-2 5-2q-.6 3-5 4c1.8 3 5 1 8-.5 4.4-2.2 6.5.5 6.3 4C18 23 5 20.5 6 12 3 11 2.5 9 2 6Zm16 9h.1M16 8V5q0-2-2-2m4 4q0-3 3-3",
  city: "M2 21h20M4 20V4q0-1 1-1h8q1 0 1 1v16m0-10h5q1 0 1 1v9M7 7h.5m3 0h.5M7 11h.5m3 0h.5M7 15h.5m3 0h.5m6-1h.5m-.5 3h.5",
  train: "M5 6q0-3 3-3h8q3 0 3 3v9q0 3-3 3H8q-3 0-3-3Zm0 5h14m-7-8v8m-4 4h.3m7.4 0h.3M8 18l-3 4m11-4 3 4",
  library: "M3 4h4v16H3Zm6 0h4v16H9Zm6 2 3.6-.9 3.6 14.1-3.6.9ZM3 8h4m2 8h4",
  keyboard: "M2 8q0-2 2-2h16q2 0 2 2v8q0 2-2 2H4q-2 0-2-2Zm3 1h.2M8 9h.2M11 9h.2M14 9h.2M17 9h.2M19 12h.2M16 12h.2M13 12h.2M10 12h.2M7 12h.2M8 15h8",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2.5",
  heartbeat: "M3.3 12C-1 3.5 9 1.5 12 7c3-5.5 13-3.5 8.7 5M6 16l6 5 6-5M2 13h6l2-4 3 7 2-3h7",
  cat: "M3.8 11 3 3l6 3a12 12 0 0 1 6 0l6-3-.8 8C27 24-3 24 3.8 11ZM8 12v1m8-1v1m-5 2h2l-1 1Z",
};

const names = {
  rain: ["Дождь", "Rain"],
  storm: ["Гроза", "Thunderstorm"],
  waves: ["Морской прибой", "Ocean waves"],
  river: ["Ручей", "Stream"],
  underwater: ["Под водой", "Underwater"],
  campfire: ["Костёр", "Campfire"],
  wind: ["Ветер", "Wind"],
  birds: ["Птицы", "Birds"],
  crickets: ["Сверчки", "Crickets"],
  whale: ["Киты", "Whales"],
  city: ["Улица", "Street"],
  cafe: ["Кафе", "Café"],
  train: ["Поезд", "Train"],
  library: ["Библиотека", "Library"],
  keyboard: ["Клавиатура", "Keyboard"],
  clock: ["Часы", "Clock"],
  heartbeat: ["Сердцебиение", "Heartbeat"],
  cat: ["Мурлыканье кота", "Purring cat"],
  vinyl: ["Винил", "Vinyl"],
  bowl: ["Поющая чаша", "Singing bowl"],
  white: ["Белый шум", "White noise"],
};

const shortNames = {
  waves: ["Прибой", "Waves"],
  cat: ["Кот", "Cat"],
  heartbeat: ["Пульс", "Heartbeat"],
  bowl: ["Чаша", "Bowl"],
  storm: ["Гроза", "Storm"],
};

// All 7 built-in presets from MixStore.swift; the first 4 appear in the hero mixer row.
const presets = [
  { id: "b.cafe", icon: "cafe", label: ["Кафе", "Café"], title: ["Дождливое кафе", "Rainy Café"], levels: { rain: 0.55, cafe: 0.5, city: 0.2, vinyl: 0.15 } },
  { id: "b.focus", icon: "focus", label: ["Фокус", "Focus"], levels: { rain: 0.5, library: 0.35, white: 0.2 } },
  { id: "b.fire", icon: "campfire", label: ["Костёр", "Campfire"], title: ["У костра", "Campfire"], levels: { campfire: 0.7, crickets: 0.35, wind: 0.2 } },
  { id: "b.sea", icon: "waves", label: ["Море", "Sea"], levels: { waves: 0.7, wind: 0.22 } },
  { id: "b.storm", icon: "storm", label: ["Гроза", "Storm"], levels: { storm: 0.6, rain: 0.5, wind: 0.25 } },
  { id: "b.train", icon: "train", label: ["Поезд", "Night Train"], title: ["Ночной поезд", "Night Train"], levels: { train: 0.6, rain: 0.3, heartbeat: 0.18 } },
  { id: "b.library", icon: "library", label: ["Библиотека", "Library"], levels: { library: 0.5, clock: 0.3, keyboard: 0.18, rain: 0.25 } },
];

// Coherent sound scenes mirrored from MixStore.scenes so Shuffle always sounds natural.
const scenes = [
  { anchors: ["rain"], extras: ["cafe", "vinyl", "keyboard", "clock", "cat"] },
  { anchors: ["cafe"], extras: ["rain", "city", "vinyl", "keyboard"] },
  { anchors: ["city"], extras: ["rain", "cafe"] },
  { anchors: ["campfire"], extras: ["crickets", "wind", "river"] },
  { anchors: ["crickets"], extras: ["river", "wind", "campfire"] },
  { anchors: ["birds", "river"], extras: ["wind", "river", "birds", "bowl"] },
  { anchors: ["waves"], extras: ["wind", "rain"] },
  { anchors: ["underwater", "whale"], extras: ["whale", "underwater"] },
  { anchors: ["storm"], extras: ["rain", "wind", "cat", "clock"] },
  { anchors: ["train"], extras: ["rain", "heartbeat", "vinyl"] },
  { anchors: ["bowl"], extras: ["river", "wind", "birds"] },
  { anchors: ["library"], extras: ["clock", "keyboard", "rain"] },
  { anchors: ["white"], extras: ["rain", "keyboard"] },
  { anchors: ["cat"], extras: ["vinyl", "rain", "clock", "heartbeat", "campfire"] },
];

const POMO_DURATIONS = [15, 25, 30, 45];
const POMO_SHORT_BREAK = 5;
const POMO_LONG_BREAK = 15;
const POMO_LONG_EVERY = 4;

function readStorage(key, fallback = null) {
  try {
    const raw = localStorage.getItem("noon_" + key);
    return raw === null ? fallback : raw;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try { localStorage.setItem("noon_" + key, value); } catch {}
}

function loadSavedMixes() {
  try {
    const parsed = JSON.parse(readStorage("saved_mixes", "[]"));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(m => m && typeof m.id === "string" && typeof m.name === "string" && m.levels && Object.keys(m.levels).length > 0);
  } catch {
    return [];
  }
}

function loadInitialMix() {
  // 1. Check URL ?mix=rain:55,cafe:50&name=...
  try {
    const params = new URLSearchParams(location.search);
    const mixParam = params.get("mix");
    if (mixParam) {
      const parsed = {};
      for (const part of mixParam.split(",")) {
        const [id, rawVal] = part.split(":");
        if (!SOUND_SPECS[id]) continue;
        const pct = Number(rawVal);
        if (!Number.isFinite(pct) || pct <= 0) continue;
        parsed[id] = Math.max(0.05, Math.min(1, pct / 100));
      }
      if (Object.keys(parsed).length) {
        const sharedName = (params.get("name") || "").trim().slice(0, 28);
        return {
          levels: parsed,
          preset: null,
          savedId: null,
          customTitle: sharedName || null,
          fromShare: true,
        };
      }
    }
  } catch {}

  // 2. Restore last mix from localStorage if present
  try {
    const raw = readStorage("last_mix");
    if (raw) {
      const last = JSON.parse(raw);
      if (last && last.levels) {
        const clean = {};
        for (const [id, v] of Object.entries(last.levels)) {
          if (SOUND_SPECS[id] && Number(v) > 0.01) clean[id] = Math.min(1, Number(v));
        }
        if (Object.keys(clean).length) {
          const preset = presets.find(p => p.id === last.presetId) || null;
          return {
            levels: clean,
            preset,
            savedId: last.savedId || null,
            customTitle: last.customTitle || null,
            fromShare: false,
          };
        }
      }
    }
  } catch {}

  return {
    levels: { ...presets[0].levels },
    preset: presets[0],
    savedId: null,
    customTitle: null,
    fromShare: false,
  };
}

const initial = loadInitialMix();
const initialPomoMin = Number(readStorage("pomo_min", "25"));
const savedVol = Number(readStorage("volume", "0.85"));
const savedLiving = readStorage("living", "1") !== "0";

engine.setVolume(Number.isFinite(savedVol) ? Math.max(0, Math.min(1, savedVol)) : 0.85);
engine.setLivingMix(savedLiving);

const state = {
  preset: initial.preset,
  savedId: initial.savedId,
  customTitle: initial.customTitle,
  fromShare: initial.fromShare,
  levels: { ...initial.levels },
  remembered: { ...initial.levels },
  savedMixes: loadSavedMixes(),
  filter: "all",
  saving: false,
  playing: false,
  chime: false,
  call: false,
  pomoFocusMin: POMO_DURATIONS.includes(initialPomoMin) ? initialPomoMin : 25,
  pomo: null, // { focusMin, index, endMs, totalMs, pausedLeftMs }
};

// Reconcile savedId in case saved mix was deleted
if (state.savedId && !state.savedMixes.some(m => m.id === state.savedId)) {
  state.savedId = null;
}

const rows = new Map();
const tiles = new Map();
const loading = new Set();

function label(selector, value) {
  const el = $(selector);
  if (el) el.setAttribute("aria-label", value);
}

function setIcon(button, icon) {
  button.querySelector("use").setAttribute("href", "#" + icon);
}

function drawing(id) {
  return `<svg class="sound-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[id]}"/></svg>`;
}

function makeElement(parent, type, content, action) {
  const node = document.createElement(type);
  node.innerHTML = content;
  if (action) node.addEventListener("click", action);
  parent.append(node);
  return node;
}

let messageTimer;
function notify(message) {
  clearTimeout(messageTimer);
  $("#notice").textContent = message;
  messageTimer = setTimeout(() => { $("#notice").textContent = ""; }, 3000);
}

function persistLastMix() {
  writeStorage("last_mix", JSON.stringify({
    levels: state.levels,
    presetId: state.preset?.id ?? null,
    savedId: state.savedId,
    customTitle: state.customTitle,
  }));
}

function persistSavedMixes() {
  writeStorage("saved_mixes", JSON.stringify(state.savedMixes));
}

function rememberedLevel(id) {
  return state.remembered[id] || SOUND_SPECS[id]?.defaultVolume || 0.55;
}

function paintRange(input, level) {
  input.value = Math.round(level * 100);
  input.style.setProperty("--value", input.value + "%");
}

function formatCountdown(ms) {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function pomoPhaseAt(index) {
  if (index % 2 === 0) return "focus";
  return ((index + 1) / 2) % POMO_LONG_EVERY === 0 ? "longBreak" : "shortBreak";
}

function pomoDurationMs(focusMin, phase) {
  if (phase === "focus") return focusMin * 60 * 1000;
  return (phase === "longBreak" ? POMO_LONG_BREAK : POMO_SHORT_BREAK) * 60 * 1000;
}

function pomoRemainingMs(pomo, now = Date.now()) {
  if (!pomo) return 0;
  return pomo.pausedLeftMs != null ? pomo.pausedLeftMs : Math.max(0, pomo.endMs - now);
}

function pomoPhaseLabel(phase) {
  if (phase === "focus") return L("Фокус", "Focus");
  if (phase === "longBreak") return L("Длинный перерыв", "Long break");
  return L("Перерыв", "Break");
}

function setupSounds() {
  // Top 4 presets in hero mixer
  for (const preset of presets.slice(0, 4)) {
    preset.button = makeElement(
      $("#presetsRow"),
      "button",
      drawing(preset.icon) + "<span></span>",
      () => playMix(preset.levels, { preset })
    );
  }

  // All 7 built-in presets in soundboard section
  for (const preset of presets) {
    preset.boardButton = makeElement(
      $("#boardPresets"),
      "button",
      drawing(preset.icon) + "<span></span>",
      () => playMix(preset.levels, { preset })
    );
    preset.boardButton.className = "board-preset";
  }

  // Pomodoro duration pills
  for (const mins of POMO_DURATIONS) {
    const btn = makeElement($("#pomoDurations"), "button", `${mins}m`, () => {
      state.pomoFocusMin = mins;
      writeStorage("pomo_min", String(mins));
      updateUI();
    });
    btn.dataset.mins = String(mins);
  }

  // Build all 21 sound rows in hero mixer AND all 21 tiles in interactive soundboard
  for (const id of SOUND_ORDER) {
    const spec = SOUND_SPECS[id];
    const icon = drawing(id);

    // 1. Hero mixer row
    const row = makeElement(
      $("#soundsList"),
      "div",
      `<button>${icon}<span></span></button><input type="range" min="0" max="100">`
    );
    row.dataset.sound = id;
    row.className = "channel";
    row.style.setProperty("--tint", spec.tint);
    const button = row.querySelector("button");
    const slider = row.querySelector("input");
    button.addEventListener("click", () => changeLevel(id, state.levels[id] ? 0 : rememberedLevel(id)));
    slider.addEventListener("input", () => {
      const val = slider.valueAsNumber / 100;
      if (val > 0) state.remembered[id] = val;
      changeLevel(id, val);
    });
    rows.set(id, { row, button, slider });

    // 2. Full soundboard tile
    const tile = makeElement(
      $("#soundboard"),
      "div",
      `<button class="tile-toggle">${icon}<span></span></button><div class="tile-slider"><input type="range" min="0" max="100"></div>`
    );
    tile.dataset.sound = id;
    tile.className = "tile";
    tile.style.setProperty("--tint", spec.tint);
    const tileBtn = tile.querySelector(".tile-toggle");
    const tileSlider = tile.querySelector("input");
    tileBtn.addEventListener("click", () => changeLevel(id, state.levels[id] ? 0 : rememberedLevel(id)));
    tileSlider.addEventListener("input", () => {
      const val = tileSlider.valueAsNumber / 100;
      if (val > 0) state.remembered[id] = val;
      changeLevel(id, val);
    });
    tiles.set(id, { tile, button: tileBtn, slider: tileSlider });
  }
}

function renderSavedMixes() {
  const strip = $("#savedStrip");
  strip.innerHTML = "";
  strip.hidden = state.savedMixes.length === 0;
  for (const mix of state.savedMixes) {
    const chip = document.createElement("div");
    chip.className = "saved-chip" + (state.savedId === mix.id ? " active" : "");

    const openBtn = document.createElement("button");
    openBtn.className = "saved-open";
    openBtn.textContent = mix.name;
    openBtn.title = mix.name;
    openBtn.addEventListener("click", () => playMix(mix.levels, { savedId: mix.id, customTitle: mix.name }));

    const delBtn = document.createElement("button");
    delBtn.className = "saved-del";
    delBtn.setAttribute("aria-label", L("Удалить микс ", "Delete mix ") + mix.name);
    delBtn.innerHTML = '<svg aria-hidden="true"><use href="#close"/></svg>';
    delBtn.addEventListener("click", event => {
      event.stopPropagation();
      deleteSavedMix(mix.id);
    });

    chip.append(openBtn, delBtn);
    strip.append(chip);
  }
}

function currentMixTitle() {
  if (state.savedId) {
    const found = state.savedMixes.find(m => m.id === state.savedId);
    if (found) return found.name;
  }
  if (state.preset) return L(...(state.preset.title ?? state.preset.label));
  if (state.customTitle) return state.customTitle;
  return L("Ваш микс", "Your mix");
}

function updateDocumentTitle() {
  if (state.pomo) {
    const phase = pomoPhaseAt(state.pomo.index);
    const left = formatCountdown(pomoRemainingMs(state.pomo));
    document.title = `${left} ${pomoPhaseLabel(phase)} — Noon`;
    return;
  }
  document.title = L(
    "Noon — 21 живой звук и Pomodoro-таймер для потока",
    "Noon — Ambient sounds & Pomodoro timer for flow"
  );
}

function applyLanguage() {
  const ru = root.lang === "ru";
  for (const entry of translations) entry.element.textContent = ru ? entry.ru : entry.en;
  $('meta[name="description"]').content = L(
    "21 живой фоновый звук, свои миксы и Pomodoro-таймер — бесплатная альтернатива Noisli, Endel, Dark Noise, Portal и Brain.fm без подписок в браузере и строке меню Mac",
    "21 living ambient sounds, custom mixes and a built-in Pomodoro timer — a free, no-subscription alternative to Noisli, Endel, Dark Noise, Portal & Brain.fm in your browser and macOS menu bar"
  );
  for (const button of $("#languages").children) {
    if (button.dataset.lang) button.setAttribute("aria-pressed", button.dataset.lang === root.lang);
  }
  for (const id of SOUND_ORDER) {
    const fullName = L(...names[id]);
    const tileLabel = shortNames[id] ? L(...shortNames[id]) : fullName;
    const { button, slider } = rows.get(id);
    button.querySelector("span").textContent = fullName;
    slider.setAttribute("aria-label", L("Громкость — ", "Volume — ") + fullName);
    const t = tiles.get(id);
    t.button.querySelector("span").textContent = tileLabel;
    t.slider.setAttribute("aria-label", L("Громкость — ", "Volume — ") + fullName);
  }
  for (const preset of presets) {
    if (preset.button) preset.button.querySelector("span").textContent = L(...preset.label);
    if (preset.boardButton) preset.boardButton.querySelector("span").textContent = L(...(preset.title ?? preset.label));
  }
  for (const btn of $("#pomoDurations").children) {
    btn.textContent = btn.dataset.mins;
  }
  $("#saveMixInput").placeholder = L("Название микса…", "Mix name…");
  label("#navigation", L("Навигация", "Main"));
  label("#languages", L("Язык", "Language"));
  label("#menuToggle", L("Меню", "Menu"));
  label("#mixerShell", L("Веб-микшер Noon", "Noon web mixer"));
  label("#presetsRow", L("Готовые миксы", "Presets"));
  label("#boardPresets", L("Все пресеты", "All presets"));
  label("#soundboard", L("Все 21 звук", "All 21 sounds"));
  label("#masterLevel", L("Общая громкость", "Master volume"));
  label("#shuffleBtn", L("Случайный микс", "Shuffle"));
  label("#saveMixBtn", L("Сохранить микс", "Save mix"));
  label("#shareMixBtn", L("Скопировать ссылку на микс", "Copy link to mix"));
  label("#pomoSkipBtn", L("Следующая фаза", "Skip phase"));
  label("#pomoStopBtn", L("Остановить Pomodoro", "Stop Pomodoro"));
  label(".explore", L("Перейти ко всем 21 звукам", "Explore all 21 sounds"));
  label("#copyBrew", L("Скопировать команду", "Copy command"));
  applyTheme();
  updateUI();
}

function applyTheme() {
  const dark = root.dataset.theme === "dark";
  $('meta[name="theme-color"]').content = dark ? "#09151c" : "#f7f5ef";
  setIcon($("#themeToggle"), dark ? "sun" : "moon");
  label("#themeToggle", dark ? L("Светлая тема", "Switch to light mode") : L("Тёмная тема", "Switch to dark mode"));
  refreshLake();
}

function updateLight() {
  const colors = Object.keys(state.levels)
    .sort((a, b) => state.levels[b] - state.levels[a])
    .map(id => SOUND_SPECS[id]?.tint)
    .filter(Boolean);
  const a = colors[0] ?? "#4F8EF7";
  const b = colors[1] ?? a;
  const c = colors[2] ?? a;
  root.style.setProperty("--ambient", a);
  root.style.setProperty("--afterglow", b);
  root.style.setProperty("--mix-a", a);
  root.style.setProperty("--mix-b", b);
  root.style.setProperty("--mix-c", c);
}

function updatePomodoroUI() {
  const pomo = state.pomo;
  const idle = $("#pomoIdle");
  const running = $("#pomoRunning");
  const bar = $("#pomodoroBar");

  for (const btn of $("#pomoDurations").children) {
    btn.setAttribute("aria-pressed", Number(btn.dataset.mins) === state.pomoFocusMin);
  }

  if (!pomo) {
    idle.hidden = false;
    running.hidden = true;
    bar.style.setProperty("--pomo-progress", "0%");
    updateDocumentTitle();
    return;
  }

  idle.hidden = true;
  running.hidden = false;
  const phase = pomoPhaseAt(pomo.index);
  const round = (Math.floor(pomo.index / 2) % POMO_LONG_EVERY) + 1;
  const leftMs = pomoRemainingMs(pomo);
  const elapsedFrac = pomo.totalMs > 0 ? Math.min(1, Math.max(0, 1 - leftMs / pomo.totalMs)) : 0;

  $("#pomoPhaseLabel").textContent = pomo.pausedLeftMs != null
    ? L("Пауза", "Paused")
    : pomoPhaseLabel(phase);
  $("#pomoRoundLabel").textContent = `${round}/${POMO_LONG_EVERY}`;
  $("#pomoTime").textContent = formatCountdown(leftMs);
  bar.style.setProperty("--pomo-progress", `${(elapsedFrac * 100).toFixed(1)}%`);
  updateDocumentTitle();
}

function updateUI() {
  const activeCount = Object.keys(state.levels).length;

  // Built-in presets highlight
  for (const preset of presets) {
    const active = preset === state.preset && !state.savedId;
    if (preset.button) preset.button.setAttribute("aria-pressed", active);
    if (preset.boardButton) preset.boardButton.setAttribute("aria-pressed", active);
  }

  // Save mix slot (zero height shift)
  $("#presetsRow").hidden = state.saving;
  $("#saveMixForm").hidden = !state.saving;
  $("#saveMixBtn").setAttribute("aria-expanded", state.saving);

  renderSavedMixes();

  // Filter tabs & Reset
  $("#filterAllBtn").setAttribute("aria-selected", state.filter === "all");
  $("#filterActiveBtn").setAttribute("aria-selected", state.filter === "active");
  $("#filterActiveBtn").textContent = L(`Активные (${activeCount})`, `Active (${activeCount})`);
  $("#clearMixBtn").disabled = activeCount === 0;

  // Update all 21 rows & tiles
  let visibleRows = 0;
  for (const id of SOUND_ORDER) {
    const level = state.levels[id] || 0;
    const on = level > 0.001;
    const busy = loading.has(id);
    const displayLevel = on ? level : rememberedLevel(id);
    const breathing = on && state.playing && !engine.onBreak && engine.livingMix && !reducedMotion.matches;

    const { row, button, slider } = rows.get(id);
    const showRow = state.filter === "all" || on;
    row.hidden = !showRow;
    if (showRow) visibleRows++;
    row.classList.toggle("active", on);
    row.classList.toggle("busy", busy);
    button.setAttribute("aria-pressed", on);
    paintRange(slider, displayLevel);
    if (!breathing) slider.style.removeProperty("--breath");
    else if (!slider.classList.contains("breathing")) slider.style.setProperty("--breath", slider.value + "%");
    slider.classList.toggle("breathing", breathing);

    const t = tiles.get(id);
    t.tile.classList.toggle("active", on);
    t.tile.classList.toggle("busy", busy);
    t.button.setAttribute("aria-pressed", on);
    paintRange(t.slider, displayLevel);
  }

  // Empty state inside Active tab when user reset all sounds
  let empty = $("#soundsEmpty");
  if (visibleRows === 0) {
    if (!empty) {
      empty = document.createElement("div");
      empty.id = "soundsEmpty";
      empty.className = "sounds-empty";
      $("#soundsList").append(empty);
    }
    empty.textContent = L("Нет активных звуков — выберите любой из 21 во вкладке «Все 21»", "No active sounds — pick any from “All 21”");
  } else if (empty) {
    empty.remove();
  }

  const pauseWord = L("Пауза", "Pause");
  const listenWord = L("Слушать сейчас", "Listen now");
  const playing = state.playing;
  const mixIcon = playing ? "pause" : "play";
  document.body.classList.toggle("playing", Boolean(playing) && !engine.ducked && !engine.onBreak);
  updateLight();

  setIcon($("#playBtn"), mixIcon);
  label("#playBtn", playing ? pauseWord : L("Воспроизвести", "Play"));
  setIcon($("#heroListenBtn"), mixIcon);
  $("#heroListenBtn span").textContent = playing ? pauseWord : listenWord;

  $("#trackTitle").textContent = currentMixTitle();

  let hint = playing ? L("Пробел для паузы", "Press space to pause") : L("Нажмите пробел", "Press space to play");
  if (touchLayout.matches) hint = playing ? L("Сейчас играет", "Now playing") : L("Нажмите, чтобы слушать", "Tap play to listen");
  if (state.fromShare && !playing) hint = L("Микс по ссылке — нажмите Play", "Shared mix — press play");
  if (state.pomo) {
    const phase = pomoPhaseAt(state.pomo.index);
    const left = formatCountdown(pomoRemainingMs(state.pomo));
    hint = state.pomo.pausedLeftMs != null
      ? L(`Pomodoro на паузе, ${left}`, `Pomodoro paused, ${left}`)
      : `${pomoPhaseLabel(phase)} — ${left}`;
  }
  if (playing && [...loading].some(id => state.levels[id])) hint = L("Загрузка…", "Loading…");
  if (engine.ducked) hint = L("Идёт звонок", "Quiet during a call");
  $("#trackHint").textContent = hint;

  $("#livingMixBtn").setAttribute("aria-checked", engine.livingMix);
  setIcon($("#muteBtn"), engine.volume ? "speaker" : "muted");
  label("#muteBtn", engine.volume ? L("Выключить звук", "Mute") : L("Включить звук", "Unmute"));
  paintRange($("#masterLevel"), engine.volume);

  setIcon($("#mixDemo"), mixIcon);
  $("#mixDemo span").textContent = playing ? pauseWord : L("Послушать микс", "Listen to your mix");
  setIcon($("#featureCallBtn"), state.call ? "pause" : "play");
  $("#featureCallBtn span").textContent = state.call ? L("Завершить звонок", "End call") : L("Послушать, как стихает микс", "Simulate a call");
  setIcon($("#bowlDemoBtn"), state.chime ? "pause" : "play");
  $("#bowlDemoBtn span").textContent = state.chime ? L("Остановить звон", "Stop the chime") : L("Послушать чашу", "Hear the chime");

  updatePomodoroUI();
  updateScrollFade();
  refreshLake();
}

function updateScrollFade() {
  const list = $("#soundsList");
  const overflows = list.scrollHeight > list.clientHeight + 2;
  list.classList.toggle("has-top", overflows && list.scrollTop > 4);
  list.classList.toggle("at-bottom", !overflows || list.scrollTop + list.clientHeight >= list.scrollHeight - 4);
}

let callTimer;
function endCall() {
  clearTimeout(callTimer);
  state.call = false;
  if (engine.ducked) engine.setDucked(false);
}

function stopExtras() {
  endCall();
  state.chime = false;
  engine.stopChime();
}

function pause() {
  stopExtras();
  state.playing = false;
  if (state.pomo && pomoPhaseAt(state.pomo.index) === "focus" && state.pomo.pausedLeftMs == null) {
    state.pomo.pausedLeftMs = pomoRemainingMs(state.pomo);
  }
  if (engine.ctx) engine.setPlaying(false);
  updateUI();
}

function playbackError() {
  pause();
  notify(L("Не удалось включить звук. Попробуйте ещё раз.", "Couldn’t play the sound. Please try again."));
}

function playMix(levels = state.levels, meta = {}) {
  stopExtras();
  const hasExplicit = meta.preset !== undefined || meta.savedId !== undefined || meta.customTitle !== undefined;
  let nextLevels = { ...levels };
  let nextPreset = hasExplicit ? (meta.preset ?? null) : state.preset;
  let nextSavedId = hasExplicit ? (meta.savedId ?? null) : state.savedId;
  let nextCustomTitle = hasExplicit ? (meta.customTitle ?? null) : state.customTitle;

  if (!Object.keys(nextLevels).length) {
    nextPreset = presets[0];
    nextLevels = { ...presets[0].levels };
    nextSavedId = null;
    nextCustomTitle = null;
  }

  state.preset = nextPreset;
  state.savedId = nextSavedId;
  state.customTitle = nextCustomTitle;
  state.fromShare = false;
  state.levels = nextLevels;
  Object.assign(state.remembered, nextLevels);
  state.playing = true;

  if (state.pomo && state.pomo.pausedLeftMs != null && pomoPhaseAt(state.pomo.index) === "focus") {
    state.pomo.endMs = Date.now() + state.pomo.pausedLeftMs;
    state.pomo.pausedLeftMs = null;
  }

  persistLastMix();
  updateUI();
  return engine.applyLevels(nextLevels).catch(playbackError);
}

function toggleMix() {
  if (state.playing) pause();
  else playMix();
}

function shuffle() {
  const currentKeys = new Set(Object.keys(state.levels));
  let picked = null;
  for (let attempt = 0; attempt < 8; attempt++) {
    const scene = scenes[Math.floor(Math.random() * scenes.length)];
    const anchor = scene.anchors[Math.floor(Math.random() * scene.anchors.length)];
    const pool = scene.extras.filter(id => id !== anchor).sort(() => Math.random() - 0.5);
    const extraCount = Math.min(pool.length, Math.random() < 0.5 ? 1 : 2);
    const levels = { [anchor]: Number((0.55 + Math.random() * 0.25).toFixed(2)) };
    for (const id of pool.slice(0, extraCount)) {
      levels[id] = Number((0.2 + Math.random() * 0.28).toFixed(2));
    }
    const same = Object.keys(levels).length === currentKeys.size && Object.keys(levels).every(k => currentKeys.has(k));
    if (!same) {
      picked = levels;
      break;
    }
  }
  playMix(picked || { rain: 0.6, cafe: 0.45 }, { preset: null, savedId: null, customTitle: null });
}

function changeLevel(id, value) {
  state.preset = null;
  state.savedId = null;
  state.customTitle = null;
  state.fromShare = false;
  if (value > 0.005) {
    state.remembered[id] = state.levels[id] = value;
  } else {
    delete state.levels[id];
  }
  persistLastMix();
  if (!Object.keys(state.levels).length) return pause();
  if (value > 0.005 && !state.playing) return playMix();
  if (state.playing) engine.setSoundLevel(id, value).catch(playbackError);
  updateUI();
}

function resetMix() {
  state.levels = {};
  state.preset = null;
  state.savedId = null;
  state.customTitle = null;
  state.fromShare = false;
  persistLastMix();
  pause();
}

// Save & Share mixes
function openSaveForm() {
  if (!Object.keys(state.levels).length) {
    notify(L("Сначала включите хотя бы один звук", "Turn on at least one sound first"));
    return;
  }
  state.saving = !state.saving;
  updateUI();
  if (state.saving) {
    const input = $("#saveMixInput");
    input.value = state.customTitle || (state.preset ? L(...(state.preset.title ?? state.preset.label)) : "");
    input.focus();
    input.select();
  }
}

function saveCurrentMix(nameRaw) {
  const name = nameRaw.trim().slice(0, 28) || L(`Микс ${state.savedMixes.length + 1}`, `Mix ${state.savedMixes.length + 1}`);
  const levels = {};
  for (const [id, v] of Object.entries(state.levels)) {
    levels[id] = Number(v.toFixed(2));
  }
  if (!Object.keys(levels).length) return;

  const existing = state.savedMixes.find(m => m.name.toLowerCase() === name.toLowerCase());
  let id;
  if (existing) {
    existing.levels = levels;
    id = existing.id;
  } else {
    id = "u_" + Date.now().toString(36);
    state.savedMixes.unshift({ id, name, levels });
  }
  state.saving = false;
  state.preset = null;
  state.savedId = id;
  state.customTitle = name;
  persistSavedMixes();
  persistLastMix();
  updateUI();
  notify(L(`Микс «${name}» сохранён`, `Saved “${name}”`));
}

function deleteSavedMix(id) {
  state.savedMixes = state.savedMixes.filter(m => m.id !== id);
  if (state.savedId === id) {
    state.savedId = null;
    state.customTitle = null;
  }
  persistSavedMixes();
  persistLastMix();
  updateUI();
}

async function shareMixLink() {
  const entries = Object.entries(state.levels).filter(([, v]) => v > 0.005);
  if (!entries.length) {
    notify(L("Включите хотя бы один звук, чтобы поделиться миксом", "Turn on at least one sound to share a mix"));
    return;
  }
  const mixStr = entries.map(([id, v]) => `${id}:${Math.round(v * 100)}`).join(",");
  const url = new URL(location.href);
  url.hash = "";
  url.search = "";
  url.searchParams.set("mix", mixStr);
  const title = state.savedId || state.customTitle ? currentMixTitle() : null;
  if (title) url.searchParams.set("name", title);

  const link = url.toString();
  try {
    await navigator.clipboard.writeText(link);
    notify(L("Ссылка на микс скопирована", "Mix link copied"));
  } catch {
    prompt(L("Скопируйте ссылку на микс:", "Copy this mix link:"), link);
  }
}

// Pomodoro engine (mirrors Pomodoro.swift & MixStore.swift)
let pomoTicker = null;

function startPomodoro() {
  const now = Date.now();
  const totalMs = pomoDurationMs(state.pomoFocusMin, "focus");
  state.pomo = {
    focusMin: state.pomoFocusMin,
    index: 0,
    endMs: now + totalMs,
    totalMs,
    pausedLeftMs: null,
  };
  engine.setBreakSilence(false, true);
  if (!state.playing) {
    playMix();
  } else {
    updateUI();
  }
  ensurePomoTicker();
}

function stopPomodoro() {
  state.pomo = null;
  clearInterval(pomoTicker);
  pomoTicker = null;
  engine.setBreakSilence(false);
  updateUI();
}

function advancePomodoroPhase(playCue = true) {
  if (!state.pomo) return;
  const now = Date.now();
  const nextIndex = state.pomo.index + 1;
  const nextPhase = pomoPhaseAt(nextIndex);
  const totalMs = pomoDurationMs(state.pomo.focusMin, nextPhase);

  state.pomo = {
    ...state.pomo,
    index: nextIndex,
    endMs: now + totalMs,
    totalMs,
    pausedLeftMs: null,
  };

  const isBreak = nextPhase !== "focus";
  if (playCue) {
    engine.strikeBowlOnce(null, isBreak ? 0.84 : 1.0).catch(() => {});
  }
  if (isBreak) {
    engine.setBreakSilence(true);
    notify(L(
      nextPhase === "longBreak" ? "Длинный перерыв — 15 минут тишины" : "Перерыв — 5 минут тишины",
      nextPhase === "longBreak" ? "Long break — 15 minutes of quiet" : "Break — 5 minutes of quiet"
    ));
  } else {
    engine.setBreakSilence(false);
    if (!state.playing) playMix();
    notify(L("Новый раунд фокуса", "Back to focus"));
  }
  updateUI();
}

function ensurePomoTicker() {
  if (pomoTicker) clearInterval(pomoTicker);
  pomoTicker = setInterval(() => {
    if (!state.pomo) {
      clearInterval(pomoTicker);
      pomoTicker = null;
      return;
    }
    if (state.pomo.pausedLeftMs != null) return;
    if (pomoRemainingMs(state.pomo) <= 0) {
      advancePomodoroPhase(true);
    } else {
      updatePomodoroUI();
      if (!engine.ducked) {
        const phase = pomoPhaseAt(state.pomo.index);
        $("#trackHint").textContent = `${pomoPhaseLabel(phase)} — ${formatCountdown(pomoRemainingMs(state.pomo))}`;
      }
    }
  }, 500);
}

// Feature demos
async function tryCall() {
  if (state.call) {
    endCall();
    updateUI();
    return;
  }
  const starting = !state.playing;
  const ready = playMix();
  const call = state.call = Symbol();
  updateUI();
  await ready;
  if (state.call !== call) return;
  callTimer = setTimeout(() => {
    engine.setDucked(true);
    updateUI();
    callTimer = setTimeout(() => {
      endCall();
      updateUI();
    }, 3500);
  }, starting ? 1800 : 0);
}

function playChime() {
  const wasRinging = state.chime;
  if (wasRinging) {
    state.chime = false;
    engine.stopChime();
    updateUI();
    return;
  }
  state.chime = true;
  updateUI();
  engine.strikeBowlOnce(() => {
    state.chime = false;
    updateUI();
  }, 1.0).catch(() => { if (state.chime) playbackError(); });
}

engine.onLoadingChange = (id, busy) => {
  if (busy) loading.add(id);
  else loading.delete(id);
  updateUI();
};
engine.onLoadError = playbackError;

// Breathing glow synced with Living Mix drift
setInterval(() => {
  if (!state.playing || engine.onBreak || !engine.livingMix || document.hidden || reducedMotion.matches) return;
  const drift = engine.getDriftOffsets();
  for (const [id, level] of Object.entries(state.levels)) {
    const entry = rows.get(id);
    if (!entry) continue;
    const current = Math.min(1, level * (drift[id] ?? 1));
    entry.slider.style.setProperty("--breath", current * 100 + "%");
  }
}, 350);

// Event wiring
let previousVolume = engine.volume || 0.85;
$("#masterLevel").addEventListener("input", event => {
  engine.setVolume(event.target.valueAsNumber / 100);
  if (engine.volume) previousVolume = engine.volume;
  writeStorage("volume", String(engine.volume));
  updateUI();
});
$("#muteBtn").addEventListener("click", () => {
  engine.setVolume(engine.volume ? 0 : previousVolume);
  writeStorage("volume", String(engine.volume));
  updateUI();
});
$("#livingMixBtn").addEventListener("click", () => {
  engine.setLivingMix(!engine.livingMix);
  writeStorage("living", engine.livingMix ? "1" : "0");
  updateUI();
});

$("#heroListenBtn").addEventListener("click", toggleMix);
$("#playBtn").addEventListener("click", toggleMix);
$("#barPlay").addEventListener("click", pause);
$("#shuffleBtn").addEventListener("click", shuffle);
$("#saveMixBtn").addEventListener("click", openSaveForm);
$("#shareMixBtn").addEventListener("click", shareMixLink);
$("#cancelSaveBtn").addEventListener("click", () => {
  state.saving = false;
  updateUI();
});
$("#saveMixForm").addEventListener("submit", event => {
  event.preventDefault();
  saveCurrentMix($("#saveMixInput").value);
});
$("#filterAllBtn").addEventListener("click", () => {
  state.filter = "all";
  updateUI();
});
$("#filterActiveBtn").addEventListener("click", () => {
  state.filter = "active";
  updateUI();
});
$("#clearMixBtn").addEventListener("click", resetMix);
$("#soundsList").addEventListener("scroll", updateScrollFade, { passive: true });

$("#pomoStartBtn").addEventListener("click", startPomodoro);
$("#pomoSkipBtn").addEventListener("click", () => advancePomodoroPhase(true));
$("#pomoStopBtn").addEventListener("click", stopPomodoro);

$("#mixDemo").addEventListener("click", () => {
  if (!state.playing) engine.setLivingMix(true);
  toggleMix();
});
$("#featureCallBtn").addEventListener("click", tryCall);
$("#bowlDemoBtn").addEventListener("click", playChime);

for (const button of document.querySelectorAll("[data-lang]")) {
  button.addEventListener("click", () => {
    root.lang = button.dataset.lang;
    writeStorage("lang", root.lang);
    applyLanguage();
  });
}

$("#themeToggle").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  writeStorage("theme", root.dataset.theme);
  applyTheme();
});

const header = $("#masthead");
const menuButton = $("#menuToggle");
function showMenu(open) {
  header.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}
menuButton.addEventListener("click", event => {
  const open = !header.classList.contains("open");
  showMenu(open);
  if (open && event.detail === 0) $("#navigation a").focus();
});
document.addEventListener("click", event => {
  if (!menuButton.contains(event.target)) showMenu(false);
});
header.addEventListener("focusout", event => {
  if (!header.contains(event.relatedTarget)) showMenu(false);
});

touchLayout.addEventListener("change", updateUI);
reducedMotion.addEventListener("change", updateUI);

let pointerTarget;
document.addEventListener("pointerdown", event => { pointerTarget = event.target.closest("button, input, a"); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    if (state.saving) {
      state.saving = false;
      updateUI();
      return;
    }
    if (header.classList.contains("open")) {
      showMenu(false);
      menuButton.focus();
    }
  }
  if (event.key === "Tab") pointerTarget = null;
  if (event.code !== "Space" || event.altKey || event.ctrlKey || event.metaKey || event.target.isContentEditable) return;
  if (event.target.matches("input[type='text'], textarea, select")) return;
  if (event.target.matches("button, input, a") && event.target !== pointerTarget) return;
  event.preventDefault();
  if (event.repeat) return;
  if (state.chime && !state.playing) {
    state.chime = false;
    engine.stopChime();
    updateUI();
  } else {
    toggleMix();
  }
});

$("#showBrew").addEventListener("click", () => {
  const brew = $("#brew");
  brew.hidden = !brew.hidden;
  $("#showBrew").setAttribute("aria-expanded", !brew.hidden);
});
$("#copyBrew").addEventListener("click", async () => {
  const command = $("#brew code");
  try {
    await navigator.clipboard.writeText(command.textContent);
  } catch {
    const selection = getSelection();
    selection.selectAllChildren(command);
    if (!document.execCommand("copy")) {
      notify(L("Скопируйте выделенную команду", "Copy the selected command"));
      return;
    }
    selection.removeAllRanges();
  }
  notify(L("Команда скопирована", "Command copied"));
});

// Contour lake illustration — animates only while visible & playing
function setupLake() {
  const canvas = $("#ripples");
  const ctx = canvas.getContext("2d");
  let visible = false;
  let frame;
  let last = 0;
  let volume = 1;

  function draw(time) {
    const animate = visible && !reducedMotion.matches && (state.playing || state.chime);
    if (animate) frame = requestAnimationFrame(draw);
    if (animate && time - last < 42) return;
    last = time;
    const dark = root.dataset.theme === "dark";
    const motion = animate ? time / 1800 : 0;
    volume += ((engine.ducked || engine.onBreak ? 0.07 : 1) - volume) * 0.1;
    const x = 300;
    const y = 172;
    ctx.clearRect(0, 0, 600, 406);
    const glow = ctx.createRadialGradient(x, y, 65, x, y, 169);
    glow.addColorStop(0, dark ? "#fabb7927" : "#ffbc693b");
    glow.addColorStop(1, "#efb57500");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 600, 400);

    const moon = ctx.createLinearGradient(0, 80, 0, 247);
    moon.addColorStop(0, dark ? "#ffe5bf" : "#e4aa64");
    moon.addColorStop(1, dark ? "#f0ac6d16" : "#ffaa7210");
    ctx.fillStyle = moon;
    ctx.beginPath();
    ctx.arc(x, y, 82, 0, 2 * Math.PI);
    ctx.fill();
    if (state.chime) {
      for (let i = 0; i < 3; i++) {
        const progress = (motion * 0.52 + i / 3) % 1;
        ctx.beginPath();
        ctx.arc(x, y, 83 + progress * 75, 0, 2 * Math.PI);
        ctx.strokeStyle = `rgba(216,157,92,${0.6 * (1 - progress)})`;
        ctx.stroke();
      }
    }

    const shimmer = ctx.createLinearGradient(0, 0, 600, 0);
    const ice = dark ? "#93c3d6" : "#345e62";
    shimmer.addColorStop(0, ice + "00");
    shimmer.addColorStop(0.28, ice + "ae");
    shimmer.addColorStop(0.5, dark ? "#ffd5a1" : "#b6763b");
    shimmer.addColorStop(0.72, ice + "ae");
    shimmer.addColorStop(1, ice + "00");
    const base = getComputedStyle(root).getPropertyValue("--base");
    ctx.lineWidth = 1.15;
    for (let i = 0; i < 32; i++) {
      const t = i / 31;
      ctx.beginPath();
      for (let px = 0; px <= 600; px += 2) {
        const u = px / 600;
        const wave = 48 * Math.sin(8.7 * u - 3.9 * t + 0.5 * Math.sin(motion)) +
          31 * Math.cos(15 * u + 2.8 * t + 0.6 * Math.cos(motion * 0.75));
        const py = 194 + t * 155 + wave * Math.sin(Math.PI * u) * (1 - t * 0.6) * volume;
        ctx.lineTo(px, py);
      }
      ctx.lineTo(600, 405);
      ctx.lineTo(0, 405);
      ctx.fillStyle = base;
      ctx.fill();
      ctx.strokeStyle = shimmer;
      ctx.globalAlpha = 0.95 * (1 - t * t);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  function refresh() {
    cancelAnimationFrame(frame);
    if (visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  new ResizeObserver(() => {
    canvas.width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
    canvas.height = Math.round(canvas.width / 1.48);
    ctx.setTransform(canvas.width / 600, 0, 0, canvas.width / 600, 0, 0);
    cancelAnimationFrame(frame);
    draw(performance.now());
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(canvas);
  document.addEventListener("visibilitychange", refresh);
  return refresh;
}

const refreshLake = setupLake();
setupSounds();
applyLanguage();

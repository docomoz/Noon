import { NoonAudioEngine, SOUND_ORDER, SOUND_SPECS } from "./audio-engine.js";
import { createWaveformMotion } from "./favicon.js";
import { initHeadlineRotation } from "./headlines.js";
import { bindLinkTracking, createListeningTracker, setUserProperties, track, trackPlayerControl } from "./analytics.js";

const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const engine = new NoonAudioEngine();
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const touchLayout = matchMedia("(pointer: coarse), (max-width: 760px)");
const waveformMotion = createWaveformMotion(reducedMotion);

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
  rain: "Rain",
  storm: "Thunderstorm",
  waves: "Ocean waves",
  river: "Stream",
  underwater: "Underwater",
  campfire: "Campfire",
  wind: "Wind",
  birds: "Birds",
  crickets: "Crickets",
  whale: "Whales",
  city: "Street",
  cafe: "Café",
  train: "Train",
  library: "Library",
  keyboard: "Keyboard",
  clock: "Clock",
  heartbeat: "Heartbeat",
  cat: "Purring cat",
  vinyl: "Vinyl",
  bowl: "Singing bowl",
  white: "White noise",
};

// All 7 built-in presets from MixStore.swift; the first 4 appear in the mixer row.
const presets = [
  { id: "b.cafe", icon: "cafe", label: "Café", title: "Rainy Café", levels: { rain: 0.55, cafe: 0.5, city: 0.2, vinyl: 0.15 } },
  { id: "b.focus", icon: "focus", label: "Focus", levels: { rain: 0.5, library: 0.35, white: 0.2 } },
  { id: "b.fire", icon: "campfire", label: "Campfire", levels: { campfire: 0.7, crickets: 0.35, wind: 0.2 } },
  { id: "b.sea", icon: "waves", label: "Sea", levels: { waves: 0.7, wind: 0.22 } },
  { id: "b.storm", icon: "storm", label: "Storm", levels: { storm: 0.6, rain: 0.5, wind: 0.25 } },
  { id: "b.train", icon: "train", label: "Night Train", levels: { train: 0.6, rain: 0.3, heartbeat: 0.18 } },
  { id: "b.library", icon: "library", label: "Library", levels: { library: 0.5, clock: 0.3, keyboard: 0.18, rain: 0.25 } },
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
  isSharedMix: initial.fromShare,
  levels: { ...initial.levels },
  remembered: { ...initial.levels },
  savedMixes: loadSavedMixes(),
  filter: "all",
  saving: false,
  playing: false,
  pomoFocusMin: POMO_DURATIONS.includes(initialPomoMin) ? initialPomoMin : 25,
  pomo: null, // { focusMin, index, endMs, totalMs, pausedLeftMs }
};

// Reconcile savedId in case saved mix was deleted
if (state.savedId && !state.savedMixes.some(m => m.id === state.savedId)) {
  state.savedId = null;
}

const rows = new Map();
const loading = new Set();

function mixAnalyticsSnapshot() {
  const entries = Object.entries(state.levels).filter(([, v]) => v > 0.005);
  entries.sort((a, b) => b[1] - a[1]);
  const mixKind = state.savedId ? "saved" : state.preset ? "preset" : state.isSharedMix ? "shared" : "custom";
  const mixId = state.preset ? state.preset.id : mixKind;
  return {
    audible: Boolean(state.playing) && !engine.onBreak && engine.volume > 0 && entries.length > 0,
    mixKind,
    mixId,
    soundsCount: entries.length,
    primarySound: entries[0]?.[0] ?? "none",
  };
}

const listening = createListeningTracker(mixAnalyticsSnapshot);

let hasStartedPlayback = false;
let idleBreathTimer = null;
let idleBreathRaf = null;
let idleBreathEntries = [];

function restoreIdleBreath() {
  if (idleBreathRaf) {
    cancelAnimationFrame(idleBreathRaf);
    idleBreathRaf = null;
  }
  for (const { id, slider } of idleBreathEntries) {
    slider.removeAttribute("step");
    slider.classList.remove("idle-breathing");
    slider.style.removeProperty("--idle-glow");
    const level = state.levels[id] || 0;
    paintRange(slider, level > 0.001 ? level : rememberedLevel(id));
  }
  idleBreathEntries = [];
}

function stopIdleHint() {
  clearTimeout(idleBreathTimer);
  idleBreathTimer = null;
  restoreIdleBreath();
  const shell = $("#mixerShell");
  if (shell) shell.dataset.idleHint = "false";
}

function scheduleIdleBreath(delayMs, gentle) {
  clearTimeout(idleBreathTimer);
  if (hasStartedPlayback || state.playing || reducedMotion.matches || document.hidden) {
    idleBreathTimer = null;
    return;
  }
  idleBreathTimer = setTimeout(() => {
    idleBreathTimer = null;
    runIdleSliderBreath(gentle);
    scheduleIdleBreath(10000, true);
  }, delayMs);
}

function runIdleSliderBreath(gentle = false) {
  if (hasStartedPlayback || state.playing || reducedMotion.matches || document.hidden) return;
  restoreIdleBreath();

  const list = $("#soundsList");
  const listTop = list ? list.scrollTop : 0;
  const listBottom = listTop + (list ? list.clientHeight : 0);
  const offsets = gentle ? [5.5, -4.5, 5.5, 4.5, -4] : [8.5, -6.5, 8, 6.5, -5.5];
  const entries = [];
  for (const id of SOUND_ORDER) {
    if (entries.length >= offsets.length) break;
    const level = state.levels[id] || 0;
    if (level <= 0.001) continue;
    const entry = rows.get(id);
    if (!entry || entry.row.hidden) continue;
    if (list && list.clientHeight > 0) {
      const top = entry.row.offsetTop;
      const bottom = top + entry.row.offsetHeight;
      if (bottom <= listTop + 4 || top >= listBottom - 16) continue;
    }
    const base = level * 100;
    let delta = offsets[entries.length];
    if (base + delta > 96) delta = -Math.abs(delta);
    else if (base + delta < 6) delta = Math.abs(delta);
    entries.push({
      id,
      slider: entry.slider,
      base,
      delta,
      delay: entries.length * 165,
      duration: gentle ? 1900 : 1750,
    });
  }
  if (!entries.length) return;

  // When only one active channel is visible above the scroll fold (e.g. Rain in Rainy Café),
  // give it a gentle two-way Living Mix sway on first load so the motion reads clearly.
  const soloSway = entries.length === 1 && !gentle;
  if (soloSway) {
    entries[0].delta = 10;
    entries[0].duration = 2400;
  }

  idleBreathEntries = entries;
  for (const { slider } of entries) {
    slider.step = "any";
    slider.classList.add("idle-breathing");
    slider.style.setProperty("--idle-glow", "0%");
  }

  const maxGlow = gentle ? 24 : 34;
  const totalMs = entries[entries.length - 1].delay + entries[entries.length - 1].duration;
  const start = performance.now();

  function tick(now) {
    if (hasStartedPlayback || state.playing || document.hidden || reducedMotion.matches) {
      restoreIdleBreath();
      return;
    }
    const elapsed = now - start;
    for (const item of entries) {
      const p = (elapsed - item.delay) / item.duration;
      if (p <= 0 || p >= 1) {
        const rest = Math.round(item.base);
        item.slider.value = rest;
        item.slider.style.setProperty("--value", rest + "%");
        item.slider.style.setProperty("--idle-glow", "0%");
        continue;
      }
      const env = Math.sin(Math.PI * p);
      const wave = soloSway
        ? Math.sin(2 * Math.PI * p) * env
        : 0.5 * (1 - Math.cos(2 * Math.PI * p));
      const glow = soloSway ? env : wave;
      const val = Math.max(2, Math.min(98, item.base + item.delta * wave));
      const formatted = val.toFixed(2);
      item.slider.value = formatted;
      item.slider.style.setProperty("--value", formatted + "%");
      item.slider.style.setProperty("--idle-glow", (glow * maxGlow).toFixed(1) + "%");
    }
    if (elapsed < totalMs) {
      idleBreathRaf = requestAnimationFrame(tick);
    } else {
      restoreIdleBreath();
    }
  }
  idleBreathRaf = requestAnimationFrame(tick);
}

function initIdleHint() {
  const shell = $("#mixerShell");
  if (!shell) return;
  if (hasStartedPlayback || state.playing || reducedMotion.matches) {
    stopIdleHint();
    return;
  }
  shell.dataset.idleHint = "true";
  scheduleIdleBreath(750, false);
}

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
  if (phase === "focus") return "Focus";
  if (phase === "longBreak") return "Long break";
  return "Break";
}

function setupSounds() {
  // Top 4 presets in mixer
  for (const preset of presets.slice(0, 4)) {
    preset.button = makeElement(
      $("#presetsRow"),
      "button",
      `${drawing(preset.icon)}<span>${preset.label}</span>`,
      () => {
        trackPlayerControl("preset", "player_preset_select", {
          preset_id: preset.id,
          preset_name: preset.title ?? preset.label,
        });
        playMix(preset.levels, { preset }, "preset");
      }
    );
  }

  // Pomodoro duration pills
  for (const mins of POMO_DURATIONS) {
    const btn = makeElement($("#pomoDurations"), "button", String(mins), () => {
      state.pomoFocusMin = mins;
      writeStorage("pomo_min", String(mins));
      trackPlayerControl("pomo_duration", "player_pomo_duration", { minutes: mins });
      updateUI();
    });
    btn.dataset.mins = String(mins);
  }

  // Build all 21 sound rows in mixer
  for (const id of SOUND_ORDER) {
    const spec = SOUND_SPECS[id];
    const icon = drawing(id);
    const fullName = names[id];

    const row = makeElement(
      $("#soundsList"),
      "div",
      `<button>${icon}<span>${fullName}</span></button><input type="range" min="0" max="100" aria-label="Volume — ${fullName}">`
    );
    row.dataset.sound = id;
    row.className = "channel";
    row.style.setProperty("--tint", spec.tint);
    const button = row.querySelector("button");
    const slider = row.querySelector("input");
    let sliderStartedOff = null;
    button.addEventListener("click", () => {
      const turningOn = !state.levels[id];
      changeLevel(id, turningOn ? rememberedLevel(id) : 0, "sound_toggle");
      trackPlayerControl("sound_toggle", "player_sound_toggle", {
        sound_id: id,
        action: turningOn ? "on" : "off",
        active_count: Object.keys(state.levels).length,
      });
    });
    slider.addEventListener("input", () => {
      if (sliderStartedOff === null) sliderStartedOff = !state.levels[id];
      const val = slider.valueAsNumber / 100;
      if (val > 0) state.remembered[id] = val;
      changeLevel(id, val, "sound_slider");
    });
    slider.addEventListener("change", () => {
      const wasOff = sliderStartedOff === null ? false : sliderStartedOff;
      sliderStartedOff = null;
      trackPlayerControl("sound_slider", "player_sound_volume", {
        sound_id: id,
        level_pct: Math.round(slider.valueAsNumber),
        was_off: wasOff,
      });
    });
    rows.set(id, { row, button, slider });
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
    openBtn.addEventListener("click", () => {
      trackPlayerControl("saved_mix", "player_saved_mix_play", {
        sounds_count: Object.keys(mix.levels).length,
      });
      playMix(mix.levels, { savedId: mix.id, customTitle: mix.name }, "saved_mix");
    });

    const delBtn = document.createElement("button");
    delBtn.className = "saved-del";
    delBtn.setAttribute("aria-label", "Delete mix " + mix.name);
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
  if (state.preset) return state.preset.title ?? state.preset.label;
  if (state.customTitle) return state.customTitle;
  return "Your mix";
}

function updateDocumentTitle() {
  if (state.pomo) {
    const phase = pomoPhaseAt(state.pomo.index);
    const left = formatCountdown(pomoRemainingMs(state.pomo));
    document.title = `${left} ${pomoPhaseLabel(phase)} — Noon`;
    return;
  }
  document.title = "Noon — Ambient sounds & Pomodoro timer for flow";
}

function applyTheme() {
  const dark = root.dataset.theme === "dark";
  $('meta[name="theme-color"]').content = dark ? "#09151c" : "#f7f5ef";
  setIcon($("#themeToggle"), dark ? "sun" : "moon");
  label("#themeToggle", dark ? "Switch to light mode" : "Switch to dark mode");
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
    ? "Paused"
    : pomoPhaseLabel(phase);
  $("#pomoRoundLabel").textContent = `${round}/${POMO_LONG_EVERY}`;
  $("#pomoTime").textContent = formatCountdown(leftMs);
  bar.style.setProperty("--pomo-progress", `${(elapsedFrac * 100).toFixed(1)}%`);
  updateDocumentTitle();
}

function updateUI() {
  restoreIdleBreath();
  const activeCount = Object.keys(state.levels).length;

  // Built-in presets highlight
  for (const preset of presets) {
    const active = preset === state.preset && !state.savedId;
    if (preset.button) preset.button.setAttribute("aria-pressed", active);
  }

  // Save mix slot (zero height shift)
  $("#presetsRow").hidden = state.saving;
  $("#saveMixForm").hidden = !state.saving;
  $("#saveMixBtn").setAttribute("aria-expanded", state.saving);

  renderSavedMixes();

  // Filter tabs & Reset
  $("#filterAllBtn").setAttribute("aria-selected", state.filter === "all");
  $("#filterActiveBtn").setAttribute("aria-selected", state.filter === "active");
  $("#filterActiveBtn").textContent = `Active (${activeCount})`;
  $("#clearMixBtn").disabled = activeCount === 0;

  // Update all 21 rows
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
    empty.textContent = "No active sounds — pick any from “All 21”";
  } else if (empty) {
    empty.remove();
  }

  const playing = state.playing;
  const audible = Boolean(playing) && !engine.onBreak && engine.volume > 0 && activeCount > 0;
  const mixIcon = playing ? "pause" : "play";
  document.body.classList.toggle("playing", Boolean(playing) && !engine.onBreak);
  $(".actions").dataset.playing = String(Boolean(playing));
  if (playing) {
    hasStartedPlayback = true;
    stopIdleHint();
  } else if (reducedMotion.matches) {
    stopIdleHint();
  }
  waveformMotion.setPlaying(audible);
  updateLight();

  setIcon($("#playBtn"), mixIcon);
  label("#playBtn", playing ? "Pause" : "Play");
  setIcon($("#heroListenBtn"), mixIcon);
  $("#heroListenBtn span").textContent = playing ? "Pause" : "Listen now";

  $("#trackTitle").textContent = currentMixTitle();

  let hint = playing ? "Press space to pause" : "Press space to play";
  if (touchLayout.matches) hint = playing ? "Now playing" : "Tap play to listen";
  if (state.fromShare && !playing) hint = "Shared mix — press play";
  if (state.pomo) {
    const phase = pomoPhaseAt(state.pomo.index);
    const left = formatCountdown(pomoRemainingMs(state.pomo));
    hint = state.pomo.pausedLeftMs != null
      ? `Pomodoro paused, ${left}`
      : `${pomoPhaseLabel(phase)} — ${left}`;
  }
  if (playing && [...loading].some(id => state.levels[id])) hint = "Loading…";
  $("#trackHint").textContent = hint;

  $("#livingMixBtn").setAttribute("aria-checked", engine.livingMix);
  setIcon($("#muteBtn"), engine.volume ? "speaker" : "muted");
  label("#muteBtn", engine.volume ? "Mute" : "Unmute");
  paintRange($("#masterLevel"), engine.volume);

  updatePomodoroUI();
  updateScrollFade();
}

function updateScrollFade() {
  const list = $("#soundsList");
  const overflows = list.scrollHeight > list.clientHeight + 2;
  list.classList.toggle("has-top", overflows && list.scrollTop > 4);
  list.classList.toggle("at-bottom", !overflows || list.scrollTop + list.clientHeight >= list.scrollHeight - 4);
}

function pause(endedBy = "pause") {
  state.playing = false;
  if (state.pomo && pomoPhaseAt(state.pomo.index) === "focus" && state.pomo.pausedLeftMs == null) {
    state.pomo.pausedLeftMs = pomoRemainingMs(state.pomo);
  }
  if (engine.ctx) engine.setPlaying(false);
  listening.end(endedBy);
  updateUI();
}

function playbackError() {
  pause("playback_error");
  notify("Couldn’t play the sound. Please try again.");
}

function playMix(levels = state.levels, meta = {}, source = "play") {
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
  if (hasExplicit) state.isSharedMix = false;
  state.levels = nextLevels;
  Object.assign(state.remembered, nextLevels);
  state.playing = true;

  if (state.pomo && state.pomo.pausedLeftMs != null && pomoPhaseAt(state.pomo.index) === "focus") {
    state.pomo.endMs = Date.now() + state.pomo.pausedLeftMs;
    state.pomo.pausedLeftMs = null;
  }

  persistLastMix();
  updateUI();
  listening.start(source);
  return engine.applyLevels(nextLevels).catch(playbackError);
}

function toggleMix(source = "play") {
  if (state.playing) pause(source);
  else playMix(state.levels, {}, source);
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
  const nextLevels = picked || { rain: 0.6, cafe: 0.45 };
  const primary = Object.entries(nextLevels).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "rain";
  trackPlayerControl("shuffle", "player_shuffle", {
    sounds_count: Object.keys(nextLevels).length,
    primary_sound: primary,
  });
  playMix(nextLevels, { preset: null, savedId: null, customTitle: null }, "shuffle");
}

function changeLevel(id, value, source = "sound_toggle") {
  state.preset = null;
  state.savedId = null;
  state.customTitle = null;
  state.fromShare = false;
  state.isSharedMix = false;
  if (value > 0.005) {
    state.remembered[id] = state.levels[id] = value;
  } else {
    delete state.levels[id];
  }
  persistLastMix();
  if (!Object.keys(state.levels).length) return pause("last_sound_off");
  if (value > 0.005 && !state.playing) return playMix(state.levels, {}, source);
  if (state.playing) {
    engine.setSoundLevel(id, value).catch(playbackError);
    listening.update();
  }
  updateUI();
}

function resetMix() {
  const previousCount = Object.keys(state.levels).length;
  trackPlayerControl("reset", "player_reset_mix", { previous_count: previousCount });
  state.levels = {};
  state.preset = null;
  state.savedId = null;
  state.customTitle = null;
  state.fromShare = false;
  state.isSharedMix = false;
  persistLastMix();
  pause("reset");
}

// Save & Share mixes
function openSaveForm() {
  if (!Object.keys(state.levels).length) {
    notify("Turn on at least one sound first");
    return;
  }
  state.saving = !state.saving;
  trackPlayerControl("save_open", "player_save_open", { open: state.saving });
  updateUI();
  if (state.saving) {
    const input = $("#saveMixInput");
    input.value = state.customTitle || (state.preset ? (state.preset.title ?? state.preset.label) : "");
    input.focus();
    input.select();
  }
}

function saveCurrentMix(nameRaw) {
  const name = nameRaw.trim().slice(0, 28) || `Mix ${state.savedMixes.length + 1}`;
  const levels = {};
  for (const [id, v] of Object.entries(state.levels)) {
    levels[id] = Number(v.toFixed(2));
  }
  if (!Object.keys(levels).length) return;

  const existing = state.savedMixes.find(m => m.name.toLowerCase() === name.toLowerCase());
  const isOverwrite = Boolean(existing);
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
  trackPlayerControl("save_submit", "player_mix_save", {
    sounds_count: Object.keys(levels).length,
    is_overwrite: isOverwrite,
    saved_total: state.savedMixes.length,
  });
  updateUI();
  notify(`Saved “${name}”`);
}

function deleteSavedMix(id) {
  state.savedMixes = state.savedMixes.filter(m => m.id !== id);
  if (state.savedId === id) {
    state.savedId = null;
    state.customTitle = null;
  }
  persistSavedMixes();
  persistLastMix();
  trackPlayerControl("saved_mix_delete", "player_saved_mix_delete", {
    saved_total: state.savedMixes.length,
  });
  updateUI();
}

async function shareMixLink() {
  const entries = Object.entries(state.levels).filter(([, v]) => v > 0.005);
  if (!entries.length) {
    notify("Turn on at least one sound to share a mix");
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
  const snap = mixAnalyticsSnapshot();
  try {
    await navigator.clipboard.writeText(link);
    trackPlayerControl("share", "player_mix_share", {
      sounds_count: entries.length,
      mix_kind: snap.mixKind,
      method: "clipboard",
    });
    notify("Mix link copied");
  } catch {
    trackPlayerControl("share", "player_mix_share", {
      sounds_count: entries.length,
      mix_kind: snap.mixKind,
      method: "prompt",
    });
    prompt("Copy this mix link:", link);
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
  trackPlayerControl("pomo_start", "player_pomo_start", { minutes: state.pomoFocusMin });
  engine.setBreakSilence(false, true);
  if (!state.playing) {
    playMix(state.levels, {}, "pomodoro_start");
  } else {
    updateUI();
  }
  ensurePomoTicker();
}

function stopPomodoro() {
  if (state.pomo) {
    const phase = pomoPhaseAt(state.pomo.index);
    const elapsedSec = Math.max(0, Math.round((state.pomo.totalMs - pomoRemainingMs(state.pomo)) / 1000));
    trackPlayerControl("pomo_stop", "player_pomo_stop", { phase, elapsed_sec: elapsedSec });
  }
  state.pomo = null;
  clearInterval(pomoTicker);
  pomoTicker = null;
  engine.setBreakSilence(false);
  updateUI();
}

function advancePomodoroPhase(playCue = true, reason = "auto") {
  if (!state.pomo) return;
  const now = Date.now();
  const prevPhase = pomoPhaseAt(state.pomo.index);
  const nextIndex = state.pomo.index + 1;
  const nextPhase = pomoPhaseAt(nextIndex);
  const totalMs = pomoDurationMs(state.pomo.focusMin, nextPhase);

  if (reason === "skip") {
    trackPlayerControl("pomo_skip", "player_pomo_skip", { from_phase: prevPhase, to_phase: nextPhase });
  } else {
    track("player_pomo_complete", {
      completed_phase: prevPhase,
      minutes: prevPhase === "focus" ? state.pomo.focusMin : prevPhase === "longBreak" ? POMO_LONG_BREAK : POMO_SHORT_BREAK,
    });
  }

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
    listening.end("pomodoro_break");
    notify(nextPhase === "longBreak" ? "Long break — 15 minutes of quiet" : "Break — 5 minutes of quiet");
  } else {
    engine.setBreakSilence(false);
    if (!state.playing) playMix(state.levels, {}, "pomodoro_resume");
    else listening.start("pomodoro_resume");
    notify("Back to focus");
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
      const phase = pomoPhaseAt(state.pomo.index);
      $("#trackHint").textContent = `${pomoPhaseLabel(phase)} — ${formatCountdown(pomoRemainingMs(state.pomo))}`;
    }
  }, 500);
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
  const prev = engine.volume;
  engine.setVolume(event.target.valueAsNumber / 100);
  if (engine.volume) previousVolume = engine.volume;
  writeStorage("volume", String(engine.volume));
  if (state.playing && !engine.onBreak) {
    if (prev > 0 && engine.volume === 0) listening.end("mute");
    else if (prev === 0 && engine.volume > 0) listening.start("master_volume");
  }
  updateUI();
});
$("#masterLevel").addEventListener("change", event => {
  trackPlayerControl("master_volume", "player_master_volume", {
    level_pct: Math.round(event.target.valueAsNumber),
  });
});
$("#muteBtn").addEventListener("click", () => {
  const muting = Boolean(engine.volume);
  engine.setVolume(muting ? 0 : previousVolume);
  writeStorage("volume", String(engine.volume));
  trackPlayerControl("mute", "player_mute_toggle", { muted: muting });
  if (state.playing && !engine.onBreak) {
    if (muting) listening.end("mute");
    else listening.start("unmute");
  }
  updateUI();
});
$("#livingMixBtn").addEventListener("click", () => {
  engine.setLivingMix(!engine.livingMix);
  writeStorage("living", engine.livingMix ? "1" : "0");
  trackPlayerControl("living_mix", "player_living_mix_toggle", { enabled: engine.livingMix });
  updateUI();
});

$("#heroListenBtn").addEventListener("click", () => {
  const action = state.playing ? "pause" : "play";
  track("hero_listen_click", { action });
  toggleMix("hero_listen_btn");
});
$("#playBtn").addEventListener("click", () => {
  const action = state.playing ? "pause" : "play";
  const snap = mixAnalyticsSnapshot();
  trackPlayerControl("play_btn", "player_play_toggle", {
    action,
    mix_kind: snap.mixKind,
    mix_id: snap.mixId,
  });
  toggleMix("player_play_btn");
});
$("#shuffleBtn").addEventListener("click", shuffle);
$("#saveMixBtn").addEventListener("click", openSaveForm);
$("#shareMixBtn").addEventListener("click", shareMixLink);
$("#cancelSaveBtn").addEventListener("click", () => {
  state.saving = false;
  trackPlayerControl("save_cancel", "player_save_cancel", {});
  updateUI();
});
$("#saveMixForm").addEventListener("submit", event => {
  event.preventDefault();
  saveCurrentMix($("#saveMixInput").value);
});
$("#filterAllBtn").addEventListener("click", () => {
  state.filter = "all";
  trackPlayerControl("filter_tab", "player_filter_change", {
    filter: "all",
    active_count: Object.keys(state.levels).length,
  });
  updateUI();
});
$("#filterActiveBtn").addEventListener("click", () => {
  state.filter = "active";
  trackPlayerControl("filter_tab", "player_filter_change", {
    filter: "active",
    active_count: Object.keys(state.levels).length,
  });
  updateUI();
});
$("#clearMixBtn").addEventListener("click", resetMix);
$("#soundsList").addEventListener("pointerdown", restoreIdleBreath, { passive: true });
let soundsListScrolled = false;
$("#soundsList").addEventListener("scroll", () => {
  updateScrollFade();
  if (!soundsListScrolled && $("#soundsList").scrollTop > 24) {
    soundsListScrolled = true;
    trackPlayerControl("sounds_scroll", "player_sounds_scroll", {});
  }
}, { passive: true });
window.addEventListener("resize", updateScrollFade, { passive: true });
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    restoreIdleBreath();
    clearTimeout(idleBreathTimer);
    idleBreathTimer = null;
  } else if (!hasStartedPlayback && !state.playing && !reducedMotion.matches) {
    scheduleIdleBreath(2000, true);
  }
});

$("#pomoStartBtn").addEventListener("click", startPomodoro);
$("#pomoSkipBtn").addEventListener("click", () => advancePomodoroPhase(true, "skip"));
$("#pomoStopBtn").addEventListener("click", stopPomodoro);

$("#themeToggle").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  writeStorage("theme", root.dataset.theme);
  track("theme_toggle", { theme: root.dataset.theme });
  setUserProperties({ ui_theme: root.dataset.theme });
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
  track("mobile_menu_toggle", { open });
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
  toggleMix("spacebar");
});

setupSounds();
applyTheme();
updateUI();
initIdleHint();
initHeadlineRotation(reducedMotion);
bindLinkTracking();
setUserProperties({
  ui_theme: root.dataset.theme,
  layout_mode: touchLayout.matches ? "touch" : "desktop",
});
if (initial.fromShare) {
  track("shared_mix_open", {
    sounds_count: Object.keys(initial.levels).length,
    has_name: Boolean(initial.customTitle),
  });
}

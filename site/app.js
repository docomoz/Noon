import { NoonAudioEngine, SOUND_SPECS } from "./audio-engine.js";

const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const engine = new NoonAudioEngine();
const L = (ru, en) => root.lang === "ru" ? ru : en;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const touchLayout = matchMedia("(pointer: coarse), (max-width: 760px)");

const copy = {
  sounds: "Звуки",
  features: "Возможности",
  download: "Скачать",
  opening: "Погрузитесь",
  ending: "в поток",
  lead: "Живые фоновые звуки и встроенный Pomodoro-таймер в строке меню Mac — чтобы убрать шум и успевать больше",
  getMac: "Скачать для Mac",
  requirements: "Бесплатно для macOS 14 и новее",
  living: "Живой микс",
  libraryTitle: "21 звук",
  mood: "для глубокого фокуса",
  libraryIntro: "Смешивайте дождь, кафе, костёр или прибой — и сохраняйте свои миксы в приложении, чтобы возвращаться в поток в один клик",
  moreSounds: "Ещё в приложении для Mac",
  featureTitle: "Создан",
  day: "для потока",
  driftTitle: "Живой фон и свои миксы",
  driftBody: "Звуки не зацикливаются и не утомляют даже спустя часы. Живой микс мягко меняет баланс фона, чтобы вы не выпадали из задачи, а удачные сочетания можно сохранять в личные миксы.",
  breakTitle: "Встроенный Pomodoro-таймер",
  breakBody: "Запускайте 15–45-минутные рабочие сессии прямо из строки меню с тихими перерывами между ними. Мягкий удар поющей чаши отмечает смену фазы и возвращает в поток без резких будильников.",
  callTitle: "Тишина во время созвона",
  callBody: "Когда начинается звонок, Noon сам плавно приглушает звук и возвращает ваш микс после разговора — ничего не нужно выключать вручную",
  quiet: "Работайте в потоке",
  forMac: "на вашем Mac",
  cost: "Бесплатно для macOS 14 и новее, без регистрации и подписки",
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
  rain: ["Дождь", "Rain"], cafe: ["Кафе", "Café"], vinyl: ["Винил", "Vinyl"],
  campfire: ["Костёр", "Campfire"], waves: ["Морской прибой", "Ocean waves"],
  wind: ["Ветер", "Wind"], crickets: ["Сверчки", "Crickets"], bowl: ["Поющая чаша", "Singing bowl"],
  white: ["Белый шум", "White noise"], storm: ["Гроза", "Thunderstorm"],
  river: ["Ручей", "Stream"], underwater: ["Под водой", "Underwater"],
  birds: ["Птицы", "Birds"], whale: ["Киты", "Whales"], city: ["Улица", "Street"],
  train: ["Поезд", "Train"], library: ["Библиотека", "Library"],
  keyboard: ["Клавиатура", "Keyboard"], clock: ["Часы", "Clock"],
  heartbeat: ["Сердцебиение", "Heartbeat"], cat: ["Мурлыканье кота", "Purring cat"],
};

const presets = [
  { icon: "cafe", label: ["Кафе", "Café"], title: ["Дождливое кафе", "Rainy Café"], levels: { rain: .56, cafe: .5, vinyl: .24 } },
  { icon: "focus", label: ["Фокус", "Focus"], levels: { rain: .62, wind: .22, vinyl: .18 } },
  { icon: "campfire", label: ["Костёр", "Campfire"], levels: { campfire: .72, crickets: .36, wind: .22 } },
  { icon: "waves", label: ["Море", "Sea"], levels: { waves: .72, wind: .26, bowl: .28 } },
];
const recipes = [
  { rain: .54, campfire: .44, vinyl: .22 }, { waves: .65, crickets: .32, bowl: .26 },
  { cafe: .48, rain: .46, wind: .18 }, { campfire: .64, wind: .28, bowl: .22 },
  { rain: .58, wind: .26, crickets: .3 }, { waves: .58, rain: .34, vinyl: .2 },
];

const state = {
  preset: presets[0], levels: { ...presets[0].levels }, remembered: {},
  preview: null, playing: false, chime: false, call: false, lastShuffle: null,
};
const rows = new Map();
const previews = new Map();
const loading = new Set();

function remember(key, value) {
  try { localStorage.setItem("noon_" + key, value); } catch {}
}

function label(selector, value) {
  $(selector).setAttribute("aria-label", value);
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

function setupSounds() {
  for (const preset of presets) {
    preset.button = makeElement($("#presetsRow"), "button", drawing(preset.icon) + "<span></span>",
      () => playMix(preset.levels, preset));
  }
  for (const id of Object.keys(names)) {
    const icon = drawing(id);
    const spec = SOUND_SPECS[id];
    if (!spec) {
      const item = makeElement($("#collection"), "li", icon + "<span></span>");
      item.dataset.sound = id;
      continue;
    }
    const preview = makeElement($("#previews"), "button",
      icon + '<span></span><svg class="preview-action" aria-hidden="true"><use href="#play"/></svg>', () => audition(id));
    preview.dataset.sound = id;
    preview.style.setProperty("--tint", spec.tint);
    previews.set(id, preview);

    if (spec.synth) continue;
    const row = makeElement($("#soundsList"), "div",
      `<button>${icon}<span></span></button><input type="range" min="0" max="100">`);
    row.dataset.sound = id;
    row.className = "channel";
    row.style.setProperty("--tint", spec.tint);
    const button = row.querySelector("button");
    const slider = row.querySelector("input");
    button.addEventListener("click", () => changeLevel(id, state.levels[id] ? 0 : rememberedLevel(id)));
    slider.addEventListener("input", () => {
      state.remembered[id] = slider.valueAsNumber / 100;
      changeLevel(id, state.remembered[id]);
    });
    rows.set(id, { row, button, slider });
  }
}

function applyLanguage() {
  const ru = root.lang === "ru";
  for (const entry of translations) entry.element.textContent = ru ? entry.ru : entry.en;
  document.title = L(
    "Noon — Фоновые звуки и Pomodoro-таймер для потока на Mac",
    "Noon — Ambient sounds & Pomodoro timer for flow on Mac"
  );
  $('meta[name="description"]').content = L(
    "Живые фоновые звуки, личные миксы и встроенный Pomodoro-таймер в строке меню Mac — чтобы убрать шум и работать в потоке",
    "Living ambient sounds, custom mixes and a built-in Pomodoro timer in your Mac’s menu bar — built to quiet distractions and keep you in flow"
  );
  for (const button of $("#languages").children) {
    if (button.dataset.lang) button.setAttribute("aria-pressed", button.dataset.lang === root.lang);
  }
  for (const element of document.querySelectorAll("[data-sound]")) {
    const name = L(...names[element.dataset.sound]);
    const short = element.parentElement.id === "previews" && element.dataset.sound === "waves";
    element.querySelector("span").textContent = short ? L("Прибой", name) : name;
    element.querySelector("input")?.setAttribute("aria-label", L("Громкость — ", "Volume — ") + name);
  }
  for (const preset of presets) preset.button.querySelector("span").textContent = L(...preset.label);
  label("#navigation", L("Навигация", "Main"));
  label("#languages", L("Язык", "Language"));
  label("#menuToggle", L("Меню", "Menu"));
  label("#mixerShell", L("Попробуйте микшер Noon", "Try the Noon mixer"));
  label("#presetsRow", L("Готовые миксы", "Presets"));
  label("#previews", L("Послушать на сайте", "Listen here"));
  label("#masterLevel", L("Общая громкость", "Master volume"));
  label("#shuffleBtn", L("Случайный микс", "Shuffle"));
  label("#barPlay", L("Остановить звук", "Stop playback"));
  label(".explore", L("Перейти к звукам", "Explore the sounds"));
  label("#copyBrew", L("Скопировать команду", "Copy command"));
  $("#notice").textContent = "";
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

function paintRange(input, level) {
  input.value = Math.round(level * 100);
  input.style.setProperty("--value", input.value + "%");
}

function rememberedLevel(id) {
  return state.remembered[id] || .55;
}

function updateLight() {
  const levels = state.preview ? { [state.preview]: 1 } : state.levels;
  const colors = Object.keys(levels).sort((a, b) => levels[b] - levels[a]).map(id => SOUND_SPECS[id].tint);
  root.style.setProperty("--ambient", colors[0] ?? "#558bb6");
  root.style.setProperty("--afterglow", colors[1] ?? colors[0] ?? "#ce8043");
}

function updateUI() {
  for (const preset of presets) preset.button.setAttribute("aria-pressed", preset === state.preset);
  for (const [id, { row, button, slider }] of rows) {
    const on = Boolean(state.levels[id]);
    row.classList.toggle("active", on);
    row.classList.toggle("busy", loading.has(id));
    button.setAttribute("aria-pressed", on);
    paintRange(slider, state.levels[id] ?? state.remembered[id] ?? .55);
    const breathing = on && state.playing && engine.livingMix && !reducedMotion.matches;
    if (!breathing) slider.style.removeProperty("--breath");
    else if (!slider.classList.contains("breathing")) slider.style.setProperty("--breath", slider.value + "%");
    slider.classList.toggle("breathing", breathing);
  }
  for (const [id, button] of previews) {
    button.setAttribute("aria-pressed", id === state.preview);
    button.setAttribute("aria-busy", loading.has(id));
    setIcon(button, id === state.preview ? "pause" : "play");
  }
  const pause = L("Пауза", "Pause");
  const listen = L("Послушать", "Listen now");
  const playing = state.playing;
  const mixIcon = playing ? "pause" : "play";
  document.body.classList.toggle("playing", Boolean(playing || state.preview) && !engine.ducked);
  updateLight();
  updateBar();
  setIcon($("#playBtn"), mixIcon);
  label("#playBtn", playing ? pause : L("Воспроизвести", "Play"));
  setIcon($("#heroListenBtn"), mixIcon);
  $("#heroListenBtn span").textContent = playing ? pause : listen;
  const { preset } = state;
  $("#trackTitle").textContent = preset ? L(...(preset.title ?? preset.label)) : L("Ваш микс", "Your mix");
  let hint = playing ? L("Пробел для паузы", "Press space to pause") : L("Нажмите пробел", "Press space to play");
  if (touchLayout.matches) hint = playing ? L("Сейчас играет", "Now playing") : L("Нажмите, чтобы слушать", "Tap play to listen");
  if (playing && [...loading].some(id => state.levels[id])) hint = L("Загрузка…", "Loading…");
  if (engine.ducked) hint = L("Идёт звонок", "Quiet during a call");
  $("#trackHint").textContent = hint;
  $("#livingMixBtn").setAttribute("aria-checked", engine.livingMix);
  setIcon($("#muteBtn"), engine.volume ? "speaker" : "muted");
  label("#muteBtn", engine.volume ? L("Выключить звук", "Mute") : L("Включить звук", "Unmute"));
  paintRange($("#masterLevel"), engine.volume);
  setIcon($("#mixDemo"), mixIcon);
  $("#mixDemo span").textContent = playing ? pause : L("Послушать микс", "Listen to your mix");
  setIcon($("#featureCallBtn"), state.call ? "pause" : "play");
  $("#featureCallBtn span").textContent = state.call ? L("Завершить звонок", "End call") : L("Послушать, как стихает микс", "Simulate a call");
  setIcon($("#bowlDemoBtn"), state.chime ? "pause" : "play");
  $("#bowlDemoBtn span").textContent = state.chime ? L("Остановить звон", "Stop the chime") : L("Послушать чашу", "Hear the chime");
  refreshLake();
}

// A library preview plays alone, leaving the listener's mix and slider positions intact.
let callTimer;
function endCall() {
  clearTimeout(callTimer);
  state.call = false;
  if (engine.ducked) engine.setDucked(false);
}

function stopExtras() {
  endCall();
  clearTimeout(messageTimer);
  $("#notice").textContent = "";
  state.preview = null;
  state.chime = false;
  engine.stopChime();
}

function pause() {
  stopExtras();
  state.playing = false;
  if (engine.ctx) engine.setPlaying(false);
  updateUI();
}

function playbackError() {
  pause();
  notify(L("Не удалось включить звук. Попробуйте ещё раз.", "Couldn’t play the sound. Please try again."));
}

function playMix(levels = state.levels, preset = state.preset) {
  stopExtras();
  if (!Object.keys(levels).length) {
    preset = presets[0];
    levels = preset.levels;
  }
  state.preset = preset;
  state.levels = { ...levels };
  Object.assign(state.remembered, levels);
  state.playing = true;
  updateUI();
  return engine.applyLevels(levels).catch(playbackError);
}

function toggleMix() {
  if (state.playing) pause();
  else playMix();
}

function shuffle() {
  const options = recipes.filter(recipe => recipe !== state.lastShuffle);
  state.lastShuffle = options[Math.floor(Math.random() * options.length)];
  playMix(state.lastShuffle, null);
}

function changeLevel(id, value) {
  state.preset = null;
  if (value) {
    state.remembered[id] = state.levels[id] = value;
  } else {
    delete state.levels[id];
  }
  if (!Object.keys(state.levels).length) return pause();
  if (value && !state.playing) return playMix();
  if (state.playing) engine.setSoundLevel(id, value).catch(playbackError);
  updateUI();
}

function audition(id) {
  if (id === state.preview) return pause();
  stopExtras();
  state.playing = false;
  state.preview = id;
  updateUI();
  engine.applyLevels({ [id]: .58 }).catch(playbackError);
}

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
  }, starting ? 2000 : 0);
}

function playChime() {
  const wasRinging = state.chime;
  pause();
  if (wasRinging) return;
  state.chime = true;
  updateUI();
  engine.strikeBowlOnce(() => {
    state.chime = false;
    updateUI();
  }).catch(() => { if (state.chime) playbackError(); });
}

engine.onLoadingChange = (id, busy) => {
  if (busy) loading.add(id);
  else loading.delete(id);
  updateUI();
};
engine.onLoadError = playbackError;

// Only the glow follows the audio envelope. Dragging always changes the underlying level.
setInterval(() => {
  if (!state.playing || !engine.livingMix || document.hidden || reducedMotion.matches) return;
  const drift = engine.getDriftOffsets();
  for (const [id, level] of Object.entries(state.levels)) {
    const current = Math.min(1, level * (drift[id] ?? 1));
    rows.get(id).slider.style.setProperty("--breath", current * 100 + "%");
  }
}, 350);

let previousVolume = engine.volume;
$("#masterLevel").addEventListener("input", event => {
  engine.setVolume(event.target.valueAsNumber / 100);
  if (engine.volume) previousVolume = engine.volume;
  updateUI();
});
$("#muteBtn").addEventListener("click", () => {
  engine.setVolume(engine.volume ? 0 : previousVolume);
  updateUI();
});
$("#livingMixBtn").addEventListener("click", () => {
  engine.setLivingMix(!engine.livingMix);
  updateUI();
});
$("#heroListenBtn").addEventListener("click", toggleMix);
$("#playBtn").addEventListener("click", toggleMix);
$("#barPlay").addEventListener("click", pause);
$("#shuffleBtn").addEventListener("click", shuffle);
$("#mixDemo").addEventListener("click", () => {
  if (!state.playing) engine.setLivingMix(true);
  toggleMix();
});
$("#featureCallBtn").addEventListener("click", tryCall);
$("#bowlDemoBtn").addEventListener("click", playChime);

for (const button of document.querySelectorAll("[data-lang]")) {
  button.addEventListener("click", () => {
    root.lang = button.dataset.lang;
    remember("lang", root.lang);
    applyLanguage();
  });
}

$("#themeToggle").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  remember("theme", root.dataset.theme);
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

function updateBar() {
  $("#barPlay").hidden = true;
}
window.addEventListener("scroll", updateBar, { passive: true });
window.addEventListener("resize", updateBar);
touchLayout.addEventListener("change", updateUI);
reducedMotion.addEventListener("change", updateUI);

// Preserve native keyboard activation on controls reached by tabbing.
let pointerTarget;
document.addEventListener("pointerdown", event => { pointerTarget = event.target.closest("button, input, a"); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && header.classList.contains("open")) {
    showMenu(false);
    menuButton.focus();
  }
  if (event.key === "Tab") pointerTarget = null;
  if (event.code !== "Space" || event.altKey || event.ctrlKey || event.metaKey || event.target.isContentEditable) return;
  if (event.target.matches("button, input, textarea, select, a") && event.target !== pointerTarget) return;
  event.preventDefault();
  if (event.repeat) return;
  if (state.preview || state.chime) pause();
  else toggleMix();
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

// A small lake drawn with contour lines. Only animate it during visible playback.
function setupLake() {
  const canvas = $("#ripples");
  const ctx = canvas.getContext("2d");
  let visible = false;
  let frame;
  let last = 0;
  let volume = 1;

  function draw(time) {
    const animate = visible && !reducedMotion.matches && (state.playing || state.chime || state.preview);
    if (animate) frame = requestAnimationFrame(draw);
    if (animate && time - last < 42) return;
    last = time;
    const dark = root.dataset.theme === "dark";
    const motion = animate ? time / 1800 : 0;
    volume += ((engine.ducked ? .07 : 1) - volume) * .1;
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
        const progress = (motion * .52 + i / 3) % 1;
        ctx.beginPath();
        ctx.arc(x, y, 83 + progress * 75, 0, 2 * Math.PI);
        ctx.strokeStyle = `rgba(216,157,92,${.6 * (1 - progress)})`;
        ctx.stroke();
      }
    }

    const shimmer = ctx.createLinearGradient(0, 0, 600, 0);
    const ice = dark ? "#93c3d6" : "#345e62";
    shimmer.addColorStop(0, ice + "00");
    shimmer.addColorStop(.28, ice + "ae");
    shimmer.addColorStop(.5, dark ? "#ffd5a1" : "#b6763b");
    shimmer.addColorStop(.72, ice + "ae");
    shimmer.addColorStop(1, ice + "00");
    const base = getComputedStyle(root).getPropertyValue("--base");
    ctx.lineWidth = 1.15;
    for (let i = 0; i < 32; i++) {
      const t = i / 31;
      ctx.beginPath();
      for (let px = 0; px <= 600; px += 2) {
        const u = px / 600;
        const wave = 48 * Math.sin(8.7 * u - 3.9 * t + .5 * Math.sin(motion)) +
          31 * Math.cos(15 * u + 2.8 * t + .6 * Math.cos(motion * .75));
        const py = 194 + t * 155 + wave * Math.sin(Math.PI * u) * (1 - t * .6) * volume;
        ctx.lineTo(px, py);
      }
      ctx.lineTo(600, 405);
      ctx.lineTo(0, 405);
      ctx.fillStyle = base;
      ctx.fill();
      ctx.strokeStyle = shimmer;
      ctx.globalAlpha = .95 * (1 - t * t);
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
Object.assign(state.remembered, state.levels);
applyLanguage();

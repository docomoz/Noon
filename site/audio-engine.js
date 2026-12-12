/**
 * Noon Web Granular Audio Engine
 * Mirrors AudioEngine.swift & Texture.swift in the browser using Web Audio API:
 * - All 21 sounds: multi-layer granular textures, exact seamless loop for clock,
 *   real-time synthesized white noise and resting heartbeat with HRV,
 *   and randomized singing bowl events.
 * - Per-buffer loudness normalization (RMS-matched with soft clipping).
 * - Living Mix slow breathing drift, smooth call-ducking fade, and Pomodoro break fade.
 */

export const SOUND_ORDER = [
  // Rain & water
  "rain", "storm", "waves", "river", "underwater",
  // Nature
  "campfire", "wind", "birds", "crickets", "whale",
  // City & road
  "city", "cafe", "train", "library",
  // Rhythm & noise
  "keyboard", "clock", "heartbeat", "cat", "vinyl", "bowl", "white",
];

export const SOUND_SPECS = {
  // Water
  rain: {
    category: "water", file: "audio/rain.mp3", tint: "#4F8EF7", defaultVolume: 0.6, boost: 1.0, drift: 0.16,
    layers: [{ len: [5.5, 9.5], fade: 2.2, rate: [0.985, 1.015], pan: 0.18 }],
  },
  storm: {
    category: "water", file: "audio/storm.mp3", tint: "#7C6CF2", defaultVolume: 0.6, boost: 1.0, drift: 0.16,
    layers: [
      { len: [5.5, 10.5], fade: 2.6, rate: [0.95, 1.05], pan: 0.22 },
      { len: [4.5, 8.5], fade: 2.2, rate: [0.78, 0.9], gainDB: -8, pan: 0.55, gap: [5.0, 16.0] },
    ],
  },
  waves: {
    category: "water", file: "audio/waves.mp3", tint: "#14A9D6", defaultVolume: 0.6, boost: 1.0, drift: 0.14,
    layers: [{ len: [6.0, 10.0], fade: 2.5, rate: [0.97, 1.03], pan: 0.25 }],
  },
  river: {
    category: "water", file: "audio/river.mp3", tint: "#1FBFB0", defaultVolume: 0.6, boost: 1.0, drift: 0.11,
    layers: [{ len: [6.0, 11.0], fade: 2.4, rate: [0.985, 1.015], pan: 0.18 }],
  },
  underwater: {
    category: "water", file: "audio/underwater.mp3", tint: "#2F7FD0", defaultVolume: 0.6, boost: 1.0, drift: 0.14,
    layers: [{ len: [6.5, 12.0], fade: 2.6, rate: [0.97, 1.03], pan: 0.2 }],
  },

  // Nature
  campfire: {
    category: "nature", file: "audio/campfire.mp3", tint: "#FF7438", defaultVolume: 0.6, boost: 1.45, drift: 0.15,
    layers: [{ len: [5.0, 8.5], fade: 2.0, rate: [0.97, 1.03], pan: 0.2 }],
  },
  wind: {
    category: "nature", file: "audio/wind.mp3", tint: "#7FA7C4", defaultVolume: 0.6, boost: 1.0, drift: 0.2,
    layers: [{ len: [5.5, 9.5], fade: 2.6, rate: [0.95, 1.05], pan: 0.3 }],
  },
  birds: {
    category: "nature", file: "audio/birds.mp3", tint: "#8DC63F", defaultVolume: 0.55, boost: 1.0, drift: 0.16,
    layers: [
      { len: [5.5, 10.0], fade: 2.2, rate: [0.97, 1.03], pan: 0.25 },
      { len: [3.0, 6.5], fade: 1.4, rate: [1.0, 1.08], gainDB: -6, pan: 0.68, gap: [3.0, 11.0] },
    ],
  },
  crickets: {
    category: "nature", file: "audio/crickets.mp3", tint: "#6875DB", defaultVolume: 0.55, boost: 0.95, drift: 0.15,
    layers: [{ len: [5.5, 9.5], fade: 2.2, rate: [0.98, 1.02], pan: 0.28 }],
  },
  whale: {
    category: "nature", file: "audio/whale.mp3", tint: "#2A72C8", defaultVolume: 0.6, boost: 1.0, drift: 0.14,
    layers: [
      { len: [6.0, 11.0], fade: 2.4, rate: [0.93, 1.06], pan: 0.35 },
      { len: [4.0, 8.5], fade: 2.0, rate: [0.78, 0.9], gainDB: -7, pan: 0.78, gap: [2.0, 9.0] },
      { file: "audio/underwater.mp3", len: [7.0, 12.0], fade: 2.8, rate: [0.97, 1.03], gainDB: -9, pan: 0.15 },
    ],
  },

  // City & road
  city: {
    category: "city", file: "audio/city.mp3", tint: "#F0A030", defaultVolume: 0.55, boost: 1.0, drift: 0.16,
    layers: [{ len: [6.0, 11.0], fade: 2.4, rate: [0.985, 1.015], pan: 0.22 }],
  },
  cafe: {
    category: "city", file: "audio/cafe.mp3", tint: "#C27C48", defaultVolume: 0.55, boost: 1.05, drift: 0.16,
    layers: [{ len: [5.0, 7.0], fade: 2.0, rate: [0.99, 1.01], pan: 0.22 }],
  },
  train: {
    category: "city", file: "audio/train.mp3", tint: "#D9663F", defaultVolume: 0.6, boost: 1.0, drift: 0.11,
    layers: [{ len: [5.5, 10.0], fade: 2.0, rate: [0.985, 1.015], pan: 0.14 }],
  },
  library: {
    category: "city", file: "audio/library.mp3", tint: "#A6774E", defaultVolume: 0.55, boost: 1.0, drift: 0.11,
    layers: [{ len: [6.0, 11.0], fade: 2.4, rate: [0.985, 1.015], pan: 0.2 }],
  },

  // Rhythm & noise
  keyboard: {
    category: "rhythm", file: "audio/keyboard.mp3", tint: "#8A8AA3", defaultVolume: 0.45, boost: 1.0, drift: 0.16,
    layers: [{ len: [1.1, 3.0], fade: 0.14, rate: [0.97, 1.03], pan: 0.22, gainJitterDB: 2 }],
  },
  clock: {
    category: "rhythm", file: "audio/clock.mp3", tint: "#B89B62", defaultVolume: 0.4, boost: 1.0, drift: 0,
    loop: { start: 0.45, length: 15.005, crossfade: 0.03 },
  },
  heartbeat: {
    category: "rhythm", synth: "heartbeat", tint: "#EF4B6C", defaultVolume: 0.5, boost: 1.0, drift: 0,
  },
  cat: {
    category: "rhythm", file: "audio/cat.mp3", tint: "#E0915A", defaultVolume: 0.45, boost: 1.0, drift: 0.08,
    layers: [{ len: [6.0, 11.0], fade: 1.6, rate: [0.86, 0.92], pan: 0.14 }],
  },
  vinyl: {
    category: "rhythm", file: "audio/vinyl.mp3", tint: "#B0656E", defaultVolume: 0.45, boost: 0.85, drift: 0.08,
    layers: [{ len: [4.0, 7.5], fade: 1.5, rate: [0.99, 1.01], pan: 0.12 }],
  },
  bowl: {
    category: "rhythm", file: "audio/bowl.mp3", tint: "#D4A040", defaultVolume: 0.45, boost: 0.9, drift: 0.08,
    event: [11.0, 20.0], rate: [0.94, 1.06], pan: 0.5,
  },
  white: {
    category: "rhythm", synth: "white", tint: "#8F9AB3", defaultVolume: 0.35, boost: 0.42, drift: 0.06,
  },
};

function rand(min, max) {
  return min + Math.random() * (max - min);
}

function dbToLinear(db) {
  return Math.pow(10, db / 20);
}

function softClip(x) {
  const knee = 0.8;
  const a = Math.abs(x);
  if (a <= knee) return x;
  const y = knee + 0.18 * Math.tanh((a - knee) / 0.18);
  return x < 0 ? -y : y;
}

/** Match RMS loudness across recordings so every slider sits at a comparable perceived level. */
function normalizeBuffer(buffer, targetRMS = 0.13) {
  const chCount = buffer.numberOfChannels;
  const len = buffer.length;
  if (!len) return buffer;
  let sumSq = 0;
  let peak = 0;
  const step = Math.max(1, Math.floor(len / 48000));
  let samples = 0;
  for (let c = 0; c < chCount; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < len; i += step) {
      const v = data[i];
      sumSq += v * v;
      const av = Math.abs(v);
      if (av > peak) peak = av;
      samples++;
    }
  }
  const rms = Math.sqrt(sumSq / Math.max(1, samples));
  if (rms < 1e-5) return buffer;
  const gain = Math.min(targetRMS / rms, 0.88 / Math.max(peak, 1e-5), 6.0);
  if (Math.abs(gain - 1) < 0.05) return buffer;
  for (let c = 0; c < chCount; c++) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < len; i++) {
      data[i] = softClip(data[i] * gain);
    }
  }
  return buffer;
}

/** Build a seamless equal-power crossfaded loop buffer (used for the clock). */
function buildSeamlessLoop(ctx, srcBuffer, region) {
  const sr = srcBuffer.sampleRate;
  const chCount = srcBuffer.numberOfChannels;
  const start = Math.min(Math.floor(region.start * sr), Math.max(0, srcBuffer.length - 1));
  const fadeFrames = Math.max(16, Math.floor((region.crossfade ?? 0.03) * sr));
  const wanted = Math.min(Math.floor((region.length + (region.crossfade ?? 0.03)) * sr), srcBuffer.length - start);
  const outLen = Math.max(sr, wanted - fadeFrames);
  const out = ctx.createBuffer(chCount, outLen, sr);
  for (let c = 0; c < chCount; c++) {
    const src = srcBuffer.getChannelData(c);
    const dst = out.getChannelData(c);
    for (let i = 0; i < outLen; i++) dst[i] = src[start + i];
    for (let i = 0; i < fadeFrames && outLen + i < wanted; i++) {
      const t = (i / fadeFrames) * Math.PI * 0.5;
      dst[i] = src[start + i] * Math.sin(t) + src[start + outLen + i] * Math.cos(t);
    }
  }
  return out;
}

/** Synthesize a single resting lub-dub heartbeat waveform (mirrors HeartbeatGenerator in Texture.swift). */
function buildHeartbeatBuffer(ctx) {
  const sr = ctx.sampleRate;
  const len = Math.floor(0.8 * sr);
  const buf = ctx.createBuffer(2, len, sr);
  const mono = new Float32Array(len);

  function thump(onset, f0, f1, decay, amp) {
    let phase = 0;
    const first = Math.floor(onset * sr);
    for (let i = first; i < len; i++) {
      const t = (i - first) / sr;
      if (t > decay * 8) break;
      const f = f1 + (f0 - f1) * Math.exp(-t / 0.03);
      phase += (2 * Math.PI * f) / sr;
      const env = (1 - Math.exp(-t / 0.004)) * Math.exp(-t / decay);
      const tone = Math.sin(phase) + 0.45 * Math.sin(2 * phase) + 0.18 * Math.sin(3 * phase);
      mono[i] += amp * env * tone;
    }
  }

  thump(0.02, 110, 58, 0.055, 1.0);   // lub
  thump(0.31, 130, 70, 0.040, 0.65);  // dub

  let peak = 0;
  for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(mono[i]));
  const scale = 0.72 / Math.max(peak, 1e-5);
  const left = buf.getChannelData(0);
  const right = buf.getChannelData(1);
  for (let i = 0; i < len; i++) {
    const v = mono[i] * scale;
    left[i] = v;
    right[i] = v;
  }
  return buf;
}

/** Smooth equal-power fade-in / hold / fade-out envelope curve for a grain. */
function makeEnvelopeCurve(steps, fadeInFrac, fadeOutFrac) {
  const curve = new Float32Array(steps);
  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1);
    let amp = 1;
    if (t < fadeInFrac && fadeInFrac > 0) {
      amp = Math.sin((t / fadeInFrac) * Math.PI * 0.5);
    } else if (t > 1 - fadeOutFrac && fadeOutFrac > 0) {
      amp = Math.sin(((1 - t) / fadeOutFrac) * Math.PI * 0.5);
    }
    curve[i] = amp;
  }
  return curve;
}

class GranularChannel {
  constructor(engine, id, spec) {
    this.engine = engine;
    this.id = id;
    this.spec = spec;
    this.level = 0;
    this.buffer = null;
    this.loopBuffer = null;
    this.running = false;
    this.timers = new Set();
    this.activeSources = new Set();
    this.recentOffsets = new Map();
    this.bpm = 58;
    this.phaseA = Math.random() * Math.PI * 2;
    this.phaseB = Math.random() * Math.PI * 2;
    this.freqA = 0.08 + Math.random() * 0.05;
    this.freqB = 0.13 + Math.random() * 0.07;
    this.driftFactor = 1;

    this.gainNode = engine.ctx.createGain();
    this.gainNode.gain.value = 0;
    this.gainNode.connect(engine.mixBus);
  }

  async ensureLoaded() {
    if (this.spec.synth === "white") {
      if (!this.buffer) this.buffer = this.buildWhiteNoiseBuffer();
      return this.buffer;
    }
    if (this.spec.synth === "heartbeat") {
      if (!this.buffer) this.buffer = buildHeartbeatBuffer(this.engine.ctx);
      return this.buffer;
    }

    const files = new Set();
    if (this.spec.file) files.add(this.spec.file);
    for (const layer of this.spec.layers || []) {
      if (layer.file) files.add(layer.file);
    }

    const needLoading = [...files].some((file) => !this.engine.bufferCache.has(file));
    if (needLoading) this.engine.onLoadingChange?.(this.id, true);
    try {
      await Promise.all([...files].map((file) => this.engine.loadFileBuffer(file)));
      this.buffer = this.spec.file ? this.engine.bufferCache.get(this.spec.file) : null;
      if (this.spec.loop && this.buffer && !this.loopBuffer) {
        this.loopBuffer = buildSeamlessLoop(this.engine.ctx, this.buffer, this.spec.loop);
      }
      return this.buffer;
    } finally {
      if (needLoading) this.engine.onLoadingChange?.(this.id, false);
    }
  }

  buildWhiteNoiseBuffer() {
    const ctx = this.engine.ctx;
    const len = ctx.sampleRate * 6;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.18) * 0.55;
      }
    }
    return buf;
  }

  setLevel(value) {
    this.level = Math.max(0, Math.min(1, value));
    this.applyGain();
  }

  applyGain(timeConstant = 0.08) {
    const ctx = this.engine.ctx;
    const shaped = Math.pow(this.level, 1.55) * (this.spec.boost || 1);
    const drift = this.engine.livingMix ? this.driftFactor : 1;
    const target = this.engine.playing && this.level > 0.001 ? shaped * drift : 0;
    this.gainNode.gain.setTargetAtTime(target, ctx.currentTime, timeConstant);
  }

  updateDrift(elapsedSec) {
    if (!this.engine.livingMix || !this.spec.drift) {
      this.driftFactor = 1;
    } else {
      const wave =
        Math.sin(elapsedSec * this.freqA + this.phaseA) * 0.65 +
        Math.sin(elapsedSec * this.freqB + this.phaseB) * 0.35;
      this.driftFactor = 1 + wave * this.spec.drift;
    }
    if (this.running && this.level > 0.001) {
      this.applyGain(0.25);
    }
  }

  scheduleTimer(fn, ms) {
    const id = setTimeout(() => {
      this.timers.delete(id);
      fn();
    }, ms);
    this.timers.add(id);
    return id;
  }

  async start() {
    if (this.running) return;
    this.running = true;
    const request = this.startRequest = Symbol();
    try {
      await this.ensureLoaded();
    } catch {
      if (!this.running || this.startRequest !== request) return;
      this.running = false;
      this.engine.onLoadError?.(this.id);
      return;
    }
    if (!this.running || this.startRequest !== request) return;

    if (this.spec.synth === "white") {
      this.startWhiteSynth();
    } else if (this.spec.synth === "heartbeat") {
      this.scheduleHeartbeat(true);
    } else if (this.spec.loop) {
      this.startLoop();
    } else if (this.spec.event) {
      this.scheduleEvent(true);
    } else {
      const layers = this.spec.layers || [{ len: [5.5, 9.5], fade: 2.2, rate: [0.985, 1.015], pan: 0.2 }];
      layers.forEach((layer, idx) => {
        if (layer.gap) {
          this.scheduleTimer(() => this.scheduleGrainLayer(layer, idx, false), rand(layer.gap[0] * 0.4, layer.gap[1] * 0.7) * 1000);
        } else {
          this.scheduleGrainLayer(layer, idx, true);
        }
      });
    }
    this.applyGain(0.18);
  }

  startWhiteSynth() {
    const ctx = this.engine.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 3200;
    filter.Q.value = 0.5;
    src.connect(filter);
    filter.connect(this.gainNode);
    src.start();
    this.activeSources.add(src);
    src.onended = () => {
      this.activeSources.delete(src);
      src.disconnect();
      filter.disconnect();
    };
  }

  startLoop() {
    const ctx = this.engine.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.loopBuffer || this.buffer;
    src.loop = true;
    src.connect(this.gainNode);
    src.start();
    this.activeSources.add(src);
    src.onended = () => {
      this.activeSources.delete(src);
      src.disconnect();
    };
  }

  scheduleHeartbeat(immediate = false) {
    if (!this.running || !this.buffer) return;
    const beat = () => {
      if (!this.running || !this.buffer) return;
      const ctx = this.engine.ctx;
      const src = ctx.createBufferSource();
      src.buffer = this.buffer;
      const g = ctx.createGain();
      g.gain.value = rand(0.82, 1.0);
      src.connect(g);
      g.connect(this.gainNode);
      src.start();
      this.activeSources.add(src);
      src.onended = () => {
        this.activeSources.delete(src);
        src.disconnect();
        g.disconnect();
      };
      // Natural resting HRV: drift slowly around 58 bpm (54..64)
      this.bpm += rand(-0.8, 0.8) + (58 - this.bpm) * 0.05;
      this.bpm = Math.min(Math.max(this.bpm, 54), 64);
      const intervalMs = (60 / this.bpm) * rand(0.975, 1.025) * 1000;
      this.scheduleTimer(beat, intervalMs);
    };
    this.scheduleTimer(beat, immediate ? 80 : 350);
  }

  pickOffset(layerIdx, bufDur, grainDur) {
    const maxStart = Math.max(0.05, bufDur - grainDur - 0.25);
    const history = this.recentOffsets.get(layerIdx) || [];
    let best = rand(0, maxStart);
    for (let attempt = 0; attempt < 6; attempt++) {
      const candidate = rand(0, maxStart);
      const tooClose = history.some((o) => Math.abs(o - candidate) < Math.min(2.8, maxStart * 0.3));
      if (!tooClose) {
        best = candidate;
        break;
      }
    }
    history.push(best);
    if (history.length > 3) history.shift();
    this.recentOffsets.set(layerIdx, history);
    return best;
  }

  scheduleGrainLayer(layer, layerIdx, immediate = false) {
    const buf = layer.file ? this.engine.bufferCache.get(layer.file) : this.buffer;
    if (!this.running || !buf) return;
    const ctx = this.engine.ctx;
    const [minLen, maxLen] = layer.len || [5.5, 9.5];
    const [minRate, maxRate] = layer.rate || [0.985, 1.015];
    const rate = rand(minRate, maxRate);
    const usable = Math.max(1.2, buf.duration - 0.4);
    const grainDur = Math.min(rand(minLen, maxLen), usable * 0.72 / Math.max(rate, 0.7));
    const fade = Math.min(layer.fade ?? 2.2, grainDur * 0.42);
    const offset = this.pickOffset(layerIdx, buf.duration, grainDur * rate);

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = rate;

    const env = ctx.createGain();
    const startAt = ctx.currentTime + (immediate ? 0.02 : 0.05);
    const fadeIn = immediate ? Math.min(0.45, fade) : fade;
    const layerGain = dbToLinear((layer.gainDB || 0) + (layer.gainJitterDB ? rand(-layer.gainJitterDB, layer.gainJitterDB) : 0));
    const curve = makeEnvelopeCurve(64, fadeIn / grainDur, fade / grainDur);
    if (layerGain !== 1) {
      for (let i = 0; i < curve.length; i++) curve[i] *= layerGain;
    }
    env.gain.setValueCurveAtTime(curve, startAt, grainDur);

    const panner = ctx.createStereoPanner();
    const panAmt = layer.pan ?? 0.2;
    panner.pan.value = rand(-panAmt, panAmt);

    src.connect(env);
    env.connect(panner);
    panner.connect(this.gainNode);

    src.start(startAt, offset, Math.min(grainDur * rate, buf.duration - offset));
    src.stop(startAt + grainDur + 0.08);
    this.activeSources.add(src);
    src.onended = () => {
      this.activeSources.delete(src);
      src.disconnect();
      env.disconnect();
      panner.disconnect();
    };

    const nextInSec = layer.gap
      ? grainDur + rand(layer.gap[0], layer.gap[1])
      : Math.max(0.4, grainDur - fade);
    this.scheduleTimer(() => this.scheduleGrainLayer(layer, layerIdx, false), nextInSec * 1000);
  }

  scheduleEvent(immediate = false) {
    if (!this.running || !this.buffer) return;
    const fire = () => {
      if (!this.running || !this.buffer) return;
      this.triggerOneShot(1.0);
      const [minGap, maxGap] = this.spec.event;
      this.scheduleTimer(fire, rand(minGap, maxGap) * 1000);
    };
    if (immediate) {
      fire();
    } else {
      const [minGap, maxGap] = this.spec.event;
      this.scheduleTimer(fire, rand(minGap * 0.4, maxGap * 0.7) * 1000);
    }
  }

  async triggerOneShot(volumeScale = 1.0) {
    await this.ensureLoaded();
    if (!this.buffer) return;
    const ctx = this.engine.ctx;
    const rate = rand(this.spec.rate ? this.spec.rate[0] : 0.96, this.spec.rate ? this.spec.rate[1] : 1.04);
    const src = ctx.createBufferSource();
    src.buffer = this.buffer;
    src.playbackRate.value = rate;

    const g = ctx.createGain();
    g.gain.value = volumeScale;

    const panner = ctx.createStereoPanner();
    panner.pan.value = rand(-(this.spec.pan || 0.35), this.spec.pan || 0.35);

    src.connect(g);
    g.connect(panner);
    panner.connect(this.gainNode);
    src.start();
    this.activeSources.add(src);
    src.onended = () => {
      this.activeSources.delete(src);
      src.disconnect();
      g.disconnect();
      panner.disconnect();
    };
  }

  stop() {
    this.running = false;
    for (const id of this.timers) clearTimeout(id);
    this.timers.clear();
    const ctx = this.engine.ctx;
    if (ctx) this.gainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
    const toStop = Array.from(this.activeSources);
    setTimeout(() => {
      for (const s of toStop) {
        try { s.stop(); } catch {}
      }
    }, 320);
  }
}

export class NoonAudioEngine {
  constructor() {
    this.ctx = null;
    this.mixBus = null;
    this.breakGain = null;
    this.duckGain = null;
    this.masterBus = null;
    this.limiter = null;
    this.channels = new Map();
    this.bufferCache = new Map();
    this.loadingPromises = new Map();
    this.playing = false;
    this.ducked = false;
    this.onBreak = false;
    this.livingMix = true;
    this.startTime = performance.now();
    this.driftInterval = null;
    this.onLoadingChange = null;
    this.onLoadError = null;
    this.volume = 0.85;
    this.chime = null;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    // Signal flow:
    // channels -> mixBus -> breakGain -> duckGain -> masterBus -> limiter -> destination
    // chimes   ------------------------------------> masterBus -> limiter -> destination
    this.mixBus = this.ctx.createGain();
    this.mixBus.gain.value = 1.0;

    this.breakGain = this.ctx.createGain();
    this.breakGain.gain.value = this.onBreak ? 0.0 : 1.0;

    this.duckGain = this.ctx.createGain();
    this.duckGain.gain.value = this.ducked ? 0.04 : 1.0;

    this.masterBus = this.ctx.createGain();
    this.masterBus.gain.value = this.volume;

    this.limiter = this.ctx.createDynamicsCompressor();
    this.limiter.threshold.value = -6;
    this.limiter.knee.value = 12;
    this.limiter.ratio.value = 6;
    this.limiter.attack.value = 0.01;
    this.limiter.release.value = 0.25;

    this.mixBus.connect(this.breakGain);
    this.breakGain.connect(this.duckGain);
    this.duckGain.connect(this.masterBus);
    this.masterBus.connect(this.limiter);
    this.limiter.connect(this.ctx.destination);

    for (const [id, spec] of Object.entries(SOUND_SPECS)) {
      this.channels.set(id, new GranularChannel(this, id, spec));
    }

    this.driftInterval = setInterval(() => {
      const elapsed = (performance.now() - this.startTime) / 1000;
      for (const ch of this.channels.values()) ch.updateDrift(elapsed);
    }, 350);
  }

  async loadFileBuffer(file) {
    if (this.bufferCache.has(file)) return this.bufferCache.get(file);
    if (this.loadingPromises.has(file)) return this.loadingPromises.get(file);
    const promise = fetch(file)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((arr) => this.ctx.decodeAudioData(arr))
      .then((buf) => {
        const normalized = normalizeBuffer(buf, 0.13);
        this.bufferCache.set(file, normalized);
        this.loadingPromises.delete(file);
        return normalized;
      })
      .catch((err) => {
        this.loadingPromises.delete(file);
        throw err;
      });
    this.loadingPromises.set(file, promise);
    return promise;
  }

  async setPlaying(shouldPlay) {
    this.init();
    this.playing = shouldPlay;
    if (this.ctx.state === "suspended") await this.ctx.resume();
    if (this.playing !== shouldPlay) return;
    if (shouldPlay) {
      const starts = [];
      for (const ch of this.channels.values()) {
        if (ch.level > 0.001) starts.push(ch.start());
      }
      await Promise.allSettled(starts);
    } else {
      for (const ch of this.channels.values()) ch.stop();
    }
  }

  async setSoundLevel(id, level) {
    this.init();
    const ch = this.channels.get(id);
    if (!ch) return;
    ch.setLevel(level);
    if (this.playing) {
      if (level > 0.001 && !ch.running) {
        await ch.start();
      } else if (level <= 0.001 && ch.running) {
        ch.stop();
      }
    }
  }

  async applyLevels(levels, autoplay = true) {
    this.init();
    for (const [id, ch] of this.channels.entries()) {
      const val = levels[id] ?? 0;
      ch.setLevel(val);
      if (val <= 0.001 && ch.running) ch.stop();
    }
    if (autoplay) {
      await this.setPlaying(true);
    }
  }

  setLivingMix(enabled) {
    this.livingMix = enabled;
    if (!this.ctx) return;
    const elapsed = (performance.now() - this.startTime) / 1000;
    for (const ch of this.channels.values()) ch.updateDrift(elapsed);
  }

  setVolume(value) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.ctx) this.masterBus.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.04);
  }

  setDucked(ducked) {
    this.ducked = ducked;
    if (!this.ctx || !this.duckGain) return;
    const now = this.ctx.currentTime;
    this.duckGain.gain.cancelScheduledValues(now);
    this.duckGain.gain.setTargetAtTime(ducked ? 0.04 : 1.0, now, ducked ? 0.35 : 0.45);
  }

  setBreakSilence(inBreak, immediate = false) {
    this.onBreak = inBreak;
    if (!this.ctx || !this.breakGain) return;
    const now = this.ctx.currentTime;
    this.breakGain.gain.cancelScheduledValues(now);
    if (immediate) {
      this.breakGain.gain.setValueAtTime(inBreak ? 0.0 : 1.0, now);
    } else {
      // Smooth glide out into break silence (~3.5s) and gentle return into focus (~2s)
      this.breakGain.gain.setTargetAtTime(inBreak ? 0.0 : 1.0, now, inBreak ? 1.2 : 0.7);
    }
  }

  stopChime() {
    this.chimeRequest = null;
    if (!this.chime) return;
    const { src, gain } = this.chime;
    this.chime = null;
    gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
    try { src.stop(this.ctx.currentTime + 0.2); } catch {}
  }

  async strikeBowlOnce(onEnded, pitch = null) {
    this.stopChime();
    const request = this.chimeRequest = Symbol();
    this.init();
    if (this.ctx.state === "suspended") await this.ctx.resume();
    const ch = this.channels.get("bowl");
    if (!ch) return;
    await ch.ensureLoaded();
    if (this.chimeRequest !== request) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = ch.buffer;
    src.playbackRate.value = pitch ?? rand(0.95, 1.04);
    const g = ctx.createGain();
    g.gain.value = 0.52;
    src.connect(g);
    g.connect(this.masterBus);
    this.chime = { src, gain: g.gain };
    src.onended = () => {
      src.disconnect();
      g.disconnect();
      if (this.chime?.src !== src) return;
      this.chime = null;
      onEnded?.();
    };
    src.start();
  }

  getDriftOffsets() {
    const out = {};
    for (const [id, ch] of this.channels.entries()) {
      out[id] = this.livingMix && this.playing && ch.level > 0.001 ? ch.driftFactor : 1;
    }
    return out;
  }
}

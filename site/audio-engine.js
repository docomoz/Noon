/**
 * Noon Web Granular Audio Engine
 * Mirrors Texture.swift in the browser using Web Audio API:
 * overlapping grains of random length, start offset, subtle pitch shift and stereo pan,
 * plus Living Mix slow breathing drift and smooth call-ducking fade.
 */

export const SOUND_SPECS = {
  rain:     { file: "audio/rain.mp3",     len: [5.5, 9.5], fade: 2.2, rate: [0.985, 1.015], pan: 0.18, drift: 0.16, boost: 1.0,  tint: "#4F8EF7" },
  cafe:     { file: "audio/cafe.mp3",     len: [5.5, 9.5], fade: 2.2, rate: [0.99,  1.01],  pan: 0.22, drift: 0.16, boost: 1.05, tint: "#C27C48" },
  campfire: { file: "audio/campfire.mp3", len: [5.0, 8.5], fade: 2.0, rate: [0.97,  1.03],  pan: 0.2,  drift: 0.15, boost: 1.35, tint: "#FF7438" },
  waves:    { file: "audio/waves.mp3",    len: [6.0, 10.0],fade: 2.5, rate: [0.97,  1.03],  pan: 0.25, drift: 0.14, boost: 1.0,  tint: "#14A9D6" },
  wind:     { file: "audio/wind.mp3",     len: [5.5, 9.5], fade: 2.6, rate: [0.95,  1.05],  pan: 0.3,  drift: 0.2,  boost: 1.0,  tint: "#7FA7C4" },
  crickets: { file: "audio/crickets.mp3", len: [5.5, 9.5], fade: 2.2, rate: [0.98,  1.02],  pan: 0.28, drift: 0.15, boost: 0.95, tint: "#6875DB" },
  vinyl:    { file: "audio/vinyl.mp3",    len: [4.0, 7.5], fade: 1.5, rate: [0.99,  1.01],  pan: 0.12, drift: 0.08, boost: 0.85, tint: "#B0656E" },
  bowl:     { file: "audio/bowl.mp3",     event: [9.0, 15.0], rate: [0.94, 1.06], pan: 0.5, drift: 0.08, boost: 0.85, tint: "#D4A040" },
  white:    { synth: "white", drift: 0.06, boost: 0.32, tint: "#8F9AB3" },
};

function rand(min, max) {
  return min + Math.random() * (max - min);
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
    this.loading = null;
    this.running = false;
    this.timer = null;
    this.activeSources = new Set();
    this.recentOffsets = [];
    this.phaseA = Math.random() * Math.PI * 2;
    this.phaseB = Math.random() * Math.PI * 2;
    this.freqA = 0.08 + Math.random() * 0.05;
    this.freqB = 0.13 + Math.random() * 0.07;
    this.driftFactor = 1;

    this.gainNode = engine.ctx.createGain();
    this.gainNode.gain.value = 0;
    this.gainNode.connect(engine.masterBus);
  }

  async ensureLoaded() {
    if (this.spec.synth === "white") {
      if (!this.buffer) this.buffer = this.buildWhiteNoiseBuffer();
      return this.buffer;
    }
    if (this.buffer) return this.buffer;
    if (this.loading) return this.loading;
    this.engine.onLoadingChange?.(this.id, true);
    this.loading = fetch(this.spec.file)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((arr) => this.engine.ctx.decodeAudioData(arr))
      .then((buf) => {
        this.buffer = buf;
        this.engine.onLoadingChange?.(this.id, false);
        return buf;
      })
      .catch((err) => {
        this.loading = null;
        this.engine.onLoadingChange?.(this.id, false);
        throw err;
      });
    return this.loading;
  }

  buildWhiteNoiseBuffer() {
    const ctx = this.engine.ctx;
    const len = ctx.sampleRate * 6;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    // Soft pink-tinted white noise (more comfortable for long focus sessions)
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
    // Perceptual volume curve (quadratic feels natural like Noon's sliders)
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

  async start() {
    if (this.running) return;
    this.running = true;
    // A second play can arrive while an earlier request is still decoding.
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
    } else if (this.spec.event) {
      this.scheduleEvent(true);
    } else {
      this.scheduleGrain(true);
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
    src.onended = () => this.activeSources.delete(src);
  }

  pickOffset(grainDur) {
    const dur = this.buffer.duration;
    const maxStart = Math.max(0.05, dur - grainDur - 0.25);
    let best = rand(0, maxStart);
    for (let attempt = 0; attempt < 6; attempt++) {
      const candidate = rand(0, maxStart);
      const tooClose = this.recentOffsets.some((o) => Math.abs(o - candidate) < Math.min(2.8, maxStart * 0.3));
      if (!tooClose) {
        best = candidate;
        break;
      }
    }
    this.recentOffsets.push(best);
    if (this.recentOffsets.length > 3) this.recentOffsets.shift();
    return best;
  }

  scheduleGrain(immediate = false) {
    if (!this.running || !this.buffer) return;
    const ctx = this.engine.ctx;
    const [minLen, maxLen] = this.spec.len;
    const rate = rand(this.spec.rate[0], this.spec.rate[1]);
    const usable = Math.max(2.5, this.buffer.duration - 0.5);
    const grainDur = Math.min(rand(minLen, maxLen), usable * 0.72);
    const fade = Math.min(this.spec.fade, grainDur * 0.42);
    const offset = this.pickOffset(grainDur * rate);

    const src = ctx.createBufferSource();
    src.buffer = this.buffer;
    src.playbackRate.value = rate;

    const env = ctx.createGain();
    const startAt = ctx.currentTime + (immediate ? 0.02 : 0.05);
    const fadeIn = immediate ? Math.min(0.45, fade) : fade;
    const curve = makeEnvelopeCurve(64, fadeIn / grainDur, fade / grainDur);
    env.gain.setValueCurveAtTime(curve, startAt, grainDur);

    const panner = ctx.createStereoPanner();
    const panVal = rand(-this.spec.pan, this.spec.pan);
    panner.pan.value = panVal;

    src.connect(env);
    env.connect(panner);
    panner.connect(this.gainNode);

    src.start(startAt, offset, grainDur * rate);
    src.stop(startAt + grainDur + 0.08);
    this.activeSources.add(src);
    src.onended = () => {
      this.activeSources.delete(src);
      src.disconnect();
      env.disconnect();
      panner.disconnect();
    };

    // Emit grain metadata for the live granular visualizer
    this.engine.onGrain?.({
      id: this.id,
      tint: this.spec.tint,
      offsetFrac: offset / Math.max(1, this.buffer.duration),
      duration: grainDur,
      rate,
      pan: panVal,
      level: this.level,
      createdAt: performance.now(),
    });

    const nextInMs = Math.max(900, (grainDur - fade) * 1000);
    this.timer = setTimeout(() => this.scheduleGrain(false), nextInMs);
  }

  scheduleEvent(immediate = false) {
    if (!this.running || !this.buffer) return;
    const fire = () => {
      if (!this.running || !this.buffer) return;
      this.triggerOneShot(1.0);
      const [minGap, maxGap] = this.spec.event;
      this.timer = setTimeout(fire, rand(minGap, maxGap) * 1000);
    };
    if (immediate) {
      fire();
    } else {
      const [minGap, maxGap] = this.spec.event;
      this.timer = setTimeout(fire, rand(minGap * 0.4, maxGap * 0.7) * 1000);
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
    const panVal = rand(-(this.spec.pan || 0.35), this.spec.pan || 0.35);
    panner.pan.value = panVal;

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

    this.engine.onGrain?.({
      id: this.id,
      tint: this.spec.tint,
      offsetFrac: 0,
      duration: Math.min(8, this.buffer.duration),
      rate,
      pan: panVal,
      level: Math.max(0.5, this.level),
      createdAt: performance.now(),
    });
  }

  stop() {
    this.running = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    const ctx = this.engine.ctx;
    this.gainNode.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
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
    this.masterBus = null;
    this.duckGain = null;
    this.limiter = null;
    this.channels = new Map();
    this.playing = false;
    this.ducked = false;
    this.livingMix = true;
    this.startTime = performance.now();
    this.driftInterval = null;
    this.onGrain = null;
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
    this.masterBus = this.ctx.createGain();
    this.masterBus.gain.value = this.volume;

    this.duckGain = this.ctx.createGain();
    this.duckGain.gain.value = 1.0;

    this.limiter = this.ctx.createDynamicsCompressor();
    this.limiter.threshold.value = -6;
    this.limiter.knee.value = 12;
    this.limiter.ratio.value = 6;
    this.limiter.attack.value = 0.01;
    this.limiter.release.value = 0.25;

    this.masterBus.connect(this.duckGain);
    this.duckGain.connect(this.limiter);
    this.limiter.connect(this.ctx.destination);

    for (const [id, spec] of Object.entries(SOUND_SPECS)) {
      this.channels.set(id, new GranularChannel(this, id, spec));
    }

    this.driftInterval = setInterval(() => {
      const elapsed = (performance.now() - this.startTime) / 1000;
      for (const ch of this.channels.values()) ch.updateDrift(elapsed);
    }, 350);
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
    // Smooth 1.1s fade down (like CallDucking.swift), 1.4s gentle return
    this.duckGain.gain.cancelScheduledValues(now);
    this.duckGain.gain.setTargetAtTime(ducked ? 0.04 : 1.0, now, ducked ? 0.35 : 0.45);
  }

  stopChime() {
    this.chimeRequest = null;
    if (!this.chime) return;
    const { src, gain } = this.chime;
    this.chime = null;
    gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
    src.stop(this.ctx.currentTime + 0.2);
  }

  async strikeBowlOnce(onEnded) {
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
    src.playbackRate.value = rand(0.95, 1.04);
    const g = ctx.createGain();
    g.gain.value = 0.55;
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

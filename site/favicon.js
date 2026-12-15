// Animated Noon waveform for the browser tab favicon and header brand mark.
// Stays on the static SVG logo while idle and gently sways all 8 bars while audio plays.

const STATIC_FAVICON_HREF = "assets/icon.svg";
const CENTER_Y = 16;
const STROKE_WIDTH = 2.7;
const FAVICON_SIZE = 64;
const FAVICON_INTERVAL_MS = 125; // ~8 fps: smooth enough for a 16-32px tab icon, very light on CPU
const RAMP_UP_MS = 450;
const RAMP_DOWN_MS = 500;

// Matches the 8-bar Noon logo geometry in assets/icon.svg and #brandWaveform.
const BARS = [
  { x: 2,  base: 2,  min: 1.4, max: 5.5,  speedA: 2.35, phaseA: 0.00, speedB: 1.15, phaseB: 0.4 },
  { x: 6,  base: 6,  min: 2.6, max: 9.2,  speedA: 1.95, phaseA: 0.95, speedB: 1.42, phaseB: 2.1 },
  { x: 10, base: 9,  min: 4.2, max: 12.2, speedA: 2.55, phaseA: 1.85, speedB: 1.08, phaseB: 3.7 },
  { x: 14, base: 12, min: 5.6, max: 13.8, speedA: 1.72, phaseA: 2.75, speedB: 1.58, phaseB: 0.9 },
  { x: 18, base: 14, min: 6.8, max: 14.0, speedA: 2.18, phaseA: 3.65, speedB: 1.24, phaseB: 2.6 },
  { x: 22, base: 9,  min: 4.2, max: 12.2, speedA: 2.68, phaseA: 4.55, speedB: 1.36, phaseB: 4.8 },
  { x: 26, base: 6,  min: 2.6, max: 9.2,  speedA: 1.84, phaseA: 5.45, speedB: 1.51, phaseB: 1.5 },
  { x: 30, base: 2,  min: 1.4, max: 5.5,  speedA: 2.42, phaseA: 6.30, speedB: 1.19, phaseB: 5.2 },
];

function smoothstep(x) {
  return x * x * (3 - 2 * x);
}

function sampleHeights(nowMs, energy) {
  const eased = smoothstep(energy);
  const t = nowMs / 1000;
  return BARS.map(bar => {
    if (eased <= 0) return bar.base;
    const wave = 0.65 * Math.sin(t * bar.speedA + bar.phaseA) + 0.35 * Math.sin(t * bar.speedB + bar.phaseB);
    const animated = bar.min + (0.5 + 0.5 * wave) * (bar.max - bar.min);
    return bar.base + (animated - bar.base) * eased;
  });
}

export function createWaveformMotion(reducedMotion) {
  const faviconLink = document.getElementById("favicon") || document.querySelector('link[rel="icon"]');
  const brandLines = Array.from(document.querySelectorAll("#brandWaveform line"));
  const darkChrome = matchMedia("(prefers-color-scheme: dark)");

  let canvas = null;
  let ctx = null;
  if (faviconLink) {
    canvas = document.createElement("canvas");
    canvas.width = FAVICON_SIZE;
    canvas.height = FAVICON_SIZE;
    ctx = canvas.getContext("2d");
    if (ctx) ctx.scale(FAVICON_SIZE / 32, FAVICON_SIZE / 32);
  }

  let targetPlaying = false;
  let energy = 0;
  let lastStepMs = 0;
  let faviconTimer = null;
  let brandRaf = null;
  let usingDynamicFavicon = false;

  function stepEnergy(nowMs) {
    if (!lastStepMs) {
      lastStepMs = nowMs;
      return energy;
    }
    if (nowMs <= lastStepMs) return energy;
    const dt = Math.min(250, nowMs - lastStepMs);
    lastStepMs = nowMs;
    if (targetPlaying) {
      energy = Math.min(1, energy + dt / RAMP_UP_MS);
    } else {
      energy = Math.max(0, energy - dt / RAMP_DOWN_MS);
    }
    return energy;
  }

  function paintBrand(heights) {
    for (let i = 0; i < brandLines.length && i < heights.length; i++) {
      const h = heights[i];
      brandLines[i].setAttribute("y1", (CENTER_Y - h).toFixed(2));
      brandLines[i].setAttribute("y2", (CENTER_Y + h).toFixed(2));
    }
  }

  function restoreStaticFavicon() {
    if (!faviconLink || !usingDynamicFavicon) return;
    faviconLink.type = "image/svg+xml";
    faviconLink.href = STATIC_FAVICON_HREF;
    usingDynamicFavicon = false;
  }

  function paintFavicon(heights) {
    if (!faviconLink || !ctx || !canvas) return;
    ctx.clearRect(0, 0, 32, 32);
    ctx.strokeStyle = darkChrome.matches ? "#fbf8f2" : "#172f33";
    ctx.lineWidth = STROKE_WIDTH;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i < BARS.length; i++) {
      const x = BARS[i].x;
      const h = heights[i];
      ctx.moveTo(x, CENTER_Y - h);
      ctx.lineTo(x, CENTER_Y + h);
    }
    ctx.stroke();
    faviconLink.type = "image/png";
    faviconLink.href = canvas.toDataURL("image/png");
    usingDynamicFavicon = true;
  }

  function stopBrandLoop() {
    if (brandRaf !== null) {
      cancelAnimationFrame(brandRaf);
      brandRaf = null;
    }
  }

  function stopAll(resetImmediately = false) {
    stopBrandLoop();
    if (faviconTimer !== null) {
      clearInterval(faviconTimer);
      faviconTimer = null;
    }
    lastStepMs = 0;
    if (resetImmediately) {
      energy = 0;
      paintBrand(BARS.map(b => b.base));
      restoreStaticFavicon();
    }
  }

  function tickBrand(nowMs) {
    brandRaf = null;
    if (document.hidden) return;
    const currentEnergy = stepEnergy(nowMs);
    const heights = sampleHeights(nowMs, currentEnergy);
    paintBrand(heights);
    if (targetPlaying || currentEnergy > 0) {
      brandRaf = requestAnimationFrame(tickBrand);
    } else {
      stopAll(true);
    }
  }

  function tickFavicon() {
    const nowMs = performance.now();
    const currentEnergy = stepEnergy(nowMs);
    const heights = sampleHeights(nowMs, currentEnergy);
    if (!targetPlaying && currentEnergy <= 0) {
      stopAll(true);
      return;
    }
    paintFavicon(heights);
  }

  function ensureRunning() {
    if (reducedMotion.matches) {
      stopAll(true);
      return;
    }
    if (!targetPlaying && energy <= 0) {
      stopAll(true);
      return;
    }
    if (faviconTimer === null) {
      tickFavicon();
      if (targetPlaying || energy > 0) {
        faviconTimer = setInterval(tickFavicon, FAVICON_INTERVAL_MS);
      }
    }
    if (!document.hidden && brandRaf === null && brandLines.length) {
      brandRaf = requestAnimationFrame(tickBrand);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopBrandLoop();
    } else if (targetPlaying || energy > 0) {
      ensureRunning();
    }
  });

  darkChrome.addEventListener("change", () => {
    if (usingDynamicFavicon) tickFavicon();
  });

  return {
    setPlaying(playing) {
      const next = Boolean(playing) && !reducedMotion.matches;
      if (reducedMotion.matches) {
        targetPlaying = false;
        stopAll(true);
        return;
      }
      if (next === targetPlaying && (next || energy <= 0)) return;
      targetPlaying = next;
      if (!lastStepMs) lastStepMs = performance.now();
      ensureRunning();
    },
  };
}

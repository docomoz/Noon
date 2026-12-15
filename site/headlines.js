const ROTATE_MS = 30000;
const DURATION_MS = 1000;
const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_IN_OUT = "cubic-bezier(0.4, 0, 0.2, 1)";

const EFFECTS = [
  "crossfade",
  "stagger",
  "wipe",
  "dualWipe",
  "rackFocus",
  "breatheScale",
  "tracking",
  "horizon",
  "words",
  "charWave",
  "iris",
  "silkRoll",
  "echo",
  "warmVeil",
];

function createShuffledBag(items) {
  let bag = [];
  let last = null;
  return function next() {
    if (!bag.length) {
      bag = items.slice();
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      if (bag.length > 1 && bag[bag.length - 1] === last) {
        [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
    }
    last = bag.pop();
    return last;
  };
}

function clearMask(el) {
  el.style.maskImage = "";
  el.style.webkitMaskImage = "";
  el.style.maskSize = "";
  el.style.webkitMaskSize = "";
  el.style.maskPosition = "";
  el.style.webkitMaskPosition = "";
  el.style.maskRepeat = "";
  el.style.webkitMaskRepeat = "";
}

function applyMask(el, image, size, position) {
  el.style.maskImage = image;
  el.style.webkitMaskImage = image;
  el.style.maskSize = size;
  el.style.webkitMaskSize = size;
  el.style.maskPosition = position;
  el.style.webkitMaskPosition = position;
  el.style.maskRepeat = "no-repeat";
  el.style.webkitMaskRepeat = "no-repeat";
}

function setLayerText(layer, [lead, accent]) {
  layer.firstElementChild.textContent = lead;
  layer.lastElementChild.textContent = accent;
}

function resetLayer(layer, visible) {
  layer.style.opacity = visible ? "1" : "0";
  layer.style.transform = "";
  layer.style.filter = "";
  layer.style.letterSpacing = "";
  layer.style.color = "";
  clearMask(layer);
  for (const line of [layer.firstElementChild, layer.lastElementChild]) {
    line.style.opacity = "1";
    line.style.transform = "";
    line.style.filter = "";
    line.style.letterSpacing = "";
    clearMask(line);
  }
}

function tokenize(parent, splitChars) {
  const text = parent.textContent || "";
  parent.textContent = "";
  const parts = splitChars ? Array.from(text) : text.split(/(\s+)/);
  const nodes = [];
  for (const part of parts) {
    if (!part) continue;
    const span = document.createElement("span");
    span.className = "hl-tok";
    span.textContent = part;
    parent.appendChild(span);
    if (part.trim()) nodes.push(span);
  }
  return nodes;
}

export function initHeadlineRotation(reducedMotion) {
  const h1 = document.getElementById("headline");
  const deck = window.__noonHeadline;
  if (!h1 || !deck || h1.children.length < 2) return;

  const layerA = h1.children[0];
  const layerB = h1.children[1];
  const nextEffect = createShuffledBag(EFFECTS);

  let activeIsA = true;
  let currentPair = deck.current;
  let rotateTimer = null;
  let activeAnims = [];
  let transitionGen = 0;

  function cancelAnims() {
    for (const anim of activeAnims) {
      try { anim.cancel(); } catch {}
    }
    activeAnims = [];
  }

  function runAnim(target, frames, opts) {
    const anim = target.animate(frames, opts);
    activeAnims.push(anim);
    return anim;
  }

  function swapHeadline() {
    transitionGen += 1;
    const gen = transitionGen;
    cancelAnims();

    const outEl = activeIsA ? layerA : layerB;
    const inEl = activeIsA ? layerB : layerA;
    const prevPair = currentPair;
    const nextPair = deck.next();
    currentPair = nextPair;
    activeIsA = !activeIsA;

    resetLayer(outEl, true);
    resetLayer(inEl, false);
    setLayerText(outEl, prevPair);
    setLayerText(inEl, nextPair);

    outEl.setAttribute("aria-hidden", "true");
    inEl.removeAttribute("aria-hidden");

    const canAnimate = typeof inEl.animate === "function" && !(reducedMotion && reducedMotion.matches) && !document.hidden;
    if (!canAnimate) {
      resetLayer(outEl, false);
      resetLayer(inEl, true);
      return;
    }

    const effect = nextEffect();
    const ms = DURATION_MS;
    const out1 = outEl.firstElementChild;
    const out2 = outEl.lastElementChild;
    const in1 = inEl.firstElementChild;
    const in2 = inEl.lastElementChild;

    if (effect === "crossfade") {
      runAnim(outEl, [{ opacity: 1 }, { opacity: 0 }], {
        duration: Math.round(ms * 0.85), easing: EASE_IN_OUT, fill: "both",
      });
      runAnim(inEl, [{ opacity: 0 }, { opacity: 1 }], {
        duration: ms, delay: Math.round(ms * 0.18), easing: EASE_OUT, fill: "both",
      });

    } else if (effect === "stagger") {
      inEl.style.opacity = "1";
      runAnim(out1, [
        { opacity: 1, filter: "blur(0px)" },
        { opacity: 0, filter: "blur(2.5px)" },
      ], { duration: Math.round(ms * 0.72), easing: EASE_IN_OUT, fill: "both" });
      runAnim(out2, [
        { opacity: 1, filter: "blur(0px)" },
        { opacity: 0, filter: "blur(2.5px)" },
      ], { duration: Math.round(ms * 0.72), delay: 110, easing: EASE_IN_OUT, fill: "both" });
      runAnim(in1, [
        { opacity: 0, filter: "blur(2.5px)" },
        { opacity: 1, filter: "blur(0px)" },
      ], { duration: Math.round(ms * 0.88), delay: Math.round(ms * 0.18), easing: EASE_OUT, fill: "both" });
      runAnim(in2, [
        { opacity: 0, filter: "blur(2.5px)" },
        { opacity: 1, filter: "blur(0px)" },
      ], { duration: Math.round(ms * 0.88), delay: Math.round(ms * 0.18) + 130, easing: EASE_OUT, fill: "both" });

    } else if (effect === "wipe") {
      const gradL = "linear-gradient(90deg, #000 0%, #000 42%, transparent 58%, transparent 100%)";
      applyMask(inEl, gradL, "260% 100%", "100% 0%");
      inEl.style.opacity = "1";
      runAnim(outEl, [{ opacity: 1 }, { opacity: 0 }], {
        duration: Math.round(ms * 0.78), easing: EASE_IN_OUT, fill: "both",
      });
      runAnim(inEl, [
        { maskPosition: "100% 0%", webkitMaskPosition: "100% 0%", opacity: 0.25 },
        { maskPosition: "0% 0%", webkitMaskPosition: "0% 0%", opacity: 1 },
      ], { duration: ms, delay: Math.round(ms * 0.14), easing: EASE_OUT, fill: "both" });

    } else if (effect === "dualWipe") {
      const gradL = "linear-gradient(90deg, #000 0%, #000 42%, transparent 58%, transparent 100%)";
      const gradR = "linear-gradient(270deg, #000 0%, #000 42%, transparent 58%, transparent 100%)";
      inEl.style.opacity = "1";
      applyMask(in1, gradL, "260% 100%", "100% 0%");
      applyMask(in2, gradR, "260% 100%", "0% 0%");
      runAnim(outEl, [{ opacity: 1 }, { opacity: 0 }], {
        duration: Math.round(ms * 0.72), easing: EASE_IN_OUT, fill: "both",
      });
      runAnim(in1, [
        { maskPosition: "100% 0%", webkitMaskPosition: "100% 0%", opacity: 0.2 },
        { maskPosition: "0% 0%", webkitMaskPosition: "0% 0%", opacity: 1 },
      ], { duration: Math.round(ms * 0.9), delay: Math.round(ms * 0.12), easing: EASE_OUT, fill: "both" });
      runAnim(in2, [
        { maskPosition: "0% 0%", webkitMaskPosition: "0% 0%", opacity: 0.2 },
        { maskPosition: "100% 0%", webkitMaskPosition: "100% 0%", opacity: 1 },
      ], { duration: Math.round(ms * 0.9), delay: Math.round(ms * 0.22), easing: EASE_OUT, fill: "both" });

    } else if (effect === "rackFocus") {
      runAnim(outEl, [
        { opacity: 1, filter: "blur(0px)" },
        { opacity: 0, filter: "blur(8px)" },
      ], { duration: Math.round(ms * 0.8), easing: EASE_IN_OUT, fill: "both" });
      runAnim(inEl, [
        { opacity: 0, filter: "blur(8px)" },
        { opacity: 1, filter: "blur(0px)" },
      ], { duration: ms, delay: Math.round(ms * 0.2), easing: EASE_OUT, fill: "both" });

    } else if (effect === "breatheScale") {
      runAnim(outEl, [
        { opacity: 1, transform: "scale(1)" },
        { opacity: 0, transform: "scale(0.985)" },
      ], { duration: Math.round(ms * 0.8), easing: EASE_IN_OUT, fill: "both" });
      runAnim(inEl, [
        { opacity: 0, transform: "scale(1.015)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: ms, delay: Math.round(ms * 0.2), easing: EASE_OUT, fill: "both" });

    } else if (effect === "tracking") {
      runAnim(outEl, [
        { opacity: 1, letterSpacing: "-0.052em", filter: "blur(0px)" },
        { opacity: 0, letterSpacing: "-0.015em", filter: "blur(2px)" },
      ], { duration: Math.round(ms * 0.78), easing: EASE_IN_OUT, fill: "both" });
      runAnim(inEl, [
        { opacity: 0, letterSpacing: "-0.018em", filter: "blur(2px)" },
        { opacity: 1, letterSpacing: "-0.052em", filter: "blur(0px)" },
      ], { duration: ms, delay: Math.round(ms * 0.2), easing: EASE_OUT, fill: "both" });

    } else if (effect === "horizon") {
      inEl.style.opacity = "1";
      runAnim(out1, [
        { opacity: 1, transform: "translateY(0px)" },
        { opacity: 0, transform: "translateY(-4px)" },
      ], { duration: Math.round(ms * 0.75), easing: EASE_IN_OUT, fill: "both" });
      runAnim(out2, [
        { opacity: 1, transform: "translateY(0px)" },
        { opacity: 0, transform: "translateY(4px)" },
      ], { duration: Math.round(ms * 0.75), easing: EASE_IN_OUT, fill: "both" });
      runAnim(in1, [
        { opacity: 0, transform: "translateY(4px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ], { duration: Math.round(ms * 0.92), delay: Math.round(ms * 0.2), easing: EASE_OUT, fill: "both" });
      runAnim(in2, [
        { opacity: 0, transform: "translateY(-4px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ], { duration: Math.round(ms * 0.92), delay: Math.round(ms * 0.2), easing: EASE_OUT, fill: "both" });

    } else if (effect === "words") {
      inEl.style.opacity = "1";
      const outWords = tokenize(out1, false).concat(tokenize(out2, false));
      const inWords = tokenize(in1, false).concat(tokenize(in2, false));
      const stepOut = Math.round(ms * 0.08);
      const stepIn = Math.round(ms * 0.1);
      outWords.forEach((word, i) => {
        runAnim(word, [
          { opacity: 1, filter: "blur(0px)" },
          { opacity: 0, filter: "blur(2px)" },
        ], { duration: Math.round(ms * 0.52), delay: i * stepOut, easing: EASE_IN_OUT, fill: "both" });
      });
      inWords.forEach((word, i) => {
        runAnim(word, [
          { opacity: 0, transform: "translateY(3px)", filter: "blur(2px)" },
          { opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" },
        ], { duration: Math.round(ms * 0.65), delay: Math.round(ms * 0.22) + i * stepIn, easing: EASE_OUT, fill: "both" });
      });

    } else if (effect === "charWave") {
      inEl.style.opacity = "1";
      const outChars = tokenize(out1, true).concat(tokenize(out2, true));
      const inChars = tokenize(in1, true).concat(tokenize(in2, true));
      const dOut = Math.max(12, Math.round((ms * 0.28) / Math.max(1, outChars.length)));
      const dIn = Math.max(14, Math.round((ms * 0.34) / Math.max(1, inChars.length)));
      outChars.forEach((char, i) => {
        runAnim(char, [{ opacity: 1 }, { opacity: 0 }], {
          duration: Math.round(ms * 0.5), delay: i * dOut, easing: EASE_IN_OUT, fill: "both",
        });
      });
      inChars.forEach((char, i) => {
        runAnim(char, [{ opacity: 0 }, { opacity: 1 }], {
          duration: Math.round(ms * 0.58), delay: Math.round(ms * 0.2) + i * dIn, easing: EASE_OUT, fill: "both",
        });
      });

    } else if (effect === "iris") {
      const radial = "radial-gradient(ellipse 65% 80% at 22% 50%, #000 0%, #000 35%, transparent 68%)";
      applyMask(inEl, radial, "10% 10%", "22% 50%");
      inEl.style.opacity = "1";
      runAnim(outEl, [{ opacity: 1 }, { opacity: 0 }], {
        duration: Math.round(ms * 0.78), easing: EASE_IN_OUT, fill: "both",
      });
      runAnim(inEl, [
        { maskSize: "10% 10%", webkitMaskSize: "10% 10%", opacity: 0 },
        { maskSize: "150% 150%", webkitMaskSize: "150% 150%", opacity: 0.75, offset: 0.45 },
        { maskSize: "340% 340%", webkitMaskSize: "340% 340%", opacity: 1 },
      ], { duration: ms, delay: Math.round(ms * 0.14), easing: EASE_OUT, fill: "both" });

    } else if (effect === "silkRoll") {
      const vMask = "linear-gradient(180deg, transparent 0%, #000 12%, #000 88%, transparent 100%)";
      applyMask(outEl, vMask, "100% 100%", "0 0");
      applyMask(inEl, vMask, "100% 100%", "0 0");
      inEl.style.opacity = "1";
      runAnim(out1, [
        { opacity: 1, transform: "translateY(0px)" },
        { opacity: 0, transform: "translateY(-10px)" },
      ], { duration: Math.round(ms * 0.72), easing: EASE_IN_OUT, fill: "both" });
      runAnim(out2, [
        { opacity: 1, transform: "translateY(0px)" },
        { opacity: 0, transform: "translateY(-10px)" },
      ], { duration: Math.round(ms * 0.72), delay: 110, easing: EASE_IN_OUT, fill: "both" });
      runAnim(in1, [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ], { duration: Math.round(ms * 0.88), delay: Math.round(ms * 0.16), easing: EASE_OUT, fill: "both" });
      runAnim(in2, [
        { opacity: 0, transform: "translateY(10px)" },
        { opacity: 1, transform: "translateY(0px)" },
      ], { duration: Math.round(ms * 0.88), delay: Math.round(ms * 0.16) + 120, easing: EASE_OUT, fill: "both" });

    } else if (effect === "echo") {
      inEl.style.opacity = "1";
      const lag = Math.round(ms * 0.24);
      runAnim(out1, [{ opacity: 1 }, { opacity: 0 }], {
        duration: Math.round(ms * 0.65), easing: EASE_IN_OUT, fill: "both",
      });
      runAnim(in1, [{ opacity: 0 }, { opacity: 1 }], {
        duration: Math.round(ms * 0.78), delay: Math.round(ms * 0.12), easing: EASE_OUT, fill: "both",
      });
      runAnim(out2, [{ opacity: 1 }, { opacity: 0 }], {
        duration: Math.round(ms * 0.65), delay: lag, easing: EASE_IN_OUT, fill: "both",
      });
      runAnim(in2, [{ opacity: 0 }, { opacity: 1 }], {
        duration: Math.round(ms * 0.78), delay: lag + Math.round(ms * 0.16), easing: EASE_OUT, fill: "both",
      });

    } else if (effect === "warmVeil") {
      const styles = getComputedStyle(document.documentElement);
      const veilColor = styles.getPropertyValue("--accent").trim() || "#885127";
      const inkColor = styles.getPropertyValue("--ink").trim() || "#172f33";
      runAnim(outEl, [
        { opacity: 1, filter: "blur(0px)" },
        { opacity: 0, filter: "blur(3px)" },
      ], { duration: Math.round(ms * 0.82), easing: EASE_IN_OUT, fill: "both" });
      runAnim(inEl, [
        { opacity: 0, color: veilColor, filter: "blur(3px)" },
        { opacity: 0.75, color: veilColor, filter: "blur(0.8px)", offset: 0.5 },
        { opacity: 1, color: inkColor, filter: "blur(0px)" },
      ], { duration: ms, delay: Math.round(ms * 0.18), easing: EASE_OUT, fill: "both" });
    }

    const batch = activeAnims.slice();
    Promise.allSettled(batch.map(a => a.finished)).then(() => {
      if (gen !== transitionGen) return;
      setLayerText(inEl, nextPair);
      resetLayer(outEl, false);
      resetLayer(inEl, true);
      cancelAnims();
    });
  }

  function startRotation() {
    clearInterval(rotateTimer);
    rotateTimer = document.hidden ? null : setInterval(swapHeadline, ROTATE_MS);
  }

  h1.addEventListener("click", () => {
    swapHeadline();
    startRotation();
  });

  document.addEventListener("visibilitychange", startRotation);
  startRotation();
}

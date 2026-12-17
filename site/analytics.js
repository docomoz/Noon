// Google Analytics 4 (gtag.js) helper and listening-session tracker for noonsound.com.
// Never sends user-entered mix names or any PII.

export const GA_MEASUREMENT_ID = "G-1N9NNK8BWC";

const MILESTONES_SEC = [10, 30, 60, 300, 900, 1800];
const MIN_SESSION_SEC = 3;

const isDebugMode = (() => {
  try {
    return new URLSearchParams(location.search).get("ga_debug") === "1";
  } catch {
    return false;
  }
})();

const isLocalHost = (() => {
  try {
    const h = location.hostname;
    return location.protocol === "file:" || h === "localhost" || h === "127.0.0.1" || h === "[::1]" || h.endsWith(".local");
  } catch {
    return true;
  }
})();

export const analyticsEnabled = !isLocalHost || isDebugMode;

function callGtag(...args) {
  if (!analyticsEnabled) return;
  try {
    if (typeof window.gtag === "function") {
      window.gtag(...args);
    }
  } catch {}
}

export function track(eventName, params = {}) {
  if (!analyticsEnabled) return;
  const clean = {};
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    clean[k] = typeof v === "string" ? v.slice(0, 100) : v;
  }
  if (isDebugMode) clean.debug_mode = true;
  callGtag("event", eventName, clean);
}

export function setUserProperties(props) {
  if (!analyticsEnabled) return;
  callGtag("set", "user_properties", props);
}

let playerInteracted = false;
export function trackPlayerControl(control, eventName, params = {}) {
  if (!playerInteracted) {
    playerInteracted = true;
    track("player_first_interact", { control });
  }
  if (eventName) track(eventName, params);
}

export function createListeningTracker(getSnapshot) {
  let startedAt = null;
  let reachedMilestones = new Set();
  let timer = null;
  let lastSnapshot = null;

  function clearTimer() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start(source) {
    const snap = getSnapshot();
    if (!snap.audible) return;
    if (startedAt !== null) {
      lastSnapshot = snap;
      return;
    }
    startedAt = Date.now();
    reachedMilestones = new Set();
    lastSnapshot = snap;

    track("listening_start", {
      source,
      mix_kind: snap.mixKind,
      mix_id: snap.mixId,
      sounds_count: snap.soundsCount,
      primary_sound: snap.primarySound,
    });

    clearTimer();
    timer = setInterval(() => {
      if (startedAt === null) {
        clearTimer();
        return;
      }
      const current = getSnapshot();
      if (!current.audible) {
        end("silent");
        return;
      }
      lastSnapshot = current;
      const elapsedSec = Math.floor((Date.now() - startedAt) / 1000);
      for (const sec of MILESTONES_SEC) {
        if (elapsedSec >= sec && !reachedMilestones.has(sec)) {
          reachedMilestones.add(sec);
          track("listening_milestone", {
            milestone_sec: sec,
            sounds_count: current.soundsCount,
            mix_kind: current.mixKind,
            primary_sound: current.primarySound,
          });
        }
      }
    }, 2000);
  }

  function update() {
    if (startedAt === null) return;
    const current = getSnapshot();
    if (current.audible) {
      lastSnapshot = current;
    }
  }

  function end(endedBy, { beacon = false } = {}) {
    if (startedAt === null) return;
    const elapsedSec = Math.round((Date.now() - startedAt) / 1000);
    const snap = lastSnapshot || getSnapshot();
    startedAt = null;
    reachedMilestones = new Set();
    lastSnapshot = null;
    clearTimer();

    if (elapsedSec < MIN_SESSION_SEC) return;
    const params = {
      duration_sec: elapsedSec,
      ended_by: endedBy,
      sounds_count: snap.soundsCount,
      mix_kind: snap.mixKind,
      primary_sound: snap.primarySound,
    };
    if (beacon) params.transport_type = "beacon";
    track("listening_end", params);
  }

  window.addEventListener("pagehide", () => end("pagehide", { beacon: true }));

  return { start, update, end };
}

export function bindLinkTracking() {
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href]");
    if (!link) return;

    const rawHref = link.getAttribute("href") || "";
    const href = rawHref.startsWith("#") ? rawHref : (link.href || rawHref);
    const text = (link.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80);

    if (link.id === "downloadAppStoreLink" || href.includes("apps.apple.com")) {
      track("click_app_store", {
        placement: link.dataset.trackLoc || "hero",
        link_url: href,
        transport_type: "beacon",
      });
      return;
    }

    if (link.id === "downloadDmgLink" || href.endsWith(".dmg")) {
      track("click_dmg_download", {
        placement: link.dataset.trackLoc || "hero",
        link_url: href,
        transport_type: "beacon",
      });
      return;
    }

    const linkId = link.dataset.trackLink || link.id || link.className || "unknown";
    const linkLocation = link.dataset.trackLoc || (link.closest("header") ? "header" : link.closest("footer") ? "footer" : "page");
    track("link_click", {
      link_id: linkId,
      link_location: linkLocation,
      link_text: text,
      link_url: href,
      transport_type: "beacon",
    });
  });

  const headline = document.querySelector("#headline");
  if (headline) {
    headline.addEventListener("click", () => {
      track("headline_click", {});
    });
  }
}

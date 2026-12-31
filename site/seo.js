import { bindLinkTracking, track } from "/analytics.js";

const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const menuToggle = document.querySelector("#menuToggle");
const masthead = document.querySelector("#masthead");

function applyTheme() {
  const dark = root.dataset.theme === "dark";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? "#09151c" : "#f7f5ef";
  if (themeToggle) {
    const use = themeToggle.querySelector("use");
    if (use) use.setAttribute("href", dark ? "#sun" : "#moon");
    themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("noon_theme", next); } catch {}
    applyTheme();
    track("theme_toggle", { theme: next });
  });
}

if (menuToggle && masthead) {
  menuToggle.addEventListener("click", () => {
    const open = masthead.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    track("mobile_menu_toggle", { open });
  });
  masthead.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
      masthead.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

applyTheme();
bindLinkTracking();

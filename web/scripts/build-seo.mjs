// Deterministic static SEO landing page generator for noonsound.com.
// Generates:
//   - site/alternatives/<slug>/index.html  (15 competitor comparison pages)
//   - site/guides/<slug>/index.html        (17 flow, focus, and soundscape pages)
//   - site/explore/index.html              (directory hub linked from the homepage footer)
//   - site/sitemap.xml
//   - site/robots.txt
//
// Usage: node web/scripts/build-seo.mjs

import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALTERNATIVES } from '../seo/alternatives.mjs';
import { GUIDES } from '../seo/guides.mjs';
import { SOUND_SPECS } from '../../site/audio-engine.js';

const REPO_ROOT = fileURLToPath(new URL('../../', import.meta.url));
const SITE_DIR = path.join(REPO_ROOT, 'site');

const SITE_URL = 'https://noonsound.com';
const APP_STORE_URL = 'https://apps.apple.com/app/id6846480526';
const DMG_URL = 'https://github.com/docomoz/Noon/releases/latest/download/Noon.dmg';
const GITHUB_URL = 'https://github.com/docomoz/Noon';
const RELEASES_URL = 'https://github.com/docomoz/Noon/releases';
const PRIVACY_URL = 'https://github.com/docomoz/Noon/blob/main/AppStore/PRIVACY.md';
const CREDITS_URL = 'https://github.com/docomoz/Noon/blob/main/CREDITS.md';
const OG_IMAGE_URL = `${SITE_URL}/assets/og-image.png?v=2`;
const GA_ID = 'G-1N9NNK8BWC';
const LASTMOD = new Date().toISOString().slice(0, 10);

const SOUND_NAMES = {
  rain: 'Rain',
  storm: 'Thunderstorm',
  waves: 'Ocean waves',
  river: 'Stream',
  underwater: 'Underwater',
  campfire: 'Campfire',
  wind: 'Wind',
  birds: 'Birds',
  crickets: 'Crickets',
  whale: 'Whales',
  city: 'Street',
  cafe: 'Café',
  train: 'Train',
  library: 'Library',
  keyboard: 'Keyboard',
  clock: 'Clock',
  heartbeat: 'Heartbeat',
  cat: 'Purring cat',
  vinyl: 'Vinyl',
  bowl: 'Singing bowl',
  white: 'White noise',
};

function esc(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replaceAll('</', '<\\/');
}

function buildMixHref(mix) {
  const parts = Object.entries(mix.levels).map(([id, pct]) => {
    if (!SOUND_SPECS[id]) {
      throw new Error(`Unknown sound id "${id}" in mix "${mix.name}"`);
    }
    if (!Number.isFinite(pct) || pct <= 0 || pct > 100) {
      throw new Error(`Invalid level "${pct}" for sound "${id}" in mix "${mix.name}"`);
    }
    return `${id}:${Math.round(pct)}`;
  });
  const params = new URLSearchParams({ mix: parts.join(','), name: mix.name });
  return `/?${params.toString()}`;
}

// Build lookup map of all pages for related-link validation & cards
const allPages = new Map();
for (const item of ALTERNATIVES) {
  allPages.set(item.slug, {
    kind: 'alternative',
    slug: item.slug,
    urlPath: `/alternatives/${item.slug}/`,
    tag: 'Alternative',
    cardTitle: `Free ${item.name} alternative`,
    cardBlurb: item.cardBlurb,
  });
}
for (const item of GUIDES) {
  allPages.set(item.slug, {
    kind: 'guide',
    slug: item.slug,
    urlPath: `/guides/${item.slug}/`,
    tag: item.tag,
    cardTitle: `${item.h1Main} ${item.h1Accent}`,
    cardBlurb: item.cardBlurb,
  });
}

function renderSvgSymbols() {
  return `<svg class="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="sun" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="4.3"/>
      <path d="M12 1.5v2.3m0 16.4v2.3M1.5 12h2.3m16.4 0h2.3M4.6 4.6l1.6 1.6m11.6 11.6 1.6 1.6m0-14.8-1.6 1.6M6.2 17.8l-1.6 1.6"/>
    </symbol>
    <symbol id="moon" viewBox="0 0 24 24">
      <path d="M21 14.5A9.5 9.5 0 0 1 9.5 3a9.25 9.25 0 1 0 11.5 11.5Z"/>
    </symbol>
    <symbol id="play" viewBox="0 0 24 24">
      <path fill="currentColor" stroke="none" d="M6 4.9C6 3.2 7.6 2.4 9 3.2l12 7.2c1.25.73 1.25 2.47 0 3.2L9 20.8c-1.4.83-3 .03-3-1.7Z"/>
    </symbol>
    <symbol id="apple" viewBox="0 0 24 24">
      <path fill="currentColor" stroke="none" d="M16.8 1.2c.08 1.25-.44 2.57-1.23 3.45-.85 1-2.14 1.75-3.41 1.63-.15-1.2.39-2.47 1.22-3.38.85-.92 2.21-1.63 3.42-1.7ZM20.86 8.52c-.1.07-2.65 1.56-2.61 4.55.04 3.46 3.06 4.57 3.1 4.58-.02.09-.47 1.64-1.58 3.23-.95 1.37-1.95 2.71-3.49 2.73-1.51.03-1.99-.89-3.74-.89s-2.29.86-3.74.92c-1.49.05-2.63-1.5-3.58-2.85C3.28 18 1.78 12.93 3.78 9.46c.99-1.7 2.74-2.78 4.64-2.81 1.46-.02 2.83 1 3.73 1s2.58-1.2 4.35-1.02c.74.02 2.82.3 4.36 1.89Z"/>
    </symbol>
    <symbol id="arrow-right" viewBox="0 0 24 24">
      <path d="M5 12h14m-5.5-5.5L19 12l-5.5 5.5"/>
    </symbol>
  </svg>`;
}

function renderHeader(currentNav = '') {
  return `<header id="masthead">
    <div class="wrap bar">
      <a class="brand" href="/" data-track-link="seo_brand_home" data-track-loc="header">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <line x1="2" y1="14" x2="2" y2="18" stroke-width="2.7"/>
          <line x1="6" y1="10" x2="6" y2="22" stroke-width="2.7"/>
          <line x1="10" y1="7" x2="10" y2="25" stroke-width="2.7"/>
          <line x1="14" y1="4" x2="14" y2="28" stroke-width="2.7"/>
          <line x1="18" y1="2" x2="18" y2="30" stroke-width="2.7"/>
          <line x1="22" y1="7" x2="22" y2="25" stroke-width="2.7"/>
          <line x1="26" y1="10" x2="26" y2="22" stroke-width="2.7"/>
          <line x1="30" y1="14" x2="30" y2="18" stroke-width="2.7"/>
        </svg>Noon
      </a>
      <nav id="navigation" aria-label="Main">
        <a href="/" data-track-link="seo_nav_mixer" data-track-loc="header">Web Mixer</a>
        <a href="/explore/"${currentNav === 'explore' ? ' aria-current="page"' : ''} data-track-link="seo_nav_explore" data-track-loc="header">Explore</a>
        <a href="${GITHUB_URL}" target="_blank" rel="noopener" data-track-link="nav_github" data-track-loc="header">GitHub</a>
        <a href="${RELEASES_URL}" target="_blank" rel="noopener" data-track-link="nav_releases" data-track-loc="header">Releases</a>
      </nav>
      <div class="tools">
        <button class="icon-button" id="themeToggle" aria-label="Switch to dark mode">
          <svg aria-hidden="true"><use href="#moon"/></svg>
        </button>
        <button class="icon-button" id="menuToggle" aria-label="Menu" aria-expanded="false" aria-controls="navigation">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h18M3 16h18"/></svg>
        </button>
      </div>
    </div>
  </header>`;
}

function renderFooter() {
  return `<footer class="seo-footer" aria-label="Footer">
    <div class="wrap footer-inner">
      <div class="footer-links">
        <a href="/" data-track-link="seo_footer_home" data-track-loc="footer">Noon Web Mixer</a>
        <a href="/explore/" data-track-link="seo_footer_explore" data-track-loc="footer">Alternatives &amp; Guides</a>
        <a href="${APP_STORE_URL}" target="_blank" rel="noopener" data-track-loc="seo_footer">Mac App Store</a>
        <a href="${DMG_URL}" data-track-loc="seo_footer">Download .dmg</a>
      </div>
      <div class="footer-links">
        <a href="https://t.me/docomoz" target="_blank" rel="noopener" data-track-link="footer_author_telegram" data-track-loc="footer">Made by Maksim Berezkin</a>
        <a href="${PRIVACY_URL}" target="_blank" rel="noopener" data-track-link="footer_privacy" data-track-loc="footer">Privacy</a>
        <a href="${CREDITS_URL}" target="_blank" rel="noopener" data-track-link="footer_credits" data-track-loc="footer">Credits</a>
      </div>
    </div>
  </footer>`;
}

function renderMixCard(mix, slug) {
  const mixHref = buildMixHref(mix);
  const rows = Object.entries(mix.levels).map(([id, pct]) => {
    const tint = SOUND_SPECS[id].tint;
    return `<div class="mix-track">
      <span class="mix-track-name">${esc(SOUND_NAMES[id])}</span>
      <span class="mix-track-pct">${Math.round(pct)}%</span>
      <div class="mix-bar"><span style="width:${Math.round(pct)}%;--bar-tint:${tint}"></span></div>
    </div>`;
  }).join('\n');

  return `<aside class="mix-card" aria-label="Recommended Noon sound mix">
    <div class="mix-card-head">
      <div>
        <div class="mix-card-kicker">Recommended mix</div>
        <div class="mix-card-title">${esc(mix.name)}</div>
      </div>
    </div>
    <div class="mix-tracks">
      ${rows}
    </div>
    <a class="mix-card-link" href="${esc(mixHref)}" data-track-link="seo_mix_card_${esc(slug)}" data-track-loc="seo_mix_card">
      <span>Open this mix in web player</span>
      <svg aria-hidden="true"><use href="#arrow-right"/></svg>
    </a>
  </aside>`;
}

function renderDownloadBand(slug, mix) {
  const mixHref = buildMixHref(mix);
  return `<section class="download-band" aria-labelledby="downloadHeading">
    <div>
      <h2 id="downloadHeading">Bring Noon to your Mac menu bar</h2>
      <p>21 living ambient sounds, Living Mix, Pomodoro timer, and automatic Quiet During Calls — free for macOS 14+ on Apple Silicon and Intel.</p>
    </div>
    <div class="download-actions">
      <div class="download-row">
        <a class="btn-mac" href="${APP_STORE_URL}" target="_blank" rel="noopener" data-track-loc="seo_bottom_${esc(slug)}">
          <svg aria-hidden="true"><use href="#apple"/></svg>
          <span>Download for Mac</span>
        </a>
        <a class="btn-web" href="${esc(mixHref)}" data-track-link="seo_bottom_web_${esc(slug)}" data-track-loc="seo_bottom">
          <svg aria-hidden="true"><use href="#play"/></svg>
          <span>Try in browser</span>
        </a>
      </div>
      <div class="brew-note">
        Or <a href="${DMG_URL}" data-track-loc="seo_bottom_${esc(slug)}" style="text-decoration:underline;text-underline-offset:2px">download Noon.dmg</a> · Homebrew: <code>brew install --cask docomoz/tap/noon</code>
      </div>
    </div>
  </section>`;
}

function renderFaq(faqItems) {
  const items = faqItems.map((item, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}>
    <summary>${esc(item.q)}</summary>
    <p>${esc(item.a)}</p>
  </details>`).join('\n');

  return `<section aria-labelledby="faqHeading">
    <div class="section-head">
      <h2 id="faqHeading">Common questions</h2>
    </div>
    <div class="faq-list">
      ${items}
    </div>
  </section>`;
}

function renderRelated(relatedSlugs) {
  const cards = relatedSlugs.map(slug => {
    const target = allPages.get(slug);
    if (!target) throw new Error(`Unknown related slug "${slug}"`);
    return `<a class="page-card" href="${target.urlPath}" data-track-link="seo_related_${esc(slug)}" data-track-loc="seo_related">
      <div>
        <div class="page-card-tag">${esc(target.tag)}</div>
        <h3>${esc(target.cardTitle)}</h3>
      </div>
      <p>${esc(target.cardBlurb)}</p>
    </a>`;
  }).join('\n');

  return `<section aria-labelledby="relatedHeading">
    <div class="section-head">
      <h2 id="relatedHeading">Keep exploring</h2>
    </div>
    <div class="related-grid">
      ${cards}
    </div>
  </section>`;
}

function softwareAppSchema() {
  return {
    '@type': 'SoftwareApplication',
    name: 'Noon',
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'macOS 14+, Web',
    url: `${SITE_URL}/`,
    downloadUrl: APP_STORE_URL,
    softwareRequirements: 'macOS 14 Sonoma or later (Apple Silicon & Intel)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Person',
      name: 'Maksim Berezkin',
    },
  };
}

function renderShell({ title, description, canonicalPath, jsonLdGraph, bodyHtml, currentNav = '' }) {
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#f7f5ef">
  <link rel="canonical" href="${canonicalUrl}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:image" content="${OG_IMAGE_URL}">
  <meta property="og:image:alt" content="Noon ambient sound mixer for macOS and web">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${OG_IMAGE_URL}">
  <link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
  <script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
  <script>
    (() => {
      const id = "${GA_ID}";
      const debug = new URLSearchParams(location.search).get("ga_debug") === "1";
      const local = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.hostname === "[::1]" || location.hostname.endsWith(".local");
      window.dataLayer = window.dataLayer || [];
      window.gtag = function(){ window.dataLayer.push(arguments); };
      if (local && !debug) {
        window["ga-disable-" + id] = true;
        return;
      }
      window.gtag("js", new Date());
      window.gtag("config", id, debug ? { debug_mode: true } : {});
    })();
  </script>
  <script>
    try {
      if (localStorage.getItem("noon_theme") === "dark") document.documentElement.dataset.theme = "dark";
    } catch {}
  </script>
  <script type="application/ld+json">${safeJsonLd({ '@context': 'https://schema.org', '@graph': jsonLdGraph })}</script>
  <link rel="stylesheet" href="/seo.css">
  <script type="module" src="/seo.js"></script>
</head>
<body>
  ${renderSvgSymbols()}
  ${renderHeader(currentNav)}
  ${bodyHtml}
  ${renderFooter()}
</body>
</html>
`;
}

function renderAlternativePage(item) {
  const canonicalPath = `/alternatives/${item.slug}/`;
  const mixHref = buildMixHref(item.mix);

  const tableRows = item.comparison.map(([label, noonVal, otherVal]) => `<tr>
    <td>${esc(label)}</td>
    <td class="col-noon">${esc(noonVal)}</td>
    <td class="col-other">${esc(otherVal)}</td>
  </tr>`).join('\n');

  const reasonsHtml = item.reasons.map(r => `<article class="point">
    <h3>${esc(r.title)}</h3>
    <p>${esc(r.body)}</p>
  </article>`).join('\n');

  const chooseNoonHtml = item.chooseNoon.map(line => `<li>${esc(line)}</li>`).join('\n');
  const chooseOtherHtml = item.chooseOther.map(line => `<li>${esc(line)}</li>`).join('\n');

  const bodyHtml = `<main>
    <section class="seo-hero">
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Noon</a>
          <span aria-hidden="true">/</span>
          <a href="/explore/#alternatives">Alternatives</a>
          <span aria-hidden="true">/</span>
          <span>${esc(item.name)}</span>
        </nav>
        <div class="hero-grid">
          <div class="hero-copy">
            <h1>${esc(item.h1Main)} <em>${esc(item.h1Accent)}</em></h1>
            <p class="hero-lead">${esc(item.lead)}</p>
            <div class="actions">
              <a class="btn-mac" href="${APP_STORE_URL}" target="_blank" rel="noopener" data-track-loc="seo_hero_${esc(item.slug)}">
                <svg aria-hidden="true"><use href="#apple"/></svg>
                <span>Download for Mac</span>
              </a>
              <a class="btn-web" href="${esc(mixHref)}" data-track-link="seo_hero_web_${esc(item.slug)}" data-track-loc="seo_hero">
                <svg aria-hidden="true"><use href="#play"/></svg>
                <span>Try ${esc(item.mix.name)} in browser</span>
              </a>
            </div>
            <p class="hero-meta">Free for macOS 14+ (Apple Silicon &amp; Intel) · Or <a href="${DMG_URL}" data-track-loc="seo_hero_${esc(item.slug)}">download Noon.dmg</a> directly</p>
          </div>
          ${renderMixCard(item.mix, item.slug)}
        </div>
      </div>
    </section>

    <div class="wrap seo-body">
      <section aria-labelledby="whyHeading">
        <div class="section-head">
          <h2 id="whyHeading">Why people switch from ${esc(item.name)} to Noon</h2>
          <p>Noon is a native macOS menu bar mixer with 21 living sounds that never loop, a built-in Pomodoro timer, and automatic muting during calls — free with no account or subscription.</p>
        </div>
        <div class="points-grid">
          ${reasonsHtml}
        </div>
      </section>

      <section aria-labelledby="compareHeading">
        <div class="section-head">
          <h2 id="compareHeading">Noon vs ${esc(item.name)} at a glance</h2>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col" class="col-noon">Noon</th>
                <th scope="col">${esc(item.name)}</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="fitHeading">
        <div class="section-head">
          <h2 id="fitHeading">Which one fits you best</h2>
        </div>
        <div class="verdict-grid">
          <div class="verdict-box">
            <h3>Choose Noon if</h3>
            <ul>${chooseNoonHtml}</ul>
          </div>
          <div class="verdict-box other">
            <h3>Stick with ${esc(item.name)} if</h3>
            <ul>${chooseOtherHtml}</ul>
          </div>
        </div>
      </section>

      ${renderFaq(item.faq)}
      ${renderDownloadBand(item.slug, item.mix)}
      ${renderRelated(item.related)}
    </div>
  </main>`;

  const jsonLdGraph = [
    softwareAppSchema(),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Noon', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Alternatives', item: `${SITE_URL}/explore/` },
        { '@type': 'ListItem', position: 3, name: `${item.name} Alternative`, item: `${SITE_URL}${canonicalPath}` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: item.faq.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return renderShell({
    title: item.title,
    description: item.description,
    canonicalPath,
    jsonLdGraph,
    bodyHtml,
  });
}

function renderGuidePage(item) {
  const canonicalPath = `/guides/${item.slug}/`;
  const mixHref = buildMixHref(item.mix);

  const sectionsHtml = item.sections.map(s => `<article class="point">
    <h3>${esc(s.title)}</h3>
    <p>${esc(s.body)}</p>
  </article>`).join('\n');

  const bodyHtml = `<main>
    <section class="seo-hero">
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Noon</a>
          <span aria-hidden="true">/</span>
          <a href="/explore/#guides">Guides</a>
          <span aria-hidden="true">/</span>
          <span>${esc(item.tag)}</span>
        </nav>
        <div class="hero-grid">
          <div class="hero-copy">
            <h1>${esc(item.h1Main)} <em>${esc(item.h1Accent)}</em></h1>
            <p class="hero-lead">${esc(item.lead)}</p>
            <div class="actions">
              <a class="btn-mac" href="${APP_STORE_URL}" target="_blank" rel="noopener" data-track-loc="seo_hero_${esc(item.slug)}">
                <svg aria-hidden="true"><use href="#apple"/></svg>
                <span>Download for Mac</span>
              </a>
              <a class="btn-web" href="${esc(mixHref)}" data-track-link="seo_hero_web_${esc(item.slug)}" data-track-loc="seo_hero">
                <svg aria-hidden="true"><use href="#play"/></svg>
                <span>Listen to ${esc(item.mix.name)}</span>
              </a>
            </div>
            <p class="hero-meta">Free for macOS 14+ (Apple Silicon &amp; Intel) · Or <a href="${DMG_URL}" data-track-loc="seo_hero_${esc(item.slug)}">download Noon.dmg</a> directly</p>
          </div>
          ${renderMixCard(item.mix, item.slug)}
        </div>
      </div>
    </section>

    <div class="wrap seo-body">
      <section aria-labelledby="howHeading">
        <div class="section-head">
          <h2 id="howHeading">How Noon shapes the room</h2>
          <p>Noon mixes 21 living sounds in your Mac menu bar — rain, campfire, café, library, whales, singing bowl, and synthesized white noise — with Living Mix drift, Pomodoro, and automatic Quiet During Calls.</p>
        </div>
        <div class="points-grid">
          ${sectionsHtml}
        </div>
      </section>

      ${renderFaq(item.faq)}
      ${renderDownloadBand(item.slug, item.mix)}
      ${renderRelated(item.related)}
    </div>
  </main>`;

  const jsonLdGraph = [
    softwareAppSchema(),
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Noon', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/explore/` },
        { '@type': 'ListItem', position: 3, name: `${item.h1Main} ${item.h1Accent}`, item: `${SITE_URL}${canonicalPath}` },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: item.faq.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return renderShell({
    title: item.title,
    description: item.description,
    canonicalPath,
    jsonLdGraph,
    bodyHtml,
  });
}

function renderExplorePage() {
  const canonicalPath = '/explore/';
  const altCards = ALTERNATIVES.map(item => `<a class="page-card" href="/alternatives/${item.slug}/" data-track-link="explore_alt_${esc(item.slug)}" data-track-loc="explore">
    <div>
      <div class="page-card-tag">Alternative</div>
      <h3>Free ${esc(item.name)} alternative</h3>
    </div>
    <p>${esc(item.cardBlurb)}</p>
  </a>`).join('\n');

  const guideCards = GUIDES.map(item => `<a class="page-card" href="/guides/${item.slug}/" data-track-link="explore_guide_${esc(item.slug)}" data-track-loc="explore">
    <div>
      <div class="page-card-tag">${esc(item.tag)}</div>
      <h3>${esc(item.h1Main)} ${esc(item.h1Accent)}</h3>
    </div>
    <p>${esc(item.cardBlurb)}</p>
  </a>`).join('\n');

  const bodyHtml = `<main>
    <section class="seo-hero">
      <div class="wrap">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Noon</a>
          <span aria-hidden="true">/</span>
          <span>Explore</span>
        </nav>
        <div class="hero-copy" style="max-width:66ch">
          <h1>Alternatives &amp; <em>focus guides</em></h1>
          <p class="hero-lead">Compare Noon against popular Mac and web ambient sound apps, or explore custom soundscapes for flow state, deep work, coding, writing, study, and rest.</p>
          <div class="actions">
            <a class="btn-mac" href="${APP_STORE_URL}" target="_blank" rel="noopener" data-track-loc="explore_hero">
              <svg aria-hidden="true"><use href="#apple"/></svg>
              <span>Download for Mac</span>
            </a>
            <a class="btn-web" href="/" data-track-link="explore_hero_web" data-track-loc="explore_hero">
              <svg aria-hidden="true"><use href="#play"/></svg>
              <span>Open Web Mixer</span>
            </a>
          </div>
          <p class="hero-meta">Free for macOS 14+ · Or <a href="${DMG_URL}" data-track-loc="explore_hero">download Noon.dmg</a> directly</p>
        </div>
      </div>
    </section>

    <div class="wrap seo-body">
      <section id="alternatives" aria-labelledby="altHeading">
        <div class="section-head">
          <h2 id="altHeading">Free alternatives to ambient &amp; focus apps</h2>
          <p>Side-by-side comparisons with ${ALTERNATIVES.length} popular Mac and web soundscape tools — honest about where each app shines.</p>
        </div>
        <div class="directory-grid">
          ${altCards}
        </div>
      </section>

      <section id="guides" aria-labelledby="guideHeading">
        <div class="section-head">
          <h2 id="guideHeading">Soundscapes for flow, work &amp; calm</h2>
          <p>${GUIDES.length} practical setups and ready-to-play Noon mixes for different kinds of focus and rest.</p>
        </div>
        <div class="directory-grid">
          ${guideCards}
        </div>
      </section>

      ${renderDownloadBand('explore', { name: 'Rainy Café', levels: { rain: 55, cafe: 50, city: 20, vinyl: 15 } })}
    </div>
  </main>`;

  const jsonLdGraph = [
    softwareAppSchema(),
    {
      '@type': 'CollectionPage',
      name: 'Noon Alternatives & Focus Guides',
      url: `${SITE_URL}${canonicalPath}`,
    },
  ];

  return renderShell({
    title: 'Alternatives & Focus Guides — Noon for Mac & Web',
    description: 'Compare Noon with Noizio, Noisli, Endel, Dark Noise, Portal, Brain.fm and more — plus ambient sound recipes for flow state, deep work, coding, study, and sleep.',
    canonicalPath,
    jsonLdGraph,
    bodyHtml,
    currentNav: 'explore',
  });
}

function renderSitemap(paths) {
  const urls = paths.map(({ loc, priority }) => `  <url>
    <loc>${SITE_URL}${loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <priority>${priority}</priority>
  </url>`).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function renderRobots() {
  return `User-agent: *
Allow: /
Disallow: /stats
Disallow: /stats/

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

async function main() {
  // Clean previously generated SEO directories so removed slugs never linger
  await rm(path.join(SITE_DIR, 'alternatives'), { recursive: true, force: true });
  await rm(path.join(SITE_DIR, 'guides'), { recursive: true, force: true });
  await rm(path.join(SITE_DIR, 'explore'), { recursive: true, force: true });

  const sitemapEntries = [
    { loc: '/', priority: '1.0' },
    { loc: '/explore/', priority: '0.8' },
  ];

  // Write /explore/
  await mkdir(path.join(SITE_DIR, 'explore'), { recursive: true });
  await writeFile(path.join(SITE_DIR, 'explore', 'index.html'), renderExplorePage(), 'utf8');

  // Write /alternatives/<slug>/
  for (const item of ALTERNATIVES) {
    const dir = path.join(SITE_DIR, 'alternatives', item.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), renderAlternativePage(item), 'utf8');
    sitemapEntries.push({ loc: `/alternatives/${item.slug}/`, priority: '0.8' });
  }

  // Write /guides/<slug>/
  for (const item of GUIDES) {
    const dir = path.join(SITE_DIR, 'guides', item.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), renderGuidePage(item), 'utf8');
    sitemapEntries.push({ loc: `/guides/${item.slug}/`, priority: '0.8' });
  }

  // Write sitemap.xml & robots.txt
  await writeFile(path.join(SITE_DIR, 'sitemap.xml'), renderSitemap(sitemapEntries), 'utf8');
  await writeFile(path.join(SITE_DIR, 'robots.txt'), renderRobots(), 'utf8');

  console.log(
    `Generated ${ALTERNATIVES.length} alternative pages, ${GUIDES.length} guide pages, /explore/, sitemap.xml (${sitemapEntries.length} URLs), and robots.txt.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

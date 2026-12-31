import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync } from 'node:crypto';
import { createServer } from 'node:http';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createGa, EVENTS, keyOf, normalizePath, normalizePropertyId, rowsOf, shape } from '../scripts/ga.mjs';
import { createStatsHandler } from '../scripts/stats-server.mjs';
import { createRequestHandler, parseByteRange } from '../scripts/serve.mjs';
import { patchCaddyfile } from '../deploy/configure-caddy.mjs';

const basic = (user, pass) => `Basic ${Buffer.from(`${user}:${pass}`).toString('base64')}`;

async function withServer(handler, fn) {
  const server = createServer(handler);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    await fn(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('normalizePropertyId, normalizePath, parseByteRange, and keyOf work accurately', () => {
  assert.equal(normalizePropertyId('123456789'), '123456789');
  assert.equal(normalizePropertyId('properties/987654321'), '987654321');
  assert.equal(normalizePropertyId('G-1N9NNK8BWC'), '');
  assert.equal(normalizePropertyId(''), '');

  assert.equal(normalizePath('/index.html?utm_source=tg'), '/');
  assert.equal(normalizePath('/alternatives/noizio/index.html'), '/alternatives/noizio/');
  assert.equal(normalizePath('/?mix=rain'), '/');
  assert.equal(normalizePath(''), '/');

  assert.equal(keyOf.date('20261218'), '2026-12-18');
  assert.equal(keyOf.yearMonth('202612'), '2026-12');
  assert.equal(keyOf.isoYearIsoWeek('202651'), '2026-12-14');
  assert.equal(keyOf.isoYearIsoWeek('202601'), '2025-12-29');

  assert.deepEqual(parseByteRange('bytes=0-1023', 5000), { start: 0, end: 1023 });
  assert.deepEqual(parseByteRange('bytes=4900-', 5000), { start: 4900, end: 4999 });
  assert.deepEqual(parseByteRange('bytes=-100', 5000), { start: 4900, end: 4999 });
  assert.equal(parseByteRange('bytes=5000-5010', 5000), null);
  assert.equal(parseByteRange('bytes=200-100', 5000), null);
});

test('shape joins Noon traffic, mixer/download events, pages, campaigns, and hourly events', () => {
  const shaped = shape({
    days: [{ date: '20261218', activeUsers: 84, newUsers: 61, sessions: 112, screenPageViews: 145, engagedSessions: 79, averageSessionDuration: 214.4 }],
    dayEvents: [
      { date: '20261218', eventName: 'listening_start', eventCount: 53 },
      { date: '20261218', eventName: 'click_app_store', eventCount: 14 },
      { date: '20261218', eventName: 'click_dmg_download', eventCount: 5 },
      { date: '20261218', eventName: 'player_pomo_start', eventCount: 11 },
    ],
    weeks: [{ isoYearIsoWeek: '202651', activeUsers: 410, newUsers: 320, sessions: 540, screenPageViews: 680, engagedSessions: 390, averageSessionDuration: 230.2 }],
    weekEvents: [{ isoYearIsoWeek: '202651', eventName: 'listening_start', eventCount: 240 }],
    months: [{ yearMonth: '202612', activeUsers: 980, newUsers: 790, sessions: 1320, screenPageViews: 1710, engagedSessions: 910, averageSessionDuration: 242.7 }],
    monthEvents: [{ yearMonth: '202612', eventName: 'click_app_store', eventCount: 118 }],
    hours: [{ hour: '14', activeUsers: 19, screenPageViews: 26 }],
    hourEvents: [
      { hour: '14', eventName: 'listening_start', eventCount: 11 },
      { hour: '14', eventName: 'click_app_store', eventCount: 3 },
    ],
    sources: [{ dateRange: 'today', sessionSourceMedium: 't.me / referral', sessions: 38, activeUsers: 31 }],
    campaigns: [
      { dateRange: 'today', sessionCampaignName: '(direct)', sessions: 20, activeUsers: 18 },
      { dateRange: 'today', sessionCampaignName: 'producthunt_launch', sessions: 19, activeUsers: 16 },
    ],
    pages: [
      { dateRange: 'today', pagePath: '/index.html', screenPageViews: 12, activeUsers: 10 },
      { dateRange: 'today', pagePath: '/?mix=cafe', screenPageViews: 90, activeUsers: 72 },
    ],
    events: [{ dateRange: 'today', eventName: 'listening_start', eventCount: 53, activeUsers: 44 }],
    downloadUsers: [{ dateRange: 'today', activeUsers: 17 }],
    macDownloadUsers: [{ dateRange: 'today', activeUsers: 13 }],
    os: [{ dateRange: 'today', operatingSystem: 'Macintosh', activeUsers: 51, sessions: 64 }],
    browsers: [{ dateRange: 'today', browser: 'Safari', activeUsers: 42 }],
    devices: [{ dateRange: 'today', deviceCategory: 'desktop', activeUsers: 66 }],
    countries: [{ dateRange: 'today', countryId: 'RU', country: 'Russia', activeUsers: 58 }],
    cities: [{ dateRange: 'today', countryId: 'RU', country: 'Russia', region: 'Moscow', city: 'Moscow', activeUsers: 31 }],
    realtime: 5,
  });

  assert.equal(shaped.days[0].key, '2026-12-18');
  assert.equal(shaped.days[0].averageSessionDuration, 214);
  assert.equal(shaped.days[0].events.listening_start, 53);
  assert.equal(shaped.days[0].events.click_app_store, 14);
  assert.equal(shaped.days[0].events.click_dmg_download, 5);
  assert.equal(shaped.hours.length, 24);
  assert.equal(shaped.hours[14].activeUsers, 19);
  assert.equal(shaped.hours[14].events.listening_start, 11);
  assert.deepEqual(shaped.campaigns.today, [{ name: 'producthunt_launch', sessions: 19, activeUsers: 16 }]);
  assert.deepEqual(shaped.pages.today, [{ path: '/', views: 102, activeUsers: 72 }]);
  assert.equal(shaped.downloadUsers.today, 17);
  assert.equal(shaped.macDownloadUsers.today, 13);
  assert.equal(shaped.realtime, 5);
});

test('createGa signs RS256 JWT, caches snapshot, degrades on geo failure, and caches breakdowns', async () => {
  const dir = await mkdtemp(path.join(tmpdir(), 'noon-ga-test-'));
  const keyFile = path.join(dir, 'sa.json');
  const { privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  await writeFile(keyFile, JSON.stringify({
    client_email: 'stats@noon-test.iam.gserviceaccount.com',
    private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }),
  }));

  let clock = Date.UTC(2026, 11, 18, 9, 0, 0);
  let tokenCalls = 0;
  let reportCalls = 0;
  let failAll = false;
  let failGeo = true;

  const mockReport = (dims, mets, rows, extra = {}) => ({
    dimensionHeaders: dims.map((name) => ({ name })),
    metricHeaders: mets.map((name) => ({ name })),
    rows: rows.map(([dVals, mVals]) => ({
      dimensionValues: dVals.map((value) => ({ value: String(value) })),
      metricValues: mVals.map((value) => ({ value: String(value) })),
    })),
    ...extra,
  });

  const fetchImpl = async (url, init) => {
    if (url.includes('oauth2.googleapis.com/token')) {
      tokenCalls++;
      const assertion = new URLSearchParams(init.body).get('assertion');
      assert.equal(assertion.split('.').length, 3);
      return new Response(JSON.stringify({ access_token: 'tok-noon', expires_in: 3600 }), { status: 200 });
    }
    reportCalls++;
    assert.equal(init.headers.authorization, 'Bearer tok-noon');
    if (failAll) return new Response(JSON.stringify({ error: { message: 'Quota exceeded' } }), { status: 429 });
    if (url.endsWith(':runRealtimeReport')) {
      return new Response(JSON.stringify(mockReport([], ['activeUsers'], [[[], [6]]])), { status: 200 });
    }
    const body = JSON.parse(init.body);
    const dimNames = (body.dimensions || []).map((d) => d.name);
    if (failGeo && (dimNames.includes('countryId') || dimNames.includes('city'))) {
      return new Response(JSON.stringify({ error: { message: 'Geo temporarily down' } }), { status: 503 });
    }
    if (dimNames[0] === 'date' && dimNames.length === 1) {
      return new Response(JSON.stringify(mockReport(['date'], ['activeUsers', 'newUsers', 'sessions', 'screenPageViews', 'engagedSessions', 'averageSessionDuration'], [[['20261218'], [25, 19, 31, 44, 22, 180]]])), { status: 200 });
    }
    if (dimNames.includes('countryId') && !dimNames.includes('city')) {
      return new Response(JSON.stringify(mockReport(['countryId', 'country'], ['activeUsers'], [[['US', 'United States'], [14]]], { metadata: { subjectToThresholding: true } })), { status: 200 });
    }
    if (dimNames.length === 0 && body.dimensionFilter?.andGroup) {
      return new Response(JSON.stringify(mockReport([], ['activeUsers'], [[[], [4]]])), { status: 200 });
    }
    if (dimNames.length === 0 && body.dimensionFilter?.filter?.fieldName === 'eventName') {
      return new Response(JSON.stringify(mockReport([], ['activeUsers'], [[[], [7]]])), { status: 200 });
    }
    return new Response(JSON.stringify(mockReport(dimNames, (body.metrics || []).map((m) => m.name), [])), { status: 200 });
  };

  try {
    const ga = createGa({ property: 'properties/99887766', keyFile, fetchImpl, now: () => clock });
    const first = await ga.snapshot();
    assert.equal(tokenCalls, 1);
    assert.equal(first.realtime, 6);
    assert.equal(first.days[0].activeUsers, 25);
    assert.equal(first.geoError, 'География временно недоступна');

    // Cached for 10 minutes
    const callsAfterFirst = reportCalls;
    clock += 5 * 60e3;
    const second = await ga.snapshot();
    assert.equal(reportCalls, callsAfterFirst);
    assert.equal(second.days[0].activeUsers, 25);

    // After 10 minutes, failure preserves last good data and sets error
    failAll = true;
    clock += 6 * 60e3;
    const third = await ga.snapshot();
    assert.match(third.error, /Quota exceeded/);
    assert.equal(third.days[0].activeUsers, 25);

    // Breakdown works and caches per span
    failAll = false;
    failGeo = false;
    const bd1 = await ga.breakdown('2026-12-01', '2026-12-07');
    assert.equal(bd1.geoError, null);
    assert.equal(bd1.geoThresholded, true);
    assert.equal(bd1.downloadUsers, 7);
    assert.equal(bd1.macDownloadUsers, 4);
    assert.deepEqual(bd1.countries, [{ code: 'US', name: 'United States', activeUsers: 14 }]);
    const callsAfterBd = reportCalls;
    await ga.breakdown('2026-12-01', '2026-12-07');
    assert.equal(reportCalls, callsAfterBd);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('stats routes enforce Basic Auth, rate limiting, security headers, CSP, and strict date validation', async () => {
  let clock = Date.UTC(2026, 11, 18, 10, 0, 0);
  const mockGa = {
    async snapshot() { return { updated: clock, days: [], weeks: [], months: [], hours: [], realtime: 3 }; },
    async breakdown(start, end) {
      if (start === '2026-12-02') throw new Error('GA upstream error');
      return { sources: [{ name: 'google / organic', sessions: 7, activeUsers: 6 }], campaigns: [], pages: [], events: [], os: [], browsers: [], devices: [], countries: [], cities: [], geoError: null, geoThresholded: false, range: `${start}/${end}` };
    },
  };

  // Without password: 503
  await withServer(createRequestHandler({
    statsHandler: createStatsHandler({ ga: mockGa, password: '', now: () => clock }),
  }), async (baseUrl) => {
    const res = await fetch(`${baseUrl}/stats`);
    assert.equal(res.status, 503);
    assert.equal(res.headers.get('cache-control'), 'no-store');
    assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
    assert.equal(res.headers.get('x-frame-options'), 'DENY');
  });

  // With password
  const statsHandler = createStatsHandler({ ga: mockGa, user: 'noon', password: 'secret-noon-pass', now: () => clock });
  await withServer(createRequestHandler({ statsHandler }), async (baseUrl) => {
    const unauth = await fetch(`${baseUrl}/stats`, { redirect: 'manual' });
    assert.equal(unauth.status, 401);
    assert.equal(unauth.headers.get('www-authenticate'), 'Basic realm="Noon stats", charset="UTF-8"');

    // Redirect /stats -> /stats/ when authenticated
    const redir = await fetch(`${baseUrl}/stats`, {
      redirect: 'manual',
      headers: { Authorization: basic('noon', 'secret-noon-pass') },
    });
    assert.equal(redir.status, 301);
    assert.equal(redir.headers.get('location'), '/stats/');

    // HTML page serves inlined Natural Earth world map and strict CSP
    const page = await fetch(`${baseUrl}/stats/`, { headers: { Authorization: basic('noon', 'secret-noon-pass') } });
    assert.equal(page.status, 200);
    assert.match(page.headers.get('content-type'), /^text\/html/);
    assert.match(page.headers.get('content-security-policy'), /default-src 'none'/);
    assert.match(page.headers.get('content-security-policy'), /font-src 'self'/);
    const html = await page.text();
    assert.equal(page.headers.get('content-length'), String(Buffer.byteLength(html)));
    assert.doesNotMatch(html, /__WORLD_DATA__/);
    assert.match(html, /"code":"RU"/);

    // Inline scripts parse cleanly as valid JS
    const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    assert.equal(scriptMatches.length, 2);
    for (const [, code] of scriptMatches) {
      assert.doesNotThrow(() => new Function(code));
    }

    // HEAD /stats/ returns exact Content-Length and empty body
    const head = await fetch(`${baseUrl}/stats/`, {
      method: 'HEAD',
      headers: { Authorization: basic('noon', 'secret-noon-pass') },
    });
    assert.equal(head.status, 200);
    assert.equal(head.headers.get('content-length'), String(Buffer.byteLength(html)));
    assert.equal((await head.arrayBuffer()).byteLength, 0);

    // JSON endpoints
    const gaRes = await fetch(`${baseUrl}/stats/ga.json`, { headers: { Authorization: basic('noon', 'secret-noon-pass') } });
    assert.equal(gaRes.status, 200);
    assert.equal((await gaRes.json()).realtime, 3);

    const bdOk = await fetch(`${baseUrl}/stats/ga-breakdown.json?start=2026-12-01&end=2026-12-07`, {
      headers: { Authorization: basic('noon', 'secret-noon-pass') },
    });
    assert.equal(bdOk.status, 200);
    assert.equal((await bdOk.json()).range, '2026-12-01/2026-12-07');

    for (const badQuery of ['?start=2026-12-10&end=2026-12-01', '?start=2026-02-31&end=2026-03-01', '?start=bad&end=2026-12-01']) {
      const bad = await fetch(`${baseUrl}/stats/ga-breakdown.json${badQuery}`, {
        headers: { Authorization: basic('noon', 'secret-noon-pass') },
      });
      assert.equal(bad.status, 400, `Expected 400 for ${badQuery}`);
    }

    const bdFail = await fetch(`${baseUrl}/stats/ga-breakdown.json?start=2026-12-02&end=2026-12-05`, {
      headers: { Authorization: basic('noon', 'secret-noon-pass') },
    });
    assert.equal(bdFail.status, 502);

    const methodNotAllowed = await fetch(`${baseUrl}/stats/`, {
      method: 'POST',
      headers: { Authorization: basic('noon', 'secret-noon-pass') },
    });
    assert.equal(methodNotAllowed.status, 405);

    const notFound = await fetch(`${baseUrl}/stats/nope`, {
      headers: { Authorization: basic('noon', 'secret-noon-pass') },
    });
    assert.equal(notFound.status, 404);

    // Brute-force lockout after 10 wrong attempts on one IP
    for (let i = 0; i < 10; i++) {
      const wrong = await fetch(`${baseUrl}/stats/`, {
        headers: { Authorization: basic('noon', 'wrong'), 'X-Noon-Client-IP': '198.51.100.10' },
      });
      assert.equal(wrong.status, 401);
    }
    const locked = await fetch(`${baseUrl}/stats/`, {
      headers: { Authorization: basic('noon', 'secret-noon-pass'), 'X-Noon-Client-IP': '198.51.100.10' },
    });
    assert.equal(locked.status, 429);

    // Different IP is unaffected
    const otherIp = await fetch(`${baseUrl}/stats/ga.json`, {
      headers: { Authorization: basic('noon', 'secret-noon-pass'), 'X-Noon-Client-IP': '198.51.100.11' },
    });
    assert.equal(otherIp.status, 200);

    // Window expires after 15 minutes
    clock += 15 * 60e3 + 1;
    const unlocked = await fetch(`${baseUrl}/stats/ga.json`, {
      headers: { Authorization: basic('noon', 'secret-noon-pass'), 'X-Noon-Client-IP': '198.51.100.10' },
    });
    assert.equal(unlocked.status, 200);
  });
});

test('static site routes serve Noon web app, OG assets, fonts, audio ranges, and block traversal', async () => {
  await withServer(createRequestHandler({
    statsHandler: createStatsHandler({ ga: null, password: 'test' }),
  }), async (baseUrl) => {
    const home = await fetch(`${baseUrl}/`);
    assert.equal(home.status, 200);
    assert.equal(home.headers.get('content-type'), 'text/html; charset=utf-8');
    const html = await home.text();
    assert.equal(home.headers.get('content-length'), String(Buffer.byteLength(html)));
    assert.match(html, /Noon — Ambient sounds/);

    // ETag 304 check
    const etag = home.headers.get('etag');
    assert.ok(etag);
    const notMod = await fetch(`${baseUrl}/`, { headers: { 'If-None-Match': etag } });
    assert.equal(notMod.status, 304);

    // HEAD / and HEAD /assets/og-image.png return exact Content-Length
    const headHome = await fetch(`${baseUrl}/`, { method: 'HEAD' });
    assert.equal(headHome.status, 200);
    assert.equal(headHome.headers.get('content-length'), String(Buffer.byteLength(html)));

    const og = await fetch(`${baseUrl}/assets/og-image.png?v=2`, { method: 'HEAD' });
    assert.equal(og.status, 200);
    assert.equal(og.headers.get('content-type'), 'image/png');
    assert.ok(Number(og.headers.get('content-length')) > 10000);

    const font = await fetch(`${baseUrl}/assets/fonts/inter-cyrillic-wght-normal.woff2`, { method: 'HEAD' });
    assert.equal(font.status, 200);
    assert.equal(font.headers.get('content-type'), 'font/woff2');

    // Audio streaming with byte ranges
    const audioRange = await fetch(`${baseUrl}/audio/rain.mp3`, {
      headers: { Range: 'bytes=0-1023' },
    });
    assert.equal(audioRange.status, 206);
    assert.equal(audioRange.headers.get('content-type'), 'audio/mpeg');
    assert.equal(audioRange.headers.get('accept-ranges'), 'bytes');
    assert.match(audioRange.headers.get('content-range'), /^bytes 0-1023\/\d+$/);
    assert.equal((await audioRange.arrayBuffer()).byteLength, 1024);

    const badRange = await fetch(`${baseUrl}/audio/rain.mp3`, {
      headers: { Range: 'bytes=99999999-100000000' },
    });
    assert.equal(badRange.status, 416);

    // SEO landing pages, trailing-slash redirects, sitemap.xml, and robots.txt
    const robots = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(robots.status, 200);
    assert.match(robots.headers.get('content-type'), /^text\/plain/);
    const robotsText = await robots.text();
    assert.match(robotsText, /Sitemap: https:\/\/noonsound\.com\/sitemap\.xml/);
    assert.match(robotsText, /Disallow: \/stats\//);

    const sitemap = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemap.status, 200);
    assert.match(sitemap.headers.get('content-type'), /^application\/xml/);
    const sitemapXml = await sitemap.text();
    const locCount = (sitemapXml.match(/<loc>/g) || []).length;
    assert.ok(locCount >= 32, `Expected at least 32 URLs in sitemap.xml, got ${locCount}`);
    assert.match(sitemapXml, /https:\/\/noonsound\.com\/alternatives\/noizio\//);
    assert.match(sitemapXml, /https:\/\/noonsound\.com\/guides\/flow-state-sounds\//);

    const noSlash = await fetch(`${baseUrl}/alternatives/noizio?utm_source=test`, { redirect: 'manual' });
    assert.equal(noSlash.status, 301);
    assert.equal(noSlash.headers.get('location'), '/alternatives/noizio/?utm_source=test');

    const altPage = await fetch(`${baseUrl}/alternatives/noizio/`);
    assert.equal(altPage.status, 200);
    const altHtml = await altPage.text();
    assert.match(altHtml, /Noizio/);
    assert.match(altHtml, /https:\/\/apps\.apple\.com\/app\/id6846480526/);
    assert.match(altHtml, /https:\/\/github\.com\/docomoz\/Noon\/releases\/latest\/download\/Noon\.dmg/);
    assert.match(altHtml, /<link rel="canonical" href="https:\/\/noonsound\.com\/alternatives\/noizio\/">/);

    const guidePage = await fetch(`${baseUrl}/guides/flow-state-sounds/`);
    assert.equal(guidePage.status, 200);
    const guideHtml = await guidePage.text();
    assert.match(guideHtml, /deep flow state/i);
    assert.match(guideHtml, /application\/ld\+json/);

    const explorePage = await fetch(`${baseUrl}/explore/`);
    assert.equal(explorePage.status, 200);
    assert.match(await explorePage.text(), /Alternatives/);

    // Path traversal blocked
    for (const attack of ['/%2e%2e/HANDOFF.md', '/%2e%2e/web/scripts/serve.mjs', '/..%2fHANDOFF.md', '/nonexistent']) {
      const res = await fetch(`${baseUrl}${attack}`);
      assert.ok(res.status === 400 || res.status === 404, `Expected 400/404 for ${attack}, got ${res.status}`);
    }
  });
});

test('VPS deploy manifest and tracked events are consistent', async () => {
  const unit = await readFile(new URL('../deploy/noon-site.service', import.meta.url), 'utf8');
  assert.match(unit, /^EnvironmentFile=-\/etc\/noon-site\.env$/m);
  const pkgScript = await readFile(new URL('../scripts/package-vps.mjs', import.meta.url), 'utf8');
  for (const file of ['site', 'web/scripts/serve.mjs', 'web/scripts/ga.mjs', 'web/scripts/stats-server.mjs', 'web/stats/index.html', 'web/stats/world-110m.json', 'web/deploy/configure-caddy.mjs']) {
    assert.ok(pkgScript.includes(file), `package-vps.mjs must include ${file}`);
  }
  assert.ok(EVENTS.includes('listening_start'));
  assert.ok(EVENTS.includes('click_app_store'));
  assert.ok(EVENTS.includes('click_dmg_download'));
  assert.ok(EVENTS.includes('player_pomo_start'));
  assert.equal(rowsOf({}).length, 0);
});

test('patchCaddyfile disables HTTP/3 safely across Caddyfile shapes and is idempotent', () => {
  // 1. No global options block, multiple sites
  const noGlobal = `other.example.com {\n    respond "ok"\n}\n\nnoonsound.com {\n    reverse_proxy 127.0.0.1:4175\n}\n\nwww.noonsound.com {\n    redir https://noonsound.com{uri} permanent\n}\n`;
  const patched1 = patchCaddyfile(noGlobal);
  assert.match(patched1, /^\{\n    servers \{\n        protocols h1 h2\n    \}\n\}/);
  assert.match(patched1, /noonsound\.com \{\n    header Alt-Svc clear\n/);
  assert.match(patched1, /www\.noonsound\.com \{\n    header Alt-Svc clear\n/);
  assert.doesNotMatch(patched1, /other\.example\.com \{\n    header Alt-Svc clear/);
  assert.equal(patchCaddyfile(patched1), patched1);

  // 2. Existing global options block without servers
  const withEmail = `# Caddy config\n{\n    email admin@example.com\n}\n\nnoonsound.com {\n    reverse_proxy 127.0.0.1:4175\n}\n`;
  const patched2 = patchCaddyfile(withEmail);
  assert.match(patched2, /email admin@example\.com\n    servers \{\n        protocols h1 h2\n    \}/);
  assert.equal(patchCaddyfile(patched2), patched2);

  // 3. Existing servers block with h3 enabled
  const withH3 = `{\n    servers {\n        protocols h1 h2 h3\n    }\n}\n\nnoonsound.com {\n    header Alt-Svc clear\n    reverse_proxy 127.0.0.1:4175\n}\n`;
  const patched3 = patchCaddyfile(withH3);
  assert.match(patched3, /protocols h1 h2\n/);
  assert.doesNotMatch(patched3, /\bh3\b/);
  assert.equal(patchCaddyfile(patched3), patched3);
});

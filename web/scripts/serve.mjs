// Production HTTP server for noonsound.com on VPS behind Caddy.
// Serves the static Noon web app from ../site (with exact Content-Length, ETag, and HTTP Range
// support for audio streams) and mounts the password-protected /stats routes.
import { createReadStream, realpathSync } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createGa } from './ga.mjs';
import { createStatsHandler } from './stats-server.mjs';

// Caddy is the public entry point; this process only listens on loopback.
const DEFAULT_HOST = '127.0.0.1';
const DEFAULT_PORT = 4175;
const DEFAULT_SITE_DIR = fileURLToPath(new URL('../../site', import.meta.url));

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp3': 'audio/mpeg',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

export function parseByteRange(rangeHeader, size) {
  if (typeof rangeHeader !== 'string' || size <= 0) return null;
  const match = rangeHeader.trim().match(/^bytes=(\d*)-(\d*)$/i);
  if (!match) return null;
  const [, startStr, endStr] = match;
  if (startStr === '' && endStr === '') return null;

  if (startStr === '') {
    const suffix = Number(endStr);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return null;
    return { start: Math.max(0, size - suffix), end: size - 1 };
  }

  const start = Number(startStr);
  const end = endStr === '' ? size - 1 : Math.min(Number(endStr), size - 1);
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start >= size || end < start) {
    return null;
  }
  return { start, end };
}

function cacheControlFor(relPath, ext) {
  if (ext === '.html') return 'public, max-age=300';
  if (ext === '.woff2' || ext === '.mp3' || ext === '.webp') return 'public, max-age=2592000';
  if (relPath.startsWith('assets/')) return 'public, max-age=86400';
  return 'public, max-age=3600';
}

function etagFor(info) {
  return `W/"${info.size.toString(16)}-${Math.floor(info.mtimeMs).toString(16)}"`;
}

export function resolveSitePath(siteRoot, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;
  const trimmed = decoded === '/' ? '/index.html' : decoded.endsWith('/') ? `${decoded}index.html` : decoded;
  const normalized = path.posix.normalize(trimmed);
  if (normalized.startsWith('/..') || normalized === '/..') return null;
  const rel = normalized.replace(/^\/+/, '');
  const abs = path.resolve(siteRoot, rel);
  const rootPrefix = siteRoot.endsWith(path.sep) ? siteRoot : siteRoot + path.sep;
  if (abs !== siteRoot && !abs.startsWith(rootPrefix)) return null;
  return { abs, rel };
}

async function serveStaticFile(req, res, siteRoot, pathname, search = '') {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    const body = Buffer.from('Method not allowed', 'utf8');
    res.writeHead(405, {
      allow: 'GET, HEAD',
      'content-type': 'text/plain; charset=utf-8',
      'content-length': String(body.byteLength),
    });
    res.end(body);
    return;
  }

  const resolved = resolveSitePath(siteRoot, pathname);
  if (!resolved) {
    const body = Buffer.from('Bad request', 'utf8');
    res.writeHead(400, {
      'content-type': 'text/plain; charset=utf-8',
      'content-length': String(body.byteLength),
    });
    res.end(req.method === 'HEAD' ? undefined : body);
    return;
  }

  let info;
  try {
    info = await stat(resolved.abs);
  } catch (error) {
    if (error?.code === 'ENOENT' || error?.code === 'ENOTDIR') {
      const body = Buffer.from('Not found', 'utf8');
      res.writeHead(404, {
        'content-type': 'text/plain; charset=utf-8',
        'content-length': String(body.byteLength),
        'x-content-type-options': 'nosniff',
      });
      res.end(req.method === 'HEAD' ? undefined : body);
      return;
    }
    throw error;
  }

  if (info.isDirectory() && !pathname.endsWith('/')) {
    try {
      const indexInfo = await stat(path.join(resolved.abs, 'index.html'));
      if (indexInfo.isFile()) {
        res.writeHead(301, {
          location: `${pathname}/${search}`,
          'content-length': '0',
          'x-content-type-options': 'nosniff',
        });
        res.end();
        return;
      }
    } catch {
      // Directory has no index.html; fall through to 404 below.
    }
  }

  if (!info.isFile()) {
    const body = Buffer.from('Not found', 'utf8');
    res.writeHead(404, {
      'content-type': 'text/plain; charset=utf-8',
      'content-length': String(body.byteLength),
      'x-content-type-options': 'nosniff',
    });
    res.end(req.method === 'HEAD' ? undefined : body);
    return;
  }

  const ext = path.extname(resolved.abs).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const etag = etagFor(info);
  const baseHeaders = {
    'content-type': contentType,
    'cache-control': cacheControlFor(resolved.rel, ext),
    etag,
    'accept-ranges': 'bytes',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'strict-origin-when-cross-origin',
  };

  if (req.headers?.['if-none-match'] === etag && req.headers?.range === undefined) {
    res.writeHead(304, baseHeaders);
    res.end();
    return;
  }

  let streamOptions;
  if (req.headers?.range !== undefined) {
    const rangeHeader = Array.isArray(req.headers.range) ? req.headers.range[0] : req.headers.range;
    const range = parseByteRange(rangeHeader, info.size);
    if (!range) {
      res.writeHead(416, {
        'accept-ranges': 'bytes',
        'content-range': `bytes */${info.size}`,
        'content-length': '0',
      });
      res.end();
      return;
    }
    res.writeHead(206, {
      ...baseHeaders,
      'content-range': `bytes ${range.start}-${range.end}/${info.size}`,
      'content-length': String(range.end - range.start + 1),
    });
    streamOptions = { start: range.start, end: range.end };
  } else {
    res.writeHead(200, {
      ...baseHeaders,
      'content-length': String(info.size),
    });
  }

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  await new Promise((resolveStream, rejectStream) => {
    const stream = createReadStream(resolved.abs, streamOptions);
    const cleanup = () => stream.destroy();
    res.on('close', cleanup);
    stream.on('error', (error) => {
      res.off('close', cleanup);
      rejectStream(error);
    });
    stream.on('end', () => {
      res.off('close', cleanup);
      resolveStream();
    });
    stream.pipe(res);
  });
}

export function createRequestHandler({
  siteDir = DEFAULT_SITE_DIR,
  host = DEFAULT_HOST,
  port = DEFAULT_PORT,
  statsHandler = null,
  env = process.env,
} = {}) {
  const siteRoot = path.resolve(siteDir);
  const stats = statsHandler ?? createStatsHandler({
    ga: createGa({
      property: env.GA_PROPERTY,
      keyFile: env.GA_KEY_FILE || (env.GA_PROPERTY ? '/etc/noon-ga.json' : ''),
    }),
    user: env.STATS_USER || 'noon',
    password: env.STATS_PASSWORD || '',
  });

  return async (req, res) => {
    try {
      if (!req.url?.startsWith('/') || req.url.startsWith('//')) {
        const body = Buffer.from('Bad request', 'utf8');
        res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8', 'content-length': String(body.byteLength) });
        res.end(req.method === 'HEAD' ? undefined : body);
        return;
      }
      const { pathname, search } = new URL(req.url, `http://${host}:${port}`);
      if (pathname === '/stats' || pathname.startsWith('/stats/')) {
        await stats(req, res);
        return;
      }
      await serveStaticFile(req, res, siteRoot, pathname, search);
    } catch (error) {
      console.error('Request failed:', error);
      if (!res.headersSent) res.writeHead(500);
      res.end();
    }
  };
}

let isEntryPoint = false;
if (process.argv[1]) {
  try {
    isEntryPoint = realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    isEntryPoint = false;
  }
}
if (isEntryPoint) {
  const port = process.env.PORT !== undefined ? Number(process.env.PORT) : DEFAULT_PORT;
  const server = createServer(createRequestHandler({ host: DEFAULT_HOST, port }));
  server.listen(port, DEFAULT_HOST, () => {
    const address = server.address();
    const listeningPort = typeof address === 'object' && address ? address.port : port;
    console.log(`Noon site listening on ${DEFAULT_HOST}:${listeningPort}`);
  });
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => server.close(() => process.exit(0)));
  }
}

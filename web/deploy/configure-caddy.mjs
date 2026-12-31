// Safely disables HTTP/3 (QUIC) in Caddy's global options and adds `header Alt-Svc clear`
// to the noonsound.com site blocks so clients that cached a 30-day h3 Alt-Svc clear it immediately.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function findMatchingBrace(text, openIdx) {
  let depth = 0;
  let inQuote = false;
  let inComment = false;
  for (let i = openIdx; i < text.length; i++) {
    const ch = text[i];
    if (inComment) {
      if (ch === '\n') inComment = false;
      continue;
    }
    if (inQuote) {
      if (ch === '\\') { i++; continue; }
      if (ch === '"') inQuote = false;
      continue;
    }
    if (ch === '#') { inComment = true; continue; }
    if (ch === '"') { inQuote = true; continue; }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findGlobalOptionsBlock(text) {
  let i = 0;
  while (i < text.length) {
    while (i < text.length && /\s/.test(text[i])) i++;
    if (text[i] === '#') {
      while (i < text.length && text[i] !== '\n') i++;
      continue;
    }
    if (text[i] === '{') {
      const end = findMatchingBrace(text, i);
      if (end === -1) return null;
      return { start: i, end };
    }
    return null;
  }
  return null;
}

function ensureHttp2OnlyGlobal(text) {
  const globalBlock = findGlobalOptionsBlock(text);
  if (!globalBlock) {
    return `{\n    servers {\n        protocols h1 h2\n    }\n}\n\n${text}`;
  }

  const inner = text.slice(globalBlock.start + 1, globalBlock.end);
  const serversMatch = /\bservers\b[^{}\n]*\{/.exec(inner);
  let updatedInner;

  if (!serversMatch) {
    const trimmedEnd = inner.replace(/\s*$/, '');
    const prefix = trimmedEnd ? `${trimmedEnd}\n` : '\n';
    updatedInner = `${prefix}    servers {\n        protocols h1 h2\n    }\n`;
  } else {
    const openRel = serversMatch.index + serversMatch[0].length - 1;
    const closeRel = findMatchingBrace(inner, openRel);
    if (closeRel === -1) return text;
    const serversBody = inner.slice(openRel + 1, closeRel);
    let updatedServersBody;
    if (/^\s*protocols\b.*$/m.test(serversBody)) {
      updatedServersBody = serversBody.replace(
        /^(\s*protocols\b)(.*)$/m,
        (_, lead, rest) => {
          const tokens = rest.trim().split(/\s+/).filter((t) => t && t !== 'h3');
          if (!tokens.length) return `${lead} h1 h2`;
          return `${lead} ${tokens.join(' ')}`;
        },
      );
    } else {
      const trimmedEnd = serversBody.replace(/\s*$/, '');
      const prefix = trimmedEnd ? `${trimmedEnd}\n` : '\n';
      updatedServersBody = `${prefix}        protocols h1 h2\n    `;
    }
    updatedInner = inner.slice(0, openRel + 1) + updatedServersBody + inner.slice(closeRel);
  }

  return text.slice(0, globalBlock.start + 1) + updatedInner + text.slice(globalBlock.end);
}

function ensureAltSvcClearForSite(text, hostPattern) {
  const regex = new RegExp(`^([ \\t]*(?:https?:\\/\\/)?${hostPattern}(?:[ \\t,]+[^\\n{]+)?[ \\t]*\\{)`, 'gm');
  let offset = 0;
  let out = text;

  while (true) {
    regex.lastIndex = offset;
    const match = regex.exec(out);
    if (!match) break;
    const openIdx = match.index + match[0].length - 1;
    const closeIdx = findMatchingBrace(out, openIdx);
    if (closeIdx === -1) break;

    const body = out.slice(openIdx + 1, closeIdx);
    if (!/^\s*header\s+Alt-Svc\s+clear\b/m.test(body)) {
      const insertion = '\n    header Alt-Svc clear';
      out = out.slice(0, openIdx + 1) + insertion + out.slice(openIdx + 1);
      offset = closeIdx + insertion.length + 1;
    } else {
      offset = closeIdx + 1;
    }
  }
  return out;
}

export function patchCaddyfile(input) {
  let out = ensureHttp2OnlyGlobal(input);
  out = ensureAltSvcClearForSite(out, '(?:www\\.)?noonsound\\.com');
  return out;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [srcPath, dstPath] = process.argv.slice(2);
  if (!srcPath || !dstPath) {
    console.error('Usage: node configure-caddy.mjs <input-caddyfile> <output-caddyfile>');
    process.exit(1);
  }
  const current = await readFile(srcPath, 'utf8');
  const next = patchCaddyfile(current);
  await writeFile(dstPath, next, 'utf8');
  process.stdout.write(current === next ? 'unchanged\n' : 'changed\n');
}

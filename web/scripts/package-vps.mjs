import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
if (process.argv.length !== 3) {
  console.error('Usage: node web/scripts/package-vps.mjs /absolute/path/noon-site.tar.gz');
  process.exit(1);
}
const archive = resolve(process.argv[2]);
const result = spawnSync(
  'tar',
  [
    '-czf',
    archive,
    'site',
    'web/package.json',
    'web/scripts/serve.mjs',
    'web/scripts/ga.mjs',
    'web/scripts/stats-server.mjs',
    'web/stats/index.html',
    'web/stats/world-110m.json',
    'web/deploy/noon-site.service',
    'web/deploy/Caddyfile',
    'web/deploy/configure-caddy.mjs',
    'web/deploy/install.sh',
    'web/deploy/README.md',
  ],
  { cwd: repoRoot, stdio: 'inherit' },
);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);
console.log(`Created ${archive}`);

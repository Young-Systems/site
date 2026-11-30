import { spawnSync } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';

const result = spawnSync(process.execPath, ['node_modules/astro/astro.js', 'build'], {
  stdio: 'inherit',
  env: { ...process.env, SITE_PREVIEW: 'true', PUBLIC_SITE_PREVIEW: 'true' },
});
if (result.status !== 0) process.exit(result.status ?? 1);
// This build belongs to the beta host, never the production Pages domain.
rmSync('dist/CNAME', { force: true });
writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
writeFileSync('dist/_headers', '/*\n  X-Robots-Tag: noindex, nofollow\n');

import { spawnSync } from 'node:child_process';
import { writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { syncBuffer } from './sync-buffer.mjs';

export async function buildSite({ preview = false } = {}) {
  await syncBuffer();
  const env = { ...process.env };
  // The credential is used only by the importer, never passed to Astro/Vite.
  delete env.BUFFER_API_KEY;
  if (preview) { env.SITE_PREVIEW = 'true'; env.PUBLIC_SITE_PREVIEW = 'true'; }
  const result = spawnSync(process.execPath, ['node_modules/astro/astro.js', 'build'], { stdio: 'inherit', env });
  if (result.status !== 0) process.exit(result.status ?? 1);
  if (preview) {
    rmSync('dist/CNAME', { force: true });
    writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
    writeFileSync('dist/_headers', '/*\n  X-Robots-Tag: noindex, nofollow\n');
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await buildSite();

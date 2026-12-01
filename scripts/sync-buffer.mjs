import { readFile, writeFile, rename } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { fetchPublishedPosts } from './lib/buffer.mjs';

const snapshotUrl = new URL('../src/data/social-posts.json', import.meta.url);
const config = JSON.parse(await readFile(new URL('../src/data/buffer-config.json', import.meta.url), 'utf8'));

export async function syncBuffer() {
  if (!process.env.BUFFER_API_KEY) {
    console.log('Buffer: no build credential configured; using saved public posts.');
    return;
  }
  try {
    const posts = await fetchPublishedPosts({ apiKey: process.env.BUFFER_API_KEY, ...config });
    const snapshot = { updatedAt: new Date().toISOString(), posts };
    const temporary = new URL('../src/data/social-posts.json.tmp', import.meta.url);
    await writeFile(temporary, JSON.stringify(snapshot, null, 2) + '\n');
    await rename(temporary, snapshotUrl);
    console.log(`Buffer: refreshed ${posts.length} published LinkedIn posts.`);
  } catch {
    // Keep the previous snapshot intact, including after partial pagination failures.
    console.warn('Buffer refresh unavailable; using saved public posts. Check API access and build-secret configuration.');
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await syncBuffer();

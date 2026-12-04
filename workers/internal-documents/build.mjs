import { readFile, writeFile, readdir } from 'node:fs/promises';
import { resolve, dirname, basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const files = ['README.md', ...(await readdir(resolve(root, 'docs'), { withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name.endsWith('.md')).map(entry => `docs/${entry.name}`).sort(),
  'workers/project-inquiry/README.md'];
const entries = files.map(path => ({ path, id: path === 'README.md' ? 'site-overview' : path === 'workers/project-inquiry/README.md' ? 'project-inquiry' : basename(path, '.md').toLowerCase().replaceAll('_', '-') }));
const ids = new Map(entries.map(entry => [entry.path, entry.id]));
const md = new MarkdownIt({ html: false, linkify: true, typographer: false });
const renderOpen = md.renderer.rules.link_open || ((tokens, index, options, env, renderer) => renderer.renderToken(tokens, index, options));
md.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
  const token = tokens[index];
  const href = token.attrGet('href') || '';
  if (href && !href.startsWith('#') && !/^[a-z][a-z0-9+.-]*:/i.test(href) && !href.startsWith('//')) {
    const [file, hash] = href.split('#', 2);
    const target = relative(root, resolve(root, dirname(env.path), file)).replaceAll('\\', '/');
    const id = ids.get(target);
    if (id) token.attrSet('href', `/internal/documents?doc=${encodeURIComponent(id)}${hash ? `#${hash}` : ''}`);
    else if (!target.startsWith('..')) token.attrSet('href', `https://github.com/Young-Systems/site/blob/main/${target.split('/').map(encodeURIComponent).join('/')}${hash ? `#${hash}` : ''}`);
  }
  return renderOpen(tokens, index, options, env, renderer);
};
const seen = new Map();
md.renderer.rules.heading_open = (tokens, index, options, env, renderer) => {
  const title = tokens[index + 1]?.content || '';
  const base = title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');
  const count = seen.get(base) || 0;
  seen.set(base, count + 1);
  tokens[index].attrSet('id', count ? `${base}-${count}` : base);
  return renderer.renderToken(tokens, index, options);
};
const documents = [];
for (const entry of entries) {
  const content = await readFile(resolve(root, entry.path), 'utf8');
  const title = content.match(/^#\s+(.+)$/m)?.[1] || entry.path;
  seen.clear();
  documents.push({ ...entry, title, html: md.render(content, { path: entry.path }) });
}
await writeFile(resolve(here, 'generated.mjs'), `export default ${JSON.stringify(documents)};\n`);
console.log(`Built ${documents.length} documentation guides.`);

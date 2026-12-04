import assert from 'node:assert/strict';
import test from 'node:test';
import worker from './index.mjs';
import documents from './generated.mjs';

const url = 'https://young-systems.com/internal/documents';
const env = { ACCESS_AUD: 'unit-test-audience' };
const context = { access: { aud: 'unit-test-audience' } };
const request = (suffix = '', options, config = env, ctx = context) => worker.fetch(new Request(url + suffix, options), config, ctx);

test('does not serve any docs until Access authenticates the expected application', async () => {
  for (const [config, ctx] of [[{}, context], [env, {}], [env, { access: { aud: 'other' } }]]) {
    for (const suffix of ['', '?doc=projects']) {
      const response = await request(suffix, undefined, config, ctx);
      assert.equal(response.status, 403);
      assert.equal(await response.text(), 'Access required');
    }
  }
});
test('renders all current guides and their navigation, without indexing or caching', async () => {
  const response = await request();
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Cache-Control'), 'private, no-store');
  assert.match(response.headers.get('X-Robots-Tag'), /noindex/);
  const html = await response.text();
  for (const doc of documents) {
    assert.ok(html.includes(`?doc=${doc.id}`));
    const page = await request(`?doc=${doc.id}`);
    assert.equal(page.status, 200);
    assert.ok((await page.text()).includes(doc.html));
  }
  assert.ok(documents.some(doc => doc.path === 'docs/PROJECTS.md'));
  assert.ok(documents.some(doc => doc.path === 'workers/project-inquiry/README.md'));
  assert.ok(documents.find(doc => doc.id === 'site-overview').html.includes('/internal/documents?doc=projects'));
  assert.ok(!documents.some(doc => doc.path.includes('archive/')));
});
test('restricts the Worker to the intended route and read-only methods', async () => {
  assert.equal((await request('/not-found')).status, 404);
  assert.equal((await request('?doc=missing')).status, 404);
  assert.equal((await request('', { method: 'POST' })).status, 405);
  assert.equal(await (await request('', { method: 'HEAD' })).text(), '');
  assert.equal((await worker.fetch(new Request('https://example.com/internal/documents'), env, context)).status, 404);
});

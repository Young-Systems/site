const origin = 'https://young-systems.com';
const accessHost = 'youngsys.cloudflareaccess.com';

for (const path of ['/internal/documents', '/internal/documents/', '/internal/documents?doc=projects']) {
  const response = await fetch(origin + path, { redirect: 'manual', signal: AbortSignal.timeout(20_000) });
  const location = response.headers.get('location');
  // Only report safe status information; never log Access redirect query parameters.
  if (response.status !== 302 || !location || new URL(location, origin).hostname !== accessHost) {
    throw new Error(`Expected Cloudflare Access login redirect for ${path}; received HTTP ${response.status}.`);
  }
  console.log(`${path}: Cloudflare Access authentication required`);
}
const publicPage = await fetch(origin + '/', { redirect: 'manual', signal: AbortSignal.timeout(20_000) });
if (!publicPage.ok) throw new Error(`Public homepage returned HTTP ${publicPage.status}.`);
console.log('Public homepage remains accessible.');

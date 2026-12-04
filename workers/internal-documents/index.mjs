import documents from './generated.mjs';

const path = '/internal/documents';
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const headers = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src https:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
};
const css = `:root{color-scheme:dark;--bg:#090e16;--surface:#132638;--line:#36576f;--muted:#a1b3c4;--accent:#84d3ff}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:#eef4f9;font:16px/1.65 system-ui,sans-serif}a{color:var(--accent);text-underline-offset:3px}a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}header{border-bottom:1px solid var(--line);padding:1.5rem clamp(1rem,5vw,4rem);display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}header strong{font-size:1.2rem;letter-spacing:.04em}header span,.eyebrow{color:var(--accent);font-size:.8rem;letter-spacing:.12em;text-transform:uppercase}.layout{max-width:90rem;margin:auto;display:grid;grid-template-columns:minmax(13rem,20rem) minmax(0,1fr);gap:2rem;padding:2rem clamp(1rem,5vw,4rem)}nav{align-self:start;position:sticky;top:1.5rem}nav ul{list-style:none;margin:0;padding:0}nav li{margin:.4rem 0}nav a{display:block;padding:.65rem;border-radius:.4rem;text-decoration:none;color:var(--muted);overflow-wrap:anywhere}nav a[aria-current],nav a:hover{background:var(--surface);color:var(--accent)}main{min-width:0}h1,h2,h3{line-height:1.3;scroll-margin-top:1rem}h1{font-size:clamp(1.9rem,4vw,3rem);margin:.4rem 0 1rem}h2{border-bottom:1px solid var(--line);padding-bottom:.5rem;margin-top:2rem}p,li{overflow-wrap:anywhere}pre{overflow:auto;padding:1rem;background:#07121d;border:1px solid var(--line);border-radius:.45rem}code{font-family:ui-monospace,monospace;font-size:.9em}table{display:block;overflow:auto;border-collapse:collapse;width:100%;margin:1rem 0}th,td{border:1px solid var(--line);padding:.65rem;text-align:left}th{background:var(--surface)}blockquote{margin:1rem 0;border-left:3px solid var(--accent);padding-left:1rem;color:var(--muted)}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,17rem),1fr));gap:1rem}.card{display:block;padding:1.25rem;border:1px solid var(--line);background:var(--surface);border-radius:.75rem;text-decoration:none}.card strong{display:block;color:#eef4f9}.card span,.meta{color:var(--muted);font-size:.9rem}.card:hover strong{color:var(--accent)}footer{padding:1.5rem;text-align:center;color:var(--muted);border-top:1px solid var(--line)}img{max-width:100%}@media(max-width:700px){.layout{grid-template-columns:1fr;gap:1rem}nav{position:static}nav ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10rem),1fr));gap:.25rem}header{padding:1rem}.layout{padding:1rem}}`;

function page(selected) {
  const title = selected?.title || 'Internal documentation';
  const navigation = `<nav aria-label="Documentation"><p class="eyebrow">Guides</p><ul><li><a href="${path}"${selected ? '' : ' aria-current="page"'}>Overview</a></li>${documents.map(doc => `<li><a href="${path}?doc=${encodeURIComponent(doc.id)}"${selected?.id === doc.id ? ' aria-current="page"' : ''}>${escape(doc.title)}</a></li>`).join('')}</ul></nav>`;
  const content = selected ? `<p class="meta">Source: <code>${escape(selected.path)}</code></p>${selected.html}` : `<p class="eyebrow">Young Systems · Internal</p><h1>Documentation</h1><p>Current website maintenance, publishing, deployment, and operational guides from the repository.</p><div class="cards">${documents.map(doc => `<a class="card" href="${path}?doc=${encodeURIComponent(doc.id)}"><strong>${escape(doc.title)}</strong><span>${escape(doc.path)}</span></a>`).join('')}</div>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>${escape(title)} | Young Systems</title><style>${css}</style></head><body><header><strong>YOUNG SYSTEMS</strong><span>Internal documentation</span><a href="/">Public website</a></header><div class="layout">${navigation}<main>${content}</main></div><footer>Young Systems · Internal reference</footer></body></html>`;
}

export default {
  async fetch(request, env, ctx) {
    // The platform provides ctx.access only after Cloudflare Access authenticates
    // this invocation. Fail closed until the expected application AUD is configured.
    if (!env.ACCESS_AUD || !ctx?.access || ctx.access.aud !== env.ACCESS_AUD) {
      return new Response('Access required', { status: 403, headers });
    }
    const url = new URL(request.url);
    if (url.hostname !== 'young-systems.com' || ![path, `${path}/`].includes(url.pathname)) return new Response('Not found', { status: 404, headers });
    if (!['GET', 'HEAD'].includes(request.method)) return new Response('Method not allowed', { status: 405, headers: { ...headers, Allow: 'GET, HEAD' } });
    const id = url.searchParams.get('doc');
    const selected = id ? documents.find(doc => doc.id === id) : undefined;
    if (id && !selected) return new Response('Document not found', { status: 404, headers });
    return new Response(request.method === 'HEAD' ? null : page(selected), { headers });
  },
};

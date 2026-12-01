export const POSTS_QUERY = `query WebsitePosts($input: PostsInput!, $after: String) {
  posts(first: 100, after: $after, input: $input) {
    edges { node {
      id text status channelId sentAt schedulingType notificationStatus via externalLink
      assets { ... on ImageAsset { source status image { altText } } }
    } }
    pageInfo { hasNextPage endCursor }
  }
}`;

export function httpsUrl(value, linkedinOnly = false) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password) return null;
    if (linkedinOnly && url.hostname !== 'linkedin.com' && !url.hostname.endsWith('.linkedin.com')) return null;
    return url.href;
  } catch { return null; }
}

// Only these public fields can enter the site. No author/account information or API responses are saved.
export function normalizePosts(nodes, channelId, now = new Date()) {
  const unique = new Map();
  for (const post of nodes) {
    if (post.status !== 'sent' || post.channelId !== channelId || !['buffer', 'api'].includes(post.via)) continue;
    if (post.schedulingType !== 'automatic' && post.notificationStatus !== 'markedAsPublished') continue;
    const timestamp = Date.parse(post.sentAt);
    const url = httpsUrl(post.externalLink, true);
    if (!Number.isFinite(timestamp) || timestamp > now.valueOf() || !url || typeof post.text !== 'string' || !post.text.trim()) continue;
    const asset = post.assets?.find(item => item.status === 'ready' && httpsUrl(item.source));
    unique.set(url, {
      id: String(post.id), text: post.text.trim(), publishedAt: new Date(timestamp).toISOString(), url,
      image: asset ? { url: httpsUrl(asset.source), alt: asset.image?.altText || '' } : null,
    });
  }
  return [...unique.values()].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 100);
}

export async function fetchPublishedPosts({ apiKey, organizationId, channelId, fetchImpl = fetch }) {
  const nodes = [];
  let after = null;
  const cursors = new Set();
  for (let page = 0; page < 20; page++) {
    const response = await fetchImpl('https://api.buffer.com', {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(15000),
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ query: POSTS_QUERY, variables: { after, input: {
        organizationId, filter: { status: ['sent'], channelIds: [channelId] },
        sort: [{ field: 'dueAt', direction: 'desc' }],
      } } }),
    });
    // Never log response bodies or raw exceptions: providers may echo sensitive request details.
    if (!response.ok) throw new Error('Buffer request failed.');
    const result = await response.json();
    if (result.errors?.length) throw new Error('Buffer query failed.');
    const posts = result.data?.posts;
    if (!Array.isArray(posts?.edges) || typeof posts.pageInfo?.hasNextPage !== 'boolean') throw new Error('Invalid Buffer response.');
    nodes.push(...posts.edges.map(edge => edge.node));
    if (!posts.pageInfo.hasNextPage) return normalizePosts(nodes, channelId);
    after = posts.pageInfo.endCursor;
    if (!after || cursors.has(after)) throw new Error('Invalid Buffer pagination.');
    cursors.add(after);
  }
  throw new Error('Buffer pagination limit reached.');
}

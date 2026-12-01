import test from 'node:test';
import assert from 'node:assert/strict';
import { fetchPublishedPosts, normalizePosts, httpsUrl } from './buffer.mjs';

const channelId = 'company-linkedin';
const post = (overrides = {}) => ({
  id: 'published', channelId, text: 'Published company update', sentAt: '2026-11-01T13:00:00Z',
  status: 'sent', via: 'buffer', schedulingType: 'automatic',
  externalLink: 'https://www.linkedin.com/feed/update/urn:li:share:123', assets: [], ...overrides,
});
const page = (nodes, hasNextPage = false, endCursor = null) => ({
  ok: true, json: async () => ({ data: { posts: { edges: nodes.map(node => ({ node })), pageInfo: { hasNextPage, endCursor } } } }),
});

test('excludes drafts, queued posts, other channels, network imports, and future dates', () => {
  const nodes = [post(), post({status:'draft'}), post({status:'scheduled'}), post({channelId:'personal'}),
    post({via:'network'}), post({sentAt:'2099-01-01'}), post({sentAt:null}),
    post({schedulingType:'notification',notificationStatus:'notified'})];
  assert.equal(normalizePosts(nodes,channelId).length,1);
  assert.equal(normalizePosts([post({schedulingType:'notification',notificationStatus:'markedAsPublished'})],channelId).length,1);
});

test('deduplicates and saves only public fields in newest-first order', () => {
  const posts=normalizePosts([post({author:{email:'private@example.com'},secret:'private'}),post(),
    post({id:'newer',sentAt:'2026-11-02T13:00:00Z',externalLink:'https://www.linkedin.com/feed/update/urn:li:share:456'})],channelId);
  assert.equal(posts.length,2); assert.equal(posts[0].id,'newer');
  assert.deepEqual(Object.keys(posts[1]),['id','text','publishedAt','url','image']);
  assert(!JSON.stringify(posts).includes('private'));
});

test('rejects unsafe links and accepts only LinkedIn post destinations', () => {
  for (const url of ['javascript:alert(1)','http://www.linkedin.com/test','https://linkedin.com.evil.example/test','https://secret@linkedin.com/test']) {
    assert.equal(normalizePosts([post({externalLink:url})],channelId).length,0);
  }
  assert.equal(httpsUrl('data:image/svg+xml,abc'),null);
});

test('paginates with server-side sent/channel filters and server-only authorization', async () => {
  const requests=[];
  const posts=await fetchPublishedPosts({apiKey:'test-only-token',organizationId:'company',channelId,
    fetchImpl:async (url, options) => {
      requests.push({url,options});
      return requests.length===1 ? page([post()],true,'next') : page([post({id:'second',externalLink:'https://linkedin.com/posts/second'})]);
    }});
  assert.equal(posts.length,2);
  assert.equal(requests.length,2);
  assert.equal(requests[0].url,'https://api.buffer.com');
  assert.equal(requests[0].options.redirect,'error');
  assert.equal(requests[0].options.headers.Authorization,'Bearer test-only-token');
  const first=JSON.parse(requests[0].options.body);
  assert.deepEqual(first.variables.input.filter,{status:['sent'],channelIds:[channelId]});
  assert.equal(JSON.parse(requests[1].options.body).variables.after,'next');
  assert(!JSON.stringify(posts).includes('test-only-token'));
});

test('rejects partial or malformed API results instead of replacing the saved feed', async () => {
  await assert.rejects(fetchPublishedPosts({apiKey:'test-only-token',organizationId:'company',channelId,
    fetchImpl:async()=>({ok:true,json:async()=>({errors:[{message:'provider-echo test-only-token'}]})})}),error=>!error.message.includes('test-only-token'));
  await assert.rejects(fetchPublishedPosts({apiKey:'test-only-token',organizationId:'company',channelId,
    fetchImpl:async()=>({ok:false})}));
  await assert.rejects(fetchPublishedPosts({apiKey:'test-only-token',organizationId:'company',channelId,
    fetchImpl:async()=>page([post()],true,'repeated')}),/pagination/);
});

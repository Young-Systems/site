# Published LinkedIn posts

The homepage displays the latest three company posts. Resources → Updates (`/updates`) displays up to 100 recent posts, newest first, with full text and links to the originals. Current company posts were imported from the connected Buffer account for the initial beta.

Only posts from the configured Young Systems company LinkedIn channel that Buffer reports as sent are eligible. Drafts, queued posts, failed posts, other channels, and posts ingested from the network are excluded. Reminder-based posts must be marked as published. A valid sent timestamp and HTTPS LinkedIn link are required. Images are optional; video/document posts display their text and link to LinkedIn.

## Credentials

Create an API key in Buffer Settings → API. Do not paste it in chat, commit it, or place it in any PUBLIC_ variable.

- GitHub repository → Settings → Secrets and variables → Actions → New repository secret: name `BUFFER_API_KEY`, value the API key. The existing Pages workflow already references this secret on the beta branch. It takes effect for production after the reviewed changes are merged to main.
- Cloudflare → Workers & Pages → your beta Pages project → Settings → Variables and Secrets: add `BUFFER_API_KEY` as a Secret in the Production environment (the beta branch is this separate project's production branch). Apply the same secret to Preview only if you use additional preview branch builds. Trigger a new deployment after adding it.

GitHub secrets are not automatically available to Cloudflare builds. Do not include this key in wrangler files, public environment variables, source files, or browser JavaScript. Organization and channel IDs in `src/data/buffer-config.json` are routing identifiers, not credentials.

The importer reads the key only from the build environment, sends it in an Authorization header to the fixed Buffer API origin, and rejects redirects. Only whitelisted public post fields are saved. The build wrapper removes BUFFER_API_KEY from the environment passed to Astro/Vite. API bodies and raw errors are never logged.

## Refresh behavior

Both `npm run build` and `npm run build:beta` refresh the snapshot before building. `npm run sync:buffer` refreshes it without building. No browser makes authenticated API calls.

- Beta refreshes when Cloudflare rebuilds, including on pushes to beta and manual deployment retries. It does not poll Buffer between builds.
- Once merged to main, the existing GitHub Pages rebuild schedule (roughly every ten minutes, subject to GitHub Actions delays) refreshes production automatically.
- Until a key is configured, builds use the committed snapshot. An API error or pagination failure preserves that snapshot and emits a credential-free warning instead of breaking the website.
- Build-time snapshots are not committed automatically. A failed later build uses the committed snapshot, which may be older than the most recent successful deployment. This favors website availability over blocking unrelated publishing during an API outage.
- The archive is a recent-post view, not permanent archival storage. Deleted posts disappear on the next successful refresh if Buffer stops returning them. Buffer does not necessarily detect deletions made directly on LinkedIn.

## Verification

Run `npm run test:buffer`, `npm run check`, and `npm run build:beta`. Tests cover publication eligibility, channel filtering, unsafe URLs, pagination, whitelisted public fields, deduplication, and error handling. A live direct-API refresh still needs the owner's build secret; the ChatGPT Buffer connection does not expose a reusable API key to website builds.

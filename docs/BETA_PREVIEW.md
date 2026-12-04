# Browser-accessible beta

The public site stays on GitHub Pages, deployed only from `main`. A separate Cloudflare Pages project builds the `beta` branch. Reviewing the beta needs only a web browser; no local checkout is needed.

## One-time Cloudflare setup

1. In Cloudflare Workers & Pages, create a **Pages** project using the Git integration.
2. Connect `Young-Systems/site`. Restrict GitHub repository access to this repository.
3. Name the project `young-systems-beta` (or another available name).
4. Set its **production branch to `beta`**. Here, “production” means the stable beta hostname for this separate project. GitHub Pages still serves the real website from `main`.
5. Set build command to `npm run build:beta`, output directory to `dist`, and root directory to the repository root. Use Node 22 or newer.
6. Under branch controls, disable preview branch deployments if you only want the stable beta site.
7. Deploy. Open the returned `pages.dev` URL and confirm the Beta preview banner, Projects page, and availability wording.
8. Under this Pages project's Custom domains, add `test-website.cloud.young-systems.com`. Complete the DNS setup offered by Cloudflare and wait for the domain to become Active. Leave the records for `young-systems.com` unchanged.

Do not configure the production inquiry endpoint or Turnstile key on beta. Beta always simulates inquiry submissions locally, even if an endpoint is configured; it never calls the production endpoint or opens an email draft. Production retains its endpoint or email fallback configuration.

To review the inquiry confirmation without sending an email, visit `/services#inquiry` on beta, complete the required fields with test data, and select **Send test inquiry**. The simulated submission resets the form and opens the same confirmation dialog used after an accepted production submission, with a beta-only notice. Confirm the dialog is visible, dismissible with Done or Escape, and usable on mobile. Production builds omit the simulation mode and notice.

## Daily review and release

- Commit proposed changes to `beta` using GitHub in a browser or an editor. Cloudflare automatically rebuilds it on each push.
- Open the beta hostname on your phone or laptop to review the result.
- For portfolio changes, use the verification checklist in [Maintaining the project portfolio](PROJECTS.md), including existing case-study diagrams when shared components change.
- Open a pull request from `beta` to `main`. Merge only after review and approval. Merging triggers the existing GitHub Pages production deployment.
- Check the **Deploy to GitHub Pages** action on `main` and the production URL after the deployment completes.
- Before starting later work, sync `beta` with `main` so the preview includes production fixes.
- The production scheduled rebuild continues to publish articles at their publication times. The beta build shows all non-draft articles, including scheduled articles, immediately; drafts remain excluded.

Beta builds add a visible banner, a robots meta tag, a disallow-all robots.txt, and Cloudflare's X-Robots-Tag header; no sitemap or production CNAME is emitted. These are indexing controls, not authentication. The beta is public unless access protection is configured separately. Keep confidential drafts out of public previews.

## Local validation

```sh
npm ci
npm run check
npm run build
npm run build:beta
```

`npm run build` retains normal article publication timing, production metadata, and sitemap generation. `npm run build:beta` sets `SITE_PREVIEW=true` only for that build and defaults the site URL to the requested beta domain. To test a different beta hostname, configure the build variable `SITE_URL` to that HTTPS origin.

References:
- https://developers.cloudflare.com/pages/get-started/git-integration/
- https://developers.cloudflare.com/pages/configuration/branch-build-controls/
- https://developers.cloudflare.com/pages/configuration/custom-domains/

# Internal documentation hub

The internal hub lives at `https://young-systems.com/internal/documents`. It is a separate Cloudflare Worker, not an Astro page: the public GitHub Pages deployment must never include a copy of the hub. Cloudflare Access supplies authentication and the Worker denies requests unless the authenticated application audience matches its configured `ACCESS_AUD`.

The guides themselves are already in the public GitHub repository. Protecting this hub restricts access to its website interface, not to the underlying public Markdown. Do not add confidential documents, credentials, tokens, or client data to this repository. Move genuinely private material to an appropriately restricted repository or store before including it in a private portal.

## Source and updates

The build automatically includes the root `README.md`, current Markdown guides directly under `docs/`, and `workers/project-inquiry/README.md`. Historical material under `docs/archive/` is excluded. Edit the original guides; do not edit generated content. A Worker rebuild/deployment is needed after changes to those files, independently of the public website build.

## Initial configuration

1. Verify that `young-systems.com` is proxied through Cloudflare and that the dedicated route does not conflict with another Worker route. Do not change the public website's DNS or origin configuration.
2. In Cloudflare Zero Trust, create a self-hosted Access application for `young-systems.com/internal/documents`. Ensure the route and trailing-slash form are covered. Reuse the owner's existing Access Allow policy; do not add a Bypass or unrestricted Allow policy. The query-string document URLs stay on the same protected route.
3. Copy the Access application's AUD (Application Audience) tag. This identifier is not a password. Add a Worker variable named `ACCESS_AUD` with that exact value. The Worker denies all requests if this variable or its matching authenticated Access context is absent.
4. Deploy the dedicated Worker from the reviewed source (see below). It uses only the specified route, with `workers.dev` and preview URLs disabled. Do not enable other public endpoints. If using Worker-level Access instead of a path application, protect all traffic and use that application's AUD; do not configure a more-specific Bypass route.
5. Confirm in a signed-out/private browser that the URL prompts for Access authentication or denies access. Then authenticate with an allowed identity and verify the overview, each guide, and the trailing-slash and `?doc=projects` URLs. Verify that the public website and its project inquiry form still work as before. The hub should respond with `Cache-Control: private, no-store` and `X-Robots-Tag: noindex, nofollow, noarchive`.

The Worker fails closed before serving any guide if Access is missing or misconfigured. Do not deploy a temporary public version to troubleshoot access.

## Build and deploy

From the repository root, check out the reviewed branch and then:

```sh
cd workers/internal-documents
npm ci
npm test
npx wrangler deploy --var "ACCESS_AUD:REPLACE_WITH_APPLICATION_AUDIENCE"
```

Run Wrangler using an authorized Cloudflare account. Replace the placeholder with the application's actual audience tag. The Worker configuration preserves dashboard variables across deployments; keep the AUD configured. The build compiles Markdown into a bundled module; the generated file is ignored in Git and not copied to the public site's `dist/`.

## Automated deployments

GitHub Actions workflow `.github/workflows/deploy-internal-documents.yml` builds, tests, and deploys the documentation Worker independently of the public website. It runs only for `main`, when current guide files, Worker files, or the workflow change, and supports manual execution from the Actions tab. Archived guides and unrelated website changes do not trigger it. The workflow checks the public Access redirect before and after deployment; it never changes Access policies or deploys an unprotected preview.

One-time configuration:

1. In Cloudflare, create an API token specifically for the deployment. Grant Worker deployment permissions (Workers Scripts Edit, or the current Worker Editor equivalent) for the owning account, restricted to the documentation Worker where supported. Grant Workers Routes Write only for the `young-systems.com` zone if needed to reconcile the configured route. Include Account Settings Read and Zone Read only if required for Wrangler's account/zone discovery. Do not grant Access policy administration, DNS editing, or unrelated product permissions.
2. In GitHub repository **Settings > Secrets and variables > Actions > Repository secrets**, create `INTERNAL_DOCS_CLOUDFLARE_API_TOKEN` containing the token and `INTERNAL_DOCS_CLOUDFLARE_ACCOUNT_ID` containing the Cloudflare account ID. Never commit the token or enter it into chat.
3. Confirm the existing Worker has `ACCESS_AUD` configured and the intended Access Allow policy applies to `young-systems.com/internal/*` (or the exact documentation path). `keep_vars: true` in Wrangler preserves the existing dashboard variable during CI deployment.
4. In GitHub **Actions > Deploy internal documentation Worker**, choose **Run workflow** on `main`. Review the build, tests, preflight protection check, deployment, and post-deployment protection check. Sign in to the hub after the first successful automated run to confirm authenticated content is also available.

The workflow uses the known Access login hostname `youngsys.cloudflareaccess.com`. If the team's Access hostname changes, update `verify-access.mjs` in the same reviewed change; the safety check intentionally fails on unexpected redirects. If deployment fails, inspect the job output without exposing credentials. Manual deployment remains available using the commands above. Avoid configuring a second automatic Cloudflare Workers build at the same time, which could produce competing deployments.

## Verification

`npm test` builds the documentation bundle and checks that absent or incorrect Access contexts receive a denial, that each guide renders, and that unrelated paths and non-read methods are rejected. These local tests do not replace the sign-in and signed-out checks against the live Cloudflare configuration.

# Project inquiry email

`email.mjs` renders the HTML sent by the existing project inquiry Worker. It uses the website's navy/cyan theme, static branding, separate organization/project sections, and a reply button. `preview.html` is a rendered example with sample data only; open it in a browser for a visual review. It is not a live inquiry or an email-client compatibility test.

The template uses inline styles, HTML tables, and system fonts. The logo is loaded from the live site's public image URL; clients that block remote images show the YOUNG SYSTEMS alt text. Rounded corners are optional decoration and may render square in some clients.

All submitted values remain HTML-escaped. Details retain line breaks, reply links remain URL-encoded, and the existing plain-text body, subject, Reply-To header, fixed recipient, Turnstile verification, rate limiting, and delivery settings are unchanged. No API keys are included in this template or its preview.

## Verify

From the repository root:

```powershell
node --test workers/project-inquiry/index.test.mjs
```

Tests mock delivery. No email is sent by this command.

## Deploy after review

This Worker is deployed separately from the Astro website. Merging website changes or rebuilding GitHub Pages/Cloudflare Pages does not update it.

Use the reviewed branch or merge the approved changes into main, pull that source, then deploy with an authenticated Cloudflare account:

```powershell
Set-Location workers/project-inquiry
npx wrangler deploy
```

The existing Worker is `young-systems-project-inquiry`; its configuration keeps the destination at `info@young-systems.com`. Preserve its existing secrets and rate limiter. Do not paste SMTP2GO or Turnstile secrets into source files. The new layout is active only after this Worker deployment succeeds.

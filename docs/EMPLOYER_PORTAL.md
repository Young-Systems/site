# Employer portal: resume, portfolio, and deployment

## Overview

`https://employers.young-systems.com/` is the employer-facing entry point. It is distinct from the Young Systems consulting website, and presents two choices: view the resume or explore the engineering portfolio. Share the homepage URL with recruiters and potential employers.

| Environment | URL or location |
| --- | --- |
| Production employer homepage | https://employers.young-systems.com/ |
| Production resume | https://employers.young-systems.com/resume/ |
| Production portfolio | https://employers.young-systems.com/portfolio/ |
| Beta employer portal | https://site-bxb.pages.dev/employers/ |
| Repository | [Young-Systems/site](https://github.com/Young-Systems/site) |

Beta uses the existing protected Cloudflare Pages preview. Production is a separate Pages project built from the same repository. The employer portal is not in the consulting site's navigation or sitemap and carries noindex directives. These are discovery controls, not authentication. The GitHub repository and published resume are public.

## Update the resume

Maintain both of these files in the same change:

| File | Purpose |
| --- | --- |
| [src/data/employer-resume.json](../src/data/employer-resume.json) | Responsive web resume |
| [public/employers/resume/Samuel_Young_Resume.pdf](../public/employers/resume/Samuel_Young_Resume.pdf) | Downloadable two-page PDF (or current approved page count) |

### Web version

Edit the existing JSON file rather than the Astro page. Its fields are:

- `name`, `headline`, `location`, `linkedIn`, `summary`: personal profile and introduction.
- `skills`: array of objects with `category` and `details`.
- `experience`: most recent role first, with `role`, `employer`, `date`, and an array of `bullets`. An optional `previous` string records an earlier title and date at the same organization.
- `certifications`: array of certification strings; keep dates and active status accurate.

Example shape for adding an experience entry (replace these placeholders with truthful, approved content):

```json
{
  "role": "Job title",
  "employer": "Employer name",
  "date": "Remote | Month YYYY - Present",
  "bullets": [
    "Describe a verifiable contribution and outcome."
  ]
}
```

Keep valid JSON (double quotes, commas between entries, no trailing commas or comments). The layout in `src/pages/employers/resume/index.astro` renders the data automatically. Only edit that page for structural or styling changes.

### Downloadable version

1. Export the updated, approved resume to PDF.
2. Review it for accuracy, legibility, page breaks, and accidental personal or client information.
3. Replace `public/employers/resume/Samuel_Young_Resume.pdf` with the revised PDF. Keep the exact case-sensitive name and folder.
4. Ensure the PDF and JSON describe the same roles, dates, skills, achievements, and certifications. The web resume does not generate the PDF automatically; both files must be updated together.

Use a public-safe resume: omit private phone numbers, home address, personal email, client identities, confidential details, and credentials. A public LinkedIn profile is already included. Deleting a file from the latest Git revision does not remove prior commits from public history.

### Review and publish

1. Sync `beta` with `main` before editing.
2. Commit both resume files to `beta` and push.
3. Open the beta employer homepage, select **View my resume**, and check all sections on desktop and mobile.
4. Test **View PDF** and **Download PDF**. Verify both open or download the new file, then compare its content against the web resume. Check browser printing if the web layout changed.
5. Open a pull request from `beta` to `main`. Merge only after owner approval.
6. Confirm the GitHub Pages production workflow and the employer Cloudflare Pages deployment succeed. Recheck the live resume, PDF links, and employer homepage. No DNS change is needed for routine resume updates.

See [Beta preview and release workflow](BETA_PREVIEW.md) for the overall release process.

## Maintain the engineering portfolio

The employer portfolio reuses the centralized project data in [src/data/projects.ts](../src/data/projects.ts) and published blog content. It groups projects by professional and lab categories and displays the six most recent published articles. Scheduled articles do not appear before their actual publication date, including in the employer beta view.

- Add or edit projects in the shared data file. See [Maintaining the project portfolio](PROJECTS.md) for classifications, featured projects, case studies, and diagrams.
- Give a project a valid `href` to expose its case-study button. Projects without a destination still appear as informational cards.
- Publish articles using the [Blog publishing guide](BLOG_GUIDE.md). If an article becomes eligible after the last employer Pages build, trigger a fresh employer deployment so the list includes it.
- Keep employer resume certifications synchronized separately with the public certifications data when applicable.

### Return navigation

The portfolio adds `from=employers` and a `returnAnchor` parameter to internal case-study and article links. The shared `BaseLayout.astro` detects this source marker, displays a return button at the top and bottom of the destination, and links back to the eligible portfolio card. The return destination is fixed to the authorized employer portfolio (the beta portal during beta review); arbitrary external URLs are not accepted.

This is navigation context, not visitor analytics. No personal identifiers are collected by this feature. Visitors arriving directly at a project or article do not see the employer-specific navigation.

After changing the portfolio or shared layout, verify that a case study and an article open in the same tab, both return buttons appear, and returning takes the visitor to the correct card. Also verify a direct case-study visit has no employer return banner.

## Cloudflare Pages configuration

The dedicated employer build script is [scripts/build-employers.mjs](../scripts/build-employers.mjs). It builds Astro, copies the employer subtree and required assets to `dist-employers`, and applies noindex headers. The same directory structure supports the standalone homepage, resume, portfolio, and PDF.

For a new production employer Pages project, use these settings:

| Setting | Value |
| --- | --- |
| Project name | young-systems-employers (or the actual assigned name) |
| Git repository | Young-Systems/site |
| Production branch | main |
| Framework preset | Astro |
| Build command | `node scripts/build-employers.mjs` |
| Build output directory | `dist-employers` |
| Root directory | Repository root |
| Node version | 22 or newer |

1. In Cloudflare **Workers & Pages**, create a separate Pages project connected to the existing repository. Do not repurpose the protected beta project.
2. Deploy and verify the root homepage, resume, portfolio, and PDF on the assigned Pages hostname.
3. Under the new project's **Custom domains**, add `employers.young-systems.com`.
4. Confirm Cloudflare's DNS change. The expected record is a CNAME named `employers` pointing to the new project's actual `*.pages.dev` hostname (for example, `young-systems-employers.pages.dev`). Do not create the CNAME before associating the custom domain, and do not change the existing public site or beta records.
5. Wait for the custom domain to be Active. Confirm HTTPS and the employer homepage work in a signed-out browser without an Access login prompt. Keep any existing Access protections for beta and internal documentation in place.

Do not configure beta-only environment overrides, inquiry secrets, or production inquiry settings for the employer project. The dedicated build does not need them. Under branch deployment controls, disable preview builds for this separate production project if the existing beta site is sufficient.

References:
- https://developers.cloudflare.com/pages/configuration/build-configuration/
- https://developers.cloudflare.com/pages/configuration/custom-domains/
- https://developers.cloudflare.com/pages/configuration/monorepos/

## Local validation

From the repository root, run:

```sh
npm ci
npm run check
npm run build:beta
node scripts/build-employers.mjs
```

The standalone output must contain `dist-employers/index.html`, `dist-employers/resume/index.html`, `dist-employers/portfolio/index.html`, and `dist-employers/resume/Samuel_Young_Resume.pdf`. Verify the portrait and favicon load. To troubleshoot a missing page, check the Pages project's build command and output directory before changing DNS.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Outdated experience on the webpage | Confirm the JSON change is on `main` and the employer Pages deployment succeeded. |
| PDF differs from the webpage | Replace the PDF and JSON in the same release; test with a fresh browser session. |
| Employer homepage shows the business site | Confirm the custom domain is on the dedicated employer Pages project and its output is `dist-employers`. |
| Case-study return button is missing | Open from the employer portfolio and check that the source parameters remain in the address bar. Check the main website deployment as well as Pages. |
| Custom domain fails to resolve | Confirm the domain's association, CNAME target, and certificate status in the employer Pages project. |
| Unexpected Access prompt for employers | Review the production hostname's Access application scope; do not remove or weaken the existing beta/internal portal protection. |

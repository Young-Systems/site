# Young Systems

Source for [young-systems.com](https://young-systems.com), a business and technical portfolio site built with Astro.
## Business, Limited availability, and Portfolio modes

All three modes use the same logo, dark blue theme, layout, article library, certifications, and projects. The Projects page organizes engineering experience by service area, with separate professional and lab project filters.

The owner controls the deployment mode in `src/data/site.ts`: change the default (currently `business`) to `limited` or `portfolio`, then rebuild and deploy. Alternatively set `PUBLIC_SITE_MODE=portfolio` in the build environment (this overrides the file). Accepted values are `business`, `limited`, and `portfolio`; invalid values fail the build.

- **Business**: service-led homepage, eight service areas, MSP partnership messaging, business navigation and metadata, and project inquiry form. `/contact` redirects to `/services`.
- **Limited availability**: service-led Business layout with prominent evening/weekend availability, advance scheduling expectations, and inquiry guidance. Daytime coverage and immediate incident response are outside this availability.
- **Portfolio**: personal engineering homepage, projects and articles, personal About navigation and contact links. Service promotion and the inquiry form are omitted, including on direct visits to `/services`.

This is an owner configuration switch rather than a public visitor preference. Portfolio mode does not expose a button to switch back into advertising services. The existing `servicesConfig.acceptingProjects` now follows this mode automatically.

Preview any mode locally:

```sh
PUBLIC_SITE_MODE=limited npm run dev
PUBLIC_SITE_MODE=business npm run dev
PUBLIC_SITE_MODE=portfolio npm run dev
```

Changes take effect after restarting the dev server or rebuilding the deployment. Keep any deployment environment override aligned with the desired mode. The inquiry Worker has its own configuration and lifecycle; switching the website to Portfolio removes the form but does not shut down a separately deployed Worker.

## Maintaining the portfolio

- [Adding and categorizing projects, case studies, and diagrams](docs/PROJECTS.md)
- [Certifications and portfolio maintenance](docs/PORTFOLIO_GUIDE.md)
- [Employer portal: resume, portfolio, and deployment](docs/EMPLOYER_PORTAL.md)
- [Blog publishing guide](docs/BLOG_GUIDE.md)
- [LinkedIn/Buffer feed configuration](docs/BUFFER_FEED.md)
- [Beta preview and release workflow](docs/BETA_PREVIEW.md)
- [Project inquiry Worker and email template](workers/project-inquiry/README.md)
- [Internal documentation hub and Cloudflare Access configuration](docs/INTERNAL_DOCUMENTS.md)

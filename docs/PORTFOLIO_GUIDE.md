# Projects and certifications guide

Projects and certifications are maintained through centralized data files. Pages and homepage cards are generated automatically.

## Add a project

See [Maintaining the project portfolio](PROJECTS.md) for the current project schema, required service categories, professional/lab filters, featured projects, case-study pages, and optional diagrams. It is the authoritative guide for project data and diagram configuration.

## Add a certification

1. Download the official badge image.
2. Give it a lowercase, hyphenated filename such as `azure-administrator.png`.
3. Save it under `public/images/certifications/`.
4. Open `src/data/certifications.ts` and add an entry:

```ts
{
  name: 'Azure Administrator Associate',
  issuer: 'Microsoft',
  issued: 'October 2026',
  expires: 'October 2027',       // Optional
  credentialId: 'ABC123',       // Optional
  credentialUrl: 'https://learn.microsoft.com/credentials/example', // Optional
  image: '/images/certifications/azure-administrator.png',
},
```

- Keep the newest certification first.
- `credentialUrl` displays the **Show credential** button.
- `credentialId` is intended only for public verification IDs.
- Do not store account credentials, private keys, access tokens, or private certificate files in the repository.

## Validate and publish

```bash
npm run check
npm run build
npm run build:beta
```

Synchronize `beta` with `main` before editing. Commit only your intended changes to `beta`, push for preview, then merge an approved pull request into `main` to trigger GitHub Pages. See [Beta preview and release workflow](BETA_PREVIEW.md).

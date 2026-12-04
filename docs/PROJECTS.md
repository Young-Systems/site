# Maintaining the project portfolio

The Projects page presents engineering experience by service area. Professional and lab work are independent project types, so a lab project can demonstrate the same skills as a professional engagement without implying it was client work.

## Add a project card

Edit `src/data/projects.ts` and add an object to the exported `projects` array. The Projects page, homepage, and related service links are generated from this data; ordinary project additions require no page-template or CSS edits.

Example (illustrative only; replace the details with verified project information):

```ts
{
  category: 'professional',
  services: ['endpoints', 'identity'],
  title: 'Microsoft Intune Deployment',
  description: 'Designed and implemented device enrollment and configuration policies, with pilot validation and administrator handoff.',
  tags: ['Intune', 'Entra ID', 'Windows'],
  status: 'Completed',
  featured: false,
},
```

| Field | Purpose |
| --- | --- |
| `category` | `professional` for work delivered or developed in a business environment; `lab` for personal/testing projects. |
| `services` | Non-empty array of service keys (see below). The first key is the primary category; other keys are related categories. |
| `title` | Short, descriptive project name. |
| `description` | Accurate summary of the work, ideally including the scope, contribution, and outcome. |
| `summary` | Optional shorter description for compact homepage cards. |
| `tags` | Technologies used. Keep these focused and recognizable. |
| `status` | Human-readable status; existing conventions include `Completed`, `In progress`, and `Operating`. |
| `href` | Optional case-study path or public external project URL. Omit if there is no detail page. |
| `featured` | Set to `true` to include the project among the homepage's first three featured cards, in array order. |

## Engineering categories

Choose the primary service based on the main outcome, not merely the technologies involved. Add secondary services when the work genuinely demonstrates those capabilities. Do not duplicate an entry to make it appear in multiple categories.

| Service key | Project category | Corresponding service offering |
| --- | --- | --- |
| `migration` | Migration Engineering | Migrations |
| `automation` | Automation Engineering | Automation as a Service |
| `infrastructure` | Cloud & Infrastructure Engineering | Cloud & systems administration |
| `identity` | Identity & Access Management | Entra ID & identity security |
| `endpoints` | Endpoint Management | Intune deployment & endpoint management |
| `integrations` | Integration Engineering | Integrations & identity lifecycle |
| `msp-tools` | MSP Tooling | Autotask, Datto RMM & IT Glue |
| `planning` | Assessments & Project Planning | Assessments & project planning |

The default Projects view shows each project once in its primary category. Filtering to a specific engineering category also includes secondary matches. Categories with no projects are omitted automatically; adding the first matching project makes that category available. Service detail sections automatically link to their matching projects via `/projects?service=<key>`.

For changes to the service taxonomy itself, update `projectServices` in `src/data/projects.ts` and check the corresponding `serviceIndex` against the ordering of `services` in `src/data/services.ts`. Keep existing keys stable to preserve filter URLs and service-section links.

## Add a full case study (optional)

Use a case study when a project has enough substance to describe the challenge, your contribution, and the outcome. A project can be listed without one.

1. Add an object to `caseStudies` in `src/data/caseStudies.ts` using the existing studies as templates. Provide a unique lowercase, hyphen-separated `slug`, `title`, `summary`, `role`, `kind`, `tags`, `problem`, `approach`, `result`, and `highlights` (an array of `{ label, value }` objects).
2. Set the matching project's `href` to `/projects/<slug>` in `src/data/projects.ts`. The static route `src/pages/projects/[slug].astro` generates the page automatically from the case-study data. Matching the path exactly enables related service and project links.
3. Choose an optional `diagram` key as described below. The `kind` field controls the page intro icon, not the diagram. The matching project's category controls professional versus lab wording, and its primary service controls the inquiry destination (migration, integrations, or general inquiry).
4. Confirm the new card opens the correct page, the case study accurately describes the project, and related service links work.

Do not publish confidential client/employer names, identifying infrastructure details, credentials, or unsupported outcome metrics. Clearly identify lab work as such and accurately represent personal contributions; professional experience is not necessarily a Young Systems client engagement.

## Configure a case-study diagram (optional)

In `src/data/caseStudies.ts`, set `diagram` to one of the following keys, or omit it/use `null` for a study without a diagram:

| Diagram key | Visual |
| --- | --- |
| `migration` | Dedicated Microsoft 365 migration stages component with expandable details. |
| `msp-integration` | Conceptual MSP platform integration flow. |
| `identity-lifecycle` | HR request, standardized ticket, webhook, automation, and identity lifecycle outcomes. |

For a new sequential workflow, add a uniquely named entry to `workflowDiagrams` in `src/data/caseStudyDiagrams.ts`. For example:

```ts
'example-workflow': {
  eyebrow: 'Illustrative workflow',
  title: 'From request to delivery.',
  description: 'A conceptual view of the project workflow.',
  steps: [
    { title: 'Request', description: 'Capture the required information' },
    { title: 'Processing', incoming: 'Validated request' },
    { title: 'Outcomes', items: ['Completed task', 'Documentation'] },
  ],
},
```

Then reference `diagram: 'example-workflow'` in the new case study. The type-safe diagram keys are derived from this registry, and `src/components/WorkflowDiagram.astro` automatically renders the ordered steps, directional arrows, optional incoming arrow labels, and optional groups of tools or outcomes. No page-template or CSS edits are needed. Keep labels concise and verify the flow only depicts confirmed project details.

For a fundamentally different visual, create a dedicated component, register its key in the `CaseStudyDiagram` type, and dispatch it in `src/components/CaseStudyDiagram.astro`. Keep the case-study route independent of diagram implementation.

## Validate and release

1. Synchronize `beta` with the current `main` before starting new work.
2. Edit the project data on `beta` and run `npm ci` if dependencies are not installed, then `npm run check`, `npm run build`, and `npm run build:beta`.
3. Push to `beta` for review. Once deployed, review `/projects` on the beta website, including default grouping, primary and secondary category filtering, project-type filtering, empty results, mobile layout, service links, and any new case-study pages. Verify homepage placement if `featured` is enabled. For case-study diagrams, verify the correct diagram appears (or is omitted), arrow labels and workflow stages are accurate, and grouped items wrap without overflow on mobile. Check existing case studies when changing shared diagram components.
4. Promote to `main` only after approval, following [the beta release workflow](BETA_PREVIEW.md).

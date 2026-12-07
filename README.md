# namanraj.dev

Source for [namanraj.dev](https://namanraj.dev), the portfolio of Naman Raj, backend and infrastructure engineer.

## Stack

- Next.js 15 (App Router, server components), React 18, TypeScript
- Tailwind CSS with CSS-variable design tokens; dark and light themes
- Geist Sans and Geist Mono
- Playwright for end-to-end tests, Lighthouse CI for performance and accessibility budgets
- Deployed on Vercel

## How it is organised

| Path                            | What lives there                                                                         |
| ------------------------------- | ---------------------------------------------------------------------------------------- |
| `content/`                      | All copy as typed data: profile, experience, case studies, recognition                   |
| `content/snapshots/`            | Fallback data for the open-source table and writing list                                 |
| `lib/github.ts`, `lib/devto.ts` | Fetch merged pull requests and posts, revalidated daily                                  |
| `components/diagrams/`          | Architecture diagrams as SVG components, including the interactive canary diagram        |
| `app/`                          | Routes: home, `/work`, `/work/[slug]`, `/open-source`, `/writing`, `/resume`, `/contact` |
| `tests/`                        | Playwright tests, including a link checker                                               |

The open-source table is built from the GitHub Search API and restricted to an allowlist of upstream repositories (`content/oss.ts`). If GitHub is unreachable or rate limited, the committed snapshot is shown instead, so a build never fails on it.

## Running locally

```bash
npm install
npm run dev
```

Create `.env.local` for the contact form:

```bash
EMAIL_USER=you@gmail.com
EMAIL_PASS=your-gmail-app-password
# Optional: raises the GitHub API rate limit
GITHUB_TOKEN=
```

## Scripts

| Command             | What it does                                             |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Development server                                       |
| `npm run build`     | Production build                                         |
| `npm run lint`      | ESLint                                                   |
| `npm run typecheck` | TypeScript, no emit                                      |
| `npm run format`    | Prettier                                                 |
| `npm run test:e2e`  | Builds the site and runs the Playwright tests against it |
| `npm run snapshot`  | Refreshes the fallback data in `content/snapshots/`      |

## Updating content

- New role or project: edit the files in `content/`. The home page, the case-study pages and `/resume` all read from them.
- New case study: add an entry to `caseStudies` in `content/projects.ts` and, if it needs a diagram, a spec in `components/diagrams/specs.ts`.
- New upstream project: add it to `content/oss.ts` and to the list in `scripts/snapshot.mjs`, then run `npm run snapshot`.
- Resume PDF: replace `public/naman_resume.pdf`.

## CI

Every pull request runs formatting, lint, type-check, the end-to-end tests and a Lighthouse budget (`lighthouserc.json`). See `.github/workflows/ci.yml`.

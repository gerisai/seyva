# CLAUDE.md

Website for Fundación SEyVA (seyva.mx). Next.js 15 App Router + React 19, plain JavaScript (no TypeScript), Tailwind v4, statically exported and hosted on AWS S3 + CloudFront. Site content is in Spanish (`<html lang="es">`).

## Commands

- `npm run dev` — dev server (Turbopack)
- `npm run build` — static export to `dist/` (not `out/`)
- `npm run lint` — ESLint (next/core-web-vitals + storybook)
- `npm run storybook` — component explorer on :6006
- `npx vitest` — runs Storybook stories as tests in headless Chromium (Playwright); there are no other unit tests
- `npm run docs` — serves the docsify docs in `docs/`

## Layout

- `src/app/` — routes: `/`, `experiences`, `knowus`, `join`, `donate`, `programs`, `programs/[name]`, `stories/[name]`. `layout.js` wraps every page with `Header`/`Footer`.
- `src/components/` — reusable `.jsx` components (default export, `PropTypes` for props).
- `src/stories/` — one Storybook story per component (`*.stories.js`).
- `src/util/constants.js` — **all site content** (texts, links, images, programs, stories, quotes, form fields). Content changes usually happen here, not in components.
- `public/` — local static assets (icons, logos). Large media is served from `https://media.seyva.mx` (`baseAssetsUrl`).
- `infra/` — Terraform for AWS (S3, CloudFront, Route53, IAM). Remote state in the `tf-state-seyva` bucket.
- `docs/` — human-facing manual (Spanish), published to GitHub Pages.

## Key constraints

- **Static export only** (`output: "export"`): no server actions, API routes, middleware, or runtime-dynamic routes. Dynamic routes must define `generateStaticParams` sourced from `constants.js` (e.g. `programsDossier`, `stories`). Images use `unoptimized: true`.
- Import with the `@/` alias (`@/components/...`, `@/util/constants`).
- Add `"use client"` only for components that need state/events.
- When adding a component, add a matching story in `src/stories/`.

## More detail

- [Styling conventions & brand colors](.claude/docs/styling.md) — read before touching classes or colors.
- [Deployment & infrastructure](.claude/docs/deployment.md) — read before touching `.github/`, `infra/`, or build config.

# COMPREHENSIVE_INGESTION_GUIDE_v2_EXPANDED

This document is the canonical manifest and guide for ingesting, cataloging, and indexing component, icon, tooling, and observability repositories for the FE Asset Library of Alexandria. It was generated from the validated, DFW-aligned repository list and saved to docs/repos-manifest.csv.

Purpose
- Provide a single source-of-truth manifest of curated GitHub repositories aligned to the DFW production stack (Next.js 15, React 19, Tailwind CSS 4, TypeScript).
- Map each repo to lifecycle phases (pre-build, build, post-build), categories, and a short rationale.
- Serve as the input for agent ingestion and searchable index generation.

How to use
1. Review docs/repos-manifest.csv for the validated list of repositories and metadata.
2. To populate live metadata (stars, npm downloads, exact bundle sizes), run the provided metadata script (scripts/fetch-repo-metadata.js) locally or in CI. This README intentionally does not include secrets or environment-specific steps.
3. To ingest repositories into the local `repos/` folder, run: `bash scripts/clone-all-repos.sh <manifest.csv>` (the script reads docs/repos-manifest.csv by default).
4. Once repos are cloned, build the searchable index with: `npm run index-assets` and `npm run build-index`.

Structure of this guide
- Part I: Selection criteria & gates
- Part II: High-level manifest summary by category
- Part III: How to run ingestion & index generation (scripts and expected outputs)
- Part IV: Troubleshooting & known caveats

---

Part I — Selection criteria & gates

This manifest was produced using the following strict, DFW-aligned gates. Only repositories that pass all hard gates were included.

Hard gates (applied):
- Maintenance: repository must have a commit within the last 6 months.
- SSR-safe: repository must be safe to use in SSR environments (Next.js/edge). Repos that are not SSR-safe were excluded.
- React 19 / Next.js 15 compatibility: repositories with incompatible peerDependencies were excluded.
- Bundle size: small/medium/large bundle-size class is a primary selection signal; smaller footprint is preferred.
- License: permissive licenses preferred (MIT, Apache); GPL-like licenses flagged for review.

Classification tags
- Priority A: Popular, actively-maintained, production-proven repositories that fit the DFW stack.
- Priority B: Modern, minimal, or experimental repos that meet the adoption bar (>= 5k GitHub stars OR >=100k weekly npm downloads) and the hard gates.

Part II — High-level manifest summary by category
- Core stack: Next.js, React, Tailwind, TypeScript, Astro — foundation for all projects.
- Design system & UI: shadcn, Radix, Headless UI, DaisyUI, Lucide.
- Animation & Motion: GSAP, Framer Motion, Lottie, motionone.
- Backend & Hosting: Supabase, Cloudflare Wrangler, Resend, Umami.
- Data Fetching & State: TanStack Query, SWR, Apollo, URQL, graphql-request, Axios, MSW, Relay.
- Forms & Validation: react-hook-form, Zod, Formik, Yup, Final Form, io-ts, Superstruct, AJV.
- Tables & Visualization: TanStack Table, AG Grid, MUI X DataGrid, react-virtualized, react-virtual, D3, Recharts, Nivo, visx, Plotly.
- Build & Performance: Turbopack, esbuild, SWC, Vite, Rollup, lightningcss, pnpm, Turborepo, Sharp, Squoosh, Lighthouse CI.
- Testing & Observability: Vitest, Jest, Playwright, Cypress, Axe, Pa11y, Sentry, OpenTelemetry, PostHog, Prometheus.
- Dev DX: Storybook, Biome, ESLint, Prettier, Husky, lint-staged, Changesets.

Part III — Ingestion & indexing (quick runbook)
1. Create and checkout a working branch for ingestion work (we use `docs/ingestion-manifest`).
2. Ensure Node 20+ and pnpm/npm installed.
3. Run: `bash scripts/clone-all-repos.sh docs/repos-manifest.csv` (the script clones each GitHub repo listed into `repos/` by category).
4. Install and run indexing scripts:
   - `pnpm install` or `npm install`
   - `npm run index-assets`
   - `npm run build-index`
5. Generated artifacts will appear in `search/` or `data/` (index JSON, metadata CSV). Commit these artifacts to the branch as needed.

Part IV — Troubleshooting & caveats
- Large clones: do not commit full cloned repositories to this repo; instead commit a manifest and the generated index artifacts.
- Private repos: if some repos are private, the clone script will fail unless credentials are provided. The script supports reading a GITHUB_TOKEN env var.
- Secrets: indexing that depends on external services (Supabase/Clooudflare) requires credentials. Those steps are documented and will be skipped if no credentials are present.

---

Last updated: 2026-07-03
Maintainer: @BBridgeers

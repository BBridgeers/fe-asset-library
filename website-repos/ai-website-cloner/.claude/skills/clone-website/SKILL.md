---
name: clone-website
description: Reverse-engineer and clone any website as a pixel-perfect replica in Next.js 16 + shadcn/ui + Tailwind v4. Runs designlang extraction FIRST (feeding the asset library), then browser recon, component specs, parallel build, assembly + QA. Dual output: a cloned site AND a full design system entry in the asset library.
---

# clone-website

## What This Does

Takes one or more target URLs and produces TWO outputs:
1. A pixel-perfect Next.js 16 codebase (the clone)
2. A full design system extraction deposited into the DFW Asset Library (for future builds)

## Pipeline

### Phase 1 — Designlang Extraction (Asset Library Deposit)

Run designlang CLI on the target URL FIRST. Extracts the complete design language and deposits artifacts into the asset library for both THIS build and future builds.

**Step 1a: Raw full-page screenshots**
```bash
designlang --screenshots --responsive-shots --dark \
  --width 1440 --height 900 \
  -o /root/workspace/dfw-web-design-now/staging/asset-library/{donor-id}/phase1 \
  <target-url>
```

**Step 1b: Full design system extraction**
```bash
designlang --full --deep-interact --dark --responsive-shots \
  --framework shadcn --pages 5 --emit-agent-rules \
  --width 1440 --height 900 \
  -o /root/workspace/dfw-web-design-now/staging/asset-library/{donor-id}/phase2 \
  <target-url>
```

**What this produces (30+ files in asset library):**
- `design-tokens.json` — colors, typography, spacing, radius, shadows
- `DESIGN.md` — agent-native design system doc (8 sections, YAML frontmatter)
- `AGENT.md` — AI agent build instructions
- `tailwind.config.js` — drop-in Tailwind config
- `tailwind-v4.css` — Tailwind v4 CSS theme
- `shadcn-theme.css` — shadcn/ui theme mapping
- `motion.gsap.js` — GSAP animation config
- `motion.framer.js` — Framer Motion config (reference only)
- `motion.waapi.js` — Web Animations API config
- `variables.css` — CSS custom properties
- `gradients.css` + `gradients.json` — gradient definitions
- `voice.json` — brand voice and tone
- `visual-dna.json` — visual identity fingerprint
- `library.json` — auto-detected component inventory
- `responsive.json` — breakpoint system
- `anatomy.tsx` — component anatomy reference
- `tokens.d.ts` — TypeScript token definitions
- `prompts/` — AI prompts for v0, Cursor, Lovable, Claude
- `screenshots/` — component shots + responsive at 4 breakpoints × light/dark

**Step 1c: Copy artifacts into the clone project**
```bash
cp .../phase2/design-tokens.json  clone-project/docs/research/DESIGN_TOKENS.json
cp .../phase2/DESIGN.md          clone-project/docs/research/DESIGN_SYSTEM.md
cp .../phase2/motion.gsap.js     clone-project/docs/research/MOTION_REFERENCE.js
cp .../phase2/voice.json         clone-project/docs/research/VOICE.json
cp .../phase2/visual-dna.json    clone-project/docs/research/VISUAL_DNA.json
cp .../phase2/library.json       clone-project/docs/research/COMPONENT_INVENTORY.json
cp -r .../phase2/screenshots/    clone-project/docs/design-references/
cp -r .../phase1/                clone-project/docs/design-references/full-page/
```

### Phase 2 — Browser Recon (Interaction Capture)

Use browser-harness for what designlang can't capture:

1. **Interaction screenshots** — hover states, open menus, modals, form fills, custom cursor
   - Save to `docs/design-references/interactions/`

2. **Manual component inventory** — cross-reference with designlang `library.json`
   - Add components designlang missed
   - Document interaction behaviors not captured by `--deep-interact`
   - Write to `docs/research/COMPONENT_INVENTORY.md`

3. **Layout architecture** — use designlang `responsive.json` as base, verify manually
   - Grid system, columns, max-width, sticky, z-index, scroll behavior
   - Write to `docs/research/LAYOUT_ARCHITECTURE.md`

4. **Tech stack analysis**: framework, CSS approach, animation lib, fonts, images
   - Write to `docs/research/TECH_STACK_ANALYSIS.md`

5. **Asset download**: images, videos, favicons, fonts, SVG icons
   - `public/images/`, `public/videos/`, `public/seo/`, `src/components/icons.tsx`

### Phase 3 — Foundation (Token Injection)

1. Read `DESIGN.md` — the complete design system spec
2. Read `design-tokens.json` — map to shadcn/ui token system in `globals.css` (oklch)
3. Read `tailwind.config.js` — adapt for Tailwind v4
4. Install fonts via `next/font` with extracted families (VERIFY actual loading)
5. Read `motion.gsap.js` — use as animation reference
6. Configure dark mode if target has it
7. Read `voice.json` — adopt brand voice in copy

### Phase 4 — Component Specs

For each component from `library.json` + manual inventory, write spec files to `docs/research/components/`:

```markdown
# [ComponentName]

## Source
- designlang library.json entry: [reference]
- Screenshot: [path from phase2/screenshots/]
- Anatomy: [from anatomy.tsx]

## Structure
- HTML tree with exact computed CSS values
- Child component relationships

## Props/Content Slots
- List every prop or content slot

## States
- Default: [screenshot path] + [computed CSS]
- Hover: [screenshot path] + [changed CSS]
- Active: [screenshot path] + [changed CSS]
- Disabled: [screenshot path] + [changed CSS]

## Responsive
- Mobile (390px): [layout + CSS changes]
- Tablet (768px): [layout + CSS changes]
- Desktop (1440px): [layout + CSS changes]

## Animations (from motion.gsap.js)
- Entrance: [timing, easing, properties]
- Hover: [timing, easing, properties]
- Exit: [timing, easing, properties]

## Interactions
- Click: [behavior]
- Hover: [behavior]
- Keyboard: [behavior]
```

### Phase 5 — Parallel Build

Use delegate_task for parallel component building:
- Each subagent gets: one component spec + relevant DESIGN.md section + motion.gsap.js snippet
- Output: `.tsx` using shadcn/ui primitives + Tailwind v4
- **GSAP only** for animations (never Framer Motion)
- TypeScript strict, named exports, no `any`
- Components → `src/components/{category}/{ComponentName}.tsx`

### Phase 6 — Assembly & QA

1. Wire components into `src/app/page.tsx` and routes
2. `npm run build` must exit 0
3. `npm run typecheck` must pass
4. Visual diff against designlang screenshots
5. `npm run dev` → verify at localhost:3000
6. Verify font loading (grep for next/font imports or @font-face)
7. Verify all design tokens are used (no hardcoded colors/spacing)

## Dual Output

| Output | Location | Purpose |
|---|---|---|
| Cloned site | clone-project/ | The pixel-perfect Next.js codebase |
| Asset library entry | staging/asset-library/{donor-id}/phase1/ + phase2/ | Design system for future builds |

## Hermes-Specific Rules

- Designlang runs FIRST — extraction engine for both clone AND asset library
- Browser-harness for interaction capture that designlang can't get
- Animation: GSAP only, use motion.gsap.js as reference
- Fonts: verify actual loading — never just CSS variable declarations
- Design tokens: oklch color space (Tailwind v4 native)
- Verification: build + typecheck + visual diff before claiming done
- Never clone a site Blake hasn't approved as inspo (check memory)
- Asset library deposit is MANDATORY — every clone run feeds the library

## Arguments

$ARGUMENTS — one or more target URLs to clone. First is primary target, additional URLs are reference/merge sources.
---
name: clone-website
description: Reverse-engineer and clone any website as a pixel-perfect replica in Next.js 16 + shadcn/ui + Tailwind v4. Multi-phase pipeline: reconnaissance, foundation, component specs, parallel build, assembly + QA.
---

# clone-website

## What This Does

Takes one or more target URLs and produces a pixel-perfect Next.js 16 codebase that reproduces the target site's design, layout, content, and interactions.

## Pipeline

### Phase 1 — Reconnaissance

For each target URL:

1. **Screenshot capture** — desktop (1440×900), tablet (768×1024), mobile (390×844)
   - Every distinct page type (home, about, services, contact, blog, etc.)
   - Key interaction states (hover, active, open menus, modals)
   - Dark/light mode variants if applicable
   - Save to `docs/design-references/`

2. **Design token extraction** — use browser DevTools `getComputedStyle()`:
   - Colors: background, text (primary/secondary/muted), accent, border, hover, error
   - Typography: font families, sizes (h1-h6, body, caption), weights, line-heights, letter-spacing
   - Spacing: padding/margin patterns (identify the scale — 4px? 8px? 12px?)
   - Border radius: buttons, cards, avatars, inputs
   - Shadows/elevation: card shadows, dropdown shadows, modal overlay
   - Breakpoints: when does layout shift?
   - Write to `docs/research/DESIGN_TOKENS.md`

3. **Component inventory** — for each distinct UI component:
   - Name, structure (HTML elements/children), variants, states
   - Responsive behavior at each breakpoint
   - Interactions (click, hover, focus, keyboard)
   - Animations (transitions, entrance/exit, micro-interactions)
   - Write to `docs/research/COMPONENT_INVENTORY.md`

4. **Layout architecture**:
   - Grid system (CSS Grid? Flexbox? Fixed?)
   - Column layout per breakpoint
   - Max-width, sticky elements, z-index layers
   - Scroll behavior (infinite, pagination, virtual)
   - Write to `docs/research/LAYOUT_ARCHITECTURE.md`

5. **Tech stack analysis**:
   - Framework detection (React? Vue? Next.js? Check `__NEXT_DATA__`)
   - CSS approach (Tailwind? CSS Modules? Styled Components?)
   - Animation library (GSAP? Framer Motion? CSS only?)
   - Font loading strategy (Google Fonts? Self-hosted? System?)
   - Image strategy (CDN? Lazy loading? WebP/AVIF?)
   - Write to `docs/research/TECH_STACK_ANALYSIS.md`

6. **Asset download**:
   - All images → `public/images/`
   - All videos → `public/videos/`
   - Favicons, OG images → `public/seo/`
   - Font files (if self-hosted)
   - Custom SVG icons → `src/components/icons.tsx`

### Phase 2 — Foundation

1. **Update `globals.css`** with extracted design tokens using oklch color space
2. **Update `tailwind.config`** with extracted spacing, typography, breakpoint values
3. **Install fonts** — use `next/font` with extracted font families, or download self-hosted fonts
4. **Set up color system** — map extracted colors to shadcn/ui token system (background, foreground, primary, secondary, muted, accent, border, etc.)
5. **Configure dark mode** if the target has it

### Phase 3 — Component Specs

For each component from the inventory, write a detailed spec file to `docs/research/components/`:

```markdown
# [ComponentName]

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
- Mobile (390px): [layout description + CSS changes]
- Tablet (768px): [layout description + CSS changes]
- Desktop (1440px): [layout description + CSS changes]

## Animations
- Entrance: [timing, easing, properties]
- Hover: [timing, easing, properties]
- Exit: [timing, easing, properties]

## Interactions
- Click: [behavior]
- Hover: [behavior]
- Keyboard: [behavior]
```

### Phase 4 — Parallel Build

Build components in parallel using subagent delegation:

1. Each builder gets one component spec inline
2. Builder produces a `.tsx` file using shadcn/ui primitives + Tailwind v4
3. All animations use GSAP (never Framer Motion — Hermes policy)
4. TypeScript strict, named exports, no `any`
5. Each component goes to `src/components/{category}/{ComponentName}.tsx`

### Phase 5 — Assembly & QA

1. Wire all components into `src/app/page.tsx` (and other routes)
2. Run `npm run build` — must exit 0
3. Run `npm run typecheck` — must pass
4. Visual diff against original screenshots
5. Fix discrepancies
6. Run `npm run dev` and verify at localhost:3000

## Hermes-Specific Adaptations

- **Browser inspection**: use browser-harness for screenshots and DevTools extraction
- **Parallel build**: use delegate_task for component builders
- **Animation**: GSAP only, never Framer Motion (oh-my-web policy)
- **Fonts**: verify actual font loading via next/font or @font-face — never just CSS variable declarations
- **Design tokens**: use oklch color space in globals.css (Tailwind v4 native)
- **Verification**: run build + typecheck + visual diff before claiming completion

## Command

```
clone-website <target-url1> [<target-url2> ...]
```

## Arguments

$ARGUMENTS — one or more target URLs to clone. If multiple URLs are provided, the first is the primary target and additional URLs are reference/merge sources.
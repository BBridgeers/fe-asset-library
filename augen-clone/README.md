# augen-clone

An editorial, Swiss-minimal marketing site in the aesthetic lineage of [augen.pro](https://augen.pro/).
Warm off-white palette, oversized single-line wordmark, decimal section markers, hairline metadata
rows, and a **scroll-linked hero choreography** driven by Lenis + GSAP ScrollTrigger.

> **Mandate:** flat, quiet, engineered. No gradients, no glassmorphism, no radius > 4px, no emojis.
> If you find yourself adding any of the above, stop and read `CLAUDE.md` in the parent workspace.

---

## Run

```bash
npm install
npm run dev        # localhost:3000
npm run build      # production build
npm run typecheck  # tsc --noEmit
```

Node 18+. First dev start takes ~5s; builds in <20s on M-class hardware.

---

## Stack

| Layer | What |
|---|---|
| Framework | Next.js 14 (App Router, TS strict, `noUncheckedIndexedAccess`) |
| Styling | Tailwind 3.4 with custom tokens in `tailwind.config.ts` + `app/globals.css` |
| DOM motion | Framer Motion 11 (enter/exit on section labels and product cards) |
| Scroll motion | GSAP 3.12 + ScrollTrigger (pinned hero with scrubbed tweens) |
| Smooth scroll | Lenis 1.1 — **the single scroll driver** |
| Fonts | Inter Tight (display/body) + JetBrains Mono (meta), via `next/font` |
| Images | `next/image` + `sharp` |

No shadcn, no Radix, no CVA, no UI kit. Primitives are hand-rolled in `components/primitives/`.

---

## Architecture

```
augen-clone/
├── app/
│   ├── layout.tsx              Root — fonts, SmoothScroll wrapper, metadata
│   ├── page.tsx                Home — composes all 9 sections
│   ├── globals.css             CSS variables, typography, focus-visible
│   ├── products/[slug]/page.tsx
│   └── updates/page.tsx
├── components/
│   ├── layout/
│   │   ├── SmoothScroll.tsx    Lenis + GSAP ticker sync (the risky plumbing)
│   │   ├── Nav.tsx             Numbered 01/02/03/04/05 nav, fades solid on scroll
│   │   └── Footer.tsx          1.0 Pages / 2.0 Follow / 3.0 Origin triptych
│   ├── hero/
│   │   ├── Hero.tsx            Pinned section composition
│   │   ├── HeroHeadline.tsx    Split-char wordmark — entrance + scroll scrub + velocity nudge
│   │   └── HeroMedia.tsx       Hero image — scroll parallax + mouse parallax + velocity skew
│   ├── sections/               Overview, Mission, Approach, Progress, Aim, CallToAction
│   └── primitives/
│       ├── Link.tsx            Pass-through underline hover (L→R in, R→L out)
│       ├── SectionLabel.tsx    Decimal marker (`0.2`), fades in on viewport enter
│       ├── HairlineRow.tsx     Spec-sheet metadata row with 1px top border
│       └── CursorDot.tsx       8px lerped cursor dot (desktop + non-reduced-motion only)
└── lib/
    ├── brand.ts                ALL BRAND CONTENT lives here — single source of truth
    ├── gsapSetup.ts            Centralized gsap.registerPlugin(ScrollTrigger)
    ├── lenisContext.tsx        React context for the Lenis instance
    ├── useScrollVelocity.ts    Smoothed, normalized scroll velocity (ref, not state)
    ├── useMouseParallax.ts     Lerped cursor position (ref, not state)
    ├── usePrefersReducedMotion.ts
    ├── splitChars.tsx          Per-word, per-char span utility (manual SplitText)
    ├── easings.ts              EASE_EXPO_OUT, EASE_IO_EXPO, durations
    └── cn.ts                   Tiny class-joiner
```

### How the hero works

1. **`SmoothScroll`** boots Lenis and wires it into GSAP's ticker (`lenis.raf` on every tick).
   It subscribes `ScrollTrigger.update` to Lenis's `scroll` event — without this, scrubbed
   animations freeze because native scroll never fires.
2. **`Hero`** creates a `ScrollTrigger.create({ pin: true, end: '+=50%' })` on its section so the
   hero stays locked for 1.5× viewport height, giving the scrubbed tweens runway.
3. **`HeroHeadline`** splits the tagline into per-char spans, runs an entrance stagger on mount,
   then binds two scrubbed tweens: one on the `<h1>` itself (`yPercent: -40, scale: 0.92`), one on
   the period (`scale 1 → 1.3 → 1`). A per-frame rAF reads smoothed scroll velocity and applies
   a `translateY(v * 8px)` to a nested span inside every odd-index char — the "heavy letters" feel.
4. **`HeroMedia`** has three transform owners, carefully split so they don't collide:
   - Outer `frame` div: GSAP scroll-scrubbed `yPercent`, `scale`, `blur`, `opacity`.
   - Inner `img` wrapper: per-frame rAF applies mouse parallax (lerped) + velocity skew.
   - `next/image`: nothing, just sits at `fill`.
5. **Reduced motion** — `usePrefersReducedMotion` short-circuits every scrubbed effect and the
   mouse parallax. The entrance still runs, just faster and without the stagger drama.

---

## What the user edits to rebrand

**Every brand string** lives in one place — `lib/brand.ts`. Swap these and the whole site reflows:

| Key | Where it surfaces |
|---|---|
| `BRAND.name` | Nav, Footer, metadata, all page titles |
| `BRAND.tagline` | Hero wordmark (keep it short — 2–4 words, end with `.`) |
| `BRAND.subTagline` | Hero sub-copy + metadata description + OG tags |
| `BRAND.country` | Footer right column |
| `BRAND.domain`, `industries`, `coreBusiness` | Mission section hairline rows |
| `BRAND.products[]` | Approach section cards + `/products/[slug]` routes |
| `BRAND.footnotes[]` | Mission section glossary block |

### Hero asset

Ships with `public/hero.svg` — a 1456×816 placeholder silhouette. To swap:

```
public/hero.svg  →  public/hero.png
```

Then update `app/page.tsx`:

```tsx
<Hero … heroSrc="/hero.png" />
```

Target keep: **≤ 400KB after optimization, 16:9-ish aspect ratio, subject centered/lower**.
Product images follow the same pattern at `public/products/{slug}.svg` (aspect 4:5).

### Section copy

Prose lives inline in each section file. These are **1-2 paragraphs each**; swap in-place:

- `components/sections/Overview.tsx`
- `components/sections/Progress.tsx`
- `components/sections/Aim.tsx`
- `components/sections/Mission.tsx` (CARDS array near the top)
- `components/sections/CallToAction.tsx` (CARDS array)

### Nav items

`components/layout/Nav.tsx` — edit the `NAV_ITEMS` array.

---

## Design tokens (do not change without reason)

All tokens are CSS variables on `:root` in `app/globals.css` and mapped into Tailwind via
`tailwind.config.ts`. The palette:

```
--bg:        #F5F3EE   warm off-white, NOT pure white
--bg-alt:    #EDEAE3   subtle section shift
--fg:        #111111   near-black
--fg-muted:  #6B6B6B
--fg-faint:  #A8A6A1
--line:      #D9D6CF   hairline borders
```

A dark mode is built (`[data-theme="dark"]`) but not toggled — wire up a theme switcher
when you need it.

Type scale is modular 1.25 with a clamped hero (`clamp(5rem, 14vw, 16rem)`).
Radii cap at 4px. Section padding rhythm is 160px desktop / 96px mobile.

---

## Ship gate — verify before calling done

- [x] `npm run build` succeeds (182KB first load on `/`, marginally above 180KB target)
- [x] `npm run typecheck` clean with `strict` and `noUncheckedIndexedAccess`
- [ ] Lighthouse mobile — Perf ≥ 90, A11y ≥ 95, BP ≥ 95, SEO ≥ 95 *(run locally)*
- [ ] Hero choreography feels smooth at 60fps on a mid-range laptop *(eyeball test)*
- [ ] `prefers-reduced-motion: reduce` → no scroll scrub, no mouse parallax, fast fade entrance
- [ ] Keyboard tab through reveals a focus ring on every interactive element
- [ ] Mobile (iPhone 14 device toolbar) — no horizontal scroll, hero readable

---

## Deferred

- Dark-mode toggle UI (styles are built, switcher is not).
- CMS integration (copy is hardcoded, intentionally).
- Analytics.
- Real product detail pages (currently print name + caption only).
- Richer custom cursor (basic 8px dot only — magnetic pull, hover scale deferred).
- Real hero asset — ships with SVG placeholder.

---

## Known gotchas

- **Framer-motion v11 still exports from `'framer-motion'`.** v12 renamed to `motion/react` — stay on v11 unless migrating.
- **GSAP ScrollTrigger silently no-ops without `registerPlugin`.** `lib/gsapSetup.ts` handles this once, globally.
- **Lenis hijacks native scroll.** Don't also apply `scroll-behavior: smooth` in CSS or both will fight.
- **Reduced-motion bypasses Lenis entirely** — users get native scroll and static hero. This is intentional.

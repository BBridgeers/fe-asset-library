# Design Language: There's nothing to watch..

> Extracted from `https://nothing-to-watch.port80.ch/` on July 4, 2026
> 117 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#262626` | hsl(0, 0%, 15%) | 113 |
| `#fafafa` | hsl(0, 0%, 98%) | 68 |
| `#000000` | hsl(0, 0%, 0%) | 43 |
| `#c8c8c8` | hsl(0, 0%, 78%) | 12 |
| `#0a0a0a` | hsl(0, 0%, 4%) | 3 |
| `#171717` | hsl(0, 0%, 9%) | 1 |
| `#a8a8b0` | hsl(240, 5%, 67%) | 1 |

### Background Colors

Used on large-area elements: `#0a0a0a`

### Text Colors

Text color palette: `#000000`, `#fafafa`, `#c8c8c8`, `#ffffff`, `#020203`, `#0a0a0a`, `#171717`, `#a8a8b0`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#262626` | border | 113 |
| `#fafafa` | text, background, border | 68 |
| `#000000` | text, background, border | 43 |
| `#c8c8c8` | text | 12 |
| `#0a0a0a` | background, text | 3 |
| `#171717` | text | 1 |
| `#a8a8b0` | text | 1 |

## Typography

### Font Families

- **DM Sans** — used for all (117 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 38.4px | 2.4rem | 900 | 38.4px | normal | h1, span, i |
| 16px | 1rem | 600 | 22.4px | normal | div, svg, rect, path |
| 14.4px | 0.9rem | 600 | 22.4px | normal | label, div, button |
| 12.8px | 0.8rem | 400 | 19.2px | normal | html, head, meta, link |
| 11.2px | 0.7rem | 500 | 16px | normal | button, svg, circle, path |
| 8px | 0.5rem | 600 | 10.6667px | normal | div, span |

### Heading Scale

```css
h1 { font-size: 38.4px; font-weight: 900; line-height: 38.4px; }
```

### Body Text

```css
body { font-size: 38.4px; font-weight: 900; line-height: 38.4px; }
```

### Font Weights in Use

`400` (66x), `500` (28x), `600` (15x), `900` (8x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-13 | 13px | 0.8125rem |
| spacing-26 | 26px | 1.625rem |
| spacing-38 | 38px | 2.375rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| sm | 5px | 2 |
| md | 10px | 3 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
```

## CSS Custom Properties

### Colors

```css
--foreground: #fafafa;
--card: #0a0a0a;
--card-foreground: #fafafa;
--popover: #0a0a0a;
--popover-foreground: #fafafa;
--primary: #fafafa;
--primary-foreground: #171717;
--secondary: #262626;
--secondary-foreground: #fafafa;
--muted: #262626;
--muted-foreground: #a3a3a3;
--accent: #262626;
--accent-foreground: #fafafa;
--destructive: #7f1d1d;
--destructive-foreground: #fafafa;
--border: #262626;
--ring: #d4d4d4;
--chart-1: #2662d9;
--chart-2: #2eb88a;
--chart-3: #e88c30;
--chart-4: #af57db;
--chart-5: #e23670;
--tw-ring-shadow: 0 0 #0000;
--tw-inset-ring-shadow: 0 0 #0000;
--color-neutral-200: oklch(92.2% 0 0);
--color-zinc-50: oklch(98.5% 0 0);
--tw-ring-offset-color: #fff;
--color-white: #fff;
--color-red-500: oklch(63.7% .237 25.331);
--tw-ring-offset-width: 0px;
--color-zinc-300: oklch(87.1% .006 286.286);
--color-zinc-700: oklch(37% .013 285.805);
--color-amber-800: oklch(47.3% .137 46.201);
--tw-ring-offset-shadow: 0 0 #0000;
--color-zinc-900: oklch(21% .006 285.885);
--color-zinc-800: oklch(27.4% .006 286.033);
--color-amber-500: oklch(76.9% .188 70.08);
--color-blue-500: oklch(62.3% .214 259.815);
--color-amber-700: oklch(55.5% .163 48.998);
--color-zinc-600: oklch(44.2% .017 285.786);
--tw-border-style: solid;
--color-neutral-800: oklch(26.9% 0 0);
--color-amber-200: oklch(92.4% .12 95.746);
```

### Spacing

```css
--tw-space-x-reverse: 0;
--spacing: .25rem;
--tw-space-y-reverse: 0;
```

### Typography

```css
--text-2xl: 1.5rem;
--text-lg: 1.125rem;
--text-5xl--line-height: 1;
--text-base--line-height: 1.5;
--font-mono: ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
--text-lg--line-height: calc(1.75/1.125);
--font-weight-bold: 700;
--text-xs--line-height: calc(1/.75);
--text-xl: 1.25rem;
--text-xxs: .625rem;
--font-weight-black: 900;
--text-2xl--line-height: calc(2/1.5);
--text-xl--line-height: calc(1.75/1.25);
--font-weight-semibold: 600;
--text-sm: .875rem;
--leading-tight: 1.25;
--text-4xl: 2.25rem;
--text-sm--line-height: calc(1.25/.875);
--text-3xl--line-height: 1.2;
--text-5xl: 3rem;
--text-3xl: 1.875rem;
--text-xs: .75rem;
--tracking-widest: .1em;
--font-weight-medium: 500;
--font-weight-normal: 400;
--text-4xl--line-height: calc(2.5/2.25);
--text-base: 1rem;
--default-mono-font-family: ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;
--tracking-tight: -.025em;
```

### Shadows

```css
--tw-inset-shadow-alpha: 100%;
--tw-drop-shadow-alpha: 100%;
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--radius: .6rem;
--radius-sm: .25rem;
--radius-2xl: 1rem;
--radius-md: .375rem;
--radius-lg: .5rem;
--radius-3xl: 1.5rem;
--radius-xl: .75rem;
```

### Other

```css
--background: #0a0a0a;
--input: #262626;
--blur-lg: 16px;
--tw-animation-delay: 0s;
--animate-ellipsis: ellipsis steps(1,end)1s infinite;
--tw-outline-style: solid;
--tw-animation-direction: normal;
--tw-enter-scale: 1;
--tw-pan-y: pan-y;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--tw-exit-rotate: 0;
--tw-scale-z: 1;
--container-sm: 24rem;
--tw-exit-translate-y: 0;
--tw-gradient-via-position: 50%;
--container-lg: 32rem;
--tw-gradient-to-position: 100%;
--default-transition-duration: .15s;
--tw-gradient-from-position: 0%;
--ease-in-out: cubic-bezier(.4,0,.2,1);
--default-transition-timing-function: cubic-bezier(.4,0,.2,1);
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--tw-animation-fill-mode: none;
--tw-exit-blur: 0;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--tw-scale-y: 1;
--tw-exit-translate-x: 0;
--tw-pan-x: pan-x;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0,0,.2,1);
--tw-enter-translate-x: 0;
--tw-content: "";
--container-2xl: 42rem;
--tw-exit-scale: 1;
--tw-translate-x: 0;
--tw-enter-rotate: 0;
--tw-enter-translate-y: 0;
--tw-scale-x: 1;
--tw-enter-blur: 0;
--tw-enter-opacity: 1;
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.15s`, `1s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 1s cubic-bezier(0.4, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**enter**
```css
@keyframes enter {
  0% { opacity: var(--tw-enter-opacity,1); transform: translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0)scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1))rotate(var(--tw-enter-rotate,0)); filter: blur(var(--tw-enter-blur,0)); }
}
```

**exit**
```css
@keyframes exit {
  100% { opacity: var(--tw-exit-opacity,1); transform: translate3d(var(--tw-exit-translate-x,0),var(--tw-exit-translate-y,0),0)scale3d(var(--tw-exit-scale,1),var(--tw-exit-scale,1),var(--tw-exit-scale,1))rotate(var(--tw-exit-rotate,0)); filter: blur(var(--tw-exit-blur,0)); }
}
```

**accordion-down**
```css
@keyframes accordion-down {
  0% { height: 0px; }
  100% { height: var(--radix-accordion-content-height,var(--bits-accordion-content-height,var(--reka-accordion-content-height,var(--kb-accordion-content-height,auto)))); }
}
```

**accordion-up**
```css
@keyframes accordion-up {
  0% { height: var(--radix-accordion-content-height,var(--bits-accordion-content-height,var(--reka-accordion-content-height,var(--kb-accordion-content-height,auto)))); }
  100% { height: 0px; }
}
```

**ellipsis**
```css
@keyframes ellipsis {
  0% { content: ""; }
  25% { content: "."; }
  50% { content: ".."; }
  75% { content: "..."; }
  100% { content: ""; }
}
```

**fadeIn**
```css
@keyframes fadeIn {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**fadeOut**
```css
@keyframes fadeOut {
  100% { opacity: 0; }
}
```

**slideFromBottom**
```css
@keyframes slideFromBottom {
  0% { transform: translate3d(0,var(--initial-transform,100%),0); }
  100% { transform: translate3d(0px, 0px, 0px); }
}
```

**slideToBottom**
```css
@keyframes slideToBottom {
  100% { transform: translate3d(0,var(--initial-transform,100%),0); }
}
```

**slideFromTop**
```css
@keyframes slideFromTop {
  0% { transform: translate3d(0,calc(var(--initial-transform,100%) * -1),0); }
  100% { transform: translate3d(0px, 0px, 0px); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (8 instances)

```css
.button {
  background-color: rgb(250, 250, 250);
  color: rgb(250, 250, 250);
  font-size: 11.2px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 3.35544e+07px;
}
```

### Cards (1 instances)

```css
.card {
  background-color: rgb(250, 250, 250);
  border-radius: 4.8px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
  padding-top: 1.6px;
  padding-right: 8px;
}
```

### Links (1 instances)

```css
.link {
  color: rgb(250, 250, 250);
  font-size: 11.2px;
  font-weight: 500;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(250, 250, 250);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(38, 38, 38);
  font-size: 11.2px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(250, 250, 250);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgb(38, 38, 38);
  font-size: 11.2px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(250, 250, 250);
  color: rgb(23, 23, 23);
  padding: 0px 25.6px 0px 25.6px;
  border-radius: 4.8px;
  border: 0px solid rgb(38, 38, 38);
  font-size: 14.4px;
  font-weight: 500;
```

## Layout System

**0 grid containers** and **24 flex containers** detected.

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 16x |
| column/nowrap | 8x |

**Gap values:** `12.8px`, `3.2px`, `6.4px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 0 | No | 812px |
| tablet (768px) | 16px | No | 0 | No | 1024px |
| desktop (1280px) | 12.8px | No | 0 | No | 800px |
| wide (1920px) | 16px | No | 0 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `36px` → `48px`
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Body font size: `16px` → `12.8px`
- H1 size: `48px` → `38.4px`
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Body font size: `12.8px` → `16px`
- H1 size: `38.4px` → `48px`
- Page height: `800px` → `1080px`

## Interaction States

### Button States

**"Continue"**
```css
/* Hover */
background-color: rgb(250, 250, 250) → oklab(0.985098 0.0000447631 0.0000197291 / 0.907925);
```
```css
/* Focus */
background-color: rgb(250, 250, 250) → oklab(0.985098 0.0000447631 0.0000197291 / 0.9);
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px → rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgb(212, 212, 212) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
outline: rgb(23, 23, 23) none 3px → rgb(17, 17, 17) none 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 1 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#171717` | `#fafafa` | 17.18:1 | AAA |

## Design System Score

**Overall: 90/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 90/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 48 !important rules — prefer specificity over overrides
- 715 duplicate CSS declarations

## Z-Index Map

**3 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,60 | div.-.t.o.p.-.2...5. .-.r.i.g.h.t.-.2...5. .a.b.s.o.l.u.t.e. .z.-.1.0. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0, div.-.t.o.p.-.2...5. .-.r.i.g.h.t.-.2...5. .a.b.s.o.l.u.t.e. .z.-.1.0. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0. .o.p.a.c.i.t.y.-.0, div.-.t.o.p.-.2...5. .-.r.i.g.h.t.-.2...5. .a.b.s.o.l.u.t.e. .z.-.1.0. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0. .o.p.a.c.i.t.y.-.0 |
| base | -1,-1 | div.-.z.-.1. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .h.-.f.u.l.l. .w.-.f.u.l.l. .b.g.-.z.i.n.c.-.5.0./.2.5. .d.a.r.k.:.b.g.-.z.i.n.c.-.8.0.0./.5.0, div.-.z.-.1. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .h.-.f.u.l.l. .w.-.f.u.l.l, div.-.z.-.1. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .h.-.f.u.l.l. .w.-.f.u.l.l |

## SVG Icons

**5 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 4 |

**Icon colors:** `currentColor`

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `md` | `300ms` | 300 |
| `xl` | `1s` | 1000 |

### Easing Families

- **custom** (13 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

## Component Anatomy

### button — 4 instances

**Slots:** label, icon
**Variants:** outline
**Sizes:** medium

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **continue** (1)

### Button Copy Patterns

- "continue" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Discover movies through an interactive visualization. Explore tens of thousands of films in a unique force-directed voronoi diagram interface.

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.006 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 10px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Component Library

**Detected:** `shadcn/ui` (confidence 0.65)

Evidence:
- shadcn css tokens

Also considered: tailwind-ui (0.54), tailwindcss (0.3)

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--outline--medium | 0 | 26 × 26 | `screenshots/button-outline-medium-0.png` |
| button--outline--medium | 1 | 26 × 26 | `screenshots/button-outline-medium-1.png` |
| button--outline--medium | 2 | 26 × 26 | `screenshots/button-outline-medium-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `DM Sans` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

# Design Language: Podium | Creative Studio & Video Production for Sports

> Extracted from `https://podium.global/` on July 4, 2026
> 2052 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 2737 |
| `#ffffff` | hsl(0, 0%, 100%) | 1343 |
| `#c4c4c4` | hsl(0, 0%, 77%) | 26 |
| `#d9d9d9` | hsl(0, 0%, 85%) | 19 |

### Background Colors

Used on large-area elements: `#000000`, `#fdf7f7`, `#dddddd`, `#cacaca`, `#ffffff`

### Text Colors

Text color palette: `#000000`, `#ffffff`, `#c4c4c4`

### Gradients

```css
background-image: linear-gradient(rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.22) 28%, rgba(0, 0, 0, 0.7) 68%, rgb(0, 0, 0) 100%);
```

```css
background-image: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.5) 0px, rgba(255, 255, 255, 0.5) 3px, rgba(0, 0, 0, 0) 3px, rgba(0, 0, 0, 0) 6px);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 2737 |
| `#ffffff` | text, border, background | 1343 |
| `#c4c4c4` | background, text, border | 26 |
| `#d9d9d9` | background | 19 |

## Typography

### Font Families

- **Futura** — used for all (1903 elements)
- **Univers Condensed** — used for all (81 elements)
- **Times New Roman** — used for body (24 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 60px | 3.75rem | 700 | 54px | -0.126px | button |
| 57.408px | 3.588rem | 700 | 51.6672px | normal | div, p, span, h2 |
| 50.992px | 3.187rem | 700 | 50.992px | normal | div, p, br, a |
| 24px | 1.5rem | 700 | 21.6px | -0.24px | div, span, p, br |
| 20px | 1.25rem | 700 | 20px | -0.6px | button, span, div, svg |
| 18.8px | 1.175rem | 700 | 18.8px | -0.564px | a |
| 16px | 1rem | 400 | normal | normal | source, div, ul, li |
| 14px | 0.875rem | 700 | 14px | -0.42px | button, span, div |
| 12px | 0.75rem | 400 | 13.2px | normal | div, span, p, h3 |
| 10px | 0.625rem | 400 | 15px | normal | html, head, meta, link |

### Heading Scale

```css
h2 { font-size: 57.408px; font-weight: 700; line-height: 51.6672px; }
h3 { font-size: 24px; font-weight: 700; line-height: 21.6px; }
h3 { font-size: 20px; font-weight: 700; line-height: 20px; }
h3 { font-size: 12px; font-weight: 400; line-height: 13.2px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 400; line-height: 13.2px; }
```

### Font Weights in Use

`400` (1612x), `700` (415x), `500` (25x)

## Spacing

| Token | Value | Rem |
|-------|-------|-----|
| spacing-3 | 3px | 0.1875rem |
| spacing-30 | 30px | 1.875rem |
| spacing-46 | 46px | 2.875rem |
| spacing-81 | 81px | 5.0625rem |
| spacing-107 | 107px | 6.6875rem |
| spacing-115 | 115px | 7.1875rem |
| spacing-124 | 124px | 7.75rem |
| spacing-315 | 315px | 19.6875rem |

## CSS Custom Properties

### Colors

```css
--spacing-card-label-right: 1.4rem;
--color-gray-800: lab(16.1051% -1.18239 -11.7533);
--color-slate-200: lab(91.7353% -.998765 -4.76968);
--color-whatwedo-service: #fdf7f7;
--color-whatwedo-athlete: #cacaca;
--color-slate-100: lab(96.286% -.852436 -2.46847);
--spacing-card-text-px: 1rem;
--color-blue-500: lab(54.1736% 13.3369 -74.6839);
--color-white: #fff;
--color-gray-700: lab(27.1134% -.956401 -12.3224);
--color-gray-400: lab(65.9269% -.832707 -8.17473);
--color-blue-600: lab(44.0605% 29.0279 -86.0352);
--color-red-500: lab(55.4814% 75.0732 48.8528);
--color-gray-200: lab(91.6229% -.159115 -2.26791);
--color-black: #000;
--spacing-card-label-bottom: 2.8rem;
--color-neutral-900: lab(7.78201% -.0000149012 0);
--spacing-card-icon-inset: 2.5rem;
--color-whatwedo-client: #ddd;
```

### Spacing

```css
--spacing-gap-lg: 2.4rem;
--spacing-icon-volume: 3.6rem;
--spacing-ww-carousel-top: clamp(6rem, 3.01rem + 7.6vw, 14.5rem);
--spacing-header-pad-top: clamp(1.2rem, .78rem + 1.07vw, 2.4rem);
--spacing-ww-carousel-bottom: clamp(8rem, 6.45rem + 3.93vw, 12.4rem);
--spacing-project-list-panel-bottom-mobile: clamp(3.2rem, 2.78rem + 1.07vw, 4.4rem);
--spacing-grid-margin: clamp(1.2rem, .78rem + 1.07vw, 2.4rem);
--spacing: .25rem;
--spacing-hero-meta-mt: 1.5rem;
--spacing-footer-gap: clamp(11.2rem, 14.98rem - 2.5vw, 14rem);
--spacing-footer-maxh-mobile: 33rem;
--spacing-block-mt: 1rem;
--spacing-perspective: 220rem;
--spacing-header-logo-w: clamp(14rem, 11.19rem + 7.15vw, 22rem);
--spacing-project-list-gradient-h: clamp(26rem, 22.49rem + 8.94vw, 36rem);
--spacing-quote-author-w: 14rem;
--spacing-footer-top: clamp(12.8rem, 17.12rem - 2.86vw, 16rem);
--spacing-block-py: 3.2rem;
--spacing-project-list-top: 11.6rem;
--spacing-gap-md: 1.6rem;
--spacing-icon-play: 1.4rem;
--spacing-overlay-inset-sm: 1.2rem;
--spacing-project-list-poster-top: 17.1rem;
--spacing-whatwedo-box-gap: 1.6rem;
--spacing-section: clamp(6.4rem, 4.15rem + 5.72vw, 12.8rem);
--spacing-whatwedo-box-p: clamp(4rem, 3.72rem + .71vw, 4.8rem);
--spacing-grid-drift: 20rem;
--spacing-whatwedo-top: clamp(4rem, 1.05rem + 7.51vw, 12.4rem);
--spacing-hero-bottom: 2.5rem;
--spacing-project-list-scroll-pb: clamp(6rem, 5.05rem + 2.41vw, 8.7rem);
--spacing-overlay-inset: 2.4rem;
--spacing-controls-px: 2.4rem;
--spacing-controls-max-w: 154rem;
--spacing-header-menu-icon: 2.7rem;
--spacing-icon-sm: 2.4rem;
--spacing-gap-sm: .8rem;
--spacing-project-list-bottom: 12.4rem;
--spacing-project-list-poster-inset: .3rem;
--spacing-list-indent: 2rem;
--spacing-grid-gutter: clamp(1.6rem, 1.32rem + .71vw, 2.4rem);
--spacing-header-nav-gap: clamp(2.4rem, 2.12rem + .71vw, 3.2rem);
--spacing-gap-xl: 4.8rem;
--spacing-footer-maxh-desktop: 40rem;
--spacing-gap-xs: .4rem;
--spacing-project-list-row: 6.8rem;
```

### Typography

```css
--font-univers: "Univers Condensed", "Arial Narrow", sans-serif;
--font-futura: "Futura", system-ui, sans-serif;
--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--text-sm: 1.2rem;
--font-sans: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--font-weight-bold: 700;
--text-sm--line-height: calc(1.25 / .875);
--default-font-family: ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--default-mono-font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
```

### Shadows

```css
--tw-drop-shadow-alpha: 100%;
```

### Radii

```css
--radius-md: .375rem;
```

### Other

```css
--ww-brightness: 1;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-outline-style: solid;
--tw-translate-z: 0;
--tw-scale-y: 1;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0, 0, .2, 1);
--tw-scale-z: 1;
--tw-translate-x: 0;
--tw-scroll-snap-strictness: proximity;
--tw-scale-x: 1;
--default-transition-duration: .15s;
--ease-out-expo: cubic-bezier(.16, 1, .3, 1);
--grid-cols: 12;
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Breakpoints

| Name | Value | Type |
|------|-------|------|
| md | 768px | min-width |
| 2xl | 1512px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.5s`, `0.52s`, `0.58s`, `1.05s`, `0.42s`, `0.48s`, `0.7s`, `0.4s`, `0.2s`

### Common Transitions

```css
transition: all;
transition: opacity 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.3s cubic-bezier(0, 0, 0.2, 1), translate 0.3s cubic-bezier(0, 0, 0.2, 1), scale 0.3s cubic-bezier(0, 0, 0.2, 1), rotate 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: opacity 0.52s cubic-bezier(0.16, 1, 0.3, 1);
transition: opacity 0.58s cubic-bezier(0.16, 1, 0.3, 1), transform 1.05s cubic-bezier(0.16, 1, 0.3, 1);
transition: opacity 0.42s cubic-bezier(0.16, 1, 0.3, 1);
transition: opacity 0.48s cubic-bezier(0.16, 1, 0.3, 1);
transition: transform 0.7s cubic-bezier(0, 0, 0.2, 1), translate 0.7s cubic-bezier(0, 0, 0.2, 1), scale 0.7s cubic-bezier(0, 0, 0.2, 1), rotate 0.7s cubic-bezier(0, 0, 0.2, 1);
transition: opacity 0.4s ease-out;
```

### Keyframe Animations

**reveal**
```css
@keyframes reveal {
  0% { opacity: 0; transform: translateY(var(--spacing-gap-lg)); }
  100% { opacity: 1; transform: translateY(0px); }
}
```

**wwFlipRotate**
```css
@keyframes wwFlipRotate {
  0% { transform: rotateY(0deg); }
  100% { transform: rotateY(180deg); }
}
```

**wwFlipReverse**
```css
@keyframes wwFlipReverse {
  0% { transform: rotateY(180deg); }
  100% { transform: rotateY(0deg); }
}
```

**wwFlipSkew**
```css
@keyframes wwFlipSkew {
  0%, 100% { transform: skew(0deg); }
  50% { transform: skew(-6deg); }
}
```

**wwFlipBrightness**
```css
@keyframes wwFlipBrightness {
  0% { filter: brightness(); }
  50% { filter: brightness(0.5); }
  100% { filter: brightness(); }
}
```

**noise**
```css
@keyframes noise {
  0% { background-position: 0px 0px; }
  33% { background-position: 50px -10px; }
  67% { background-position: -30px 40px; }
  100% { background-position: 25px -50px; }
}
```

**project-hero-fixed**
```css
@keyframes project-hero-fixed {
  100% { transform: translateY(100vh); }
}
```

**project-footer-reveal**
```css
@keyframes project-footer-reveal {
  0% { transform: translateY(-100%); }
  100% { transform: translate(0px); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (14 instances)

```css
.button {
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 700;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Cards (77 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (25 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 10px;
  font-weight: 400;
}
```

### Navigation (9 instances)

```css
.navigatio {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (4 instances)

```css
.foote {
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 12px;
}
```

### Dropdowns (5 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
  padding-top: 0px;
}
```

### Badges (27 instances)

```css
.badge {
  color: rgb(255, 255, 255);
  font-size: 12px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 700;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 10px;
  font-weight: 400;
```

### Link — 8 instances, 1 variant

**Variant 1** (8 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 10px;
  font-weight: 400;
```

### Card — 20 instances, 1 variant

**Variant 1** (20 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 10px;
  font-weight: 400;
```

### Card — 24 instances, 1 variant

**Variant 1** (24 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 10px;
  font-weight: 400;
```

### Card — 12 instances, 1 variant

**Variant 1** (12 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(255, 255, 255);
  font-size: 10px;
  font-weight: 400;
```

## Layout System

**26 grid containers** and **20 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 4-column | 9x |
| 12-column | 8x |
| 2-column | 8x |
| 3-column | 1x |

### Grid Templates

```css
grid-template-columns: 292.547px 292.547px 292.547px 292.547px;
gap: 48px 22.288px;
grid-template-columns: 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6719px;
gap: normal 22.288px;
grid-template-columns: 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px;
gap: normal 22.288px;
grid-template-columns: 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px;
gap: normal 22.288px;
grid-template-columns: 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px 82.6562px;
gap: normal 22.288px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 9x |
| column/nowrap | 11x |

**Gap values:** `24px`, `24px normal`, `30.288px`, `48px 22.288px`, `55px 24px`, `normal 22.288px`, `normal 24px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 10px | No | 5 | No | 8359px |
| tablet (768px) | 10px | Yes | 12 | No | 7008px |
| desktop (1280px) | 10px | Yes | 12 | No | 6252px |
| wide (1920px) | 10px | Yes | 12 | No | 8460px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Nav visibility: `hidden` → `visible`
- Max grid columns: `5` → `12`
- Page height: `8359px` → `7008px`

**768px → 1280px** (tablet → desktop):
- Page height: `7008px` → `6252px`

**1280px → 1920px** (desktop → wide):
- Page height: `6252px` → `8460px`

## Interaction States

### Button States

**"work"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

**"about"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

**"contact"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 85/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 80/100 |
| Spacing System | 70/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 6 !important rules — prefer specificity over overrides
- 345 duplicate CSS declarations

## Gradients

**2 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 4 | bold |
| repeating-linear | 90deg | 4 | bold |

```css
background: linear-gradient(rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.22) 28%, rgba(0, 0, 0, 0.7) 68%, rgb(0, 0, 0) 100%);
background: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.5) 0px, rgba(255, 255, 255, 0.5) 3px, rgba(0, 0, 0, 0) 3px, rgba(0, 0, 0, 0) 6px);
```

## Z-Index Map

**10 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 100,200 | div.f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.[.1.0.0.]. .f.l.e.x. .f.l.e.x.-.c.o.l. .i.t.e.m.s.-.e.n.d. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .b.g.-.b.l.a.c.k. .p.x.-.g.r.i.d.-.m.a.r.g.i.n. .t.e.x.t.-.w.h.i.t.e. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.3.0.0. .e.a.s.e.-.o.u.t. .m.d.:.h.i.d.d.e.n. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .o.p.a.c.i.t.y.-.0, div.f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.[.1.0.0.]. .h.i.d.d.e.n. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .b.g.-.b.l.a.c.k./.3.0, div.f.i.x.e.d. .i.n.s.e.t.-.0. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .z.-.[.2.0.0.]. .[.w.i.l.l.-.c.h.a.n.g.e.:.o.p.a.c.i.t.y.] |
| sticky | 10,70 | section.f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.1.0. .g.r.i.d.-.l.a.y.o.u.t. .i.t.e.m.s.-.e.n.d. .p.b.-.g.r.i.d.-.m.a.r.g.i.n. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e, div.r.e.l.a.t.i.v.e. .z.-.1.0. .h.-.[.2.0.0.s.v.h.], div.g.r.i.d.-.l.a.y.o.u.t. .p.r.o.j.e.c.t.-.l.i.s.t.-.p.a.n.e.l. .r.e.l.a.t.i.v.e. .z.-.1.0. .h.-.f.u.l.l. .m.i.n.-.h.-.0. .o.v.e.r.f.l.o.w.-.h.i.d.d.e.n |
| base | -1,0 | video, video, video |

## SVG Icons

**2 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xl | 2 |

**Icon colors:** `black`, `white`, `#767676`, `#D9D9D9`, `#E7DFD7`, `currentColor`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Futura | self-hosted | 400, 500, 700 | normal |
| Univers Condensed | self-hosted | 400, 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 12 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:4 (12x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `420ms` | 420 |
| `xl` | `1.05s` | 1050 |

### Easing Families

- **ease-out** (45 uses) — `cubic-bezier(0, 0, 0.2, 1)`, `cubic-bezier(0.16, 1, 0.3, 1)`
- **custom** (13 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-in-out** (20 uses) — `ease`

## Component Anatomy

### card — 56 instances


### link — 8 instances


### button — 4 instances

**Slots:** label
**Variants:** outline

| variant | count | sample label |
|---|---|---|
| default | 3 | WORK |
| outline | 1 | View toggle icon |

## Brand Voice

**Tone:** friendly · **Pronoun:** we-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **work** (1)
- **about** (1)
- **contact** (1)
- **view** (1)
- **deviate** (1)
- **winters** (1)
- **milimani** (1)
- **not** (1)

### Button Copy Patterns

- "work" (1×)
- "about" (1×)
- "contact" (1×)
- "view toggle icon" (1×)
- "deviate

2025

puma" (1×)
- "80 winters

2025

auclair" (1×)
- "milimani

2025

salomon" (1×)
- "not quite gone

2026

le braquet cycling club" (1×)
- "western states

2025

salomon" (1×)
- "life edition (le)

2025

ciele" (1×)

### Sample Headings

> DEVIATE
> 80 WINTERS
> MILIMANI
> NOT QUITE GONE
> WESTERN STATES
> DEVIATE
> 80 WINTERS
> MILIMANI
> NOT QUITE GONE
> WESTERN STATES

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** Creative direction, film production and photography for sports brands worldwide.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): testimonial → content → content → content → nav → nav → content → content → feature-grid → content → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | testimonial | — | 0.8 |
| 1 | nav | — | 0.9 |
| 2 | content | — | 0.3 |
| 3 | content | — | 0.3 |
| 4 | content | — | 0.3 |
| 5 | content | — | 0.3 |
| 6 | nav | — | 0.9 |
| 7 | content | DEVIATE | 0.3 |
| 8 | feature-grid | DEVIATE | 0.8 |
| 9 | content | BEHIND THE SCENES | 0.3 |
| 10 | content | — | 0.3 |
| 11 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 2 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 12, svg 0, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** portrait
**Radius profile on images:** square

## Component Library

**Detected:** `tailwindcss` (confidence 0.501)

Evidence:
- tailwind-like class density 52%

## Component Screenshots

6 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 43 × 14 | `screenshots/button-default-0.png` |
| button--default | 1 | 47 × 14 | `screenshots/button-default-1.png` |
| button--default | 2 | 64 × 14 | `screenshots/button-default-2.png` |
| card--default | 0 | 293 × 311 | `screenshots/card-default-0.png` |
| card--default | 1 | 293 × 311 | `screenshots/card-default-1.png` |
| card--default | 2 | 293 × 311 | `screenshots/card-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Futura` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

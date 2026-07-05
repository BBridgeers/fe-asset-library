# Design Language: Locomotive | Montreal web agency

> Extracted from `https://locomotive.ca/en` on July 4, 2026
> 345 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#312dfb` | rgb(49, 45, 251) | hsl(241, 96%, 58%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 602 |
| `#ffffff` | hsl(0, 0%, 100%) | 95 |

### Background Colors

Used on large-area elements: `#ffffff`, `#000000`

### Text Colors

Text color palette: `#000000`, `#ffffff`

### Gradients

```css
background-image: linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgb(255, 255, 255) 50%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 602 |
| `#ffffff` | background, text, border | 95 |
| `#312dfb` | background | 1 |

## Typography

### Font Families

- **HelveticaNowDisplay** — used for all (267 elements)
- **LocomotiveNew** — used for all (76 elements)
- **Times New Roman** — used for body (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 102.4px | 6.4rem | 400 | 102.4px | normal | span |
| 97.7778px | 6.1111rem | 400 | 97.7778px | normal | div, span, img |
| 70px | 4.375rem | 400 | 98px | normal | ul, li, a, h1 |
| 64px | 4rem | 400 | 70.4px | normal | div, address, a, span |
| 26px | 1.625rem | 400 | 31.2px | normal | div, a, span, nav |
| 16px | 1rem | 400 | normal | normal | source |
| 15px | 0.9375rem | 400 | 19.5px | normal | html, head, meta, base |
| 0px | 0rem | 400 | 0px | normal | a |

### Heading Scale

```css
h1 { font-size: 70px; font-weight: 400; line-height: 98px; }
h2 { font-size: 26px; font-weight: 400; line-height: 31.2px; }
h3 { font-size: 15px; font-weight: 400; line-height: 19.5px; }
```

### Body Text

```css
body { font-size: 26px; font-weight: 400; line-height: 31.2px; }
```

### Font Weights in Use

`400` (345x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-4 | 4px | 0.25rem |
| spacing-71 | 71px | 4.4375rem |
| spacing-133 | 133px | 8.3125rem |
| spacing-160 | 160px | 10rem |
| spacing-250 | 250px | 15.625rem |

## CSS Custom Properties

### Colors

```css
--color: #000000;
--color-bg: #FFFFFF;
--border: solid var(--border-size);
--menu-color: #FFFFFF;
--menu-color-bg: #312DFB;
--swiper-theme-color: #007aff;
--cc-modal-border-radius: .5rem;
--cc-btn-border-radius: .4rem;
--cc-link-color: var(--cc-btn-primary-bg);
--cc-bg: #fff;
--cc-primary-color: #2c2f31;
--cc-secondary-color: #5e6266;
--cc-btn-primary-bg: #30363c;
--cc-btn-primary-color: #fff;
--cc-btn-primary-border-color: var(--cc-btn-primary-bg);
--cc-btn-primary-hover-bg: #000;
--cc-btn-primary-hover-color: #fff;
--cc-btn-primary-hover-border-color: var(--cc-btn-primary-hover-bg);
--cc-btn-secondary-bg: #eaeff2;
--cc-btn-secondary-color: var(--cc-primary-color);
--cc-btn-secondary-border-color: var(--cc-btn-secondary-bg);
--cc-btn-secondary-hover-bg: #d4dae0;
--cc-btn-secondary-hover-color: #000;
--cc-btn-secondary-hover-border-color: #d4dae0;
--cc-separator-border-color: #f0f4f7;
--cc-toggle-on-bg: var(--cc-btn-primary-bg);
--cc-toggle-off-bg: #667481;
--cc-toggle-on-knob-bg: #fff;
--cc-toggle-off-knob-bg: var(--cc-toggle-on-knob-bg);
--cc-toggle-readonly-bg: #d5dee2;
--cc-toggle-readonly-knob-bg: #fff;
--cc-toggle-readonly-knob-icon-color: var(--cc-toggle-readonly-bg);
--cc-section-category-border: var(--cc-cookie-category-block-bg);
--cc-cookie-category-block-bg: #f0f4f7;
--cc-cookie-category-block-border: #f0f4f7;
--cc-cookie-category-block-hover-bg: #e9eff4;
--cc-cookie-category-block-hover-border: #e9eff4;
--cc-cookie-category-expanded-block-bg: transparent;
--cc-cookie-category-expanded-block-hover-bg: #dee4e9;
--cc-overlay-bg: rgba(0,0,0,.65);
--cc-footer-bg: var(--cc-btn-secondary-bg);
--cc-footer-color: var(--cc-secondary-color);
--cc-footer-border-color: #e4eaed;
--cc-pm-toggle-border-radius: 4em;
--border-size: 2px;
```

### Spacing

```css
--font-size: 15px;
--spacing-micro-mobile: 8;
--spacing-micro: 14;
--spacing-tiny-mobile: 20;
--spacing-tiny: 20;
--spacing-small-mobile: 30;
--spacing-small: 30;
--spacing-medium-mobile: 40;
--spacing-medium: 40;
--spacing-large-mobile: 52;
--spacing-large: 80;
--spacing-big-mobile: 80;
--spacing-big: 150;
--spacing-huge-mobile: 100;
--spacing-huge: 200;
--spacing-enormous-mobile: 140;
--spacing-enormous: 250;
--grid-margin: 2.6666666667rem;
--head-padding-vh: 0.25;
--font-size-medium: 1.7333333333rem;
--font-size-huge: 7.6388888889vw;
--font-size-h1: 4.6666666667rem;
--font-size-h2: 1.7333333333rem;
--font-size-h3: 1.4666666667rem;
--font-size-h4: 1.3333333333rem;
--font-size-h5: 1.2rem;
--font-size-h6: 1.0666666667rem;
--swiper-navigation-size: 44px;
--cc-modal-margin: 1rem;
```

### Typography

```css
--cc-font-family: -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol";
```

### Other

```css
--grid-columns: 12;
--grid-gutter: 20px;
--header-height: 4rem;
--about-head-content-offset-vh: 0.15;
--cc-modal-transition-duration: .25s;
--cc-z-index: 2147483647;
--vh: 8px;
--scroll-direction: -1;
```

### Dependencies

```css
--border: --border-size;
--cc-link-color: --cc-btn-primary-bg;
--cc-btn-primary-border-color: --cc-btn-primary-bg;
--cc-btn-primary-hover-border-color: --cc-btn-primary-hover-bg;
--cc-btn-secondary-color: --cc-primary-color;
--cc-btn-secondary-border-color: --cc-btn-secondary-bg;
--cc-toggle-on-bg: --cc-btn-primary-bg;
--cc-toggle-off-knob-bg: --cc-toggle-on-knob-bg;
--cc-toggle-readonly-knob-icon-color: --cc-toggle-readonly-bg;
--cc-section-category-border: --cc-cookie-category-block-bg;
--cc-footer-bg: --cc-btn-secondary-bg;
--cc-footer-color: --cc-secondary-color;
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
| xs | 379px | max-width |
| xs | 380px | min-width |
| sm | 640px | max-width |
| sm | 699px | max-width |
| sm | 700px | min-width |
| lg | 1024px | max-width |
| lg | 1025px | min-width |
| 1199px | 1199px | max-width |
| 1200px | 1200px | min-width |
| 1399px | 1399px | max-width |
| 2xl | 1599px | max-width |
| 2xl | 1600px | min-width |
| 1999px | 1999px | max-width |
| 2000px | 2000px | min-width |
| 2399px | 2399px | max-width |
| 2400px | 2400px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.2s`, `0.15s`, `0s`, `0.25s`

### Common Transitions

```css
transition: background-color 0.3s cubic-bezier(0.215, 0.61, 0.355, 1);
transition: all;
transition: background-color 0.3s cubic-bezier(0.215, 0.61, 0.355, 1), opacity 0.2s cubic-bezier(0.215, 0.61, 0.355, 1);
transition: transform 0.2s cubic-bezier(0.215, 0.61, 0.355, 1);
transition: width 0.2s cubic-bezier(0.23, 1, 0.32, 1);
transition: opacity 0.15s cubic-bezier(0.23, 1, 0.32, 1), transform 0s cubic-bezier(0.23, 1, 0.32, 1) 0.15s;
transition: opacity 0.25s cubic-bezier(0.215, 0.61, 0.355, 1);
```

### Keyframe Animations

**preloaderAppear**
```css
@keyframes preloaderAppear {
  0% { opacity: 0; transform: scale(0.9) translate3d(0px, 0px, 0px); }
  100% { opacity: 1; transform: scale(1) translate3d(0px, 0px, 0px); }
}
```

**swiper-preloader-spin**
```css
@keyframes swiper-preloader-spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**spin**
```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
```

**shake**
```css
@keyframes shake {
  10%, 90% { transform: translateX(-0.0625em); }
  20%, 80% { transform: translateX(0.125em); }
  30%, 50%, 70% { transform: translateX(-0.25em); }
  40%, 60% { transform: translateX(0.25em); }
}
```

**fall**
```css
@keyframes fall {
  0% { opacity: 0; transform: scale(0.5); animation-timing-function: ease-out; }
  70% { opacity: 1; transform: scale(1.1); animation-timing-function: ease-in-out; }
  100% { transform: scale(1); animation-timing-function: ease-out; }
}
```

**featuredProjectsAllFlash**
```css
@keyframes featuredProjectsAllFlash {
  0%, 25% { content: ""; }
  26%, 50% { content: "🔺"; }
  51%, 75% { content: ""; }
  76%, 100% { content: "🕳"; }
}
```

**lisaDisclaimerFlash**
```css
@keyframes lisaDisclaimerFlash {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}
```

**lisaDisclaimerProcedure**
```css
@keyframes lisaDisclaimerProcedure {
  0%, 50% { text-decoration: underline; }
  51%, 100% { text-decoration: none; }
}
```

**lisaLoader**
```css
@keyframes lisaLoader {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

**lisaCursor**
```css
@keyframes lisaCursor {
  0% { opacity: 1; }
  49% { opacity: 1; }
  50% { opacity: 0; }
  100% { opacity: 0; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (9 instances)

```css
.button {
  color: rgb(0, 0, 0);
  font-size: 26px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Inputs (2 instances)

```css
.input {
  color: rgb(0, 0, 0);
  border-color: rgb(0, 0, 0);
  border-radius: 0px;
  font-size: 70px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (54 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 26px;
  font-weight: 400;
}
```

### Navigation (30 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (47 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 26px;
}
```

### Modals (13 instances)

```css
.modal {
  background-color: rgb(0, 0, 0);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (68 instances)

```css
.dropdown {
  background-color: rgb(49, 45, 251);
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
  padding-top: 0px;
}
```

### Badges (4 instances)

```css
.badge {
  color: rgb(0, 0, 0);
  font-size: 26px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Switches (3 instances)

```css
.switche {
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 10px 0px 10px 0px;
  border-radius: 0px;
  border: 2px 0px 0px solid none none rgb(0, 0, 0);
  font-size: 26px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 26px;
  font-weight: 400;
```

### Button — 3 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 26px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 26px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 26px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 70px;
  font-weight: 400;
```

## Layout System

**28 grid containers** and **25 flex containers** detected.

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 13x |
| 12-column | 6x |
| 2-column | 3x |
| 4-column | 3x |
| 3-column | 2x |
| 6-column | 1x |

### Grid Templates

```css
grid-template-columns: 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px;
gap: 20px;
grid-template-columns: 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px;
gap: 20px;
grid-template-columns: 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px 81.6562px;
gap: 20px;
grid-template-columns: 285px 285px 285px 285px;
gap: 20px;
grid-template-columns: 285px 285px 285px 285px;
gap: 20px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 3x |
| row/nowrap | 22x |

**Gap values:** `0px 20px`, `20px`, `5px 8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 15px | No | 12 | Yes | 5549px |
| tablet (768px) | 15px | No | 12 | Yes | 5118px |
| desktop (1280px) | 15px | Yes | 12 | No | 6217px |
| wide (1920px) | 17px | Yes | 12 | No | 7905px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `36px` → `50px`
- Page height: `5549px` → `5118px`

**768px → 1280px** (tablet → desktop):
- H1 size: `50px` → `70px`
- Nav visibility: `hidden` → `visible`
- Hamburger menu: `shown` → `hidden`
- Page height: `5118px` → `6217px`

**1280px → 1920px** (desktop → wide):
- Body font size: `15px` → `17px`
- H1 size: `70px` → `79.3333px`
- Page height: `6217px` → `7905px`

## Interaction States

### Link Hover

```css
text-decoration: none → underline 2px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 87/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 111 !important rules — prefer specificity over overrides
- 88% of CSS is unused — consider purging
- 3220 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 0deg | 2 | brand |

```css
background: linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgb(255, 255, 255) 50%);
```

## Z-Index Map

**9 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1000 | div.c.-.v.i.d.e.o.-.m.o.d.a.l |
| dropdown | 740,800 | div.c.-.h.e.a.d.e.r._.b.g, nav.c.-.m.e.n.u, div.c.-.h.e.a.d.e.r |
| sticky | 10,10 | div.c.-.h.o.m.e.-.h.e.r.o._.c.o.n.t.e.n.t, span, span |
| base | -1,3 | div.c.-.h.o.m.e.-.h.e.r.o._.b.a.c.k.g.r.o.u.n.d, div.c.-.n.e.w.s.l.e.t.t.e.r.-.m.o.d.a.l._.b.a.c.k.g.r.o.u.n.d, video.c.-.v.i.d.e.o._.m.e.d.i.a. .i.s.-.i.n.v.i.e.w |

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| HelveticaNowDisplay | self-hosted | 400 | normal |
| LocomotiveNew | self-hosted | 400 | normal |
| swiper-icons | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| gallery | 1 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 1 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (2x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |

### Easing Families

- **ease-out** (10 uses) — `cubic-bezier(0.215, 0.61, 0.355, 1)`, `cubic-bezier(0.23, 1, 0.32, 1)`

## Component Anatomy

### button — 12 instances

**Slots:** label
**Sizes:** medium

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **the** (2)
- **agency** (2)
- **careers** (2)
- **close** (2)
- **subscribe** (2)
- **cookie** (1)
- **newsletter** (1)

### Button Copy Patterns

- "the dynasty" (2×)
- "agency" (2×)
- "careers" (2×)
- "close" (2×)
- "subscribe" (2×)
- "cookie preferences" (1×)
- "newsletter ↓" (1×)

### Sample Headings

> 🔶 Locomotive®
Digital-first Design Agency🍺🔞
> Featured work
> Lightship
> Wolverine Worldwide
> The Drake Hotel
> Lightship
> Wolverine Worldwide
> The Drake Hotel
> Dulcedo
> Scout Motors

## Page Intent

**Type:** `unknown` (confidence 0)
**Description:** Locomotive® offers a wide range of creative and strategic services for remarkable brands, companies and organizations. Over the 15 years, Locomotive® has become a go-to for meaningful, innovative, res

## Section Roles

Reading order (top→bottom): nav → nav → feature-grid → nav → feature-grid → feature-grid → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | nav | — | 0.9 |
| 3 | feature-grid | 🔶 Locomotive®
Digital-first Design Agency🍺🔞 | 0.8 |
| 4 | feature-grid | Lightship | 0.8 |
| 5 | feature-grid | Extras
(13) | 0.8 |
| 6 | footer | Menu | 0.95 |
| 7 | nav | Menu | 0.9 |

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.274 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 0px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `photography` (confidence 0.6)
**Counts:** total 2, svg 0, icon 0, screenshot-like 0, photo-like 2
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Screenshots

2 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 141 × 26 | `screenshots/button-default-0.png` |
| button--default | 1 | 285 × 48 | `screenshots/button-default-1.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `HelveticaNowDisplay` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

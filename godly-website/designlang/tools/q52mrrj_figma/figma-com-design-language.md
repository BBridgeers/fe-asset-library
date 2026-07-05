# Design Language: Figma: The Collaborative Interface Design Tool

> Extracted from `https://www.figma.com` on July 4, 2026
> 1461 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 2251 |
| `#ffffff` | hsl(0, 0%, 100%) | 644 |
| `#e2e2e2` | hsl(0, 0%, 89%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#e2e2e2`, `#000000`

### Text Colors

Text color palette: `#000000`, `#ffffff`

### Gradients

```css
background-image: repeating-conic-gradient(rgb(0, 182, 255) 0deg, rgb(0, 182, 255) 18deg, rgba(0, 0, 0, 0) 18deg, rgba(0, 0, 0, 0) 30deg);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 2251 |
| `#ffffff` | background, text, border | 644 |
| `#e2e2e2` | background | 1 |

## Typography

### Font Families

- **figmaSans** — used for all (1441 elements)
- **figmaMono** — used for all (20 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 88px | 5.5rem | 400 | 88px | -1.25px | span |
| 56px | 3.5rem | 400 | 56px | -1.25px | h1, span |
| 44px | 2.75rem | 400 | 48.4px | -0.66px | h2, p, span |
| 30px | 1.875rem | 400 | 36px | -0.66px | span, h2, p |
| 24px | 1.5rem | 400 | 31.2px | normal | p, a, span |
| 18px | 1.125rem | 330 | 25.2px | normal | p, ul, li, div |
| 16px | 1rem | 400 | 23.2px | normal | html, head, meta, link |
| 14px | 0.875rem | 400 | 18.2px | 0.5px | h2, span, p |
| 12px | 0.75rem | 400 | 12px | 0.6px | span |
| 0px | 0rem | 400 | 0px | normal | span, svg, path, div |

### Heading Scale

```css
h1 { font-size: 56px; font-weight: 400; line-height: 56px; }
h2 { font-size: 44px; font-weight: 400; line-height: 48.4px; }
h2 { font-size: 30px; font-weight: 400; line-height: 36px; }
h2 { font-size: 18px; font-weight: 330; line-height: 25.2px; }
h3 { font-size: 16px; font-weight: 400; line-height: 23.2px; }
h2 { font-size: 14px; font-weight: 400; line-height: 18.2px; }
```

### Body Text

```css
body { font-size: 18px; font-weight: 330; line-height: 25.2px; }
```

### Font Weights in Use

`400` (852x), `330` (554x), `320` (55x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-12 | 12px | 0.75rem |
| spacing-16 | 16px | 1rem |
| spacing-20 | 20px | 1.25rem |
| spacing-28 | 28px | 1.75rem |
| spacing-40 | 40px | 2.5rem |
| spacing-46 | 46px | 2.875rem |
| spacing-64 | 64px | 4rem |
| spacing-70 | 70px | 4.375rem |
| spacing-80 | 80px | 5rem |
| spacing-120 | 120px | 7.5rem |
| spacing-160 | 160px | 10rem |
| spacing-203 | 203px | 12.6875rem |
| spacing-371 | 371px | 23.1875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 15 |
| md | 8px | 9 |
| lg | 16px | 1 |
| xl | 24px | 1 |
| full | 50px | 4 |
| full | 9999px | 15 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: oklch(0 0 none / 0.16) 0px 0px 0px 1px inset;
```

**xs** — blur: 0px
```css
box-shadow: oklch(0 0 none / 0.16) 0px 1px 0px 0px;
```

**lg** — blur: 15px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px;
```

## CSS Custom Properties

### Colors

```css
--fig-theme-bg: #FFFFFF;
--fig-theme-fg-muted: color-mix(in oklch, #000000, transparent 46%);
--fig-theme-card-bg: color-mix(in oklch, #000000, transparent 96%);
--fig-theme-btn-primary-bg: #000000;
--fig-theme-btn-primary-bg-hover: color-mix(in oklch, #000000, transparent 15%);
--fig-theme-btn-primary-fg: #FFFFFF;
--fig-theme-btn-secondary-bg: color-mix(in oklch, #000000, transparent 100%);
--fig-theme-btn-secondary-fg: #000000;
--fig-theme-btn-transparent-bg: color-mix(in oklch, #000000, transparent 96%);
--fig-theme-btn-transparent-bg-hover: color-mix(in oklch, #000000, transparent 92%);
--fig-theme-btn-ghost-bg: color-mix(in oklch, #000000, transparent 100%);
--fig-theme-btn-ghost-bg-hover: color-mix(in oklch, #000000, transparent 96%);
--fig-theme-form-input-bg: color-mix(in oklch, #000000, transparent 92%);
--fig-theme-form-error-bg: #972121;
--fig-theme-border: color-mix(in oklch, #000000, transparent 84%);
--fig-theme-border-hover: color-mix(in oklch, #000000, transparent 60%);
--fig-theme-badge-bg: color-mix(in oklch, #000000, transparent 92%);
```

### Spacing

```css
--f-lego-block-padding: 5rem;
--fig-grid-margin: 1rem;
--fig-section-block-padding: var(--fig-space-40, 2.5rem);
--fig-typography-size-display1: 4.5rem;
--fig-typography-size-display2: 2.75rem;
--fig-typography-size-title1: 2.25rem;
--fig-typography-size-title2: 2rem;
--fig-typography-size-title3: 1.5rem;
--fig-typography-size-title4: 1.375rem;
--fig-typography-size-bodyXL: 1.125rem;
--fig-typography-size-bodyL: 1rem;
--fig-typography-size-body: 0.875rem;
--fig-typography-size-caption: 0.875rem;
--fig-typography-size-button: 1rem;
--fig-typography-size-buttonS: 0.875rem;
--fig-typography-size-badge: 0.75rem;
--fig-typography-size-formInput: 0.875rem;
--fig-typography-size-formLabel: 0.6875rem;
--fig-space-none: 0;
--fig-space-4: 0.25rem;
--fig-space-6: 0.375rem;
--fig-space-8: 0.5rem;
--fig-space-12: 0.75rem;
--fig-space-16: 1rem;
--fig-space-24: 1.5rem;
--fig-space-32: 2rem;
--fig-space-40: 2.5rem;
--fig-space-56: 3.5rem;
--fig-space-64: 4rem;
--fig-space-80: 5rem;
--fig-space-120: 7.5rem;
```

### Typography

```css
--global-font-sans: var(--font-figma-sans, 'figmaSans', 'figmaSans Fallback', SF Pro Display, system-ui, helvetica, sans-serif);
--global-font-mono: var(--font-figma-mono, 'figmaMono', 'figmaMono Fallback', SF Mono, menlo, monospace);
--global-cursor-text: text;
--font-figma-sans: "figmaSans","figmaSans Fallback",SF Pro Display,system-ui,helvetica,sans-serif;
--font-figma-mono: "figmaMono","figmaMono Fallback",SF Mono,menlo,monospace;
```

### Shadows

```css
--fig-elevation-1-shadow: 0 0.25rem 2rem color-mix(in oklch, #000000, transparent 90%);
--fig-elevation-2-shadow: 0 1.5rem 4.375rem color-mix(in oklch, #000000, transparent 90%);
```

### Radii

```css
--fig-radius-2: 0.125rem;
--fig-radius-4: 0.25rem;
--fig-radius-8: 0.5rem;
--fig-radius-12: 0.75rem;
--fig-radius-16: 1rem;
--fig-radius-24: 1.5rem;
--fig-radius-28: 1.75rem;
--fig-radius-full: 9999px;
```

### Other

```css
--global-statsig-overlay: #FFFFFF;
--global-cursor-default: default;
--global-cursor-pointer: pointer;
--global-cursor-grab: grab;
--global-cursor-grabbing: grabbing;
--global-scrollbar-width: 0px;
--f-max-content-width: 1440px;
--f-columns: 1;
--f-gutter: 24px;
--f-col-width: calc(100vw - var(--f-gutter) * 2);
--fig-grid-max-content-width: 95rem;
--fig-grid-columns: 4;
--fig-grid-gutter: 1rem;
--fig-grid-col-width: calc((min(100vw - (var(--fig-grid-margin) * 2) - var(--global-scrollbar-width), var(--fig-grid-max-content-width)) - (var(--fig-grid-gutter) * (var(--fig-grid-columns) - 1))) / var(--fig-grid-columns));
--fig-typography-weight: normal;
--fig-typography-lh-none: 1;
--fig-typography-lh-tight: 1.1;
--fig-typography-lh-snug: 1.2;
--fig-typography-lh-normal: 1.3;
--fig-typography-lh-relaxed: 1.4;
--fig-typography-lh-loose: 1.45;
--fig-typography-ls-tight: -0.078125rem;
--fig-typography-ls-standard: -0.04125rem;
--fig-typography-ls-slight: 0rem;
--fig-typography-ls-none: 0rem;
--fig-typography-ls-wide: 0.03125rem;
--fig-typography-variation-wdth-condensed: 96;
--fig-typography-variation-wdth-narrow: 98;
--fig-typography-variation-wdth-normal: 100;
--fig-typography-variation-wght-regular: 400;
--fig-typography-variation-wght-bold: 600;
--fig-typography-variation-wght-bolder: 700;
--fig-typography-variation-mono: 100;
--fig-typography-variation-slnt-italic: -6;
--fig-elevation-1: 0 0.25rem 2rem 0 color-mix(in oklch, #000000, transparent 90%);
--fig-elevation-2: 0 1.5rem 4.375rem 0 color-mix(in oklch, #000000, transparent 90%);
--fig-theme-fg: #000000;
--fig-theme-btn-transparent-fg: #000000;
--fig-theme-form-placeholder: color-mix(in oklch, #000000, transparent 46%);
--fig-theme-form-error-fg: #FFFFFF;
--fig-theme-badge-fg: #000000;
```

### Dependencies

```css
--global-font-sans: --font-figma-sans;
--global-font-mono: --font-figma-mono;
--f-col-width: --f-gutter;
--fig-grid-col-width: --fig-grid-margin,--global-scrollbar-width,--fig-grid-max-content-width,--fig-grid-gutter,--fig-grid-columns,--fig-grid-columns;
--fig-section-block-padding: --fig-space-40;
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
| xs | 320px | min-width |
| sm | 480px | min-width |
| 559px | 559px | max-width |
| 560px | 560px | min-width |
| md | 768px | min-width |
| lg | 960px | min-width |
| lg | 1024px | min-width |
| xl | 1280px | min-width |
| 1440px | 1440px | min-width |
| 2xl | 1600px | min-width |
| 1920px | 1920px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`

**Durations:** `0.18s`, `0.4s`, `0.25s`, `0.5s`, `0.2s`

### Common Transitions

```css
transition: all;
transition: background 0.18s ease-out, box-shadow 0.18s ease-out;
transition: translate 0.18s ease-out;
transition: opacity 0.18s ease-out;
transition: background 0.4s cubic-bezier(0.8, 0, 0.2, 1);
transition: transform 0.25s;
transition: opacity 0.25s ease-out;
transition: 0.18s ease-out;
transition: transform 0.18s ease-out;
transition: background 0.18s ease-out, border-radius 0.18s ease-out, box-shadow 0.18s ease-out;
```

### Keyframe Animations

**animation-1ps4q2h**
```css
@keyframes animation-1ps4q2h {
  0% { rotate: 0deg; }
  100% { rotate: 360deg; }
}
```

**animation-1ps4q2h**
```css
@keyframes animation-1ps4q2h {
  0% { rotate: 0deg; }
  100% { rotate: 360deg; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (21 instances)

```css
.button {
  background-color: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
  padding-top: 8px;
  padding-right: 8px;
  border-radius: 9999px;
}
```

### Cards (1 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 8px;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px;
  padding-top: 46px;
  padding-right: 34px;
}
```

### Links (159 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 330;
}
```

### Navigation (69 instances)

```css
.navigatio {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: relative;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding-top: 120px;
  padding-bottom: 120px;
  font-size: 16px;
}
```

### Modals (1 instances)

```css
.modal {
  background-color: rgb(255, 255, 255);
  border-radius: 8px;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px;
  padding-top: 46px;
  padding-right: 34px;
  max-width: 90%;
}
```

### Dropdowns (4 instances)

```css
.dropdown {
  border-radius: 0px;
  border-color: rgb(0, 0, 0);
  padding-top: 8px;
}
```

### Badges (4 instances)

```css
.badge {
  color: rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 330;
  padding-top: 8px;
  padding-right: 8px;
  border-radius: 0px;
}
```

### Avatars (1 instances)

```css
.avatar {
  border-radius: 9999px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 4px 4px 4px 4px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 8px 8px 8px 8px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 330;
```

### Button — 13 instances, 1 variant

**Variant 1** (13 instances)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 8px 8px 8px 8px;
  border-radius: 9999px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 8px 8px 8px 8px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**26 grid containers** and **149 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 997.333px | 0px |
| 794.667px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 8x |
| 3-column | 7x |
| 2-column | 3x |
| 4-column | 1x |
| 5-column | 1x |

### Grid Templates

```css
grid-template-columns: 308px 308px 308px 308px;
gap: 16px;
grid-template-columns: 346.656px 160px 160px 160px 160px;
gap: normal 53.3333px;
grid-template-columns: 288px 592px 288px;
gap: 0px 16px;
grid-template-columns: 389.328px 389.328px 389.328px;
gap: normal 16px;
grid-template-columns: 592px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 92x |
| column/nowrap | 38x |
| row/wrap | 19x |

**Gap values:** `0px 16px`, `12px`, `16px`, `16px normal`, `24px`, `24px 16px`, `24px normal`, `32px`, `40px normal`, `64px 16px`, `64px normal`, `70px`, `8px`, `normal 16px`, `normal 53.3333px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 3 | Yes | 9198px |
| tablet (768px) | 16px | Yes | 3 | Yes | 10732px |
| desktop (1280px) | 16px | Yes | 4 | Yes | 8567px |
| wide (1920px) | 16px | Yes | 4 | Yes | 9442px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `9198px` → `10732px`

**768px → 1280px** (tablet → desktop):
- H1 size: `36px` → `56px`
- Max grid columns: `3` → `4`
- Page height: `10732px` → `8567px`

**1280px → 1920px** (desktop → wide):
- H1 size: `56px` → `64px`
- Page height: `8567px` → `9442px`

## Interaction States

### Button States

**""**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(0, 0, 0) dashed 2px;
```

**"Products"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(0, 0, 0) dashed 2px;
```

**"Solutions"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(0, 0, 0) dashed 2px;
```

### Link Hover

```css
background-color: rgb(0, 0, 0) → oklab(0 0 0 / 0.888713);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 87/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 85/100 |
| Typography Consistency | 92/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- No clear primary brand color detected
- 260 !important rules — prefer specificity over overrides
- 95% of CSS is unused — consider purging
- 47073 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| repeating-conic | — | 4 | bold |

```css
background: repeating-conic-gradient(rgb(0, 182, 255) 0deg, rgb(0, 182, 255) 18deg, rgba(0, 0, 0, 0) 18deg, rgba(0, 0, 0, 0) 30deg);
```

## Z-Index Map

**11 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,40 | ul.f.i.g.-.c.6.z.2.l.l, div.a.n.n.o.u.n.c.e.m.e.n.t.-.b.a.n.n.e.r. .f.i.g.-.1.c.8.s.u.y.g, div.f.i.g.-.1.0.f.o.h.e.2 |
| base | -999,1 | a.f.i.g.-.1.1.b.b.q.h.e, img.f.i.g.-.1.w.x.d.a.t.j, img.f.i.g.-.1.w.x.d.a.t.j |

## SVG Icons

**18 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| sm | 5 |
| md | 11 |
| lg | 1 |
| xl | 1 |

**Icon colors:** `currentColor`, `#00B6FF`, `#24CB71`, `#FF7237`, `#FF3737`, `#874FFF`, `#fff`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| figmaSans | self-hosted | 320 | normal |
| figmaMono | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 53 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 17 | objectFit: fill, borderRadius: 0px, shape: square |
| avatar | 1 | objectFit: cover, borderRadius: 9999px, shape: circular |

**Aspect ratios:** 1:1 (10x), 3:4 (6x), 3.06:1 (4x), 4.84:1 (4x), 3.88:1 (4x), 3.34:1 (4x), 2.72:1 (4x), 3.75:1 (4x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `sm` | `180ms` | 180 |
| `md` | `400ms` | 400 |
| `lg` | `500ms` | 500 |

### Easing Families

- **ease-in-out** (78 uses) — `ease`
- **custom** (1 uses) — `cubic-bezier(0.8, 0, 0.2, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `animation-1ps4q2h` | custom | rotate | 1 |
| `animation-1ps4q2h` | custom | rotate | 1 |

## Component Anatomy

### button — 19 instances

**Slots:** label, icon

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **products** (1)
- **solutions** (1)
- **community** (1)
- **resources** (1)
- **english** (1)

### Button Copy Patterns

- "products" (1×)
- "solutions" (1×)
- "community" (1×)
- "resources" (1×)
- "english" (1×)

### Sample Headings

> What you can do in figma
> Explore all products
> Additional product resources
> Use cases
> Roles
> What you can do in figma
> Explore all products
> Additional product resources
> Use cases
> Roles

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** Figma is the leading collaborative design platform for building meaningful products. Design, prototype, and build products faster—while gathering feedback all in one place.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): testimonial → nav → nav → nav → nav → nav → nav → content → hero → nav → content → hero → hero → hero → hero → cta → content → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | testimonial | What you can do in figma | 0.8 |
| 1 | nav | What you can do in figma | 0.9 |
| 2 | nav | What you can do in figma | 0.9 |
| 3 | nav | Use cases | 0.9 |
| 4 | nav | — | 0.9 |
| 5 | nav | GET STARTED | 0.9 |
| 6 | nav | — | 0.4 |
| 7 | nav | — | 0.9 |
| 8 | content | The intelligent canvas for infinite creativity | 0.3 |
| 9 | hero | The intelligent canvas for infinite creativity | 0.85 |
| 10 | content | One workspace for your entire product development process. | 0.3 |
| 11 | hero | Move fast in the right direction on an AI-native canvas. | 0.4 |
| 12 | hero | Powerfully expressive. Incredibly precise. | 0.4 |
| 13 | hero | Start with design context. Build with consistency. | 0.4 |
| 14 | hero | The products you love are designed in Figma | 0.4 |
| 15 | cta | Ideas no longer have to wait their turn | 0.4 |
| 16 | content | Explore what you can do in Figma. | 0.3 |
| 17 | footer | Figma Socials | 0.95 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `mixed` (confidence 0)
**Counts:** total 71, svg 0, icon 4, screenshot-like 0, photo-like 0
**Dominant aspect:** ultra-wide
**Radius profile on images:** rounded

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 32 × 32 | `screenshots/button-default-0.png` |
| button--default | 1 | 103 × 39 | `screenshots/button-default-1.png` |
| button--default | 2 | 106 × 39 | `screenshots/button-default-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `figmaSans` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

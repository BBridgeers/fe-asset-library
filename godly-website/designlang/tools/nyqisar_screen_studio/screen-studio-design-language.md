# Design Language: Screen Studio — Professional screen recorder for macOS

> Extracted from `https://screen.studio` on July 4, 2026
> 1286 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#4d2ff5` | rgb(77, 47, 245) | hsl(249, 91%, 57%) | 5 |
| Secondary | `#a091fa` | rgb(160, 145, 250) | hsl(249, 91%, 77%) | 98 |
| Accent | `#8c78f9` | rgb(140, 120, 249) | hsl(249, 91%, 72%) | 2 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 2424 |
| `#13151b` | hsl(225, 17%, 9%) | 57 |
| `#000000` | hsl(0, 0%, 0%) | 33 |
| `#1b1e26` | hsl(224, 17%, 13%) | 25 |
| `#444444` | hsl(0, 0%, 27%) | 24 |
| `#a0a0a0` | hsl(0, 0%, 63%) | 9 |
| `#2d3240` | hsl(224, 17%, 21%) | 5 |
| `#3d4457` | hsl(224, 18%, 29%) | 2 |
| `#0c0c0c` | hsl(0, 0%, 5%) | 1 |

### Background Colors

Used on large-area elements: `#000000`, `#0e0f11`, `#ffffff`, `#13151b`, `#1d212a`

### Text Colors

Text color palette: `#ffffff`, `#000000`, `#a091fa`, `#8c78f9`, `#a0a0a0`

### Gradients

```css
background-image: radial-gradient(100% 100% at 100% 50%, rgba(160, 145, 250, 0) 0%, rgba(160, 145, 250, 0.55) 5%, rgba(160, 145, 250, 0) 50%);
```

```css
background-image: linear-gradient(rgb(19, 21, 27), rgb(19, 21, 27));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | text, border, background | 2424 |
| `#a091fa` | text, border | 98 |
| `#13151b` | background | 57 |
| `#000000` | background, text, border | 33 |
| `#1b1e26` | border, background | 25 |
| `#444444` | background | 24 |
| `#a0a0a0` | background, text, border | 9 |
| `#4d2ff5` | background | 5 |
| `#2d3240` | background | 5 |
| `#8c78f9` | text, border | 2 |
| `#3d4457` | background | 2 |
| `#0c0c0c` | background | 1 |

## Typography

### Font Families

- **Times New Roman** — used for body (102 elements)
- **Material Symbols Rounded** — used for body (39 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 70px | 4.375rem | 449 | 24px | normal | figure, div, img |
| 62px | 3.875rem | 650 | 77.5px | normal | h1, h2, p |
| 50px | 3.125rem | 700 | 50px | normal | div, h3 |
| 48px | 3rem | 650 | 60px | normal | h2 |
| 38px | 2.375rem | 449 | 24px | normal | div, span |
| 36px | 2.25rem | 449 | 24px | normal | div, span |
| 26.4px | 1.65rem | 400 | 26.4px | normal | span |
| 26px | 1.625rem | 449 | 24px | normal | div, img |
| 24px | 1.5rem | 449 | 31.92px | normal | h2, span, h3, p |
| 21.12px | 1.32rem | 600 | 24px | normal | div |
| 18px | 1.125rem | 500 | 22.5px | -0.335454px | div, h4 |
| 16px | 1rem | 400 | normal | normal | html, head, meta, link |
| 15px | 0.9375rem | 449 | 22.5px | normal | a |
| 14px | 0.875rem | 500 | 18.62px | -0.260909px | div |
| 13px | 0.8125rem | 449 | 17.29px | normal | span, strong, div, button |

### Heading Scale

```css
h1 { font-size: 62px; font-weight: 650; line-height: 77.5px; }
h3 { font-size: 50px; font-weight: 700; line-height: 50px; }
h2 { font-size: 48px; font-weight: 650; line-height: 60px; }
h2 { font-size: 24px; font-weight: 449; line-height: 31.92px; }
h4 { font-size: 18px; font-weight: 500; line-height: 22.5px; }
h4 { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Font Weights in Use

`449` (879x), `400` (235x), `600` (90x), `500` (43x), `700` (21x), `650` (18x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-20 | 20px | 1.25rem |
| spacing-23 | 23px | 1.4375rem |
| spacing-32 | 32px | 2rem |
| spacing-38 | 38px | 2.375rem |
| spacing-45 | 45px | 2.8125rem |
| spacing-48 | 48px | 3rem |
| spacing-60 | 60px | 3.75rem |
| spacing-64 | 64px | 4rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-120 | 120px | 7.5rem |
| spacing-128 | 128px | 8rem |
| spacing-181 | 181px | 11.3125rem |
| spacing-400 | 400px | 25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 6px | 67 |
| md | 9px | 2 |
| lg | 12px | 6 |
| full | 28px | 1 |
| full | 49px | 1 |
| full | 100px | 35 |
| full | 1000px | 32 |
| full | 9999px | 1 |

## Box Shadows

**sm** — blur: 2px
```css
box-shadow: rgba(0, 0, 0, 0.267) 0px 2px 2px 0px;
```

**lg** — blur: 20px
```css
box-shadow: rgba(0, 0, 0, 0.4) 0px 0px 20px 10px;
```

**xl** — blur: 40px
```css
box-shadow: rgba(160, 145, 250, 0) 0px 0px 40px 10px;
```

**xl** — blur: 40px
```css
box-shadow: rgba(160, 145, 250, 0.1) 0px 0px 40px 10px;
```

**xl (inset)** — blur: 200px
```css
box-shadow: rgb(0, 0, 0) 0px 0px 200px 200px inset;
```

## CSS Custom Properties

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
| 884px | 884px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.3s`, `0.2s`, `0.4s`, `0.1s`, `0.5s`, `0.25s`, `0.15s`, `0.075s`, `0.125s`, `0.45s`

### Common Transitions

```css
transition: all;
transition: 0.3s;
transition: background-color 0.3s, fill 0.3s;
transition: background 0.2s ease-in-out;
transition: opacity 0.2s;
transition: 0.4s;
transition: 0.2s;
transition: 0.4s cubic-bezier(0.37, 1.2, 0.42, 1.02) 0.1s;
transition: 0.5s 0.2s;
transition: 0.25s cubic-bezier(0.44, 0.22, 0.26, 0.99);
```

### Keyframe Animations

**jifKAL**
```css
@keyframes jifKAL {
  0% { filter: opacity(0); transform: translateY(-5px); }
  100% { filter: opacity(1); transform: translateY(0px); }
}
```

**jifKAL**
```css
@keyframes jifKAL {
  0% { filter: opacity(0); transform: translateY(-5px); }
  100% { filter: opacity(1); transform: translateY(0px); }
}
```

**crxZGW**
```css
@keyframes crxZGW {
  0% { transform: translateY(-8px); opacity: 0; }
  100% { transform: translateY(0px); opacity: 1; }
}
```

**crxZGW**
```css
@keyframes crxZGW {
  0% { transform: translateY(-8px); opacity: 0; }
  100% { transform: translateY(0px); opacity: 1; }
}
```

**iCAjVn**
```css
@keyframes iCAjVn {
  0% { background-position: 100% 0px; }
  100% { background-position: -100% 0px; }
}
```

**iCAjVn**
```css
@keyframes iCAjVn {
  0% { background-position: 100% 0px; }
  100% { background-position: -100% 0px; }
}
```

**cUYHrk**
```css
@keyframes cUYHrk {
  100% { offset-distance: 100%; }
}
```

**cUYHrk**
```css
@keyframes cUYHrk {
  100% { offset-distance: 100%; }
}
```

**julSRP**
```css
@keyframes julSRP {
  0% { filter: opacity(0); }
  100% { filter: opacity(1); }
}
```

**julSRP**
```css
@keyframes julSRP {
  0% { filter: opacity(0); }
  100% { filter: opacity(1); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (1 instances)

```css
.button {
  background-color: rgb(77, 47, 245);
  color: rgb(0, 0, 0);
  font-size: 13px;
  font-weight: 449;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 9999px;
}
```

### Cards (2 instances)

```css
.card {
  background-color: rgba(23, 25, 37, 0.976);
  border-radius: 8px;
  box-shadow: rgba(0, 0, 0, 0.4) 0px 0px 20px 10px;
  padding-top: 0px;
  padding-right: 12px;
}
```

### Links (86 instances)

```css
.link {
  color: rgb(160, 145, 250);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (2 instances)

```css
.navigatio {
  background-color: rgba(0, 0, 0, 0.867);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: sticky;
}
```

### Footer (1 instances)

```css
.foote {
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Switches (1 instances)

```css
.switche {
  background-color: rgb(77, 47, 245);
  border-radius: 9999px;
  border-color: rgba(255, 255, 255, 0.106);
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 14px 12px 14px 12px;
  border-radius: 6px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(77, 47, 245);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 255, 255, 0.106);
  font-size: 13px;
  font-weight: 449;
```

## Layout System

**2 grid containers** and **586 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 940px | 20px |
| 100% | 0px |
| 1280px | 0px |
| 750px | 0px |
| 420px | 0px |
| 960px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 2x |

### Grid Templates

```css
grid-template-columns: 576px 576px;
gap: 48px;
grid-template-columns: 576px 576px;
gap: 48px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 298x |
| row/nowrap | 286x |
| row/wrap | 2x |

**Gap values:** `11.3px`, `128px`, `14px`, `16px`, `181px`, `1px`, `20px 64px`, `22.6px`, `2px`, `32px`, `38.1px`, `45.3px`, `48px`, `4px`, `5.7px`, `64px`, `8.658px`, `8.7px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 1 | No | 15635px |
| tablet (768px) | 16px | Yes | 1 | No | 16754px |
| desktop (1280px) | 16px | Yes | 2 | No | 16866px |
| wide (1920px) | 16px | Yes | 2 | No | 16653px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `15635px` → `16754px`

**768px → 1280px** (tablet → desktop):
- H1 size: `32px` → `62px`
- Max grid columns: `1` → `2`

**1280px → 1920px** (desktop → wide):
- Page height: `16866px` → `16653px`

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 84/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Strong accessibility compliance

**Issues:**
- 24 !important rules — prefer specificity over overrides
- 100% of CSS is unused — consider purging
- 2929 duplicate CSS declarations

## Gradients

**2 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| radial | — | 4 | bold |
| linear | — | 2 | brand |

```css
background: radial-gradient(100% 100% at 100% 50%, rgba(160, 145, 250, 0) 0%, rgba(160, 145, 250, 0.55) 5%, rgba(160, 145, 250, 0) 50%);
background: linear-gradient(rgb(19, 21, 27), rgb(19, 21, 27));
```

## Z-Index Map

**9 unique z-index values** across 4 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,999999 | div.s.c.-.1.7.4.a.1.8.b.3.-.0. .k.J.p.D.v.I. .s.c.-.b.d.n.y.l.u. .s.c.-.7.c.c.c.7.5.5.2.-.0. .m.K.m.W.K. .b.G.M.h.v.l, div.s.c.-.f.6.d.8.0.b.a.7.-.0. .k.A.M.h.r.q |
| dropdown | 105,105 | div.s.c.-.2.3.8.2.9.a.4.0.-.0. .d.E.G.Y.y.d, div.s.c.-.2.3.8.2.9.a.4.0.-.1. .b.Q.n.G.Y.z |
| sticky | 10,12 | nav.s.c.-.7.8.e.4.c.3.9.2.-.0. .i.f.q.H.h.r, div.s.c.-.4.5.7.9.3.4.a.9.-.1. .g.I.z.V.X.y, div.s.c.-.4.5.7.9.3.4.a.9.-.0. .E.l.b.p.W |
| base | 1,9 | div.s.c.-.d.9.7.f.b.a.9.4.-.1. .d.L.H.p.f, div.s.c.-.2.7.3.f.5.d.b.4.-.7. .c.a.w.N.d.I, div.s.c.-.9.6.3.4.a.2.b.f.-.3. .k.j.U.n.M.C |

**Issues:**
- [object Object]

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Manrope | self-hosted | 400, 500, 600, 700, 800 | normal |
| Inconsolata | self-hosted | 500 | normal |
| Inter | self-hosted | 400, 500, 600, 700, 800 | normal |
| Material Symbols Rounded | google-fonts | 400 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@48,400,0,-25`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| avatar | 23 | objectFit: fill, borderRadius: 100px, shape: circular |
| thumbnail | 18 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 5 | objectFit: fill, borderRadius: 10px, shape: rounded |

**Aspect ratios:** 1:1 (34x), 16:9 (4x), 5.44:1 (2x), 21:9 (1x), 4.32:1 (1x), 3.06:1 (1x), 3.88:1 (1x), 3.74:1 (1x)

## Motion Language

**Feel:** springy · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `instant` | `75ms` | 75 |
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `450ms` | 450 |

### Easing Families

- **ease-in-out** (9 uses) — `ease`
- **spring** (7 uses) — `cubic-bezier(0.37, 1.2, 0.42, 1.02)`
- **custom** (20 uses) — `cubic-bezier(0.44, 0.22, 0.26, 0.99)`
- **ease-out** (1 uses) — `cubic-bezier(0.4, 0.93, 0.42, 0.98)`

### Spring / Overshoot Easings

- `cubic-bezier(0.37, 1.2, 0.42, 1.02)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `crxZGW` | slide-y | transform, opacity | 5 |
| `crxZGW` | slide-y | transform, opacity | 5 |
| `cUYHrk` | custom | offset-distance | 2 |
| `cUYHrk` | custom | offset-distance | 2 |
| `julSRP` | custom | filter | 5 |
| `julSRP` | custom | filter | 5 |
| `bjYvZa` | slide-x | transform | 3 |
| `bjYvZa` | slide-x | transform | 3 |
| `kMpEWZ` | slide-y | transform, opacity | 6 |

## Component Anatomy

### button — 7 instances

**Slots:** label
**Variants:** primary · subtle

| variant | count | sample label |
|---|---|---|
| primary | 4 | Download |
| default | 2 | Allow only essential cookies |
| subtle | 1 | Get Started |

## Brand Voice

**Tone:** friendly · **Pronoun:** we→you · **Headings:** Title Case (verbose)

### Top CTA Verbs

- **download** (2)
- **get** (2)
- **allow** (2)

### Button Copy Patterns

- "get started" (2×)
- "download" (1×)
- "download screen studio" (1×)
- "allow all cookies" (1×)
- "allow only essential cookies" (1×)

### Sample Headings

> Beautiful Screen Recordings in Minutes
> macOS screen recorder with automatic zoom and smooth animations for product demos, tutorials, and social media videos.
> Made with Screen Studio
> Thousands of people use Screen Studio to record product demos, courses, tutorials, and social media posts.
> Engaging screen recordings.

Created in minutes.
> Beautiful Screen Recordings in Minutes
> macOS screen recorder with automatic zoom and smooth animations for product demos, tutorials, and social media videos.
> Made with Screen Studio
> Thousands of people use Screen Studio to record product demos, courses, tutorials, and social media posts.
> Automatic zoom for engaging screen recordings

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** Screen recorder for macOS. Create engaging product demos, courses, tutorial and social media videos. Add automatic zoom on mouse actions, smooth mouse movement, and other powerful effects and animatio

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): testimonial → testimonial → content → content → content → content → content → content → content → content → content → testimonial → nav → cta → faq → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | testimonial | Beautiful Screen Recordings in Minutes | 0.8 |
| 2 | testimonial | Beautiful Screen Recordings in Minutes | 0.8 |
| 3 | content | Made with Screen Studio | 0.3 |
| 4 | content | Automatic zoom for engaging screen recordings | 0.3 |
| 5 | content | Professional animations by default | 0.3 |
| 6 | content | Add your style and branding | 0.3 |
| 7 | content | Record webcam, microphone, and system audio | 0.3 |
| 8 | content | Record iPhone or iPad on your Mac | 0.3 |
| 9 | content | Export & Share. Smooth and easy. | 0.3 |
| 10 | content | There is more | 0.3 |
| 11 | content | Designed for macOS | 0.3 |
| 12 | testimonial | Meet Screen Studio users | 0.8 |
| 13 | cta | One tool for your video-making needs | 0.75 |
| 14 | faq | Questions & Answers | 0.85 |
| 15 | footer | — | 0.95 |
| 16 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.244 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 2 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.065)
**Counts:** total 46, svg 10, icon 0, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** rounded

## Component Screenshots

4 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--primary | 0 | 95 × 38 | `screenshots/button-primary-0.png` |
| button--primary | 1 | 269 × 54 | `screenshots/button-primary-1.png` |
| button--primary | 2 | 322 × 48 | `screenshots/button-primary-2.png` |
| button--subtle | 0 | 322 × 48 | `screenshots/button-subtle-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Times New Roman` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

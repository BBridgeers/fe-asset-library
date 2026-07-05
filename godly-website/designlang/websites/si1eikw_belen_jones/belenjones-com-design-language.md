# Design Language: Belen Jones

> Extracted from `https://www.belenjones.com/` on July 5, 2026
> 185 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#ffc09d` | rgb(255, 192, 157) | hsl(21, 100%, 81%) | 6 |
| Secondary | `#fff200` | rgb(255, 242, 0) | hsl(57, 100%, 50%) | 5 |
| Accent | `#e8b9c7` | rgb(232, 185, 199) | hsl(342, 51%, 82%) | 5 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 341 |
| `#ffffff` | hsl(0, 0%, 100%) | 16 |
| `#a6aca1` | hsl(93, 6%, 65%) | 6 |
| `#e5e1e1` | hsl(0, 7%, 89%) | 6 |
| `#747272` | hsl(0, 1%, 45%) | 5 |
| `#f5f4f2` | hsl(40, 13%, 95%) | 1 |

### Background Colors

Used on large-area elements: `#f5f4f2`, `#dec4af`, `#a6aca1`, `#ffc09d`, `#e5e1e1`, `#d4c1e8`, `#fff200`, `#747272`, `#97a8d9`, `#e8b9c7`, `#ffffff`, `#000000`

### Text Colors

Text color palette: `#000000`, `#ffffff`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 341 |
| `#ffffff` | text, border, background | 16 |
| `#dec4af` | background | 6 |
| `#a6aca1` | background | 6 |
| `#ffc09d` | background | 6 |
| `#e5e1e1` | background | 6 |
| `#d4c1e8` | background | 6 |
| `#fff200` | background | 5 |
| `#747272` | background | 5 |
| `#97a8d9` | background | 5 |
| `#e8b9c7` | background | 5 |
| `#f5f4f2` | background | 1 |

## Typography

### Font Families

- **Times New Roman** — used for body (156 elements)
- **Robotomono Regular** — used for body (11 elements)
- **Monument Extended Ultrabold** — used for body (9 elements)
- **Monument Extended Regular** — used for all (9 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 96px | 6rem | 400 | 81.6px | normal | div |
| 42px | 2.625rem | 700 | 46.2px | 0.84px | h2 |
| 16px | 1rem | 400 | normal | normal | html, head, meta, title |
| 11.2px | 0.7rem | 400 | 14.4px | 0.56px | p, br, div |
| 10.4px | 0.65rem | 400 | normal | 0.52px | a |
| 8.8px | 0.55rem | 400 | normal | 1.056px | p |
| 8px | 0.5rem | 400 | 14.4px | 0.4px | div, span |

### Heading Scale

```css
h2 { font-size: 42px; font-weight: 700; line-height: 46.2px; }
```

### Body Text

```css
body { font-size: 11.2px; font-weight: 400; line-height: 14.4px; }
```

### Font Weights in Use

`400` (184x), `700` (1x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-6 | 6px | 0.375rem |
| spacing-22 | 22px | 1.375rem |
| spacing-32 | 32px | 2rem |
| spacing-40 | 40px | 2.5rem |
| spacing-60 | 60px | 3.75rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xl | 20px | 1 |
| full | 999px | 4 |

## Box Shadows

**md** — blur: 12px
```css
box-shadow: rgba(0, 0, 0, 0.18) 0px 4px 12px 0px;
```

**xl** — blur: 48px
```css
box-shadow: rgba(0, 0, 0, 0.12) 0px 8px 48px 0px;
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
| sm | 480px | max-width |
| md | 768px | max-width |
| lg | 992px | max-width |
| lg | 1024px | max-width |
| 1200px | 1200px | max-width |

## Transitions & Animations

**Durations:** `0.2s`, `0.3s`, `0.12s`, `0.22s`, `0.6s`

### Common Transitions

```css
transition: all;
transition: opacity 0.2s;
transition: transform 0.3s, color 0.3s, font-size 0.3s, line-height 0.3s;
transition: opacity 0.12s;
transition: box-shadow 0.2s, border-color 0.2s;
transition: opacity 0.22s, transform 0.22s;
transition: border-color 0.2s;
transition: opacity 0.3s;
transition: opacity 0.6s;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (2 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  font-size: 16px;
  font-weight: 400;
  padding-top: 10px;
  padding-right: 22px;
  border-radius: 999px;
}
```

### Cards (1 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 20px;
  box-shadow: rgba(0, 0, 0, 0.12) 0px 8px 48px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (3 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 10.4px;
  font-weight: 400;
}
```

### Navigation (14 instances)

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

### Modals (1 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 10px 22px 10px 22px;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**0 grid containers** and **11 flex containers** detected.

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 3x |
| row/nowrap | 7x |
| row/wrap | 1x |

**Gap values:** `40px`, `6px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 0 | No | 11774px |
| tablet (768px) | 16px | No | 0 | No | 14848px |
| desktop (1280px) | 16px | Yes | 0 | No | 800px |
| wide (1920px) | 16px | Yes | 0 | No | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `11774px` → `14848px`

**768px → 1280px** (tablet → desktop):
- Nav visibility: `hidden` → `visible`
- Page height: `14848px` → `800px`

**1280px → 1920px** (desktop → wide):
- Page height: `800px` → `1080px`

## Interaction States

### Button States

**"Belen Jones"**
```css
/* Focus */
outline: rgb(0, 0, 0) none 3px → rgb(16, 16, 16) auto 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 2 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#000000` | `#ffffff` | 21:1 | AAA |

## Design System Score

**Overall: 89/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 50/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 50/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance

**Issues:**
- 4 font families — consider limiting to 2 (heading + body)

## Z-Index Map

**6 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1000 | div.l.o.a.d.e.r._._.L.o.a.d.e.r.C.o.n.t.a.i.n.e.r.-.s.c.-.e.6.4.8.f.2.4.b.-.0. .j.Q.h.T.P.R |
| dropdown | 100,100 | div.l.a.n.d.i.n.g._._.C.u.r.s.o.r.-.s.c.-.8.0.3.e.f.e.7.c.-.1.3. .k.G.O.L.z.T |
| base | 1,5 | div.l.a.n.d.i.n.g._._.C.u.b.e.W.r.a.p.p.e.r.-.s.c.-.8.0.3.e.f.e.7.c.-.7. .i.o.s.i.E.H, nav.l.a.n.d.i.n.g._._.N.a.v.-.s.c.-.8.0.3.e.f.e.7.c.-.1.1. .e.y.h.R.m.x, div.l.a.n.d.i.n.g._._.O.v.e.r.l.a.y.-.s.c.-.8.0.3.e.f.e.7.c.-.1.2. .f.i.B.F.H.V |

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Monument Extended Regular | self-hosted | 400 | normal |
| Monument Extended Ultrabold | self-hosted | 800 | normal |
| Robotomono Regular | self-hosted | 400 | normal |

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `120ms` | 120 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `600ms` | 600 |

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **belen** (1)

### Button Copy Patterns

- "belen jones" (1×)

## Page Intent

**Type:** `landing` (confidence 0.45)
**Description:** Belen Jones ~ Creative Web Developer / Software Engineer based in Berlin.

## Section Roles

Reading order (top→bottom): hero → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | hero | — | 0.85 |
| 1 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.198 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 999px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Component Screenshots

1 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 206 × 41 | `screenshots/button-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Times New Roman` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

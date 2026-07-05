# Design Language: Klim Type Foundry

> Extracted from `https://klim.co.nz` on July 4, 2026
> 571 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#d33c03` | rgb(211, 60, 3) | hsl(16, 97%, 42%) | 2 |
| Secondary | `#24a7f2` | rgb(36, 167, 242) | hsl(202, 89%, 55%) | 2 |
| Accent | `#0000ff` | rgb(0, 0, 255) | hsl(240, 100%, 50%) | 1 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 803 |
| `#8d8d8d` | hsl(0, 0%, 55%) | 128 |
| `#555555` | hsl(0, 0%, 33%) | 91 |
| `#7f7f7f` | hsl(0, 0%, 50%) | 62 |
| `#000000` | hsl(0, 0%, 0%) | 26 |
| `#1c1c1c` | hsl(0, 0%, 11%) | 19 |
| `#646464` | hsl(0, 0%, 39%) | 16 |
| `#353535` | hsl(0, 0%, 21%) | 6 |
| `#cecece` | hsl(0, 0%, 81%) | 1 |

### Background Colors

Used on large-area elements: `#000000`, `#d33c03`, `#3c585f`, `#24a7f2`, `#101c19`, `#141414`, `#0000ff`, `#f9f9f9`, `#cecece`, `#1c1c1c`

### Text Colors

Text color palette: `#ffffff`, `#000000`, `#e90702`, `#ffe6d9`, `#ffff79`, `#93ffe6`, `#7f7f7f`, `#9494ff`, `#353535`, `#939393`

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | text, border, background | 803 |
| `#8d8d8d` | text, border | 128 |
| `#555555` | text, border | 91 |
| `#7f7f7f` | text, border | 62 |
| `#000000` | background, text, border | 26 |
| `#1c1c1c` | background | 19 |
| `#646464` | text, border | 16 |
| `#9494ff` | text, border | 6 |
| `#353535` | text, border | 6 |
| `#e4001c` | border, text | 3 |
| `#d33c03` | background | 2 |
| `#3c585f` | background | 2 |
| `#24a7f2` | background | 2 |
| `#e90702` | text | 1 |
| `#ffe6d9` | text | 1 |
| `#ffff79` | text | 1 |
| `#93ffe6` | text | 1 |
| `#0000ff` | background | 1 |
| `#cecece` | background | 1 |

## Typography

### Font Families

- **SOEHNE** — used for all (501 elements)
- **Times New Roman** — used for body (50 elements)
- **SOEHNE_IKON** — used for body (20 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 25px | 1.5625rem | 700 | 24.5px | normal | h4 |
| 16px | 1rem | 400 | normal | normal | html, head, meta, style |
| 14px | 0.875rem | 400 | 21px | normal | body, div, link, nav |
| 1px | 0.0625rem | 400 | 1.5px | normal | a |

### Heading Scale

```css
h4 { font-size: 25px; font-weight: 700; line-height: 24.5px; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 21px; }
```

### Font Weights in Use

`400` (569x), `700` (2x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-2 | 2px | 0.125rem |
| spacing-20 | 20px | 1.25rem |
| spacing-30 | 30px | 1.875rem |
| spacing-61 | 61px | 3.8125rem |
| spacing-122 | 122px | 7.625rem |
| spacing-400 | 400px | 25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 44 |

## CSS Custom Properties

### Colors

```css
--primaryColorRef: #FFFFFF;
--mixedColor1Ref: #e2e2e2;
--mixedColor1_5Ref: #d4d4d4;
--mixedColor2Ref: #c6c6c6;
--mixedColor3Ref: #aaa;
--mixedColor4Ref: #8d8d8d;
--mixedColor5Ref: #717171;
--mixedColor6Ref: #555;
--mixedColor7Ref: #383838;
--mixedColor7_5Ref: #2a2a2a;
--mixedColor8Ref: #1c1c1c;
--secondaryColorRef: #000000;
--tertiaryColorRef: #E4001C;
--secondaryColorGradientMin: rgba(0,0,0,0);
--secondaryColorGradientMax: rgba(0,0,0,100);
--primaryColorGradientMin: rgba(255,255,255,0);
--primaryColorGradientMax: rgba(255,255,255,100);
--menuBackgroundColor: var(--mixedColor8Ref);
--overlayBackgroundColor: var(--mixedColor8Ref);
--lozengeColor: var(--primaryColorRef);
--lozengeBackgroundColor: var(--secondaryColorRef);
--fontInfoShadowColor: rgba(0,0,0,100);
--foregroundColor: var(--primaryColorRef);
--foregroundColorMix1: var(--mixedColor1Ref);
--foregroundColorMix1_5: var(--mixedColor1_5Ref);
--foregroundColorMix2: var(--mixedColor2Ref);
--foregroundColorMix3: var(--mixedColor3Ref);
--foregroundColorMix4: var(--mixedColor4Ref);
--foregroundColorMix5: var(--mixedColor5Ref);
--foregroundColorMix6: var(--mixedColor6Ref);
--foregroundColorMix7: var(--mixedColor7Ref);
--foregroundColorMix7_5: var(--mixedColor7_5Ref);
--foregroundColorMix8: var(--mixedColor8Ref);
--backgroundColor: var(--secondaryColorRef);
--backgroundGradientColorMin: var(--secondaryColorGradientMin);
--backgroundGradientColorMax: var(--secondaryColorGradientMax);
--borderColor: var(--mixedColor7Ref);
--highlightColor: var(--tertiaryColorRef);
--errorColor: #E4001C;
```

### Spacing

```css
--fontSizeFluid1: calc(14 / var(--viewportBasis) * 100vw);
--fontSizeFluid2: calc(16 / var(--viewportBasis) * 100vw);
--fontSizeFluid3: calc(18 / var(--viewportBasis) * 100vw);
--fontSizeFluid4: calc(24 / var(--viewportBasis) * 100vw);
--fontSizeFluid5: calc(30 / var(--viewportBasis) * 100vw);
--fontSizeFluid5_2: calc(32 / var(--viewportBasis) * 100vw);
--fontSizeFluid5_5: calc(36 / var(--viewportBasis) * 100vw);
--fontSizeFluid6: calc(48 / var(--viewportBasis) * 100vw);
--fontSizeFluid6_5: calc(58 / var(--viewportBasis) * 100vw);
--fontSizeFluid7: calc(64 / var(--viewportBasis) * 100vw);
--fontSizeFluid7_5: calc(72 / var(--viewportBasis) * 100vw);
--fontSizeFluid8: calc(80 / var(--viewportBasis) * 100vw);
--fontSizeFluid9: calc(100 / var(--viewportBasis) * 100vw);
--fontSizeFluid10: calc(120 / var(--viewportBasis) * 100vw);
--fontSizeFixed1: 14px;
--fontSizeFixed2: 16px;
--fontSizeFixed3: 18px;
--fontSizeFixed4: 24px;
--fontSizeFixed5: 36px;
--fontSizeFixed6: 48px;
--fontSizeFixed7: 64px;
--fontSizeFixed8: 100px;
--fontBlockVerticalPadding: 30px;
--fontBlockHorizontalPadding: 20px;
--fontSizeBlog: 22px;
--fontSizeBlogGlyph: 21px;
--gridColumnGap: 10px;
--gridMarginGap: 20px;
--spacing0: calc(4 / var(--viewportBasis) * 100vw);
--spacing1: calc(8 / var(--viewportBasis) * 100vw);
--spacing2: calc(16 / var(--viewportBasis) * 100vw);
--spacing3: calc(24 / var(--viewportBasis) * 100vw);
--spacing4: calc(32 / var(--viewportBasis) * 100vw);
--spacing5: calc(40 / var(--viewportBasis) * 100vw);
--spacing6: calc(60 / var(--viewportBasis) * 100vw);
--spacing7: calc(80 / var(--viewportBasis) * 100vw);
--spacing8: calc(160 / var(--viewportBasis) * 100vw);
--spacing9: calc(240 / var(--viewportBasis) * 100vw);
--spacing10: calc(320 / var(--viewportBasis) * 100vw);
--spacing11: calc(580 / var(--viewportBasis) * 100vw);
--spacingCheckable: 0.33em;
--streamFieldSpacing: calc(130 / var(--viewportBasis) * 100vw);
--navbarVerticalMargin: 10px;
--cartPaddingTop: 20px;
--cartPaddingRight: 40px;
--cartPaddingBottom: 30px;
--cartPaddingLeft: 30px;
--pagePaddingBottom: 25vh;
--paddingPageDefault: 0 0 var(--pagePaddingBottom) 0;
--paddingPageMedium: max(100px,calc(26vh - var(--navbarHeightAtLoad))) 0 var(--pagePaddingBottom) 0;
```

### Typography

```css
--fontBlockHeight: calc( ( 5 * var(--fontSizeFixed2) * 1.3333 ) + (var(--fontBlockVerticalPadding) * 2) );
--fontFamilyFallbackSansSerif: -apple-system,system-ui,blinkmacsystemfont,'Helvetica','Arial',sans-serif;
--fontFamilyFallbackSerif: georgia,cambria,'Times New Roman',times,serif;
--fontFamilyFallbackMono: "Lucida Console",monaco,monospace;
--fontFamilySoehne: "SOEHNE",var(--fontFamilyFallbackSansSerif);
--fontFamilySoehneMono: "SOEHNE_MONO",var(--fontFamilyFallbackMono);
--fontFamilySoehneIkon: "SOEHNE_IKON";
--fontFamilyMartinaPlantijn: "MARTINA_PLANTIJN",var(--fontFamilyFallbackSerif);
--fontFamilyCalibre2: "CALIBRE2",var(--fontFamilyFallbackSansSerif);
```

### Other

```css
--overlayGradientMin: rgba(0,0,0,0);
--overlayGradientMax: rgba(0,0,0,100);
--viewportBasis: 1680;
--linkUnderlineThickness: max(0.0313em,1px);
--linkUnderlineThicknessHover: max(0.0625em,2px);
--linkUnderlineOffset: 0.12em;
--gridColumnCount: 12;
--gridTemplateColumnsDefault: repeat( var(--gridColumnCount),minmax(0,1fr) );
--lineHeightHeading1: 0.98;
--lineHeightHeading2: 1.25;
--lineHeightHeading3: 1.1;
--lineHeightBody1: 1.3333;
--lineHeightBody2: 1.5;
--lineHeightBody3: 0.75;
--lineHeightBody4: 1.8;
--lineHeightBlogBody: 1.4;
--lineHeightBlogBodyPx: calc(var(--lineHeightBlogBody) * var(--fontSizeBlog));
--navbarHeightCollapsed: 48px;
--navbarHeightAtLoad: var(--navbarHeightCollapsed);
--viewportHeightSmall: 100svh;
--viewportHeightWithoutNavbar: calc(100vh - var(--navbarHeightAtLoad));
--viewportHeightWithoutNavbarCollapsed: calc(100vh - var(--navbarHeightCollapsed));
--viewportHeightSmallWithoutNavbar: calc(var(--viewportHeightSmall) - var(--navbarHeightAtLoad));
--imageFilter: none;
--imageOpacity: 1;
--imageHoverOpacity: 0.8;
```

### Dependencies

```css
--menuBackgroundColor: --mixedColor8Ref;
--overlayBackgroundColor: --mixedColor8Ref;
--lozengeColor: --primaryColorRef;
--lozengeBackgroundColor: --secondaryColorRef;
--foregroundColor: --primaryColorRef;
--foregroundColorMix1: --mixedColor1Ref;
--foregroundColorMix1_5: --mixedColor1_5Ref;
--foregroundColorMix2: --mixedColor2Ref;
--foregroundColorMix3: --mixedColor3Ref;
--foregroundColorMix4: --mixedColor4Ref;
--foregroundColorMix5: --mixedColor5Ref;
--foregroundColorMix6: --mixedColor6Ref;
--foregroundColorMix7: --mixedColor7Ref;
--foregroundColorMix7_5: --mixedColor7_5Ref;
--foregroundColorMix8: --mixedColor8Ref;
--backgroundColor: --secondaryColorRef;
--backgroundGradientColorMin: --secondaryColorGradientMin;
--backgroundGradientColorMax: --secondaryColorGradientMax;
--borderColor: --mixedColor7Ref;
--highlightColor: --tertiaryColorRef;
--fontSizeFluid1: --viewportBasis;
--fontSizeFluid2: --viewportBasis;
--fontSizeFluid3: --viewportBasis;
--fontSizeFluid4: --viewportBasis;
--fontSizeFluid5: --viewportBasis;
--fontSizeFluid5_2: --viewportBasis;
--fontSizeFluid5_5: --viewportBasis;
--fontSizeFluid6: --viewportBasis;
--fontSizeFluid6_5: --viewportBasis;
--fontSizeFluid7: --viewportBasis;
--fontSizeFluid7_5: --viewportBasis;
--fontSizeFluid8: --viewportBasis;
--fontSizeFluid9: --viewportBasis;
--fontSizeFluid10: --viewportBasis;
--fontBlockHeight: --fontSizeFixed2,--fontBlockVerticalPadding;
--fontFamilySoehne: --fontFamilyFallbackSansSerif;
--fontFamilySoehneMono: --fontFamilyFallbackMono;
--fontFamilyMartinaPlantijn: --fontFamilyFallbackSerif;
--fontFamilyCalibre2: --fontFamilyFallbackSansSerif;
--gridTemplateColumnsDefault: --gridColumnCount;
--lineHeightBlogBodyPx: --lineHeightBlogBody,--fontSizeBlog;
--spacing0: --viewportBasis;
--spacing1: --viewportBasis;
--spacing2: --viewportBasis;
--spacing3: --viewportBasis;
--spacing4: --viewportBasis;
--spacing5: --viewportBasis;
--spacing6: --viewportBasis;
--spacing7: --viewportBasis;
--spacing8: --viewportBasis;
--spacing9: --viewportBasis;
--spacing10: --viewportBasis;
--spacing11: --viewportBasis;
--streamFieldSpacing: --viewportBasis;
--navbarHeightAtLoad: --navbarHeightCollapsed;
--viewportHeightWithoutNavbar: --navbarHeightAtLoad;
--viewportHeightWithoutNavbarCollapsed: --navbarHeightCollapsed;
--viewportHeightSmallWithoutNavbar: --viewportHeightSmall,--navbarHeightAtLoad;
--paddingPageDefault: --pagePaddingBottom;
--paddingPageMedium: --navbarHeightAtLoad,--pagePaddingBottom;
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
| sm | 430px | max-width |
| sm | 431px | min-width |
| md | 768px | max-width |
| lg | 1024px | max-width |
| xl | 1220px | max-width |
| 1366px | 1366px | max-width |
| 1680px | 1680px | max-width |
| 2000px | 2000px | max-width |

## Transitions & Animations

**Durations:** `0.3s`

### Common Transitions

```css
transition: all;
transition: opacity 0.3s, visibility 0.3s;
```

### Keyframe Animations

**mouth**
```css
@keyframes mouth {
  0% { clip-path: polygon(100% 0px, 100% 100%, 0px 100%, 0px 75%, 50% 50%, 0px 25%, 0px 0px); }
  100% { clip-path: polygon(100% 0px, 100% 100%, 0px 100%, 0px 50%, 50% 50%, 0px 50%, 0px 0px); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (2 instances)

```css
.button {
  background-color: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 8px;
  border-radius: 2px;
}
```

### Cards (18 instances)

```css
.card {
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (1 instances)

```css
.input {
  background-color: rgb(28, 28, 28);
  color: rgb(255, 255, 255);
  border-color: rgb(228, 0, 28);
  border-radius: 2px;
  font-size: 14px;
  padding-top: 0px;
  padding-right: 8px;
}
```

### Links (125 instances)

```css
.link {
  color: rgb(141, 141, 141);
  font-size: 14px;
  font-weight: 400;
}
```

### Navigation (13 instances)

```css
.navigatio {
  background-color: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
}
```

### Footer (36 instances)

```css
.foote {
  background-color: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 14px;
}
```

### Modals (2 instances)

```css
.modal {
  background-color: rgb(28, 28, 28);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Dropdowns (13 instances)

```css
.dropdown {
  background-color: rgb(0, 0, 0);
  border-radius: 0px;
  border-color: rgb(255, 255, 255);
  padding-top: 0px;
}
```

### Badges (1 instances)

```css
.badge {
  color: rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 8px 0px 8px;
  border-radius: 2px;
  border: 0px none rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(28, 28, 28);
  color: rgb(255, 255, 255);
  padding: 0px 8px 0px 8px;
  border-radius: 2px;
  border: 1px solid rgb(228, 0, 28);
  font-size: 14px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 8px 0px 8px;
  border-radius: 2px;
  border: 1px solid rgb(85, 85, 85);
  font-size: 14px;
  font-weight: 400;
```

## Layout System

**25 grid containers** and **27 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 12-column | 12x |
| 1-column | 11x |
| 2-column | 1x |

### Grid Templates

```css
grid-template-columns: 1240px;
gap: 400px normal;
grid-template-columns: 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px 94.1719px 94.1719px 94.1562px 94.1562px 94.1562px 94.1562px;
gap: normal 10px;
grid-template-columns: 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px 103.328px;
gap: 10px normal;
grid-template-columns: 1240px;
gap: 10px normal;
grid-template-columns: 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px 94.1562px;
gap: 0px 10px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 24x |
| column/nowrap | 3x |

**Gap values:** `0px 10px`, `10px`, `10px normal`, `18.2857px 10px`, `24.381px normal`, `400px normal`, `5px`, `6.09524px normal`, `normal 10px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 14px | Yes | 6 | No | 10370px |
| tablet (768px) | 14px | Yes | 6 | No | 14997px |
| desktop (1280px) | 14px | Yes | 12 | No | 9275px |
| wide (1920px) | 16px | Yes | 12 | No | 12405px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `10370px` → `14997px`

**768px → 1280px** (tablet → desktop):
- Max grid columns: `6` → `12`
- Page height: `14997px` → `9275px`

**1280px → 1920px** (desktop → wide):
- Body font size: `14px` → `16px`
- Page height: `9275px` → `12405px`

## Interaction States

### Button States

**"☰"**
```css
/* Hover */
color: rgb(255, 255, 255) → rgb(0, 0, 0);
background-color: rgb(0, 0, 0) → rgb(255, 255, 255);
border-color: rgba(0, 0, 0, 0) → rgb(0, 0, 0);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) none 3px;
```
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(0, 0, 0);
background-color: rgb(0, 0, 0) → rgb(255, 255, 255);
border-color: rgba(0, 0, 0, 0) → rgb(0, 0, 0);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) none 3px;
```

**"Subscribe"**
```css
/* Hover */
color: rgb(255, 255, 255) → rgb(0, 0, 0);
background-color: rgba(0, 0, 0, 0) → rgb(255, 255, 255);
border-color: rgb(85, 85, 85) → rgb(255, 255, 255);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) none 3px;
```
```css
/* Focus */
color: rgb(255, 255, 255) → rgb(0, 0, 0);
background-color: rgba(0, 0, 0, 0) → rgb(255, 255, 255);
border-color: rgb(85, 85, 85) → rgb(255, 255, 255);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) none 3px;
```

### Link Hover

```css
color: rgb(255, 255, 255) → rgb(0, 0, 0);
background-color: rgb(0, 0, 0) → rgb(255, 255, 255);
border-color: rgba(0, 0, 0, 0) → rgb(0, 0, 0);
outline: rgb(255, 255, 255) none 3px → rgb(0, 0, 0) none 3px;
```

### Input Focus

```css
border-color: rgb(28, 28, 28) → rgb(113, 113, 113);
```

## Accessibility (WCAG 2.1)

**Overall Score: 70%** — 7 passing, 3 failing color pairs

### Failing Color Pairs

| Foreground | Background | Ratio | Level | Used On |
|------------|------------|-------|-------|---------|
| `#000000` | `#d33c03` | 4.42:1 | FAIL | a (1x) |
| `#e90702` | `#000000` | 4.5:1 | FAIL | a (1x) |
| `#ffff79` | `#24a7f2` | 2.52:1 | FAIL | a (1x) |

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#ffffff` | `#000000` | 21:1 | AAA |
| `#ffe6d9` | `#3c585f` | 6.38:1 | AA |
| `#93ffe6` | `#101c19` | 14.71:1 | AAA |

## Design System Score

**Overall: 85/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 85/100 |
| Border Radius Consistency | 100/100 |
| Accessibility | 70/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Good CSS variable tokenization

**Issues:**
- 3 WCAG contrast failures
- 100% of CSS is unused — consider purging
- 505 duplicate CSS declarations

## Z-Index Map

**5 unique z-index values** across 1 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| base | 0,8 | a.P.r.i.m.i.t.i.v.e.s._._.L.i.n.k.-.s.c.-.9.n.g.l.w.-.7. .F.o.n.t.F.a.m.i.l.y.G.r.o.u.p.s.L.i.s.t.I.t.e.m._._.F.u.l.l.L.i.n.k.-.s.c.-.8.w.9.1.v.b.-.1. .X.o.U.g.n. .c.n.A.l.n.r, a.P.r.i.m.i.t.i.v.e.s._._.L.i.n.k.-.s.c.-.9.n.g.l.w.-.7. .F.o.n.t.F.a.m.i.l.y.G.r.o.u.p.s.L.i.s.t.I.t.e.m._._.F.u.l.l.L.i.n.k.-.s.c.-.8.w.9.1.v.b.-.1. .X.o.U.g.n. .c.n.A.l.n.r, a.P.r.i.m.i.t.i.v.e.s._._.L.i.n.k.-.s.c.-.9.n.g.l.w.-.7. .F.o.n.t.F.a.m.i.l.y.G.r.o.u.p.s.L.i.s.t.I.t.e.m._._.F.u.l.l.L.i.n.k.-.s.c.-.8.w.9.1.v.b.-.1. .X.o.U.g.n. .c.n.A.l.n.r |

**Issues:**
- [object Object]

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| SOEHNE | self-hosted | bold, normal | normal, italic |
| SOEHNE_MONO | self-hosted | bold, normal | normal |
| SOEHNE_IKON | self-hosted | normal | normal |
| MARTINA_PLANTIJN | self-hosted | bold, normal | normal, italic |
| CALIBRE2 | self-hosted | normal | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| general | 12 | objectFit: cover, borderRadius: 2px, shape: rounded |
| hero | 4 | objectFit: cover, borderRadius: 0px, shape: square |

**Aspect ratios:** 3:2 (10x), 3:4 (2x), 1:1 (1x), 4:3 (1x), 2:3 (1x), 16:9 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `md` | `300ms` | 300 |

## Component Anatomy

### button — 2 instances

**Slots:** label

## Brand Voice

**Tone:** friendly · **Pronoun:** third-person · **Headings:** unknown (tight)

### Top CTA Verbs

- **subscribe** (1)

### Button Copy Patterns

- "☰" (1×)
- "subscribe" (1×)

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Klim Type Foundry is an independent typeface design studio led by Kris Sowersby and is based in Wellington, New Zealand. We sell a wide range of fonts online and undertake custom typographic work for 

Alternates: legal (0.4), auth (0.35)

## Section Roles

Reading order (top→bottom): nav → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.9 |
| 1 | nav | — | 0.9 |
| 2 | footer | — | 0.95 |

## Material Language

**Label:** `flat` (confidence 0.55)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.353 |
| Shadow profile | none |
| Avg shadow blur | 0px |
| Max radius | 2px |
| backdrop-filter in use | no |
| Gradients | 0 |

## Imagery Style

**Label:** `photography` (confidence 0.469)
**Counts:** total 16, svg 0, icon 0, screenshot-like 0, photo-like 13
**Dominant aspect:** landscape
**Radius profile on images:** square

## Component Screenshots

3 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 32 × 28 | `screenshots/button-default-0.png` |
| button--default | 1 | 198 × 36 | `screenshots/button-default-1.png` |
| input--default | 0 | 198 × 36 | `screenshots/input-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `SOEHNE` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

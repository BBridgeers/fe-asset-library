# Design Language: Free AI Voice Generator & Voice Agents Platform | ElevenLabs

> Extracted from `https://elevenlabs.io` on July 4, 2026
> 2407 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#f5f3f1` | rgb(245, 243, 241) | hsl(30, 17%, 95%) | 37 |
| Secondary | `#ff4704` | rgb(255, 71, 4) | hsl(16, 100%, 51%) | 2 |
| Accent | `#0447ff` | rgb(4, 71, 255) | hsl(224, 100%, 51%) | 2 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#e5e5e5` | hsl(0, 0%, 90%) | 2389 |
| `#000000` | hsl(0, 0%, 0%) | 2284 |
| `#ffffff` | hsl(0, 0%, 100%) | 131 |
| `#777169` | hsl(34, 6%, 44%) | 120 |
| `#44403b` | hsl(33, 7%, 25%) | 21 |
| `#a59f97` | hsl(34, 7%, 62%) | 16 |
| `#59544f` | hsl(30, 6%, 33%) | 9 |

### Background Colors

Used on large-area elements: `#fdfcfc`, `#ffffff`, `#f5f3f1`, `#000000`

### Text Colors

Text color palette: `#000000`, `#ffffff`, `#44403b`, `#59544f`, `#777169`, `#a59f97`, `#f41a2f`, `#052f70`, `#0a59d2`

### Gradients

```css
background-image: linear-gradient(to right, rgb(245, 243, 241), rgba(0, 0, 0, 0));
```

```css
background-image: linear-gradient(to left, rgb(245, 243, 241), rgba(0, 0, 0, 0));
```

```css
background-image: linear-gradient(to top, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.345) 8.07%, rgba(0, 0, 0, 0.333) 15.54%, rgba(0, 0, 0, 0.314) 22.5%, rgba(0, 0, 0, 0.29) 29.04%, rgba(0, 0, 0, 0.26) 35.26%, rgba(0, 0, 0, 0.227) 41.25%, rgba(0, 0, 0, 0.192) 47.1%, rgba(0, 0, 0, 0.157) 52.9%, rgba(0, 0, 0, 0.12) 58.75%, rgba(0, 0, 0, 0.09) 64.74%, rgba(0, 0, 0, 0.063) 70.96%, rgba(0, 0, 0, 0.035) 77.5%, rgba(0, 0, 0, 0.016) 84.46%, rgba(0, 0, 0, 0.004) 91.93%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, rgb(255, 255, 255), rgba(255, 255, 255, 0));
```

```css
background-image: linear-gradient(to right, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0.99) 8.07%, rgba(255, 255, 255, 0.953) 15.54%, rgba(255, 255, 255, 0.894) 22.5%, rgba(255, 255, 255, 0.824) 29.04%, rgba(255, 255, 255, 0.74) 35.26%, rgba(255, 255, 255, 0.647) 41.25%, rgba(255, 255, 255, 0.55) 47.1%, rgba(255, 255, 255, 0.45) 52.9%, rgba(255, 255, 255, 0.353) 58.75%, rgba(255, 255, 255, 0.26) 64.74%, rgba(255, 255, 255, 0.176) 70.96%, rgba(255, 255, 255, 0.106) 77.5%, rgba(255, 255, 255, 0.047) 84.46%, rgba(255, 255, 255, 0.01) 91.93%, rgba(255, 255, 255, 0) 100%);
```

```css
background-image: linear-gradient(to left, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0.99) 8.07%, rgba(255, 255, 255, 0.953) 15.54%, rgba(255, 255, 255, 0.894) 22.5%, rgba(255, 255, 255, 0.824) 29.04%, rgba(255, 255, 255, 0.74) 35.26%, rgba(255, 255, 255, 0.647) 41.25%, rgba(255, 255, 255, 0.55) 47.1%, rgba(255, 255, 255, 0.45) 52.9%, rgba(255, 255, 255, 0.353) 58.75%, rgba(255, 255, 255, 0.26) 64.74%, rgba(255, 255, 255, 0.176) 70.96%, rgba(255, 255, 255, 0.106) 77.5%, rgba(255, 255, 255, 0.047) 84.46%, rgba(255, 255, 255, 0.01) 91.93%, rgba(255, 255, 255, 0) 100%);
```

```css
background-image: radial-gradient(50% 50%, rgb(255, 255, 255) calc(100% - 16px), rgba(255, 255, 255, 0));
```

```css
background-image: linear-gradient(to top, rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 0.494) 54.03%, rgba(0, 0, 0, 0.475) 57.77%, rgba(0, 0, 0, 0.447) 61.25%, rgba(0, 0, 0, 0.41) 64.52%, rgba(0, 0, 0, 0.37) 67.63%, rgba(0, 0, 0, 0.325) 70.62%, rgba(0, 0, 0, 0.275) 73.55%, rgba(0, 0, 0, 0.224) 76.45%, rgba(0, 0, 0, 0.176) 79.38%, rgba(0, 0, 0, 0.13) 82.37%, rgba(0, 0, 0, 0.086) 85.48%, rgba(0, 0, 0, 0.05) 88.75%, rgba(0, 0, 0, 0.024) 92.23%, rgba(0, 0, 0, 0.008) 95.97%, rgba(0, 0, 0, 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#e5e5e5` | border, background | 2389 |
| `#000000` | text, background, border | 2284 |
| `#ffffff` | background, text | 131 |
| `#777169` | text | 120 |
| `#f5f3f1` | background | 37 |
| `#44403b` | text | 21 |
| `#a59f97` | text | 16 |
| `#59544f` | text | 9 |
| `#f41a2f` | text | 9 |
| `#0a59d2` | text | 9 |
| `#052f70` | text | 8 |
| `#ff4704` | background | 2 |
| `#0447ff` | background | 2 |

## Typography

### Font Families

- **Inter** — used for all (2366 elements)
- **Geist Mono** — used for body (28 elements)
- **Waldenburg** — used for all (11 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 48px | 3rem | 300 | 52px | -0.96px | h1, span |
| 36px | 2.25rem | 300 | 42px | normal | h2 |
| 32px | 2rem | 300 | 36px | normal | p |
| 20px | 1.25rem | 400 | 27px | normal | h3, a, span |
| 18px | 1.125rem | 400 | 28.8px | normal | body, script, main, style |
| 16px | 1rem | 400 | 24px | normal | html, head, style, script |
| 15px | 0.9375rem | 400 | 22px | normal | a, div, button, svg |
| 14px | 0.875rem | 400 | 20px | normal | a, div, svg, rect |
| 13px | 0.8125rem | 400 | 18px | normal | p, pre, code, span |
| 12px | 0.75rem | 500 | 16px | normal | div, time |
| 10px | 0.625rem | 400 | 16px | normal | div |

### Heading Scale

```css
h1 { font-size: 48px; font-weight: 300; line-height: 52px; }
h2 { font-size: 36px; font-weight: 300; line-height: 42px; }
h3 { font-size: 20px; font-weight: 400; line-height: 27px; }
h3 { font-size: 18px; font-weight: 400; line-height: 28.8px; }
h2 { font-size: 16px; font-weight: 400; line-height: 24px; }
h3 { font-size: 15px; font-weight: 400; line-height: 22px; }
```

### Body Text

```css
body { font-size: 18px; font-weight: 400; line-height: 28.8px; }
```

### Font Weights in Use

`400` (2227x), `500` (169x), `300` (11x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-36 | 36px | 2.25rem |
| spacing-40 | 40px | 2.5rem |
| spacing-47 | 47px | 2.9375rem |
| spacing-52 | 52px | 3.25rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |
| spacing-72 | 72px | 4.5rem |
| spacing-96 | 96px | 6rem |
| spacing-104 | 104px | 6.5rem |
| spacing-120 | 120px | 7.5rem |
| spacing-125 | 125px | 7.8125rem |
| spacing-132 | 132px | 8.25rem |
| spacing-154 | 154px | 9.625rem |
| spacing-160 | 160px | 10rem |
| spacing-191 | 191px | 11.9375rem |
| spacing-224 | 224px | 14rem |
| spacing-238 | 238px | 14.875rem |
| spacing-252 | 252px | 15.75rem |
| spacing-292 | 292px | 18.25rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 13 |
| md | 8px | 5 |
| lg | 12px | 3 |
| lg | 16px | 12 |
| xl | 20px | 73 |
| xl | 24px | 8 |
| full | 28px | 2 |
| full | 9999px | 194 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.4) 0px 0px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 0px inset, rgba(0, 0, 0, 0.075) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 0px inset, rgba(0, 0, 0, 0.1) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.04) 0px 1px 2px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 0px inset, rgb(0, 0, 0) 0px 0px 0px 1.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 0px inset, rgb(235, 232, 228) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 0px inset, rgba(255, 255, 255, 0.6) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.04) 0px 1.677px 3.354px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.08) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.04) 0px 1.677px 3.354px 0px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 0px inset, rgb(215, 210, 204) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 0px 1px inset;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgb(255, 255, 255) 0px 0px 0px 0px inset, rgba(0, 0, 0, 0.1) 0px 0px 0px 1px inset, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**xs** — blur: 0.943px
```css
box-shadow: rgba(0, 0, 0, 0.4) 0px 0px 0.943px 0px, rgba(0, 0, 0, 0.04) 0px 1.65px 3.3px 0px;
```

**xs** — blur: 1px
```css
box-shadow: rgba(0, 0, 0, 0.4) 0px 0px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px;
```

**xs** — blur: 1px
```css
box-shadow: rgba(0, 0, 0, 0.4) 0px 0px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px;
```

**xs** — blur: 1.072px
```css
box-shadow: rgba(0, 0, 0, 0.4) 0px 0px 1.072px 0px, rgba(0, 0, 0, 0.04) 0px 4.287px 4.287px 0px;
```

**xs** — blur: 1.143px
```css
box-shadow: rgba(0, 0, 0, 0.4) 0px 0px 1.143px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px;
```

**lg** — blur: 16px
```css
box-shadow: rgba(78, 50, 23, 0.04) 0px 6px 16px 0px;
```

## CSS Custom Properties

### Colors

```css
--shadcn-primary: 0 0% 9%;
--shadcn-border: 0 0% 89.8%;
--shadcn-popover: 0 0% 100%;
--shadcn-muted: 0 0% 96.1%;
--grid-column-bg: rgba(127,255,255,0.25);
--tw-ring-color: rgb(147 197 253/0.5);
--shadcn-destructive-foreground: 0 0% 98%;
--shadcn-destructive: 0 84.2% 60.2%;
--shadcn-foreground: 0 0% 3.9%;
--shadcn-ring: 0 0% 3.9%;
--page-background-color: #FDFCFC;
--shadcn-card: 0 0% 100%;
--shadcn-secondary: 0 0% 96.1%;
--shadcn-accent-foreground: 0 0% 9%;
--shadcn-card-foreground: 0 0% 3.9%;
--tw-border-spacing-y: 0;
--tw-ring-shadow: 0 0 #0000;
--shadcn-popover-foreground: 0 0% 3.9%;
--tw-border-spacing-x: 0;
--shadcn-primary-foreground: 0 0% 98%;
--shadcn-secondary-foreground: 0 0% 9%;
--tw-ring-offset-color: #fff;
--tw-ring-offset-width: 0px;
--tw-shadow-colored: 0 0 #0000;
--tw-ring-offset-shadow: 0 0 #0000;
--tw-ring-inset: ;
--shadcn-muted-foreground: 0 0% 45.1%;
--shadcn-accent: 0 0% 96.1%;
```

### Spacing

```css
--f-ui-06-font-size: 0.875rem;
--f-heading-03-font-size: 2.25rem;
--spacing-outer-content: 6.25rem;
--f-body-blog-font-size: 1.0625rem;
--f-subhead-03-letter-spacing: 0.01em;
--f-description-03-letter-spacing: 0.01em;
--f-subhead-01-letter-spacing: 0.01em;
--spacing-container-gutter: 0.625rem;
--f-description-blog-font-size: 1.0625rem;
--tw-font-size-4xs: 0.625rem;
--f-ui-05-font-size: 0.75rem;
--f-description-01-letter-spacing: -0.02em;
--f-heading-04-letter-spacing: -0.01em;
--f-paragraph-03-letter-spacing: 0em;
--f-description-04-letter-spacing: 0.01em;
--f-heading-01-font-size: 3.75rem;
--tw-font-size-xs: 0.875rem;
--f-ui-04-font-size: 0.75rem;
--f-description-01-font-size: 1.375rem;
--f-ui-01-letter-spacing: 0.03em;
--tw-numeric-spacing: ;
--f-ui-03-letter-spacing: 0.05em;
--f-description-05-letter-spacing: 0.01em;
--f-ui-04-letter-spacing: 0.05em;
--tw-font-size-2xl: 1.25rem;
--spacing-inner-gutter: 1.25rem;
--f-heading-05-font-size: 1.25rem;
--tw-contain-size: ;
--tw-font-size-2xs: 0.8125rem;
--tw-font-size-base: 1rem;
--f-ui-03-font-size: 0.875rem;
--f-subhead-02-letter-spacing: 0.01em;
--f-paragraph-02-letter-spacing: 0em;
--f-ui-07-letter-spacing: 0.02em;
--tw-font-size-4xl: 2rem;
--f-description-04-font-size: 0.875rem;
--tw-font-size-sm: 0.9375rem;
--spacing-content-wide: 10rem;
--tw-font-size-3xl: 1.5rem;
--f-heading-01-letter-spacing: -0.03em;
--f-description-blog-letter-spacing: 0.01em;
--f-heading-02-font-size: 3rem;
--f-ui-02-letter-spacing: 0.02em;
--f-description-03-font-size: 1rem;
--f-subhead-02-font-size: 1.125rem;
--f-ui-06-letter-spacing: 0.05em;
--f-body-01-font-size: 1.125rem;
--f-ui-08-font-size: 0.75rem;
--f-ui-05-letter-spacing: 0.02em;
--f-paragraph-04-letter-spacing: 0em;
--f-display-01-font-size: 6.25rem;
--tw-font-size-lg: 1.0625rem;
--f-ui-07-font-size: 0.625rem;
--f-heading-05-letter-spacing: 0em;
--f-subhead-05-font-size: 0.875rem;
--tw-font-size-5xl: 2.25rem;
--tw-font-size-6xl: 3rem;
--f-description-02-font-size: 1.125rem;
--f-subhead-04-font-size: 1rem;
--f-paragraph-04-font-size: 0.75rem;
--f-heading-02-letter-spacing: -0.03em;
--tw-font-size-xl: 1.125rem;
--f-description-05-font-size: 1rem;
--spacing-outer-gutter: 4rem;
--f-heading-04-font-size: 1.5rem;
--f-description-02-letter-spacing: 0.01em;
--f-ui-02-font-size: 0.875rem;
--f-display-02-font-size: 4rem;
--f-paragraph-01-font-size: 1.125rem;
--f-ui-01-font-size: 1.125rem;
--f-paragraph-01-letter-spacing: 0em;
--f-heading-03-letter-spacing: -0.02em;
--f-paragraph-02-font-size: 1rem;
--spacing-content-xwide: 12.5rem;
--f-subhead-03-font-size: 1rem;
--f-subhead-01-font-size: 1.375rem;
--f-paragraph-03-font-size: 0.875rem;
```

### Typography

```css
--f-description-02-font-weight: 400;
--f-ui-05-line-height: 140%;
--f-subhead-04-font-family: "Waldenburg","Waldenburg Fallback";
--f-ui-02-font-weight: 400;
--tw-line-height-sm-loose: 1.5625rem;
--f-ui-05-font-weight: 400;
--f-subhead-04-font-weight: 400;
--f-heading-04-font-weight: 400;
--f-description-04-line-height: 140%;
--f-ui-03-text-transform: uppercase;
--tw-line-height-2xs: 1.125rem;
--tw-line-height-4xs: 0.875rem;
--f-description-01-font-weight: 400;
--f-description-blog-font-weight: 400;
--tw-line-height-xl-loose: 1.875rem;
--tw-line-height-base: 1.5rem;
--tw-line-height-base-tight: 1.25rem;
--f-description-05-font-weight: 400;
--f-description-03-font-family: "Inter","Inter Fallback";
--f-description-02-font-family: "Inter","Inter Fallback";
--f-description-05-line-height: 140%;
--f-display-01-line-height: 95%;
--tw-line-height-2xs-loose: 1.3125rem;
--f-paragraph-03-font-weight: 400;
--tw-line-height-3xl: 2rem;
--f-subhead-01-font-weight: 700;
--f-subhead-02-font-weight: 700;
--f-heading-05-font-weight: 400;
--f-paragraph-01-font-family: "Inter","Inter Fallback";
--tw-line-height-lg: 1.5625rem;
--f-description-03-line-height: 140%;
--f-paragraph-04-font-family: "Inter","Inter Fallback";
--f-ui-06-font-family: "WaldenburgFH","WaldenburgFH Fallback";
--f-ui-04-font-weight: 700;
--f-heading-03-font-weight: 300;
--f-subhead-01-font-family: "Waldenburg","Waldenburg Fallback";
--f-ui-01-line-height: 110%;
--f-heading-02-font-weight: 300;
--f-ui-05-font-family: "Inter","Inter Fallback";
--f-paragraph-02-font-weight: 400;
--f-ui-02-font-family: "Inter","Inter Fallback";
--tw-line-height-2xl: 1.6875rem;
--f-ui-06-line-height: 110%;
--f-description-04-font-family: "Inter","Inter Fallback";
--f-body-blog-font-family: "Inter","Inter Fallback";
--f-subhead-02-line-height: 140%;
--f-heading-05-line-height: 135%;
--tw-line-height-2xl-loose: 2rem;
--f-subhead-05-font-family: "Waldenburg","Waldenburg Fallback";
--f-description-01-line-height: 130%;
--f-heading-01-font-weight: 300;
--tw-line-height-5xl: 2.625rem;
--f-subhead-03-font-weight: 700;
--f-ui-03-font-family: "WaldenburgFH","WaldenburgFH Fallback";
--f-ui-08-font-weight: 400;
--tw-line-height-xs: 1.3125rem;
--f-description-02-line-height: 140%;
--f-paragraph-01-line-height: 140%;
--f-heading-03-font-family: "Waldenburg","Waldenburg Fallback";
--f-subhead-05-line-height: 120%;
--f-heading-03-line-height: 120%;
--f-heading-01-font-family: "Waldenburg","Waldenburg Fallback";
--contextual-nav-height: 4rem;
--f-description-blog-line-height: 30px;
--tw-line-height-xl: 1.625rem;
--f-display-02-font-family: "WaldenburgFH","WaldenburgFH Fallback";
--tw-line-height-3xl-loose: 2.25rem;
--f-ui-01-text-transform: uppercase;
--f-ui-04-line-height: 110%;
--tw-line-height-base-loose: 1.75rem;
--f-ui-04-text-transform: uppercase;
--f-subhead-05-font-weight: 400;
--f-body-01-line-height: 160%;
--f-heading-05-font-family: "Waldenburg","Waldenburg Fallback";
--f-heading-01-line-height: 105%;
--font-waldenburg: "Waldenburg","Waldenburg Fallback";
--f-paragraph-03-line-height: 140%;
--font-waldenburg-fh: "WaldenburgFH","WaldenburgFH Fallback";
--tw-line-height-4xs-loose: 1rem;
--tw-line-height-6xl: 3.25rem;
--f-subhead-01-line-height: 140%;
--f-display-01-font-family: "WaldenburgFH","WaldenburgFH Fallback";
--f-body-01-font-weight: 400;
--f-ui-07-line-height: 140%;
--f-ui-01-font-family: "WaldenburgFH","WaldenburgFH Fallback";
--f-ui-03-line-height: 110%;
--f-subhead-04-line-height: 140%;
--f-body-01-font-family: "Inter","Inter Fallback";
--f-display-02-font-weight: 700;
--font-geist-mono: "Geist Mono","Geist Mono Fallback";
--f-ui-07-font-weight: 400;
--tw-line-height-xs-tight: 1.125rem;
--font-inter: "Inter","Inter Fallback";
--f-heading-04-font-family: "Waldenburg","Waldenburg Fallback";
--f-paragraph-04-line-height: 140%;
--f-paragraph-04-font-weight: 400;
--f-subhead-03-line-height: 140%;
--tw-line-height-lg-loose: 1.875rem;
--f-heading-02-line-height: 110%;
--tw-line-height-xs-loose: 1.5rem;
--f-paragraph-02-line-height: 140%;
--f-ui-04-font-family: "WaldenburgFH","WaldenburgFH Fallback";
--f-description-05-font-family: "Inter","Inter Fallback";
--f-heading-04-line-height: 130%;
--f-paragraph-01-font-weight: 400;
--f-subhead-03-font-family: "Waldenburg","Waldenburg Fallback";
--f-ui-01-font-weight: 700;
--f-description-04-font-weight: 400;
--f-subhead-02-font-family: "Waldenburg","Waldenburg Fallback";
--f-ui-07-font-family: "Inter","Inter Fallback";
--f-body-blog-line-height: 30px;
--f-ui-08-line-height: 140%;
--f-display-02-line-height: 100%;
--tw-line-height-4xl: 2.25rem;
--f-description-01-font-family: "Waldenburg","Waldenburg Fallback";
--f-description-03-font-weight: 400;
--f-ui-03-font-weight: 700;
--f-ui-02-line-height: 140%;
--f-ui-06-font-weight: 700;
--f-heading-02-font-family: "Waldenburg","Waldenburg Fallback";
--f-paragraph-02-font-family: "Inter","Inter Fallback";
--f-body-blog-font-weight: 400;
--f-description-blog-font-family: "Inter","Inter Fallback";
--tw-line-height-sm: 1.375rem;
--f-paragraph-03-font-family: "Inter","Inter Fallback";
--f-ui-08-font-family: "Inter","Inter Fallback";
--f-display-01-font-weight: 700;
```

### Shadows

```css
--tw-drop-shadow: ;
--tw-shadow: 0 0 #0000;
```

### Radii

```css
--shadcn-radius: 0.5rem;
```

### Other

```css
--green-900: #064E37;
--cyan-800: #1E566C;
--blue-400: #7294E3;
--purple-200: #EEDBF9;
--jetbrainsMono: var(--font-jetbrains-mono);
--neutral-800: #464646;
--tw-trim-top-lg: 0.375rem;
--tw-trim-bottom-base-loose: 0.53125rem;
--neutral-300: #BDBDBD;
--tw-trim-top-sm: 0.34375rem;
--neutral-500: #767676;
--neutral-100: #E5E5E5;
--tw-trim-bottom-sm: 0.34375rem;
--orange-700: #BD3F11;
--blue-100: #E1E8F9;
--tw-trim-bottom-4xs: 0.21875rem;
--yellow-950: #3E240A;
--tw-trim-top-2xl-loose: 0.53125rem;
--container-width-absolute: min(100vw,81.5rem);
--blue-600: #4056CE;
--tw-trim-top-base-tight: 0.25rem;
--orange-200: #FCD5AC;
--blue-900: #353B73;
--blue-200: #C8D5F4;
--yellow-200: #F6F092;
--purple-500: #C47DE5;
--purple-400: #CF94EC;
--neutral-50: #F2F2F2;
--yellow-700: #966812;
--magenta-200: #F8D3F5;
--orange-50: #FFF7ED;
--magenta-100: #FBE4FB;
--orange-500: #F36F1C;
--inherit: inherit;
--black: #000;
--yellow-300: #EFDE44;
--blue-50: #F2F5FC;
--tw-gradient-via-position: ;
--tw-saturate: ;
--tw-grayscale: ;
--red-100: #FDE4E3;
--transparent: transparent;
--tw-gradient-to-position: ;
--magenta-800: #7A296B;
--waldenburg: "Waldenburg","Waldenburg Fallback";
--container-width: min(100%,81.5rem);
--breakpoint: "xl";
--tw-pinch-zoom: ;
--cyan-950: #0D2F3F;
--tw-trim-top-4xl: 0.375rem;
--blue-700: #3C48B9;
--tw-trim-top-xl-loose: 0.53125rem;
--magenta-400: #E273D5;
--green-300: #6EE7B1;
--cyan-300: #74D9EC;
--green-800: #065F41;
--tw-trim-top-4xs: 0.1875rem;
--tw-trim-bottom-base: 0.40625rem;
--purple-950: #32123E;
--tw-trim-bottom-2xs-loose: 0.375rem;
--tw-trim-top-xl: 0.40625rem;
--green-50: #ECFDF4;
--green-200: #A7F3CC;
--blue-950: #252846;
--tw-scale-y: 1;
--green-400: #2DD28D;
--tw-backdrop-contrast: ;
--red-500: #EB524B;
--tw-pan-x: ;
--tw-translate-y: 0;
--env: "dev";
--purple-800: #7A3396;
--neutral-400: #949494;
--magenta-500: #D65CC8;
--section-px-none: 0rem;
--red-300: #FAABA7;
--tw-trim-bottom-2xl: 0.40625rem;
--cyan-500: #19A2C1;
--red-600: #D7332B;
--green-600: #059661;
--tw-trim-bottom-4xs-loose: 0.28125rem;
--magenta-950: #3F0D35;
--tw-translate-x: 0;
--teal-600: #168D81;
--green-500: #10B978;
--tw-trim-bottom-2xl-loose: 0.5625rem;
--purple-100: #F6EBFC;
--purple-900: #632A79;
--tw-trim-top-xs: 0.34375rem;
--yellow-500: #DAB718;
--red-700: #B52720;
--teal-100: #CEF8EF;
--overlay-darker-plus: rgba(0,0,0,0.4);
--tw-trim-bottom-3xl: 0.46875rem;
--purple-600: #A94BD2;
--shadcn-input: 0 0% 89.8%;
--inner-gutter: 20px;
--tw-blur: ;
--tw-invert: ;
--tw-contain-layout: ;
--cyan-50: #EEFBFD;
--tw-backdrop-sepia: ;
--orange-600: #E45512;
--tw-trim-bottom-xs-tight: 0.25rem;
--yellow-900: #6A4419;
--tw-sepia: ;
--tw-trim-bottom-lg: 0.40625rem;
--tw-ordinal: ;
--blue-500: #5D79DF;
--magenta-600: #B83DA5;
--teal-700: #166F67;
--tw-contain-style: ;
--teal-200: #9EF0DE;
--current: currentColor;
--tw-backdrop-invert: ;
--blue-800: #384094;
--tw-trim-bottom-base-tight: 0.28125rem;
--orange-800: #963316;
--tw-backdrop-grayscale: ;
--tw-hue-rotate: ;
--tw-pan-y: ;
--neutral-600: #6E6E6E;
--tw-trim-bottom-xs: 0.34375rem;
--tw-trim-top-2xs: 0.25rem;
--tw-trim-bottom-xs-loose: 0.4375rem;
--tw-trim-top-2xl: 0.375rem;
--purple-50: #FBF6FE;
--tw-trim-bottom-4xl: 0.4375rem;
--cyan-900: #1D495C;
--tw-trim-bottom-3xl-loose: 0.59375rem;
--tw-rotate: 0;
--orange-100: #FEECD6;
--purple-700: #9139B7;
--tw-trim-top-lg-loose: 0.53125rem;
--tw-trim-top-base-loose: 0.5rem;
--orange-400: #F58633;
--tw-trim-bottom-5xl: 0.53125rem;
--waldenburgFH: "WaldenburgFH","WaldenburgFH Fallback";
--yellow-50: #FCFCEA;
--magenta-50: #FCF2FB;
--yellow-100: #FAF9C7;
--cyan-400: #4EC7E0;
--grid-columns: 12;
--tw-trim-top-2xs-loose: 0.34375rem;
--tw-scroll-snap-strictness: proximity;
---shadcn-background: 0 0% 100%;
--green-100: #D1FAE3;
--red-400: #F57A74;
--tw-backdrop-hue-rotate: ;
--yellow-600: #BC8F12;
--neutral-900: #3D3D3D;
--tw-numeric-fraction: ;
--red-950: #440D0B;
--section-px-sm: 1rem;
--tw-skew-y: 0;
--tw-trim-bottom-2xs: 0.28125rem;
--tw-trim-top-xs-loose: 0.4375rem;
--magenta-700: #973086;
--cyan-700: #1A6984;
--tw-slashed-zero: ;
--teal-950: #072C2B;
--tw-backdrop-opacity: ;
--tw-trim-top-sm-loose: 0.4375rem;
--tw-gradient-from-position: ;
--teal-300: #66E1CC;
--tw-trim-top-3xl-loose: 0.5625rem;
--purple-300: #E1BEF4;
--tw-contain-paint: ;
--teal-500: #1FAD9D;
--tw-trim-top-base: 0.375rem;
--tw-trim-top-6xl: 0.53125rem;
--tw-trim-bottom-xl: 0.40625rem;
--teal-900: #174A46;
--yellow-800: #7D5316;
--tw-backdrop-saturate: ;
--magenta-900: #642656;
--white-50: #FFF;
--red-800: #96231E;
--green-950: #022C20;
--teal-400: #37C8B5;
--white-200: #F5F3F1;
--tw-brightness: ;
--tw-trim-bottom-lg-loose: 0.5625rem;
--tw-trim-top-xs-tight: 0.25rem;
--green-700: #047851;
--tw-trim-bottom-sm-loose: 0.4375rem;
--tw-backdrop-brightness: ;
--red-900: #7D231F;
--magenta-300: #F0B2EA;
--cyan-600: #1783A3;
--tw-trim-top-3xl: 0.4375rem;
--tw-trim-top-5xl: 0.46875rem;
--tw-contrast: ;
--red-50: #FEF3F2;
--cyan-200: #ADEAF4;
--section-px-default: 3rem;
--tw-trim-bottom-6xl: 0.5625rem;
--blue-300: #A1BAEC;
--tw-skew-x: 0;
--teal-50: #EAFDF9;
--neutral-200: #DCDCDC;
--teal-800: #165A55;
--tw-backdrop-blur: ;
--orange-950: #492104;
--eggshell: #FDFCFC;
--orange-900: #792C15;
--tw-scale-x: 1;
--cyan-100: #D3F4FA;
--yellow-400: #EACE25;
--tw-trim-bottom-xl-loose: 0.53125rem;
--outer-gutter: 64px;
--inter: "Inter","Inter Fallback";
--neutral-950: #1C1C1C;
--tw-trim-top-4xs-loose: 0.25rem;
--red-200: #FDCDCB;
--orange-300: #F9B778;
--tw-numeric-figure: ;
--neutral-700: #525252;
```

### Dependencies

```css
--jetbrainsMono: --font-jetbrains-mono;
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
| 0px | 0px | min-width |
| xs | 365px | min-width |
| 400px | 400px | min-width |
| sm | 512px | min-width |
| sm | 600px | min-width |
| sm | 640px | min-width |
| md | 768px | min-width |
| 848px | 848px | min-width |
| lg | 1000px | min-width |
| lg | 1024px | min-width |
| xl | 1280px | min-width |
| 1440px | 1440px | min-width |
| 2xl | 1536px | min-width |
| 1920px | 1920px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.15s`, `0.3s`, `0.36s`, `0.2s`, `0.5s`, `0.1s`

### Common Transitions

```css
transition: all;
transition: background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), color 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.36s, background-color 0.36s, border-color 0.36s, text-decoration-color 0.36s, fill 0.36s, stroke 0.36s, opacity 0.36s, box-shadow 0.36s, transform 0.36s, filter 0.36s, backdrop-filter 0.36s;
transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.2s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.2s cubic-bezier(0.4, 0, 0.2, 1), fill 0.2s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.2s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1), transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), filter 0.2s cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 0.2s cubic-bezier(0.4, 0, 0.2, 1);
transition: none 0.36s;
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (37 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 9999px;
}
```

### Cards (40 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 9999px;
  box-shadow: rgba(0, 0, 0, 0.4) 0px 0px 1px 0px, rgba(0, 0, 0, 0.04) 0px 1px 1px 0px, rgba(0, 0, 0, 0.04) 0px 2px 4px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (4 instances)

```css
.input {
  background-color: rgb(239, 239, 239);
  color: rgb(0, 0, 0);
  border-color: rgb(229, 229, 229);
  border-radius: 0px;
  font-size: 18px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (150 instances)

```css
.link {
  color: rgb(0, 0, 0);
  font-size: 14px;
  font-weight: 500;
}
```

### Navigation (3 instances)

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

### Footer (1 instances)

```css
.foote {
  color: rgb(0, 0, 0);
  padding-top: 0px;
  padding-bottom: 128px;
  font-size: 18px;
}
```

### Modals (90 instances)

```css
.modal {
  background-color: rgba(0, 0, 0, 0.05);
  border-radius: 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Tabs (47 instances)

```css
.tab {
  background-color: rgb(235, 232, 228);
  color: rgb(0, 0, 0);
  font-size: 18px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-color: rgb(229, 229, 229);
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
  padding: 8px 12px 8px 12px;
  border-radius: 18px;
  border: 0px solid rgb(229, 229, 229);
  font-size: 14px;
  font-weight: 400;
```

### Button — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid rgb(229, 229, 229);
  font-size: 18px;
  font-weight: 400;
```

### Button — 8 instances, 2 variants

**Variant 1** (7 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 9999px;
  border: 0px solid rgb(229, 229, 229);
  font-size: 18px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 9px 6px 9px 6px;
  border-radius: 4px;
  border: 0px solid rgb(229, 229, 229);
  font-size: 14px;
  font-weight: 500;
```

### Button — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgb(245, 243, 241);
  color: rgb(0, 0, 0);
  padding: 0px 16px 0px 16px;
  border-radius: 9999px;
  border: 0px solid rgb(229, 229, 229);
  font-size: 15px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(0, 0, 0, 0);
  padding: 16px 20px 0px 20px;
  border-radius: 0px;
  border: 0px solid rgb(229, 229, 229);
  font-size: 16px;
  font-weight: 400;
```

### Button — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 8px 0px 12px;
  border-radius: 12px;
  border: 0px solid rgb(229, 229, 229);
  font-size: 15px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 0px 6px 0px 6px;
  border-radius: 4px;
  border: 0px solid rgb(229, 229, 229);
  font-size: 15px;
  font-weight: 500;
```

## Layout System

**44 grid containers** and **301 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 100% | 0px |
| 592px | 0px |
| 1144px | 0px |
| 896px | 0px |
| 1280px | 16px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 1-column | 14x |
| 12-column | 10x |
| 3-column | 8x |
| 2-column | 7x |
| 6-column | 2x |
| 4-column | 2x |
| 5-column | 1x |

### Grid Templates

```css
grid-template-columns: 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px;
gap: 16px;
grid-template-columns: 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px 78.5px;
gap: 16px;
grid-template-columns: 270px 270px 270px 270px;
gap: 64px 24px;
grid-template-columns: 107.156px 747.688px 107.156px;
gap: normal 64px;
grid-template-columns: 270px 270px 270px;
gap: 40px 24px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 230x |
| row/wrap | 13x |
| column/nowrap | 58x |

**Gap values:** `0px 32px`, `10px 6px`, `12px 10px`, `12px 20px`, `12px 8px`, `16px`, `16px 28px`, `24px`, `24px 16px`, `24px 40px`, `32px`, `32px 64px`, `40px 24px`, `44px normal`, `48px`, `4px`, `64px 24px`, `6px`, `73px`, `8px`, `normal 16px`, `normal 36px`, `normal 48px`, `normal 64px`, `normal 6px`, `normal 8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 17px | Yes | 12 | No | 15746px |
| tablet (768px) | 17px | Yes | 12 | No | 14216px |
| desktop (1280px) | 18px | Yes | 12 | No | 10646px |
| wide (1920px) | 18px | Yes | 12 | No | 10692px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `36px` → `48px`
- Page height: `15746px` → `14216px`

**768px → 1280px** (tablet → desktop):
- Body font size: `17px` → `18px`
- Page height: `14216px` → `10646px`

## Interaction States

### Button States

**"ElevenCreative"**
```css
/* Hover */
background-color: rgba(0, 0, 0, 0) → rgba(41, 37, 36, 0.05);
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → rgba(41, 37, 36, 0.05);
outline: rgba(0, 0, 0, 0) solid 2px → rgb(43, 127, 255) solid 1px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 24 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#000000` | `#ffffff` | 21:1 | AAA |
| `#ffffff` | `#000000` | 21:1 | AAA |

## Design System Score

**Overall: 85/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 92/100 |
| Typography Consistency | 80/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 78/100 |
| Border Radius Consistency | 80/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 158 !important rules — prefer specificity over overrides
- 5366 duplicate CSS declarations

## Gradients

**8 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | to right | 2 | brand |
| linear | to left | 2 | brand |
| linear | to top | 16 | complex |
| linear | to top | 2 | brand |
| linear | to right | 16 | complex |
| linear | to left | 16 | complex |
| radial | — | 3 | bold |
| linear | to top | 16 | complex |

```css
background: linear-gradient(to right, rgb(245, 243, 241), rgba(0, 0, 0, 0));
background: linear-gradient(to left, rgb(245, 243, 241), rgba(0, 0, 0, 0));
background: linear-gradient(to top, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.345) 8.07%, rgba(0, 0, 0, 0.333) 15.54%, rgba(0, 0, 0, 0.314) 22.5%, rgba(0, 0, 0, 0.29) 29.04%, rgba(0, 0, 0, 0.26) 35.26%, rgba(0, 0, 0, 0.227) 41.25%, rgba(0, 0, 0, 0.192) 47.1%, rgba(0, 0, 0, 0.157) 52.9%, rgba(0, 0, 0, 0.12) 58.75%, rgba(0, 0, 0, 0.09) 64.74%, rgba(0, 0, 0, 0.063) 70.96%, rgba(0, 0, 0, 0.035) 77.5%, rgba(0, 0, 0, 0.016) 84.46%, rgba(0, 0, 0, 0.004) 91.93%, rgba(0, 0, 0, 0) 100%);
background: linear-gradient(to top, rgb(255, 255, 255), rgba(255, 255, 255, 0));
background: linear-gradient(to right, rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0.99) 8.07%, rgba(255, 255, 255, 0.953) 15.54%, rgba(255, 255, 255, 0.894) 22.5%, rgba(255, 255, 255, 0.824) 29.04%, rgba(255, 255, 255, 0.74) 35.26%, rgba(255, 255, 255, 0.647) 41.25%, rgba(255, 255, 255, 0.55) 47.1%, rgba(255, 255, 255, 0.45) 52.9%, rgba(255, 255, 255, 0.353) 58.75%, rgba(255, 255, 255, 0.26) 64.74%, rgba(255, 255, 255, 0.176) 70.96%, rgba(255, 255, 255, 0.106) 77.5%, rgba(255, 255, 255, 0.047) 84.46%, rgba(255, 255, 255, 0.01) 91.93%, rgba(255, 255, 255, 0) 100%);
```

## Z-Index Map

**11 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 9998,99999 | div.t.w.-.f.i.x.e.d. .t.w.-.t.o.p.-.0. .t.w.-.z.-.[.9.9.9.8.]. .t.w.-.f.l.e.x. .t.w.-.h.-.1.6. .t.w.-.i.t.e.m.s.-.c.e.n.t.e.r. .c.o.n.t.a.i.n.e.r.-.r.e.s.e.t. .b.r.e.a.k.o.u.t. .t.w.-.d.u.r.a.t.i.o.n.-.3.0.0. .t.w.-.e.a.s.e.-.i.n.-.o.u.t. .t.w.-.b.g.-.w.h.i.t.e. .t.w.-.i.n.v.i.s.i.b.l.e. .-.t.w.-.t.r.a.n.s.l.a.t.e.-.y.-.f.u.l.l, a.t.w.-.i.n.l.i.n.e.-.f.l.e.x. .t.w.-.i.t.e.m.s.-.c.e.n.t.e.r. .t.w.-.w.h.i.t.e.s.p.a.c.e.-.n.o.w.r.a.p. .t.w.-.t.r.a.n.s.i.t.i.o.n.-.[.b.a.c.k.g.r.o.u.n.d.-.c.o.l.o.r.,.c.o.l.o.r.,.b.o.x.-.s.h.a.d.o.w.,.b.o.r.d.e.r.-.c.o.l.o.r.]. .t.w.-.o.u.t.l.i.n.e.-.n.o.n.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.t.w.-.o.u.t.l.i.n.e.-.f.o.c.u.s. .t.w.-.h.-.1.0. .t.w.-.t.e.x.t.-.s.m./.s.m. .t.w.-.p.x.-.4. .t.w.-.g.a.p.-.x.-.1...5. .t.w.-.r.o.u.n.d.e.d.-.f.u.l.l. .t.w.-.j.u.s.t.i.f.y.-.c.e.n.t.e.r. .a.c.t.i.v.e.:.t.w.-.s.c.a.l.e.-.[.0...9.8.]. .t.w.-.w.-.f.i.t. .t.w.-.b.g.-.b.l.a.c.k. .t.w.-.t.e.x.t.-.w.h.i.t.e. .h.o.v.e.r.:.t.w.-.b.g.-.g.r.a.y.-.7.0.0. .d.a.t.a.-.[.h.o.v.e.r.].:.t.w.-.b.g.-.g.r.a.y.-.7.0.0. .t.w.-.f.i.x.e.d. .t.w.-.l.e.f.t.-.[.-.9.9.9.9.9.p.x.]. .t.w.-.t.o.p.-.5. .t.w.-.z.-.[.9.9.9.9.9.]. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.t.w.-.l.e.f.t.-.5 |
| sticky | 10,50 | button.t.w.-.a.b.s.o.l.u.t.e. .t.w.-.i.n.s.e.t.-.0. .t.w.-.z.-.1.0. .t.w.-.r.o.u.n.d.e.d.-.f.u.l.l. .t.w.-.o.u.t.l.i.n.e.-.n.o.n.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.t.w.-.o.u.t.l.i.n.e.-.f.o.c.u.s, button.t.w.-.a.b.s.o.l.u.t.e. .t.w.-.i.n.s.e.t.-.0. .t.w.-.z.-.1.0. .t.w.-.r.o.u.n.d.e.d.-.f.u.l.l. .t.w.-.o.u.t.l.i.n.e.-.n.o.n.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.t.w.-.o.u.t.l.i.n.e.-.f.o.c.u.s. .t.w.-.c.u.r.s.o.r.-.p.o.i.n.t.e.r, button.t.w.-.a.b.s.o.l.u.t.e. .t.w.-.i.n.s.e.t.-.0. .t.w.-.z.-.1.0. .t.w.-.r.o.u.n.d.e.d.-.f.u.l.l. .t.w.-.o.u.t.l.i.n.e.-.n.o.n.e. .f.o.c.u.s.-.v.i.s.i.b.l.e.:.t.w.-.o.u.t.l.i.n.e.-.f.o.c.u.s. .t.w.-.c.u.r.s.o.r.-.p.o.i.n.t.e.r |
| base | -10,3 | div.t.w.-.a.b.s.o.l.u.t.e. .-.t.w.-.z.-.1.0. .t.w.-.t.o.p.-.0. .-.t.w.-.i.n.s.e.t.-.x.-.p.x. .t.w.-.h.-.8, div.t.w.-.a.b.s.o.l.u.t.e. .-.t.w.-.z.-.1.0. .t.w.-.t.o.p.-.0. .-.t.w.-.i.n.s.e.t.-.x.-.p.x. .t.w.-.h.-.8, div.t.w.-.a.b.s.o.l.u.t.e. .-.t.w.-.z.-.1.0. .t.w.-.i.n.s.e.t.-.0. .t.w.-.r.o.u.n.d.e.d.-.f.u.l.l. .t.w.-.t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .t.w.-.o.p.a.c.i.t.y.-.0. .g.r.o.u.p.-.h.o.v.e.r./.t.a.b.:.t.w.-.o.p.a.c.i.t.y.-.1.0.0. .t.w.-.b.g.-.g.r.a.y.-.2.0.0 |

**Issues:**
- [object Object]

## SVG Icons

**37 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 7 |
| sm | 7 |
| md | 14 |
| lg | 1 |
| xl | 8 |

**Icon colors:** `currentColor`, `rgb(0, 0, 0)`, `#76B900`, `#E0DFDD`, `#635bff`, `#f5f3f1`, `#00CCBC`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Inter | self-hosted | 100 900 | normal |
| Geist Mono | self-hosted | 100 900 | normal |
| Waldenburg | self-hosted | 300, 400, 700 | normal |
| WaldenburgFH | self-hosted | 700 | normal |
| Waldenburg-ML | self-hosted | 300, 400, 700 | normal |
| WaldenburgFH-ML | self-hosted | 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 19 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 16 | objectFit: cover, borderRadius: 0px, shape: square |
| gallery | 4 | objectFit: cover, borderRadius: 0px, shape: square |
| avatar | 2 | objectFit: cover, borderRadius: 9999px, shape: circular |

**Aspect ratios:** 1:1 (33x), 3:2 (2x), 16:9 (2x), 9:16 (1x), 7.5:1 (1x), 2.15:1 (1x), 2.85:1 (1x)

## Motion Language

**Feel:** mixed · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **custom** (308 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`

## Component Anatomy

### button — 25 instances

**Slots:** label
**Variants:** outline
**Sizes:** xs · sm · medium

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **english** (2)
- **elevencreative** (1)
- **elevenagents** (1)
- **elevenapi** (1)
- **resources** (1)
- **spuds** (1)
- **play** (1)
- **x** (1)

### Button Copy Patterns

- "english" (2×)
- "elevencreative" (1×)
- "elevenagents" (1×)
- "elevenapi" (1×)
- "resources" (1×)
- "spuds oxley" (1×)
- "play" (1×)
- "x" (1×)
- "linkedin" (1×)
- "policies" (1×)

### Sample Headings

> Bringing
technology to life
> Powering the best enterprises, creators, and developers. From ElevenAgents for customer experience, ElevenCreative for content creation, to the leading AI voice generator.
> Trusted by leading developers and enterprises
> Two platforms built on the same research foundation
> ElevenCreative

## Page Intent

**Type:** `landing` (confidence 0.27)
**Description:** Create lifelike speech with our AI voice generator and voice agents platform. Access 5,000+ voices in 70+ languages with secure APIs and SDKs.

Alternates: docs (0.45), blog-post (0.35)

## Section Roles

Reading order (top→bottom): testimonial → nav → footer

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | testimonial | Bringing
technology to life | 0.8 |
| 1 | nav | — | 0.9 |
| 2 | footer | — | 0.95 |

## Material Language

**Label:** `material-you` (confidence 0.45)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.403 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 9999px |
| backdrop-filter in use | no |
| Gradients | 8 |

## Imagery Style

**Label:** `flat-illustration` (confidence 0.049)
**Counts:** total 41, svg 12, icon 6, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** rounded

## Multi-Page Map

| Page Type | URL | Status |
|-----------|-----|--------|
| pricing | https://elevenlabs.io/pricing | ok |

## Component Screenshots

13 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--outline--xs | 0 | 125 × 36 | `screenshots/button-outline-xs-0.png` |
| button--outline--xs | 1 | 115 × 36 | `screenshots/button-outline-xs-1.png` |
| button--outline--xs | 2 | 90 × 36 | `screenshots/button-outline-xs-2.png` |
| button--outline | 0 | 95 × 36 | `screenshots/button-outline-0.png` |
| button--outline | 1 | 109 × 109 | `screenshots/button-outline-1.png` |
| button--outline | 2 | 145 × 145 | `screenshots/button-outline-2.png` |
| button--outline--sm | 0 | 52 × 40 | `screenshots/button-outline-sm-0.png` |
| button--outline--sm | 1 | 52 × 40 | `screenshots/button-outline-sm-1.png` |
| button--outline--sm | 2 | 57 × 36 | `screenshots/button-outline-sm-2.png` |
| input--outline | 0 | 495 × 136 | `screenshots/input-outline-0.png` |
| button--outline--medium | 0 | 121 × 36 | `screenshots/button-outline-medium-0.png` |
| button--outline--medium | 1 | 161 × 36 | `screenshots/button-outline-medium-1.png` |
| button--outline--medium | 2 | 115 × 28 | `screenshots/button-outline-medium-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Inter` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

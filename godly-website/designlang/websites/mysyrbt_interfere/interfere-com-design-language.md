# Design Language: Production visibility for teams that ship fast › Interfere

> Extracted from `https://interfere.com/` on July 5, 2026
> 2900 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0086f0` | rgb(0, 134, 240) | hsl(207, 100%, 47%) | 210 |
| Secondary | `#00713f` | rgb(0, 113, 63) | hsl(153, 100%, 22%) | 44 |
| Accent | `#008f4a` | rgb(0, 143, 74) | hsl(151, 100%, 28%) | 28 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#000000` | hsl(0, 0%, 0%) | 5218 |
| `#ffffff` | hsl(0, 0%, 100%) | 92 |
| `#e8e8e8` | hsl(0, 0%, 91%) | 2 |
| `#d4d4d4` | hsl(0, 0%, 83%) | 1 |

### Background Colors

Used on large-area elements: `#ffffff`, `#d4d4d4`, `#000000`, `#fcfcfc`, `#ebebeb`

### Text Colors

Text color palette: `#000000`, `#ffffff`, `#008619`, `#ffb300`, `#2400b7`, `#00a2c7`, `#0086f0`, `#d10005`, `#5b5bd6`, `#e93d82`

### Gradients

```css
background-image: linear-gradient(90deg, rgba(255, 59, 0, 0.2) 0%, rgba(246, 0, 157, 0.2) 38%, rgba(151, 62, 198, 0.2) 71%, rgba(0, 142, 255, 0.2) 100%);
```

```css
background-image: linear-gradient(to right, oklab(0.623548 0.200985 0.125228 / 0.0564706) 0%, oklch(0.623548 0.236806 31.9258 / 0.0553581) 9.99%, oklch(0.623548 0.236806 31.9258 / 0.0522861) 19.07%, oklch(0.623548 0.236806 31.9258 / 0.0476442) 27.44%, oklch(0.623548 0.236806 31.9258 / 0.0418278) 35.26%, oklch(0.623548 0.236806 31.9258 / 0.0352264) 42.72%, oklch(0.623548 0.236806 31.9258 / 0.0282353) 50%, oklch(0.623548 0.236806 31.9258 / 0.0212442) 57.28%, oklch(0.623548 0.236806 31.9258 / 0.0146428) 64.74%, oklch(0.623548 0.236806 31.9258 / 0.00882071) 72.56%, oklch(0.623548 0.236806 31.9258 / 0.00418447) 80.93%, oklch(0.623548 0.236806 31.9258 / 0.00111247) 90.01%, oklch(0 0 0 / 0) 100%);
```

```css
background-image: linear-gradient(to right, oklab(0.625282 -0.158681 0.107557 / 0.0588235) 0%, oklch(0.625282 0.191698 145.87 / 0.0576647) 9.99%, oklch(0.625282 0.191698 145.87 / 0.0544647) 19.07%, oklch(0.625282 0.191698 145.87 / 0.0496294) 27.44%, oklch(0.625282 0.191698 145.87 / 0.0435706) 35.26%, oklch(0.625282 0.191698 145.87 / 0.0366941) 42.72%, oklch(0.625282 0.191698 145.87 / 0.0294117) 50%, oklch(0.625282 0.191698 145.87 / 0.0221294) 57.28%, oklch(0.625282 0.191698 145.87 / 0.0152529) 64.74%, oklch(0.625282 0.191698 145.87 / 0.00918823) 72.56%, oklch(0.625282 0.191698 145.87 / 0.00435882) 80.93%, oklch(0.625282 0.191698 145.87 / 0.00115882) 90.01%, oklch(0 0 0 / 0) 100%);
```

```css
background-image: linear-gradient(90deg, rgba(0, 0, 0, 0.447) 0%, rgba(0, 0, 0, 0.447) 40%, rgba(0, 0, 0, 0.875) 50%, rgba(0, 0, 0, 0.447) 60%, rgba(0, 0, 0, 0.447) 100%);
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0.024) 0%, oklch(0 0 0 / 0.0230659) 9.99%, oklch(0 0 0 / 0.0217859) 19.07%, oklch(0 0 0 / 0.0198518) 27.44%, oklch(0 0 0 / 0.0174282) 35.26%, oklch(0 0 0 / 0.0146776) 42.72%, oklch(0 0 0 / 0.0117647) 50%, oklch(0 0 0 / 0.00885176) 57.28%, oklch(0 0 0 / 0.00610118) 64.74%, oklch(0 0 0 / 0.00367529) 72.56%, oklch(0 0 0 / 0.00174353) 80.93%, oklch(0 0 0 / 0.000463529) 90.01%, oklch(0 0 0 / 0) 100%);
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0.06) 0%, oklch(0.160382 0.0482147 42.2033 / 0.0757423) 9.99%, oklch(0.373116 0.112168 42.2033 / 0.122462) 19.07%, oklch(0.49923 0.150081 42.2033 / 0.193058) 27.44%, oklch(0.567972 0.170746 42.2033 / 0.281516) 35.26%, oklch(0.607411 0.182603 42.2033 / 0.381913) 42.72%, oklch(0.631494 0.189842 42.2033 / 0.488235) 50%, oklch(0.646964 0.194493 42.2033 / 0.594558) 57.28%, oklch(0.657226 0.197578 42.2033 / 0.694954) 64.74%, oklch(0.664094 0.199643 42.2033 / 0.783499) 72.56%, oklch(0.668545 0.200981 42.2033 / 0.854008) 80.93%, oklch(0.67111 0.201752 42.2033 / 0.900728) 90.01%, oklch(0.671974 0.202012 42.2033 / 0.917647) 100%);
```

```css
background-image: linear-gradient(to right bottom, rgba(0, 0, 0, 0.024) 0%, oklch(0 0 0 / 0.0230659) 9.99%, oklch(0 0 0 / 0.0217859) 19.07%, oklch(0 0 0 / 0.0198518) 27.44%, oklch(0 0 0 / 0.0174282) 35.26%, oklch(0 0 0 / 0.0146776) 42.72%, oklch(0 0 0 / 0.0117647) 50%, oklch(0 0 0 / 0.00885176) 57.28%, oklch(0 0 0 / 0.00610118) 64.74%, oklch(0 0 0 / 0.00367529) 72.56%, oklch(0 0 0 / 0.00174353) 80.93%, oklch(0 0 0 / 0.000463529) 90.01%, oklch(0 0 0 / 0) 100%);
```

```css
background-image: linear-gradient(rgba(255, 156, 0, 0.16) 0%, oklch(0.777057 0.172943 66.0499 / 0.159201) 9.99%, oklch(0.777057 0.172943 66.0499 / 0.154827) 19.07%, oklch(0.777057 0.172943 66.0499 / 0.148219) 27.44%, oklch(0.777057 0.172943 66.0499 / 0.139939) 35.26%, oklch(0.777057 0.172943 66.0499 / 0.130541) 42.72%, oklch(0.777057 0.172943 66.0499 / 0.120588) 50%, oklch(0.777057 0.172943 66.0499 / 0.110636) 57.28%, oklch(0.777057 0.172943 66.0499 / 0.101238) 64.74%, oklch(0.777057 0.172943 66.0499 / 0.0929495) 72.56%, oklch(0.777057 0.172942 66.0499 / 0.0863493) 80.93%, oklch(0.777057 0.172942 66.0499 / 0.0819759) 90.01%, oklch(0.777057 0.172942 66.0499 / 0.0803922) 100%);
```

```css
background-image: linear-gradient(rgba(0, 0, 0, 0) 0%, oklch(0.999994 0.0000497986 0 / 0.0197) 9.99%, oklch(0.999994 0.0000497986 0 / 0.0741) 19.07%, oklch(0.999994 0.0000497986 0 / 0.1563) 27.44%, oklch(0.999994 0.0000497986 0 / 0.2593) 35.26%, oklch(0.999994 0.0000497986 0 / 0.3762) 42.72%, oklch(0.999994 0.0000497986 0 / 0.5) 50%, oklch(0.999994 0.0000497986 0 / 0.6238) 57.28%, oklch(0.999994 0.0000497986 0 / 0.7407) 64.74%, oklch(0.999994 0.0000497986 0 / 0.8438) 72.56%, oklch(0.999994 0.0000497986 0 / 0.9259) 80.93%, oklch(0.999994 0.0000497986 0 / 0.9803) 90.01%, oklch(0.999994 0.0000497986 23.7884) 100%);
```

```css
background-image: linear-gradient(90deg, rgba(239, 95, 0, 0.2) 0%, rgba(194, 0, 122, 0.157) 37.5%, rgba(83, 0, 158, 0.145) 70.67%, rgba(0, 134, 240, 0.196) 100%);
```

```css
background-image: linear-gradient(to right, rgba(0, 0, 0, 0) 0%, oklch(0.999994 0.0000497986 0 / 0.0197) 9.99%, oklch(0.999994 0.0000497986 0 / 0.0741) 19.07%, oklch(0.999994 0.0000497986 0 / 0.1563) 27.44%, oklch(0.999994 0.0000497986 0 / 0.2593) 35.26%, oklch(0.999994 0.0000497986 0 / 0.3762) 42.72%, oklch(0.999994 0.0000497986 0 / 0.5) 50%, oklch(0.999994 0.0000497986 0 / 0.6238) 57.28%, oklch(0.999994 0.0000497986 0 / 0.7407) 64.74%, oklch(0.999994 0.0000497986 0 / 0.8438) 72.56%, oklch(0.999994 0.0000497986 0 / 0.9259) 80.93%, oklch(0.999994 0.0000497986 0 / 0.9803) 90.01%, oklch(0.999994 0.0000497986 23.7884) 100%);
```

```css
background-image: linear-gradient(oklch(0.973 0 0) 0%, oklch(0.973532 9.81031e-7 0) 9.99%, oklch(0.975 0.00000369008 0) 19.07%, oklch(0.977219 0.00000778352 0) 27.44%, oklch(0.979999 0.0000129128 0) 35.26%, oklch(0.983155 0.0000187342 0) 42.72%, oklch(0.986497 0.0000248993 0) 50%, oklch(0.989839 0.0000310644 0) 57.28%, oklch(0.992994 0.0000368858 0) 64.74%, oklch(0.995777 0.00004202 0) 72.56%, oklch(0.997994 0.0000461085 0) 80.93%, oklch(0.999462 0.0000488175 0) 90.01%, oklch(0.999994 0.0000497986 23.7884) 100%);
```

```css
background-image: linear-gradient(to right in oklab, rgba(0, 143, 74, 0.81) 0%, rgba(0, 168, 56, 0.16) 70%);
```

```css
background-image: linear-gradient(90deg, rgba(239, 95, 0, 0.2) 20%, rgba(194, 0, 122, 0.157) 40%, rgba(83, 0, 158, 0.145) 60%, rgba(0, 134, 240, 0.196) 80%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#000000` | text, border, background | 5218 |
| `#0086f0` | text, border, background | 210 |
| `#5b5bd6` | text, border | 120 |
| `#ffffff` | background, text, border | 92 |
| `#e93d82` | text, border | 64 |
| `#00713f` | text, border | 44 |
| `#ffb300` | text, border | 42 |
| `#a144af` | text, border | 38 |
| `#008f4a` | background, text, border | 28 |
| `#ef5f00` | text, border | 28 |
| `#953ea3` | text, border | 26 |
| `#007b17` | text, border | 22 |
| `#3e63dd` | text, border | 20 |
| `#00a2c7` | text, border | 14 |
| `#df2600` | background, text, border | 12 |
| `#d10005` | text, border | 8 |
| `#ffc53d` | text, border | 8 |
| `#dd4425` | text, border | 8 |
| `#2400b7` | text, border | 6 |
| `#0094b7` | text, border | 6 |
| `#002ec9` | text, border | 6 |
| `#ff2000` | background | 4 |
| `#00a32f` | background | 4 |
| `#00c2d1` | background | 3 |
| `#e8e8e8` | background | 2 |
| `#d4d4d4` | background | 1 |
| `#009700` | background | 1 |
| `#ffde00` | background | 1 |
| `#4400ee` | background | 1 |
| `#00c040` | background | 1 |

## Typography

### Font Families

- **InterVariable** — used for all (2546 elements)
- **BerkeleyMono** — used for body (303 elements)
- **HeldaneText** — used for body (29 elements)
- **DepartureMono** — used for body (20 elements)
- **Redaction35** — used for body (2 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 59px | 3.6875rem | 500 | 59px | -3% | span |
| 56px | 3.5rem | 500 | 56px | -0.56px | h1, span, h2 |
| 28px | 1.75rem | 500 | 36px | -0.28px | h2, span, blockquote, h3 |
| 24px | 1.5rem | 500 | 32px | -0.24px | h3 |
| 16px | 1rem | 400 | 24px | normal | html, head, script, meta |
| 15px | 0.9375rem | 400 | 24px | normal | body, a, div, header |
| 13px | 0.8125rem | 450 | 16px | normal | button, a, div, span |
| 12px | 0.75rem | 400 | 16px | normal | p, span, div |
| 11px | 0.6875rem | 500 | 16px | normal | kbd, p |
| 10px | 0.625rem | 550 | 14px | normal | span, img, a, svg |
| 8px | 0.5rem | 550 | 12px | normal | span, img |

### Heading Scale

```css
h1 { font-size: 56px; font-weight: 500; line-height: 56px; }
h2 { font-size: 28px; font-weight: 500; line-height: 36px; }
h3 { font-size: 24px; font-weight: 500; line-height: 32px; }
h2 { font-size: 15px; font-weight: 400; line-height: 24px; }
```

### Body Text

```css
body { font-size: 12px; font-weight: 400; line-height: 16px; }
```

### Font Weights in Use

`400` (2601x), `500` (245x), `550` (44x), `450` (10x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-64 | 64px | 4rem |
| spacing-80 | 80px | 5rem |
| spacing-96 | 96px | 6rem |
| spacing-120 | 120px | 7.5rem |
| spacing-144 | 144px | 9rem |
| spacing-160 | 160px | 10rem |
| spacing-251 | 251px | 15.6875rem |
| spacing-263 | 263px | 16.4375rem |
| spacing-315 | 315px | 19.6875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 59 |
| md | 6px | 62 |
| md | 10px | 13 |
| lg | 16px | 5 |
| full | 300px | 1 |

## Box Shadows

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0.06) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.1) 0px 1px 1px -1px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.07) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.07) 0px 149px 199px 0px, rgba(0, 0, 0, 0.05) 0px 62.249px 83.137px 0px, rgba(0, 0, 0, 0.04) 0px 33.281px 44.449px 0px, rgba(0, 0, 0, 0.04) 0px 18.657px 24.918px 0px, rgba(0, 0, 0, 0.03) 0px 9.909px 13.234px 0px, rgba(0, 0, 0, 0.02) 0px 4.123px 5.507px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.811864 0.0000370353 0.0000162631 / 0.294118) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.06) 0px 2px 3px -2px, rgba(0, 0, 0, 0.1) 0px 3px 12px -4px, rgba(0, 0, 0, 0.05) 0px 4px 16px -8px;
```

## CSS Custom Properties

### Colors

```css
--color-danger-subtle: #f52b0018;
--tw-inset-ring-shadow: 0 0 #0000;
--color-black-fill: #000;
--color-primary-foreground: #000000df;
--s-border: 0 0 0 1px #00000012;
--color-on-danger-subtle-foreground: #df2600d1;
--color-brand-solid: #0090ff;
--color-standout: #202020;
--color-positive-solid: #008f4acf;
--color-white-fill: #fff;
--color-border-subtle: #00000006;
--color-brand-border-subtle: #0093ff3d;
--color-on-danger-solid-foreground: #fffcfc;
--color-component-on-container-strong: #fff;
--c15t-easing-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
--color-on-inverted-foreground: #fff;
--color-component-on-inverted: #ffffff1a;
--color-transparent-hover: #0000000f;
--color-brand-solid-active: #006dcbf2;
--color-brand-border-focus: #0084e6a1;
--color-disabled-foreground: #0004;
--scroll-area-surround-color: #fff;
--tw-ring-shadow: 0 0 #0000;
--color-on-brand-solid-foreground: #fff;
--color-danger-subtle-hover: #ff35002c;
--color-brand-subtle-hover: #009eff2a;
--tw-ring-offset-width: 0px;
--color-brand-subtle: #008ff519;
--color-transparent: #0000;
--color-shell: oklch(97.3% 0 0);
--color-component-on-container-subtle-hover: #fff;
--color-secondary-foreground: #0000009b;
--tw-ring-offset-shadow: 0 0 #0000;
--c15t-border: hsl(0, 0%, 90%);
--color-border-default: #0000000f;
--color-transparent-active: #0000000f;
--color-black-transparent: #0000;
--c15t-primary: hsl(228, 100%, 60%);
--shadow-border-color: #00000012;
--color-on-positive-subtle-foreground: #008f4acf;
--color-component-on-sunken: #fff;
--color-brand-solid-hover: #0086f0fa;
--color-danger-solid: #df2600d1;
--color-danger-solid-hover: #d72400da;
--color-warning-foreground: #ef5f00;
--color-danger-solid-active: #cd2200ea;
--color-page: #fff;
--color-border-inverted: #000;
--carousel-fade-surround-color: #fff;
--color-on-standout-primary-foreground: #fff;
--color-inverted-solid: #000000f2;
--color-on-warning-subtle-foreground: #f65e00ea;
--color-component-on-container-strong-hover: #f9f9f9;
--c15t-text-on-primary: hsl(0, 0%, 100%);
--color-inverted-solid-hover: #000c;
--c15t-text-muted: hsl(0, 0%, 40%);
--color-danger-foreground: #d72400da;
--color-brand-foreground: #0086f0fa;
--tw-border-style: solid;
--color-component-on-container-subtle: #fff;
--color-component-active: #0000001f;
--color-border-strong: #00000026;
--c15t-border-hover: hsl(0, 0%, 85%);
--color-on-brand-subtle-foreground: #0090ff;
--color-brand-border-default: #0088f653;
--color-on-standout-secondary-foreground: #ffffff80;
--color-component-hover: #00000017;
--tw-ring-offset-color: #fff;
--color-disabled: #0000000f;
--color-danger-border-subtle: #ff35002c;
--color-component: #0000000f;
--color-warning-subtle: #ff9c0029;
--color-positive-subtle: #00a43319;
--color-positive-foreground: #008647d4;
--color-tertiary-foreground: #00000072;
--color-container: #fff;
--color-inverted-solid-active: #000000b3;
--c15t-primary-hover: hsl(228, 100%, 55%);
--color-danger-border-default: #f92d0050;
--color-danger-subtle-active: #ff2e003d;
--color-card: #00000006;
--color-warning-solid: #f65e00ea;
```

### Spacing

```css
--sidebar-size-expanded: 240px;
--tw-space-x-reverse: 0;
--scroll-area-vertical-gradient-size: calc(.25rem * 14);
--code-size-sm: calc(calc(.25rem * 3) + 1px);
--c15t-space-md: 1rem;
--tw-space-y-reverse: 0;
--scroll-area-horizontal-gradient-size: calc(.25rem * 7);
--c15t-font-size-sm: 0.875rem;
--c15t-font-size-base: 1rem;
--sidebar-size: 44px;
--spacing: .25rem;
--c15t-space-xs: 0.25rem;
--code-size-xs: calc(.25rem * 3);
--c15t-space-lg: 1.5rem;
--c15t-font-size-lg: 1.125rem;
--c15t-space-xl: 2rem;
--c15t-space-sm: 0.5rem;
--carousel-fade-gradient-size: calc(.25rem * 20);
```

### Typography

```css
--font-scale-06: calc(.25rem * 4.5);
--c15t-font-weight-normal: 400;
--text-body-base--line-height: 1.5rem;
--font-scale-11: calc(.25rem * 11);
--c15t-line-height-tight: 1.25;
--text-body-base: calc(calc(.25rem * 3.5) + 1px);
--c15t-line-height-normal: 1.5;
--default-font-family: "InterVariable", "InterVariable Fallback", sans-serif;
--font-berkeley-mono: "BerkeleyMono", "BerkeleyMono Fallback";
--tracking-widest: .1em;
--font-weight-medium: 500;
--font-weight-normal: 400;
--font-departure-mono: "DepartureMono", monospace;
--font-scale-09: calc(.25rem * 7);
--default-mono-font-family: "BerkeleyMono", "BerkeleyMono Fallback", monospace;
--c15t-font-weight-medium: 500;
--font-scale-02: calc(calc(.25rem * 2.5) + 1px);
--c15t-font-weight-semibold: 600;
--font-scale-10: calc(.25rem * 9);
--font-scale-01: calc(.25rem * 2.5);
--c15t-text: hsl(0, 0%, 10%);
--leading-snug: 1.375;
--font-scale-04: calc(calc(.25rem * 3) + 1px);
--leading-tight: 1.25;
--font-redaction-35: "Redaction35", "Redaction35 Fallback";
--tracking-tight: -.025em;
--font-scale-00: calc(.25rem * 2);
--leading-normal: 1.5;
--text-body-lg: calc(.25rem * 4.5);
--font-scale-03: calc(.25rem * 3);
--font-scale-07: calc(.25rem * 5);
--c15t-font-family: system-ui, -apple-system, sans-serif;
--c15t-line-height-relaxed: 1.75;
--font-inter: "InterVariable", "InterVariable Fallback";
--font-heldane-text: "HeldaneText", "HeldaneText Fallback";
--font-scale-08: calc(.25rem * 6);
--font-weight-semibold: 600;
--font-scale-05: calc(calc(.25rem * 3.5) + 1px);
--text-body-lg--line-height: 1.5rem;
```

### Shadows

```css
--tw-inset-shadow: 0 0 #0000;
--tw-shadow-alpha: 100%;
--shadow-xl-drop-1: #0000000f;
--tw-drop-shadow-alpha: 100%;
--shadow-xl-drop-3: #00000026;
--shadow-inner-1: #0000;
--shadow-xl-inner-1: #0000;
--shadow-drop-1: #0000000f;
--tw-shadow: 0 0 #0000;
--tw-inset-shadow-alpha: 100%;
--shadow-drop-2: #0000001a;
--c15t-shadow-sm: 0 1px 2px hsla(0, 0%, 0%, 0.05);
--shadow-xl-drop-2: #0000000d;
--c15t-shadow-lg: 0 8px 24px hsla(0, 0%, 0%, 0.12);
--c15t-shadow-md: 0 4px 12px hsla(0, 0%, 0%, 0.08);
--shadow-drop-3: #0000000d;
```

### Radii

```css
--c15t-radius-sm: 0.25rem;
--c15t-radius-lg: 0.75rem;
--c15t-radius-md: 0.5rem;
--c15t-radius-full: 9999px;
--radius-xl: calc(.25rem * 2.5);
```

### Other

```css
--violet-a6: #3100fb35;
--red-a7: #df000356;
--iris-11: #5753c6;
--green-a11: #00713fde;
--amber-2: #fefbe9;
--blur-lg: 16px;
--cyan-2: #f2fafb;
--indigo-a2: #0040ff08;
--tomato-a1: #ff000003;
--indigo-3: #edf2fe;
--plum-a11: #730086c1;
--yellow-11: #9e6c00;
--pink-a4: #e2008b23;
--gold-9: #978365;
--tomato-a11: #cd2200ea;
--amber-12: #4f3422;
--purple-a12: #250049df;
--tw-enter-scale: 1;
--plum-1: #fefcff;
--tomato-a5: #ff2e003d;
--white-a1: #ffffff0d;
--violet-a3: #4400ee0f;
--orange-9: #f76b15;
--crimson-a9: #e2005bc2;
--orange-11: #cc4e00;
--green-a9: #008f4acf;
--purple-a9: #5c00adb1;
--indigo-a10: #002ec9cc;
--amber-a12: #341500dd;
--cyan-a9: #00a2c7;
--orange-1: #fefcfb;
--plum-a10: #7f0092bb;
--iris-a4: #000bff19;
--amber-a8: #da8a00c9;
--cyan-a11: #007491ef;
--crimson-a11: #c4004fe2;
--plum-11: #953ea3;
--yellow-a8: #c99700c6;
--orange-a1: #c0400004;
--red-a4: #ff000824;
--orange-a11: #cc4e00;
--indigo-a9: #0031d2c1;
--crimson-a5: #e5004f31;
--tw-exit-translate-y: 0;
--gray-a5: #0000001f;
--indigo-9: #3e63dd;
--grass-4: #daf1db;
--cyan-a4: #00bcd435;
--purple-1: #fefcfe;
--grass-2: #f5fbf5;
--tw-gradient-to-position: 100%;
--amber-a3: #ffde003d;
--violet-9: #6e56cf;
--gold-8: #b9a88d;
--white-a10: #fffc;
--black-a1: #0000000d;
--violet-a4: #4300ff1b;
--plum-a4: #c200c921;
--tomato-9: #e54d2e;
--blue-9: #0090ff;
--iris-a2: #0000ff07;
--cyan-10: #0797b9;
--tomato-5: #ffcdc2;
--yellow-7: #e4c767;
--iris-a7: #0008e647;
--gold-a12: #130c00d4;
--amber-a2: #f4d10016;
--tomato-3: #feebe7;
--black-a10: #000c;
--plum-a5: #b700bd2e;
--iris-12: #272962;
--purple-a4: #8d00e51d;
--blue-a10: #0086f0fa;
--iris-a1: #0000ff02;
--indigo-a7: #0037ed54;
--blue-a4: #009eff2a;
--iris-8: #9b9ef0;
--green-a6: #00963c52;
--red-7: #f4a9aa;
--white-a7: #ffffff80;
--amber-10: #ffba18;
--blue-8: #5eb1ef;
--grass-a8: #008d199a;
--c15t-duration-slow: 200ms;
--tw-scale-y: 1;
--purple-12: #402060;
--pink-3: #fee9f5;
--yellow-a10: #ffdc00;
--red-a2: #ff000008;
--grass-a1: #00c00004;
--iris-a10: #0000b6ae;
--pink-a10: #c2007ac7;
--tw-exit-translate-x: 0;
--grass-5: #c9e8ca;
--ease-out-quint: cubic-bezier(.23, 1, .32, 1);
--tomato-a2: #ff200008;
--pink-a1: #ff00aa03;
--amber-3: #fff7c2;
--orange-4: #ffdfb5;
--indigo-a12: #001046e0;
--indigo-1: #fdfdfe;
--white-a6: #fff6;
--grass-6: #b2ddb5;
--black-a6: #0006;
--gold-2: #faf9f2;
--amber-a11: #ab6400;
--plum-a9: #89009eb5;
--red-a6: #f8000442;
--tomato-4: #ffdcd3;
--iris-a11: #0600abac;
--tomato-2: #fff8f7;
--green-10: #2b9a66;
--c15t-easing: cubic-bezier(0.4, 0, 0.2, 1);
--tw-enter-blur: 0;
--pink-10: #cf3897;
--purple-a7: #6d00c350;
--indigo-2: #f7f9ff;
--yellow-3: #fffab8;
--container-xl: 36rem;
--c15t-duration-fast: 80ms;
--gray-9: #8d8d8d;
--yellow-5: #ffe770;
--iris-a6: #000aff34;
--violet-5: #e1d9ff;
--orange-a10: #ef5f00;
--gold-a2: #9d8a000d;
--pink-1: #fffcfe;
--green-a4: #00a83829;
--crimson-a6: #d0004b41;
--cyan-5: #b5e9f0;
--tomato-6: #fdbdaf;
--crimson-a12: #530026e9;
--amber-4: #ffee9c;
--iris-6: #cbcdff;
--white-a11: #ffffffe6;
--blue-a2: #008cff0b;
--grass-9: #46a758;
--violet-1: #fdfcfe;
--indigo-5: #d2deff;
--gray-4: #e8e8e8;
--iris-a9: #0000c0a4;
--orange-a8: #e35f00aa;
--gold-5: #e1dccf;
--iris-a12: #000246d8;
--gold-a10: #492d00a1;
--tw-animation-direction: normal;
--violet-a5: #3600ff26;
--gray-2: #f9f9f9;
--yellow-6: #f3d768;
--c15t-overlay: hsla(0, 0%, 0%, 0.5);
--crimson-4: #fedce7;
--gray-3: #f0f0f0;
--orange-a3: #ff9c0029;
--plum-9: #ab4aba;
--plum-a8: #9000a56e;
--orange-10: #ef5f00;
--amber-7: #e9c162;
--crimson-11: #cb1d63;
--orange-3: #ffefd6;
--violet-a7: #2d01dd4a;
--plum-a1: #aa00ff03;
--tw-divide-x-reverse: 0;
--blur-3xl: 64px;
--plum-a2: #c000c008;
--orange-a9: #f65e00ea;
--tw-exit-rotate: 0;
--grass-a2: #0099000a;
--gray-a12: #000000df;
--container-sm: 24rem;
--white-a12: #fffffff2;
--amber-a9: #ffb300c2;
--pink-a5: #d1008331;
--grass-a12: #002006df;
--green-a1: #00c04004;
--red-a12: #55000de8;
--gold-3: #f2f0e7;
--red-a3: #f3000d14;
--purple-11: #8145b5;
--blue-2: #f4faff;
--orange-a12: #431200e2;
--blue-a3: #008ff519;
--yellow-8: #d5ae39;
--gray-6: #d9d9d9;
--iris-5: #dadcff;
--yellow-a12: #2e2000e0;
--pink-12: #651249;
--amber-5: #fbe577;
--cyan-a2: #009db10d;
--iris-a8: #0008d964;
--red-a8: #d2000571;
--gray-a7: #00000031;
--black-a11: #000000e6;
--tw-gradient-from-position: 0%;
--blue-12: #113264;
--amber-6: #f3d673;
--yellow-1: #fdfdf9;
--cyan-6: #9ddde7;
--indigo-11: #3a5bc7;
--amber-a4: #ffd40063;
--s-default: 0 0 0 .5px #0000 inset, 0 0 0 .5px #0000000f, 0 1px 1px -1px #0000001a, 0 1px 2px 0px #0000000d;
--violet-a9: #2400b7a9;
--amber-a10: #ffb300e7;
--gray-8: #bbb;
--cyan-a3: #00c2d121;
--indigo-4: #e1e9ff;
--white-a4: #fff3;
--gold-12: #3b352b;
--violet-a1: #5500aa03;
--gray-a1: #00000003;
--green-12: #193b2d;
--indigo-10: #3358d4;
--blue-a11: #006dcbf2;
--tw-animation-fill-mode: none;
--tw-exit-blur: 0;
--indigo-a11: #002bb7c5;
--grass-12: #203c25;
--gray-a8: #0004;
--blue-a9: #0090ff;
--tomato-a3: #f52b0018;
--green-a3: #00a43319;
--green-a7: #00914071;
--crimson-3: #ffe9f0;
--tomato-10: #dd4425;
--red-a11: #c40006d3;
--plum-10: #a144af;
--yellow-a4: #ffe3016b;
--black-a12: #000000f2;
--tw-enter-translate-x: 0;
--orange-6: #ffc182;
--crimson-7: #eaacc3;
--amber-a5: #f8cf0088;
--blue-4: #d5efff;
--cyan-a8: #00a3c0c2;
--blue-a5: #0093ff3d;
--indigo-8: #8da4ef;
--gray-a6: #00000026;
--crimson-9: #e93d82;
--cyan-a6: #00a7c162;
--pink-11: #c2298a;
--violet-7: #c2b5f5;
--gold-a5: #60460030;
--purple-5: #ead5f9;
--c15t-switch-track: hsl(0, 0%, 85%);
--gold-a8: #633d0072;
--indigo-6: #c1d0ff;
--c15t-easing-in-out: cubic-bezier(0.645, 0.045, 0.355, 1);
--cyan-12: #0d3c48;
--tw-enter-opacity: 1;
--cyan-9: #00a2c7;
--tomato-8: #ec8e7b;
--purple-a8: #6600c06c;
--crimson-2: #fef7f9;
--container-md: 28rem;
--cyan-3: #def7f9;
--gold-a3: #75600018;
--gold-10: #8c7a5e;
--yellow-a3: #ffee0047;
--header-height: 64px;
--red-1: #fffcfc;
--aspect-video: 16 / 9;
--crimson-a10: #d70056cb;
--crimson-8: #e093b2;
--tomato-12: #5c271f;
--yellow-a6: #ebbc0097;
--violet-12: #2f265f;
--c15t-surface-hover: hsl(0, 0%, 98%);
--tw-animation-delay: 0s;
--white-a9: #ffffffb3;
--tomato-a9: #df2600d1;
--red-6: #fdbdbe;
--pink-a12: #59003bed;
--purple-6: #e0c4f4;
--red-a9: #db0007b7;
--tw-outline-style: solid;
--crimson-a7: #bf004753;
--grass-1: #fbfefb;
--grass-a5: #00930536;
--gold-a4: #6b4e0024;
--amber-8: #e2a336;
--grass-8: #65ba74;
--gold-4: #eae6db;
--indigo-a5: #0044ff2d;
--gold-6: #d8d0bf;
--grass-a6: #008f0a4d;
--pink-7: #e7acd0;
--orange-a2: #ff8e0012;
--green-9: #30a46c;
--iris-9: #5b5bd6;
--pink-5: #f6cee7;
--violet-6: #d4cafe;
--pink-4: #fbdcef;
--tw-gradient-from: rgba(0, 0, 0, 0);
--amber-1: #fefdfb;
--crimson-12: #621639;
--gold-a1: #55550003;
--tw-gradient-to: rgba(0, 0, 0, 0);
--green-7: #8eceaa;
--gray-a9: #00000072;
--violet-4: #ebe4ff;
--plum-2: #fdf7fd;
--blur-2xl: 40px;
--white-a5: #ffffff4d;
--green-2: #f4fbf6;
--tw-gradient-via-position: 50%;
--gray-a2: #00000006;
--cyan-a7: #009fbb82;
--violet-a12: #0b0043d9;
--purple-4: #f2e2fc;
--blue-a12: #002359ee;
--pink-a11: #b60074d6;
--blue-a8: #0084e6a1;
--red-8: #eb8e90;
--purple-a11: #52009aba;
--tomato-a7: #e7280067;
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
--purple-a5: #8000db2a;
--gray-10: #838383;
--blue-3: #e6f4fe;
--violet-a10: #2300abb2;
--container-xs: 20rem;
--cyan-a10: #0094b7f8;
--green-3: #e6f6eb;
--red-10: #dc3e42;
--red-12: #641723;
--pink-2: #fef7fb;
--tomato-a4: #ff35002c;
--green-5: #c4e8d1;
--plum-12: #53195d;
--pink-a9: #c8007fbf;
--c15t-switch-thumb: hsl(0, 0%, 100%);
--black-a3: #00000026;
--grass-7: #94ce9a;
--purple-8: #be93e4;
--gray-11: #646464;
--green-a5: #019c393b;
--plum-6: #e9c2ec;
--iris-4: #e6e7ff;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--violet-a8: #2b00d066;
--cyan-11: #107d98;
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--amber-11: #ab6400;
--grass-10: #3e9b4f;
--blue-10: #0588f0;
--crimson-10: #df3478;
--tw-translate-z: 0;
--iris-a3: #0011ee0f;
--tw-gradient-via: rgba(0, 0, 0, 0);
--crimson-a8: #b6004a6c;
--pink-a6: #c0007840;
--red-5: #ffcdce;
--blue-6: #acd8fc;
--gray-12: #202020;
--pink-8: #dd93c2;
--tomato-1: #fffcfc;
--gold-a11: #362100b4;
--blur-xs: 4px;
--tw-translate-y: 0;
--gold-a7: #63420055;
--ease-out: cubic-bezier(0, 0, .2, 1);
--gray-5: #e0e0e0;
--orange-7: #f5ae73;
--tw-content: "";
--tomato-a6: #f92d0050;
--yellow-a2: #f4dd0016;
--iris-2: #f8f8ff;
--green-a8: #00924ba4;
--amber-a6: #eab5008c;
--black-a4: #0003;
--crimson-6: #f3bed1;
--orange-a6: #ff81007d;
--pink-a2: #e0008008;
--tw-translate-x: 0;
--blue-11: #0d74ce;
--cyan-a5: #01b4cc4a;
--indigo-a4: #0044ff1e;
--tw-enter-rotate: 0;
--pink-a8: #af006f6c;
--pink-6: #efbfdd;
--tomato-7: #f5a898;
--pink-a3: #f4008c16;
--gold-a9: #5332009a;
--black-a2: #0000001a;
--grass-3: #e9f6e9;
--black-a9: #000000b3;
--blue-a7: #0083eb71;
--iris-7: #b8baf8;
--cyan-7: #7dcedc;
--yellow-4: #fff394;
--purple-a2: #8000e008;
--purple-a3: #8e00f112;
--iris-a5: #000eff25;
--indigo-7: #abbdf9;
--red-4: #ffdbdc;
--gray-a3: #0000000f;
--purple-a6: #7a01d03b;
--c15t-surface: hsl(0, 0%, 100%);
--tomato-a12: #460900e0;
--violet-3: #f4f0fe;
--gold-11: #71624b;
--grass-a7: #018b0f6b;
--yellow-12: #473b1f;
--green-1: #fbfefc;
--gray-7: #cecece;
--orange-2: #fff7ed;
--violet-a11: #1f0099af;
--gray-a11: #0000009b;
--green-6: #adddc0;
--purple-2: #fbf7fe;
--grass-11: #2a7e3b;
--yellow-a9: #ffe100d6;
--blue-5: #c2e5ff;
--pink-9: #d6409f;
--yellow-a1: #aaaa0006;
--violet-11: #6550b9;
--green-a12: #002616e6;
--purple-3: #f7edfe;
--red-a10: #d10005c1;
--yellow-10: #ffdc00;
--red-a5: #ff000632;
--gray-a4: #00000017;
--cyan-4: #caf1f6;
--white-a8: #fff9;
--black-a7: #00000080;
--blur-xl: 24px;
--plum-a12: #40004be6;
--crimson-5: #facedd;
--violet-a2: #4900ff07;
--purple-9: #8e4ec6;
--grass-a9: #008619b9;
--violet-2: #faf8ff;
--tw-scale-z: 1;
--amber-9: #ffc53d;
--green-8: #5bb98b;
--c15t-switch-track-active: hsl(228, 100%, 60%);
--plum-3: #fbebfb;
--grass-a3: #00970016;
--purple-a1: #aa00aa03;
--crimson-a2: #e0004008;
--purple-10: #8347b9;
--s-extra-large: 0 0 0 .5px #0000 inset, 0 0 0 .5px #0000000f, 0 8px 40px 0px #0000000d, 0 12px 32px -16px #00000026;
--container-lg: 32rem;
--crimson-a4: #f8005123;
--green-a10: #008647d4;
--indigo-12: #1f2d5c;
--violet-10: #654dc4;
--crimson-a1: #ff005503;
--orange-8: #ec9455;
--violet-8: #aa99ec;
--cyan-1: #fafdfe;
--orange-a4: #ff91014a;
--red-3: #feebec;
--gold-1: #fdfdfc;
--cyan-a12: #00323ef2;
--black-a5: #0000004d;
--red-11: #ce2c31;
--plum-a6: #a400b03d;
--indigo-a6: #003eff3e;
--red-2: #fff7f7;
--orange-12: #582d1d;
--plum-a7: #9900a852;
--crimson-1: #fffcfd;
--purple-a10: #53009eb8;
--gray-1: #fcfcfc;
--black-a8: #0009;
--tomato-11: #d13415;
--c15t-duration-normal: 150ms;
--orange-a7: #ed6c008c;
--green-11: #218358;
--yellow-9: #ffe629;
--plum-4: #f7def8;
--yellow-a5: #ffd5008f;
--grass-a10: #007b17c1;
--red-a1: #ff000003;
--tomato-a8: #db250084;
--white-a2: #ffffff1a;
--crimson-a3: #ff005216;
--s-large: 0 0 0 .5px color-mix(in oklab, #0000000f, #f0f0f0 25%), 0 2px 3px -2px #0000000f, 0 3px 12px -4px #0000001a, 0 4px 16px -8px #0000000d;
--orange-a5: #ff8b0065;
--yellow-2: #fefce9;
--yellow-a7: #d2a10098;
--indigo-a8: #0034dc72;
--gold-7: #cbc0aa;
--orange-5: #ffd19a;
--amber-a7: #dc9b009d;
--green-4: #d6f1df;
--purple-7: #d1afec;
--tomato-a10: #d72400da;
--c15t-easing-out: cubic-bezier(0.215, 0.61, 0.355, 1);
--tw-divide-y-reverse: 0;
--gold-a6: #64440040;
--plum-a3: #cc00cc14;
--iris-10: #5151cd;
--plum-8: #cf91d8;
--tw-exit-scale: 1;
--plum-5: #f2d1f3;
--grass-a11: #006514d5;
--blue-a1: #0080ff04;
--blue-a6: #0088f653;
--white-a3: #ffffff26;
--blue-7: #8ec8f6;
--green-a2: #00a32f0b;
--pink-a7: #b6006f53;
--tw-scale-x: 1;
--tw-enter-translate-y: 0;
--blue-1: #fbfdff;
--iris-1: #fdfdff;
--cyan-a1: #0099cc05;
--indigo-a1: #00008002;
--indigo-a3: #0047f112;
--yellow-a11: #9e6c00;
--red-9: #e5484d;
--cyan-8: #3db9cf;
--gray-a10: #0000007c;
--amber-a1: #c0800004;
--grass-a4: #009f0725;
--blur-sm: 8px;
--iris-3: #f0f1fe;
--plum-7: #deade3;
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
| sm | 600px | max-width |

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.15s`, `0.2s`, `0.5s`, `0.3s`

### Common Transitions

```css
transition: all;
transition: text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.2s cubic-bezier(0, 0, 0.2, 1), background-color 0.2s cubic-bezier(0, 0, 0.2, 1), border-color 0.2s cubic-bezier(0, 0, 0.2, 1), outline-color 0.2s cubic-bezier(0, 0, 0.2, 1), text-decoration-color 0.2s cubic-bezier(0, 0, 0.2, 1), fill 0.2s cubic-bezier(0, 0, 0.2, 1), stroke 0.2s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-from 0.2s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-via 0.2s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-to 0.2s cubic-bezier(0, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0, 0, 0.2, 1), background-color 0.15s cubic-bezier(0, 0, 0.2, 1), border-color 0.15s cubic-bezier(0, 0, 0.2, 1), transform 0.2s cubic-bezier(0, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0, 0, 0.2, 1), background-color 0.15s cubic-bezier(0, 0, 0.2, 1), border-color 0.15s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.5s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), fill 0.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.5s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.5s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.5s cubic-bezier(0.4, 0, 0.2, 1);
transition: color 0.3s cubic-bezier(0, 0, 0.2, 1), background-color 0.3s cubic-bezier(0, 0, 0.2, 1), border-color 0.3s cubic-bezier(0, 0, 0.2, 1), outline-color 0.3s cubic-bezier(0, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0, 0, 0.2, 1), fill 0.3s cubic-bezier(0, 0, 0.2, 1), stroke 0.3s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-from 0.3s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-via 0.3s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-to 0.3s cubic-bezier(0, 0, 0.2, 1);
transition: color 0.3s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.3s cubic-bezier(0.4, 0, 0.2, 1), fill 0.3s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.3s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.3s cubic-bezier(0.4, 0, 0.2, 1);
transition: opacity 0.3s cubic-bezier(0, 0, 0.2, 1);
```

### Keyframe Animations

**shimmer**
```css
@keyframes shimmer {
  0% { background-position: 200% 0px; }
  100% { background-position: -200% 0px; }
}
```

**pulse**
```css
@keyframes pulse {
  50% { opacity: 0.5; }
}
```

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
  100% { height: var(--radix-accordion-content-height,var(--bits-accordion-content-height,var(--reka-accordion-content-height,var(--kb-accordion-content-height,var(--ngp-accordion-content-height,auto))))); }
}
```

**accordion-up**
```css
@keyframes accordion-up {
  0% { height: var(--radix-accordion-content-height,var(--bits-accordion-content-height,var(--reka-accordion-content-height,var(--kb-accordion-content-height,var(--ngp-accordion-content-height,auto))))); }
  100% { height: 0px; }
}
```

**_marquee_ioexb_1**
```css
@keyframes _marquee_ioexb_1 {
  0% { transform: translate(0px); }
  100% { transform: translate(-100%); }
}
```

**swipe-out-left**
```css
@keyframes swipe-out-left {
  0% { transform: var(--y) translateX(var(--swipe-amount-x)); opacity: 1; }
  100% { transform: var(--y) translateX(calc(var(--swipe-amount-x) - 100%)); opacity: 0; }
}
```

**swipe-out-right**
```css
@keyframes swipe-out-right {
  0% { transform: var(--y) translateX(var(--swipe-amount-x)); opacity: 1; }
  100% { transform: var(--y) translateX(calc(var(--swipe-amount-x) + 100%)); opacity: 0; }
}
```

**swipe-out-up**
```css
@keyframes swipe-out-up {
  0% { transform: var(--y) translateY(var(--swipe-amount-y)); opacity: 1; }
  100% { transform: var(--y) translateY(calc(var(--swipe-amount-y) - 100%)); opacity: 0; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (19 instances)

```css
.button {
  background-color: rgb(255, 255, 255);
  color: rgba(0, 0, 0, 0.875);
  font-size: 13px;
  font-weight: 500;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 8px;
}
```

### Cards (29 instances)

```css
.card {
  background-color: rgb(255, 255, 255);
  border-radius: 10px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0.06) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.1) 0px 1px 1px -1px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Links (47 instances)

```css
.link {
  color: rgba(0, 0, 0, 0.875);
  font-size: 15px;
  font-weight: 400;
}
```

### Navigation (5 instances)

```css
.navigatio {
  background-color: rgb(255, 255, 255);
  color: rgba(0, 0, 0, 0.875);
  padding-top: 0px;
  padding-bottom: 0px;
  padding-left: 0px;
  padding-right: 0px;
  position: static;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.811864 0.0000370353 0.0000162631 / 0.294118) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.06) 0px 2px 3px -2px, rgba(0, 0, 0, 0.1) 0px 3px 12px -4px, rgba(0, 0, 0, 0.05) 0px 4px 16px -8px;
}
```

### Footer (1 instances)

```css
.foote {
  background-color: oklch(0.973 0 0);
  color: rgba(0, 0, 0, 0.875);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 15px;
}
```

### Modals (3 instances)

```css
.modal {
  background-color: rgb(232, 232, 232);
  border-radius: 6px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.811864 0.0000370353 0.0000162631 / 0.294118) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0.06) 0px 2px 3px -2px, rgba(0, 0, 0, 0.1) 0px 3px 12px -4px, rgba(0, 0, 0, 0.05) 0px 4px 16px -8px;
  padding-top: 0px;
  padding-right: 6px;
}
```

### Badges (12 instances)

```css
.badge {
  color: rgba(0, 0, 0, 0.875);
  font-size: 15px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 0px;
}
```

### Tooltips (2 instances)

```css
.tooltip {
  color: rgba(0, 0, 0, 0.875);
  font-size: 15px;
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
  background: rgb(232, 232, 232);
  color: rgba(0, 0, 0, 0.875);
  padding: 0px 8px 0px 8px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.875);
  font-size: 13px;
  font-weight: 450;
```

### Button — 2 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgba(0, 0, 0, 0.875);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid rgba(0, 0, 0, 0.875);
  font-size: 15px;
  font-weight: 400;
```

**Variant 2** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgba(0, 0, 0, 0.875);
  padding: 0px 0px 0px 0px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.875);
  font-size: 15px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: rgba(0, 0, 0, 0.875);
  padding: 0px 10px 0px 6px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.875);
  font-size: 13px;
  font-weight: 500;
```

### Card — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(0, 0, 0, 0.875);
  padding: 16px 16px 16px 16px;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  font-size: 15px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(0, 0, 0, 0.875);
  padding: 0px 0px 0px 0px;
  border-radius: 6px;
  border: 0px solid rgba(0, 0, 0, 0.875);
  font-size: 15px;
  font-weight: 400;
```

### Card — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(0, 0, 0, 0.875);
  padding: 16px 16px 16px 16px;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  font-size: 15px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(0, 0, 0, 0.875);
  padding: 8px 8px 0px 8px;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  font-size: 12px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0.024);
  color: rgba(0, 0, 0, 0.875);
  padding: 120px 120px 120px 120px;
  border-radius: 16px;
  border: 0px solid rgba(0, 0, 0, 0.875);
  font-size: 15px;
  font-weight: 400;
```

### Button — 5 instances, 1 variant

**Variant 1** (5 instances)

```css
  background: rgb(255, 255, 255);
  color: rgba(0, 0, 0, 0.875);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px solid rgba(0, 0, 0, 0.875);
  font-size: 15px;
  font-weight: 400;
```

## Layout System

**11 grid containers** and **617 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 1244px | 22px |
| 480px | 0px |
| 1240px | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 7x |
| 3-column | 3x |
| 4-column | 1x |

### Grid Templates

```css
grid-template-columns: 580px 580px;
gap: 40px;
grid-template-columns: 580px 580px;
gap: 40px;
grid-template-columns: 580px 580px;
gap: 40px;
grid-template-columns: 373.328px 373.328px 373.344px;
gap: 40px;
grid-template-columns: 373.328px 373.328px 373.344px;
gap: 40px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 167x |
| row/nowrap | 449x |
| row/wrap | 1x |

**Gap values:** `12px`, `16px`, `24px`, `2px`, `32px`, `40px`, `48px`, `4px`, `64px`, `6px`, `80px`, `8px`, `normal 80px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 15px | No | 2 | No | 9296px |
| tablet (768px) | 15px | No | 2 | No | 8577px |
| desktop (1280px) | 15px | Yes | 3 | No | 7382px |
| wide (1920px) | 15px | Yes | 3 | No | 7382px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `9296px` → `8577px`

**768px → 1280px** (tablet → desktop):
- H1 size: `36px` → `56px`
- Nav visibility: `hidden` → `visible`
- Max grid columns: `2` → `3`
- Page height: `8577px` → `7382px`

## Interaction States

### Button States

**"Product"**
```css
/* Hover */
color: rgba(0, 0, 0, 0.608) → rgba(0, 0, 0, 0.875);
background-color: rgba(0, 0, 0, 0) → rgb(232, 232, 232);
border-color: rgba(0, 0, 0, 0.608) → rgba(0, 0, 0, 0.875);
outline: rgba(0, 0, 0, 0.608) none 3px → rgba(0, 0, 0, 0.875) none 3px;
```
```css
/* Focus */
color: rgba(0, 0, 0, 0.608) → rgba(0, 0, 0, 0.875);
background-color: rgba(0, 0, 0, 0) → rgb(232, 232, 232);
border-color: rgba(0, 0, 0, 0.608) → rgba(0, 0, 0, 0.875);
outline: rgba(0, 0, 0, 0.608) none 3px → rgba(0, 132, 230, 0.63) solid 2px;
text-decoration: none → 0px;
```

**"Loginl"**
```css
/* Focus */
color: rgba(0, 0, 0, 0.608) → rgba(0, 0, 0, 0.875);
background-color: rgba(0, 0, 0, 0) → rgba(0, 0, 0, 0.06);
border-color: rgba(0, 0, 0, 0.608) → rgba(0, 0, 0, 0.875);
outline: rgba(0, 0, 0, 0.608) none 3px → rgba(0, 132, 230, 0.63) solid 2px;
text-decoration: none → 0px;
```

**"Request a demod"**
```css
/* Hover */
background-color: rgb(255, 255, 255) → rgb(250, 250, 250);
```
```css
/* Focus */
background-color: rgb(255, 255, 255) → rgb(250, 250, 250);
outline: rgba(0, 0, 0, 0.875) none 3px → rgba(0, 132, 230, 0.63) solid 2px;
text-decoration: none → 0px;
```

### Link Hover

```css
color: rgba(0, 0, 0, 0.608) → rgba(0, 0, 0, 0.875);
background-color: rgba(0, 0, 0, 0) → rgb(232, 232, 232);
border-color: rgba(0, 0, 0, 0.608) → rgba(0, 0, 0, 0.875);
outline: rgba(0, 0, 0, 0.608) none 3px → rgba(0, 0, 0, 0.875) none 3px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 0 passing, 0 failing color pairs

## Design System Score

**Overall: 81/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 80/100 |
| Typography Consistency | 50/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 5 font families — consider limiting to 2 (heading + body)
- 48 !important rules — prefer specificity over overrides
- 2288 duplicate CSS declarations

## Gradients

**14 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 90deg | 4 | bold |
| linear | to right | 13 | complex |
| linear | to right | 13 | complex |
| linear | 90deg | 5 | complex |
| linear | — | 13 | complex |
| linear | — | 13 | complex |
| linear | to right bottom | 13 | complex |
| linear | — | 13 | complex |
| linear | — | 13 | complex |
| linear | 90deg | 4 | bold |
| linear | to right | 13 | complex |
| linear | — | 13 | complex |
| linear | to right in oklab | 2 | brand |
| linear | 90deg | 4 | bold |

```css
background: linear-gradient(90deg, rgba(255, 59, 0, 0.2) 0%, rgba(246, 0, 157, 0.2) 38%, rgba(151, 62, 198, 0.2) 71%, rgba(0, 142, 255, 0.2) 100%);
background: linear-gradient(to right, oklab(0.623548 0.200985 0.125228 / 0.0564706) 0%, oklch(0.623548 0.236806 31.9258 / 0.0553581) 9.99%, oklch(0.623548 0.236806 31.9258 / 0.0522861) 19.07%, oklch(0.623548 0.236806 31.9258 / 0.0476442) 27.44%, oklch(0.623548 0.236806 31.9258 / 0.0418278) 35.26%, oklch(0.623548 0.236806 31.9258 / 0.0352264) 42.72%, oklch(0.623548 0.236806 31.9258 / 0.0282353) 50%, oklch(0.623548 0.236806 31.9258 / 0.0212442) 57.28%, oklch(0.623548 0.236806 31.9258 / 0.0146428) 64.74%, oklch(0.623548 0.236806 31.9258 / 0.00882071) 72.56%, oklch(0.623548 0.236806 31.9258 / 0.00418447) 80.93%, oklch(0.623548 0.236806 31.9258 / 0.00111247) 90.01%, oklch(0 0 0 / 0) 100%);
background: linear-gradient(to right, oklab(0.625282 -0.158681 0.107557 / 0.0588235) 0%, oklch(0.625282 0.191698 145.87 / 0.0576647) 9.99%, oklch(0.625282 0.191698 145.87 / 0.0544647) 19.07%, oklch(0.625282 0.191698 145.87 / 0.0496294) 27.44%, oklch(0.625282 0.191698 145.87 / 0.0435706) 35.26%, oklch(0.625282 0.191698 145.87 / 0.0366941) 42.72%, oklch(0.625282 0.191698 145.87 / 0.0294117) 50%, oklch(0.625282 0.191698 145.87 / 0.0221294) 57.28%, oklch(0.625282 0.191698 145.87 / 0.0152529) 64.74%, oklch(0.625282 0.191698 145.87 / 0.00918823) 72.56%, oklch(0.625282 0.191698 145.87 / 0.00435882) 80.93%, oklch(0.625282 0.191698 145.87 / 0.00115882) 90.01%, oklch(0 0 0 / 0) 100%);
background: linear-gradient(90deg, rgba(0, 0, 0, 0.447) 0%, rgba(0, 0, 0, 0.447) 40%, rgba(0, 0, 0, 0.875) 50%, rgba(0, 0, 0, 0.447) 60%, rgba(0, 0, 0, 0.447) 100%);
background: linear-gradient(rgba(0, 0, 0, 0.024) 0%, oklch(0 0 0 / 0.0230659) 9.99%, oklch(0 0 0 / 0.0217859) 19.07%, oklch(0 0 0 / 0.0198518) 27.44%, oklch(0 0 0 / 0.0174282) 35.26%, oklch(0 0 0 / 0.0146776) 42.72%, oklch(0 0 0 / 0.0117647) 50%, oklch(0 0 0 / 0.00885176) 57.28%, oklch(0 0 0 / 0.00610118) 64.74%, oklch(0 0 0 / 0.00367529) 72.56%, oklch(0 0 0 / 0.00174353) 80.93%, oklch(0 0 0 / 0.000463529) 90.01%, oklch(0 0 0 / 0) 100%);
```

## Z-Index Map

**10 unique z-index values** across 2 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| sticky | 10,50 | div.r.e.l.a.t.i.v.e. .z.-.1.0. .f.l.e.x. .f.l.e.x.-.c.o.l. .i.t.e.m.s.-.s.t.a.r.t. .g.a.p.-.4. .l.g.:.i.t.e.m.s.-.e.n.d, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.1.0, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.1.0 |
| base | -10,5 | span.a.b.s.o.l.u.t.e. .-.i.n.s.e.t.-.x.-.1. .i.n.s.e.t.-.y.-.0. .t.o.p.-.1./.2. .-.z.-.1.0. .h.-.6. .-.t.r.a.n.s.l.a.t.e.-.y.-.1./.2. .r.o.u.n.d.e.d.-.l.g. .t.r.a.n.s.i.t.i.o.n.-.c.o.l.o.r.s. .d.u.r.a.t.i.o.n.-.5.0.0. .m.o.t.i.o.n.-.r.e.d.u.c.e.:.t.r.a.n.s.i.t.i.o.n.-.n.o.n.e. .m.d.:.h.-.8. .b.g.-.b.r.a.n.d.-.s.u.b.t.l.e, span.a.b.s.o.l.u.t.e. .-.i.n.s.e.t.-.x.-.1. .i.n.s.e.t.-.y.-.0. .t.o.p.-.1./.2. .-.z.-.1.0. .h.-.6. .-.t.r.a.n.s.l.a.t.e.-.y.-.1./.2. .r.o.u.n.d.e.d.-.l.g. .t.r.a.n.s.i.t.i.o.n.-.c.o.l.o.r.s. .d.u.r.a.t.i.o.n.-.5.0.0. .m.o.t.i.o.n.-.r.e.d.u.c.e.:.t.r.a.n.s.i.t.i.o.n.-.n.o.n.e. .m.d.:.h.-.8. .b.g.-.b.r.a.n.d.-.s.u.b.t.l.e, span.a.b.s.o.l.u.t.e. .-.i.n.s.e.t.-.x.-.1. .i.n.s.e.t.-.y.-.0. .t.o.p.-.1./.2. .-.z.-.1.0. .h.-.6. .-.t.r.a.n.s.l.a.t.e.-.y.-.1./.2. .r.o.u.n.d.e.d.-.l.g. .t.r.a.n.s.i.t.i.o.n.-.c.o.l.o.r.s. .d.u.r.a.t.i.o.n.-.5.0.0. .m.o.t.i.o.n.-.r.e.d.u.c.e.:.t.r.a.n.s.i.t.i.o.n.-.n.o.n.e. .m.d.:.h.-.8. .b.g.-.b.r.a.n.d.-.s.u.b.t.l.e |

## SVG Icons

**66 unique SVG icons** detected. Dominant style: **filled**.

| Size Class | Count |
|------------|-------|
| xs | 15 |
| sm | 31 |
| md | 5 |
| lg | 1 |
| xl | 14 |

**Icon colors:** `currentColor`, `black`, `white`, `url(#gradient1-_R_ml6la6cliq_)`, `url(#gradient2-_R_ml6la6cliq_)`, `rgb(0, 0, 0)`, `url(#_R_19jala6cliq_)`, `url(#gradient1-_R_2qkqb6mcliq_)`, `url(#gradient2-_R_2qkqb6mcliq_)`, `url(#_R_56dab6mcliq_)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| InterVariable | self-hosted | 100 900 | normal, italic |
| BerkeleyMono | self-hosted | 100 900 | normal, italic |
| HeldaneText | self-hosted | 400, 500, 700 | normal, italic |
| Redaction35 | self-hosted | 400, 700 | normal, italic |
| DepartureMono | self-hosted | 400 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 21 | objectFit: fill, borderRadius: 0px, shape: square |
| avatar | 2 | objectFit: cover, borderRadius: 3.35544e+07px, shape: circular |

**Aspect ratios:** 1:1 (23x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `150ms` | 150 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |

### Easing Families

- **custom** (16 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **ease-out** (108 uses) — `cubic-bezier(0, 0, 0.2, 1)`, `cubic-bezier(0.22, 1, 0.36, 1)`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `shimmer` | custom | background-position | 3 |
| `pulse` | fade | opacity | 3 |
| `_marquee_ioexb_1` | slide | transform | 2 |

## Component Anatomy

### card — 12 instances

**Variants:** primary · outline
**Sizes:** lg · md

| variant | count | sample label |
|---|---|---|
| default | 9 | RESET PASSWORD LINK |
| outline | 2 | “Every hour spent chasing bugs is time a |
| primary | 1 | 7
export function buildResetLink(userId: |

### button — 9 instances

**Slots:** label
**Variants:** secondary · outline
**Sizes:** md · xl

| variant | count | sample label |
|---|---|---|
| outline | 7 |  |
| secondary | 2 | Product |

## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Sentence case (balanced)

### Top CTA Verbs

- **product** (1)
- **subscribed** (1)

### Button Copy Patterns

- "product" (1×)
- "subscribed" (1×)

### Sample Headings

> Ship software that 
never breaks
> Interfere empowers engineers, product managers and designers with real-time understanding of previously unseen bugs and issues.
> Broken password reset link
> Interfere finds01issues in your app, understands02what's happening, and owns resolution03from first signal to production.
> Interfere finds
01issues in your app, understands
02what's happening, and owns resolution
03from first signal to production.
> Ship software that 
never breaks
> Interfere empowers engineers, product managers and designers with real-time understanding of previously unseen bugs and issues.
> Broken password reset link
> Interfere finds01issues in your app, understands02what's happening, and owns resolution03from first signal to production.
> Interfere finds
01issues in your app, understands
02what's happening, and owns resolution
03from first signal to production.

## Page Intent

**Type:** `landing` (confidence 0.31)
**Description:** Interfere empowers engineers, product managers and designers with real-time understanding of previously unseen bugs and issues.

Alternates: blog-post (0.35)

## Section Roles

Reading order (top→bottom): nav → nav → nav → testimonial → testimonial → content → testimonial → feature-grid → testimonials → testimonial → testimonial → content → feature-grid → footer → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | nav | — | 0.4 |
| 1 | nav | — | 0.9 |
| 2 | testimonial | Ship software that 
never breaks | 0.8 |
| 3 | testimonial | Ship software that 
never breaks | 0.8 |
| 4 | content | — | 0.3 |
| 5 | testimonial | Interfere finds01issues in your app, understands02what's happening, and owns res | 0.8 |
| 6 | feature-grid | — | 0.8 |
| 7 | testimonials | Learn about issues before your customers do | 0.4 |
| 8 | testimonial | Understand what's going wrong | 0.8 |
| 9 | testimonial | Fix problems with confidence | 0.8 |
| 10 | content | Secure by design.
Safe by default. | 0.3 |
| 11 | feature-grid | The Latest | 0.8 |
| 12 | footer | Ship software that
never breaks | 0.95 |
| 13 | content | — | 0.3 |
| 14 | nav | — | 0.9 |

## Material Language

**Label:** `skeuomorphic` (confidence 0.35)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.795 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 300px |
| backdrop-filter in use | no |
| Gradients | 14 |

## Imagery Style

**Label:** `icon-only` (confidence 0.087)
**Counts:** total 23, svg 2, icon 22, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** full

## Component Library

**Detected:** `bootstrap` (confidence 0.6)

Evidence:
- bootstrap utility hits: 3

Also considered: tailwindcss (0.3)

## Component Screenshots

17 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--secondary--md | 0 | 65 × 28 | `screenshots/button-secondary-md-0.png` |
| button--secondary--md | 1 | 109 × 28 | `screenshots/button-secondary-md-1.png` |
| button--outline--md | 0 | 24 × 24 | `screenshots/button-outline-md-0.png` |
| button--outline--xl | 0 | 28 × 28 | `screenshots/button-outline-xl-0.png` |
| button--outline--xl | 1 | 32 × 32 | `screenshots/button-outline-xl-1.png` |
| button--outline--xl | 2 | 32 × 32 | `screenshots/button-outline-xl-2.png` |
| card--default--lg | 0 | 327 × 190 | `screenshots/card-default-lg-0.png` |
| card--default--lg | 1 | 363 × 190 | `screenshots/card-default-lg-1.png` |
| card--default--md | 0 | 138 × 68 | `screenshots/card-default-md-0.png` |
| card--default--md | 1 | 137 × 66 | `screenshots/card-default-md-1.png` |
| card--default--md | 2 | 137 × 66 | `screenshots/card-default-md-2.png` |
| card--primary--lg | 0 | 363 × 190 | `screenshots/card-primary-lg-0.png` |
| card--outline--md | 0 | 1200 × 492 | `screenshots/card-outline-md-0.png` |
| card--default | 0 | 1200 × 640 | `screenshots/card-default-0.png` |
| card--default | 1 | 1200 × 640 | `screenshots/card-default-1.png` |
| card--default | 2 | 1200 × 640 | `screenshots/card-default-2.png` |
| card--outline--lg | 0 | 1200 × 328 | `screenshots/card-outline-lg-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `InterVariable` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

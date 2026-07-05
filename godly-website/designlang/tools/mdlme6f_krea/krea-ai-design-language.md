# Design Language: Krea: AI Creative Suite for Images, Video & 3D

> Extracted from `https://www.krea.ai` on July 4, 2026
> 4805 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#fff6d5` | rgb(255, 246, 213) | hsl(47, 100%, 92%) | 602 |
| Secondary | `#ceffff` | rgb(206, 255, 255) | hsl(180, 100%, 90%) | 296 |
| Accent | `#a1ffff` | rgb(161, 255, 255) | hsl(180, 100%, 82%) | 175 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 6864 |
| `#000000` | hsl(0, 0%, 0%) | 397 |
| `#f4f4f4` | hsl(0, 0%, 96%) | 272 |
| `#5a5a5a` | hsl(0, 0%, 35%) | 22 |
| `#a3a3a3` | hsl(0, 0%, 64%) | 20 |
| `#101010` | hsl(0, 0%, 6%) | 7 |
| `#737373` | hsl(0, 0%, 45%) | 7 |
| `#d4d4d5` | hsl(240, 1%, 83%) | 5 |
| `#404040` | hsl(0, 0%, 25%) | 1 |
| `#cbc5c1` | hsl(24, 9%, 78%) | 1 |

### Background Colors

Used on large-area elements: `#101010`, `#000000`, `#ffffff`, `#010101`, `#4a90d8`, `#55718c`, `#e32d2b`, `#eb5e15`, `#6f5634`, `#527174`, `#d7d6d6`, `#e60f15`, `#910520`, `#84513a`, `#7b1310`, `#134881`, `#3f838d`, `#b29987`, `#0b5786`, `#173c44`, `#064145`, `#f4bfe1`, `#6b9546`, `#263534`, `#cbc5c1`, `#cab464`, `#0f1212`, `#232e2c`, `#0c1a13`, `#0f3252`, `#e5ecef`, `#1b556d`, `#060909`, `#171918`, `#25456b`, `#71ced4`, `#dade05`, `#bf8588`, `#03322a`, `#e7e8eb`, `#000001`, `#000100`, `#010000`, `#020202`

### Text Colors

Text color palette: `#ffffff`, `#f4f4f4`, `#000000`, `#525252`, `#0027ff`, `#a3a3a3`, `#155cff`, `#5a5a5a`, `#010101`, `#d4d4d5`

### Gradients

```css
background-image: linear-gradient(rgba(0, 0, 0, 0) 0%, oklab(0.173041 0.00000789016 0.00000345707 / 0.8) 50%, rgb(16, 16, 16) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.03 55) 0%, oklch(0 0.03 55) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0 89.88) 0%, oklch(0 0 89.88) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.0748 0.021 106.78) 0%, oklch(0.0748 0.021 106.78) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0916 249.76) 0%, oklch(0 0.0916 249.76) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.055 225) 0%, oklch(0 0.055 225) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.1729 91.06) 0%, oklch(0 0.1729 91.06) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.12 155) 0%, oklch(0 0.12 155) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0355 166.8) 0%, oklch(0 0.0355 166.8) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0614 235.43) 0%, oklch(0 0.0614 235.43) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.1114 27.46) 0%, oklch(0 0.1114 27.46) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0569 66.87) 0%, oklch(0 0.0569 66.87) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.0791 0 89.88) 0%, oklch(0.0791 0 89.88) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.0005 0.0565 80.56) 0%, oklch(0.0005 0.0565 80.56) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0219 195.51) 0%, oklch(0 0.0219 195.51) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.08 175) 0%, oklch(0 0.08 175) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.1148 262.7) 0%, oklch(0 0.1148 262.7) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.067 248.36) 0%, oklch(0 0.067 248.36) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0591 55.23) 0%, oklch(0 0.0591 55.23) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.067 43.44) 0%, oklch(0 0.067 43.44) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.0267 0.0213 106.81) 0%, oklch(0.0267 0.0213 106.81) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0543 52.57) 0%, oklch(0 0.0543 52.57) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0357 278.42) 0%, oklch(0 0.0357 278.42) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0944 258.96) 0%, oklch(0 0.0944 258.96) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0422 229.7) 0%, oklch(0 0.0422 229.7) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0283 67.43) 0%, oklch(0 0.0283 67.43) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0289 20.79) 0%, oklch(0 0.0289 20.79) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0746 241.82) 0%, oklch(0 0.0746 241.82) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.031 0 89.88) 0%, oklch(0.031 0 89.88) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.03 60) 0%, oklch(0 0.03 60) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0157 294.94) 0%, oklch(0 0.0157 294.94) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.06 30) 0%, oklch(0 0.06 30) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0214 83.04) 0%, oklch(0 0.0214 83.04) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.05 260) 0%, oklch(0 0.05 260) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.035 230) 0%, oklch(0 0.035 230) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.03 180) 0%, oklch(0 0.03 180) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.08 280) 0%, oklch(0 0.08 280) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.1006 99.34) 0%, oklch(0 0.1006 99.34) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.018 227.27) 0%, oklch(0 0.018 227.27) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.005 180.22) 0%, oklch(0 0.005 180.22) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.05 45) 0%, oklch(0 0.05 45) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0172 258.39) 0%, oklch(0 0.0172 258.39) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0082 187.2) 0%, oklch(0 0.0082 187.2) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0686 34.01) 0%, oklch(0 0.0686 34.01) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0285 206.87) 0%, oklch(0 0.0285 206.87) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0509 57.53) 0%, oklch(0 0.0509 57.53) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0264 199.85) 0%, oklch(0 0.0264 199.85) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0046 286.02) 0%, oklch(0 0.0046 286.02) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0163 53.01) 0%, oklch(0 0.0163 53.01) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0311 250.39) 0%, oklch(0 0.0311 250.39) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0208 67.21) 0%, oklch(0 0.0208 67.21) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0477 23.66) 0%, oklch(0 0.0477 23.66) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.032 227.82) 0%, oklch(0 0.032 227.82) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0296 57.06) 0%, oklch(0 0.0296 57.06) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0123 248.14) 0%, oklch(0 0.0123 248.14) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0205 75.21) 0%, oklch(0 0.0205 75.21) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0178 134.03) 0%, oklch(0 0.0178 134.03) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0452 73.98) 0%, oklch(0 0.0452 73.98) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0139 122.01) 0%, oklch(0 0.0139 122.01) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0235 84.57) 0%, oklch(0 0.0235 84.57) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0367 69.5) 0%, oklch(0 0.0367 69.5) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0417 73.41) 0%, oklch(0 0.0417 73.41) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0262 258.39) 0%, oklch(0 0.0262 258.39) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0258 110.06) 0%, oklch(0 0.0258 110.06) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0151 237.01) 0%, oklch(0 0.0151 237.01) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0028 344.2) 0%, oklch(0 0.0028 344.2) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0217 167.52) 0%, oklch(0 0.0217 167.52) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.1208 117.75) 0%, oklch(0 0.1208 117.75) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0196 221.46) 0%, oklch(0 0.0196 221.46) 30%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.0921 0.0726 3.53) 0%, oklch(0.0921 0.0726 3.53) 30%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0525 79.43) 0%, oklch(0 0.0525 79.43) 30%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.1984 0.0074 132.42) 0%, oklch(0.1984 0.0074 132.42) 30%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0472 232.56) 0%, oklch(0 0.0472 232.56) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.033 248.58) 0%, oklch(0 0.033 248.58) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0136 257.41) 0%, oklch(0 0.0136 257.41) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0177 17.26) 0%, oklch(0 0.0177 17.26) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0 263.28) 0%, oklch(0 0 263.28) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0422 163.54) 0%, oklch(0 0.0422 163.54) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0 0.0389 250.12) 0%, oklch(0 0.0389 250.12) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.031 0.0001 263.28) 0%, oklch(0.031 0.0001 263.28) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.0748 0.0209 106.88) 0%, oklch(0.0748 0.0209 106.88) 40%, rgba(0, 0, 0, 0) 100%);
```

```css
background-image: linear-gradient(to top, oklch(0.0267 0.0212 106.9) 0%, oklch(0.0267 0.0212 106.9) 40%, rgba(0, 0, 0, 0) 100%);
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#ffffff` | text, border, background | 6864 |
| `#fff6d5` | text, background | 602 |
| `#000000` | background, text, border | 397 |
| `#ceffff` | text, background | 296 |
| `#f4f4f4` | text, background, border | 272 |
| `#e6f4ff` | text, background | 211 |
| `#fff8a9` | text, background | 178 |
| `#a1ffff` | text, background | 175 |
| `#b0ffff` | text, background | 104 |
| `#ffe0cd` | text, background | 104 |
| `#fff7bb` | text, background | 103 |
| `#ffe1b5` | text, background | 68 |
| `#f0ffff` | text, background | 68 |
| `#fff9e9` | text, background | 68 |
| `#c4ffff` | text, background | 41 |
| `#fff41d` | text, background | 36 |
| `#80ffb6` | text, background | 35 |
| `#ffc3ab` | text, background | 35 |
| `#8ffff8` | text, background | 34 |
| `#ffff70` | text, background | 34 |
| `#ffe5de` | text, background | 34 |
| `#efff68` | text, background | 28 |
| `#5a5a5a` | text | 22 |
| `#a3a3a3` | text | 20 |
| `#101010` | background | 7 |
| `#737373` | text | 7 |
| `#ffd5f3` | text, background | 6 |
| `#d4d4d5` | text, background | 5 |
| `#0027ff` | text, background, border | 3 |
| `#155cff` | text | 2 |

## Typography

### Font Families

- **Suisse Intl** — used for all (4799 elements)
- **Times New Roman** — used for body (6 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 60px | 3.75rem | 450 | 60px | normal | h1 |
| 30px | 1.875rem | 600 | 36px | normal | h1 |
| 24px | 1.5rem | 450 | 32px | normal | h3, h4 |
| 18px | 1.125rem | 450 | 28px | normal | p, h4 |
| 16px | 1rem | 400 | 24px | normal | html, head, meta, script |
| 14px | 0.875rem | 500 | 20px | normal | button, svg, g, path |
| 13px | 0.8125rem | 400 | 18px | normal | p, span |
| 12px | 0.75rem | 400 | 16px | normal | span, div, a, svg |

### Heading Scale

```css
h1 { font-size: 60px; font-weight: 450; line-height: 60px; }
h1 { font-size: 30px; font-weight: 600; line-height: 36px; }
h3 { font-size: 24px; font-weight: 450; line-height: 32px; }
h4 { font-size: 18px; font-weight: 450; line-height: 28px; }
h3 { font-size: 14px; font-weight: 500; line-height: 20px; }
```

### Body Text

```css
body { font-size: 16px; font-weight: 400; line-height: 24px; }
```

### Font Weights in Use

`400` (4254x), `450` (387x), `500` (163x), `600` (1x)

## Spacing

**Base unit:** 4px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-1 | 1px | 0.0625rem |
| spacing-24 | 24px | 1.5rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |
| spacing-84 | 84px | 5.25rem |
| spacing-96 | 96px | 6rem |
| spacing-127 | 127px | 7.9375rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| xs | 2px | 1 |
| md | 6px | 7 |
| lg | 14px | 7 |
| xl | 24px | 4 |
| full | 32px | 2 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
```

**sm (inset)** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0 0 0 / 0.1) 0px 0px 0px 0.5px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0.579 0.2497 257.07) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
```

## CSS Custom Properties

### Colors

```css
--foreground: oklch(14.5% 0 0);
--card: oklch(100% 0 0);
--card-foreground: oklch(14.5% 0 0);
--popover: oklch(100% 0 0);
--popover-foreground: oklch(14.5% 0 0);
--primary: oklch(0% 0 0);
--primary-foreground: oklch(100% 0 0);
--secondary: oklch(97% 0 0);
--secondary-foreground: oklch(20.5% 0 0);
--muted: oklch(97% 0 0);
--muted-foreground: oklch(55.6% 0 0);
--accent: oklch(97% 0 0);
--accent-foreground: oklch(20.5% 0 0);
--destructive: oklch(57.7% .245 27.325);
--border: oklch(92.2% 0 0);
--ring: oklch(70.8% 0 0);
--chart-1: oklch(64.6% .222 41.116);
--chart-2: oklch(60% .118 184.704);
--chart-3: oklch(39.8% .07 227.392);
--chart-4: oklch(82.8% .189 84.429);
--chart-5: oklch(76.9% .188 70.08);
--sidebar-foreground: oklch(14.5% 0 0);
--sidebar-primary: oklch(20.5% 0 0);
--sidebar-primary-foreground: oklch(98.5% 0 0);
--sidebar-accent: oklch(92.2% 0 0);
--sidebar-accent-foreground: oklch(20.5% 0 0);
--sidebar-border: oklch(92.2% 0 0);
--sidebar-ring: oklch(70.8% 0 0);
--overlay-chip-foreground: oklch(100% 0 0/.7);
--stripe-text-color: #32325d;
--stripe-placeholder-color: #9ca3af;
--color-zinc-200: oklch(92% .004 286.32);
--color-pink-500: oklch(65.6% .241 354.308);
--color-overlay-chip-foreground: oklch(100% 0 0);
--color-orange-600: oklch(64.6% .222 41.116);
--color-neutral-600: oklch(43.9% 0 0);
--color-orange-800: oklch(47% .157 37.304);
--color-teal-400: oklch(77.7% .152 181.912);
--color-blue-700: oklch(48.8% .243 264.376);
--color-neutral-300: oklch(87% 0 0);
--color-purple-800: oklch(43.8% .218 303.724);
--color-k-panel-bg2: #6e6b6e;
--tw-inset-ring-shadow: 0 0 #0000;
--color-cyan-700: oklch(52% .105 223.128);
--color-gray-300: oklch(87.2% .01 258.338);
--color-primary-300: #d4d4d5;
--color-primary-800: #262626;
--color-cyan-200: oklch(91.7% .08 205.041);
--color-amber-300: oklch(87.9% .169 91.605);
--color-gray-500: oklch(55.1% .027 264.364);
--color-primary-foreground: oklch(0% 0 0);
--color-green-500: oklch(72.3% .219 149.579);
--color-white: #fff;
--color-sky-600: oklch(58.8% .158 241.966);
--color-gray-400: oklch(70.7% .022 261.325);
--color-blue-400: oklch(70.7% .165 254.624);
--color-pink-50: oklch(97.1% .014 343.198);
--color-slate-400: oklch(70.4% .04 256.788);
--color-zinc-950: oklch(14.1% .005 285.823);
--color-gray-100: oklch(96.7% .003 264.542);
--color-purple-600: oklch(55.8% .288 302.321);
--color-violet-500: oklch(60.6% .25 292.717);
--color-fuchsia-600: oklch(59.1% .293 322.896);
--color-lime-200: oklch(93.8% .127 124.321);
--color-fuchsia-200: oklch(90.3% .076 319.62);
--color-green-900: oklch(39.3% .095 152.535);
--color-pink-100: oklch(94.8% .028 342.258);
--color-neutral-900: oklch(20.5% 0 0);
--color-neutral-100: oklch(97% 0 0);
--color-yellow-950: oklch(28.6% .066 53.813);
--color-violet-950: oklch(28.3% .141 291.089);
--color-violet-300: oklch(81.1% .111 293.571);
--color-zinc-900: oklch(21% .006 285.885);
--color-sky-300: oklch(82.8% .111 230.318);
--color-lime-800: oklch(45.3% .124 130.933);
--color-emerald-900: oklch(37.8% .077 168.94);
--color-sidebar-primary-foreground: oklch(98.5% 0 0);
--color-slate-600: oklch(44.6% .043 257.281);
--color-pink-600: oklch(59.2% .249 .584);
--color-stone-600: oklch(44.4% .011 73.639);
--color-secondary: oklch(26.9% 0 0);
--color-rose-900: oklch(41% .159 10.272);
--color-green-400: oklch(79.2% .209 151.711);
--color-action: oklch(57.9% .2497 257.07);
--color-primary-0: #fff;
--color-accent-foreground: oklch(98.5% 0 0);
--color-yellow-50: oklch(98.7% .026 102.212);
--color-popover-foreground: oklch(98.5% 0 0);
--color-k-primary: #fff;
--color-gray-950: oklch(13% .028 261.692);
--color-emerald-50: oklch(97.9% .021 166.113);
--color-indigo-500: oklch(58.5% .233 277.117);
--color-purple-400: oklch(71.4% .203 305.504);
--color-discord-purple: #5865f2;
--color-border: oklch(100% 0 0/.1);
--color-blue-50: oklch(97% .014 254.604);
--color-stone-700: oklch(37.4% .01 67.558);
--color-indigo-700: oklch(45.7% .24 277.023);
--color-primary-200: #e5e5e5;
--color-neutral-950: oklch(14.5% 0 0);
--color-chart-3: oklch(76.9% .188 70.08);
--color-foreground: oklch(98.5% 0 0);
--color-sidebar-ring: oklch(43.9% 0 0);
--color-amber-100: oklch(96.2% .059 95.617);
--color-indigo-100: oklch(93% .034 272.788);
--color-teal-100: oklch(95.3% .051 180.801);
--color-violet-50: oklch(96.9% .016 293.756);
--color-orange-200: oklch(90.1% .076 70.697);
--tw-ring-shadow: 0 0 #0000;
--color-yellow-600: oklch(68.1% .162 75.834);
--color-lime-950: oklch(27.4% .072 132.109);
--color-neutral-500: oklch(55.6% 0 0);
--color-amber-600: oklch(66.6% .179 58.318);
--color-yellow-800: oklch(47.6% .114 61.907);
--color-primary-900: #171717;
--color-slate-900: oklch(20.8% .042 265.755);
--color-stone-400: oklch(70.9% .01 56.259);
--color-green-100: oklch(96.2% .044 156.743);
--tw-border-spacing-x: 0px;
--color-indigo-800: oklch(39.8% .195 277.366);
--color-deep-purple: #55227d;
--color-violet-900: oklch(38% .189 293.745);
--color-teal-800: oklch(43.7% .078 188.216);
--color-stone-950: oklch(14.7% .004 49.25);
--color-emerald-600: oklch(59.6% .145 163.225);
--color-purple-100: oklch(94.6% .033 307.174);
--color-lime-300: oklch(89.7% .196 126.665);
--color-teal-600: oklch(60% .118 184.704);
--color-rose-100: oklch(94.1% .03 12.58);
--color-fuchsia-800: oklch(45.2% .211 324.591);
--color-emerald-100: oklch(95% .052 163.051);
--color-red-800: oklch(44.4% .177 26.899);
--color-red-500: oklch(63.7% .237 25.331);
--tw-ring-offset-width: 0px;
--color-zinc-300: oklch(87.1% .006 286.286);
--color-rose-800: oklch(45.5% .188 13.697);
--color-transparent: transparent;
--color-amber-800: oklch(47.3% .137 46.201);
--color-fuchsia-500: oklch(66.7% .295 322.15);
--color-lime-500: oklch(76.8% .233 130.85);
--color-cyan-800: oklch(45% .085 224.283);
--color-k-white: #fffcff;
--color-secondary-foreground: oklch(98.5% 0 0);
--color-violet-700: oklch(49.1% .27 292.581);
--tw-ring-offset-shadow: 0 0 #0000;
--color-stone-100: oklch(97% .001 106.424);
--color-destructive: oklch(70.4% .191 22.216);
--color-orange-700: oklch(55.3% .195 38.402);
--color-green-50: oklch(98.2% .018 155.826);
--color-lime-700: oklch(53.2% .157 131.589);
--color-zinc-800: oklch(27.4% .006 286.033);
--color-indigo-950: oklch(25.7% .09 281.288);
--color-lime-900: oklch(40.5% .101 131.063);
--color-orange-950: oklch(26.6% .079 36.259);
--color-sky-100: oklch(95.1% .026 236.824);
--color-rose-50: oklch(96.9% .015 12.422);
--color-action-purple: oklch(58.82% .3157 307.03);
--color-lime-50: oklch(98.6% .031 120.757);
--color-amber-500: oklch(76.9% .188 70.08);
--color-sidebar-foreground: oklch(98.5% 0 0);
--color-yellow-700: oklch(55.4% .135 66.442);
--color-violet-100: oklch(94.3% .029 294.588);
--color-rose-300: oklch(81% .117 11.638);
--color-green-800: oklch(44.8% .119 151.328);
--color-red-700: oklch(50.5% .213 27.518);
--color-rose-600: oklch(58.6% .253 17.585);
--color-indigo-200: oklch(87% .065 274.039);
--color-primary-100: #f5f5f5;
--color-gray-900: oklch(21% .034 264.665);
--color-blue-900: oklch(37.9% .146 265.522);
--color-sky-950: oklch(29.3% .066 243.157);
--color-muted: oklch(26.9% 0 0);
--color-gray-700: oklch(37.3% .034 259.733);
--color-cyan-600: oklch(60.9% .126 221.723);
--color-teal-300: oklch(85.5% .138 181.071);
--color-green-300: oklch(87.1% .15 154.449);
--color-lime-400: oklch(84.1% .238 128.85);
--color-red-950: oklch(25.8% .092 26.042);
--color-fuchsia-900: oklch(40.1% .17 325.612);
--color-indigo-900: oklch(35.9% .144 278.697);
--color-fuchsia-100: oklch(95.2% .037 318.852);
--color-fuchsia-400: oklch(74% .238 322.16);
--color-purple-700: oklch(49.6% .265 301.924);
--color-teal-500: oklch(70.4% .14 182.503);
--color-cyan-950: oklch(30.2% .056 229.695);
--color-yellow-500: oklch(79.5% .184 86.047);
--color-primary-50: #fafafa;
--color-sky-200: oklch(90.1% .058 230.902);
--color-blue-950: oklch(28.2% .091 267.935);
--color-stone-300: oklch(86.9% .005 56.366);
--color-amber-200: oklch(92.4% .12 95.746);
--color-chart-5: oklch(64.5% .246 16.439);
--color-fuchsia-700: oklch(51.8% .253 323.949);
--color-purple-200: oklch(90.2% .063 306.703);
--color-zinc-100: oklch(96.7% .001 286.375);
--color-rose-200: oklch(89.2% .058 10.001);
--color-slate-200: oklch(92.9% .013 255.508);
--color-sky-500: oklch(68.5% .169 237.323);
--color-violet-600: oklch(54.1% .281 293.009);
--color-red-900: oklch(39.6% .141 25.723);
--color-pink-950: oklch(28.4% .109 3.907);
--color-slate-500: oklch(55.4% .046 257.417);
--color-orange-900: oklch(40.8% .123 38.172);
--color-primary-1000: #000;
--color-primary-400: #a3a3a3;
--color-orange-50: oklch(98% .016 73.684);
--color-blue-300: oklch(80.9% .105 251.813);
--color-neutral-200: oklch(92.2% 0 0);
--color-card-foreground: oklch(98.5% 0 0);
--color-yellow-400: oklch(85.2% .199 91.936);
--color-slate-300: oklch(86.9% .022 252.894);
--color-primary-500: #737373;
--color-k-bg: #141414;
--color-zinc-50: oklch(98.5% 0 0);
--color-sidebar: oklch(0% 0 0);
--color-primary-700: #404040;
--color-sidebar-border: oklch(100% 0 0/.1);
--color-accent: oklch(26.9% 0 0);
--color-popover: oklch(20.5% 0 0);
--color-stone-900: oklch(21.6% .006 56.043);
--color-yellow-300: oklch(90.5% .182 98.111);
--color-teal-950: oklch(27.7% .046 192.524);
--color-input: oklch(100% 0 0/.15);
--color-emerald-200: oklch(90.5% .093 164.15);
--color-teal-900: oklch(38.6% .063 188.416);
--color-violet-800: oklch(43.2% .232 292.759);
--color-zinc-700: oklch(37% .013 285.805);
--color-neutral-700: oklch(37.1% 0 0);
--color-primary-950: #101010;
--color-sky-50: oklch(97.7% .013 236.62);
--color-rose-950: oklch(27.1% .105 12.094);
--color-blue-800: oklch(42.4% .199 265.638);
--color-chart-1: oklch(48.8% .243 264.376);
--color-cyan-50: oklch(98.4% .019 200.873);
--color-blue-100: oklch(93.2% .032 255.585);
--color-green-600: oklch(62.7% .194 149.214);
--color-video-panel: #202020;
--color-green-950: oklch(26.6% .065 152.934);
--color-red-300: oklch(80.8% .114 19.571);
--color-cyan-500: oklch(71.5% .143 215.221);
--color-orange-500: oklch(70.5% .213 47.604);
--color-slate-800: oklch(27.9% .041 260.031);
--color-sky-400: oklch(74.6% .16 232.661);
--color-k-primary-outline: #62a2ff;
--color-pink-200: oklch(89.9% .061 343.231);
--color-emerald-500: oklch(69.6% .17 162.48);
--color-rose-700: oklch(51.4% .222 16.935);
--color-amber-700: oklch(55.5% .163 48.998);
--color-action-hover: oklch(55.15% .2497 257.07);
--color-amber-900: oklch(41.4% .112 45.904);
--color-zinc-600: oklch(44.2% .017 285.786);
--color-purple-rain: #762fad;
--color-violet-200: oklch(89.4% .057 293.283);
--color-gray-600: oklch(44.6% .03 256.802);
--color-action-green: #65f223;
--color-orange-100: oklch(95.4% .038 75.164);
--color-yellow-200: oklch(94.5% .129 101.54);
--color-blue-600: oklch(54.6% .245 262.881);
--color-ring: oklch(55.6% 0 0);
--color-green-200: oklch(92.5% .084 155.995);
--tw-border-style: solid;
--color-cyan-900: oklch(39.8% .07 227.392);
--color-red-600: oklch(57.7% .245 27.325);
--color-black: #000;
--color-overlay-chip: oklch(100% 0 0/.4);
--color-neutral-400: oklch(70.8% 0 0);
--tw-border-spacing-y: 0px;
--color-fuchsia-300: oklch(83.3% .145 321.434);
--color-chart-4: oklch(62.7% .265 303.9);
--color-sidebar-primary: oklch(48.8% .243 264.376);
--color-stone-800: oklch(26.8% .007 34.298);
--color-emerald-800: oklch(43.2% .095 166.913);
--color-muted-foreground: oklch(70.8% 0 0);
--color-k-panel-bg: #464346;
--color-cyan-300: oklch(86.5% .127 207.078);
--color-indigo-300: oklch(78.5% .115 274.713);
--color-amber-400: oklch(82.8% .189 84.429);
--color-indigo-400: oklch(67.3% .182 276.935);
--color-primary-250: #dadada;
--color-purple-500: oklch(62.7% .265 303.9);
--color-cyan-400: oklch(78.9% .154 211.53);
--color-emerald-300: oklch(84.5% .143 164.978);
--color-pink-300: oklch(82.3% .12 346.018);
--color-slate-700: oklch(37.2% .044 257.287);
--color-disappointing-blue: #1e3b68;
--color-pink-400: oklch(71.8% .202 349.761);
--color-emerald-700: oklch(50.8% .118 165.612);
--color-teal-50: oklch(98.4% .014 180.72);
--color-red-200: oklch(88.5% .062 18.334);
--color-video-section: #0f0f0f;
--color-primary-975: #0b0b0b;
--color-purple-900: oklch(38.1% .176 304.987);
--color-sky-800: oklch(44.3% .11 240.79);
--color-pink-800: oklch(45.9% .187 3.815);
--color-gray-50: oklch(98.5% .002 247.839);
--color-violet-400: oklch(70.2% .183 293.541);
--color-lime-600: oklch(64.8% .2 131.684);
--color-pink-900: oklch(40.8% .153 2.432);
--tw-ring-offset-color: #fff;
--color-red-400: oklch(70.4% .191 22.216);
--color-fuchsia-50: oklch(97.7% .017 320.058);
--color-indigo-50: oklch(96.2% .018 272.314);
--color-background: oklch(14.5% 0 0);
--color-rose-400: oklch(71.2% .194 13.428);
--color-purple-950: oklch(29.1% .149 302.717);
--color-indigo-600: oklch(51.1% .262 276.966);
--color-primary-150: #f1f1f1;
--color-neutral-50: oklch(98.5% 0 0);
--color-sky-700: oklch(50% .134 242.749);
--color-slate-50: oklch(98.4% .003 247.858);
--color-orange-300: oklch(83.7% .128 66.29);
--color-yellow-100: oklch(97.3% .071 103.193);
--color-gray-800: oklch(27.8% .033 256.848);
--color-chart-2: oklch(69.6% .17 162.48);
--color-zinc-500: oklch(55.2% .016 285.938);
--color-teal-700: oklch(51.1% .096 186.391);
--color-stone-500: oklch(55.3% .013 58.071);
--color-primary-600: #525252;
--color-emerald-950: oklch(26.2% .051 172.552);
--color-primary-850: #202020;
--color-orange-400: oklch(75% .183 55.934);
--color-sky-900: oklch(39.1% .09 240.876);
--color-cyan-100: oklch(95.6% .045 203.388);
--color-sidebar-accent-foreground: oklch(98.5% 0 0);
--color-slate-950: oklch(12.9% .042 264.695);
--color-rose-500: oklch(64.5% .246 16.439);
--color-slate-100: oklch(96.8% .007 247.896);
--color-sidebar-accent: oklch(26.9% 0 0);
--color-fuchsia-950: oklch(29.3% .136 325.661);
--color-blue-500: oklch(62.3% .214 259.815);
--color-pink-700: oklch(52.5% .223 3.958);
--color-zinc-400: oklch(70.5% .015 286.067);
--color-lime-100: oklch(96.7% .067 122.328);
--color-yellow-900: oklch(42.1% .095 57.708);
--color-purple-50: oklch(97.7% .014 308.299);
--color-red-100: oklch(93.6% .032 17.717);
--color-amber-950: oklch(27.9% .077 45.635);
--color-stone-200: oklch(92.3% .003 48.717);
--color-red-50: oklch(97.1% .013 17.38);
--color-blue-200: oklch(88.2% .059 254.128);
--color-primary: oklch(100% 0 0);
--color-gray-200: oklch(92.8% .006 264.531);
--color-teal-200: oklch(91% .096 180.426);
--color-emerald-400: oklch(76.5% .177 163.223);
--color-green-700: oklch(52.7% .154 150.069);
--color-card: oklch(20.5% 0 0);
--color-neutral-800: oklch(26.9% 0 0);
--color-amber-50: oklch(98.7% .022 95.277);
--color-stone-50: oklch(98.5% .001 106.423);
--color-sidebar-upgrade-discount: #103a93;
--color-purple-300: oklch(82.7% .119 306.383);
```

### Spacing

```css
--tw-space-x-reverse: 0;
--toast-button-margin-end: 0;
--tw-space-y-reverse: 0;
--toast-svg-margin-end: 0px;
--toast-icon-margin-end: 4px;
--spacing: .25rem;
--toast-icon-margin-start: -3px;
--toast-button-margin-start: auto;
--toast-svg-margin-start: -1px;
```

### Typography

```css
--text-base--line-height: calc(1.5 / 1);
--tracking-wider: .05em;
--font-mono: "Suisse Intl Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--text-9xl--line-height: 1;
--default-font-variation-settings: ;
--text-xxs: .625rem;
--text-8xl: 6rem;
--text-sm: .875rem;
--font-weight-thin: 100;
--text-lg: 1.125rem;
--text-8xl--line-height: 1;
--text-6xl: 3.75rem;
--default-font-family: "Suisse Intl", ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--tracking-tighter: -.05em;
--font-weight-extrabold: 800;
--default-mono-font-variation-settings: ;
--text-sm--line-height: calc(1.25 / .875);
--text-3xl--line-height: calc(2.25 / 1.875);
--text-3xl: 1.875rem;
--text-xs: .75rem;
--tracking-widest: .1em;
--font-weight-medium: 500;
--font-weight-normal: 400;
--leading-loose: 2;
--text-base: 1rem;
--default-mono-font-family: "Suisse Intl Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
--default-font-feature-settings: ;
--text-xxs--line-height: 1rem;
--text-xsm: .8125rem;
--font-weight-bold: 700;
--font-weight-extralight: 200;
--text-xs--line-height: calc(1 / .75);
--text-xl: 1.25rem;
--leading-relaxed: 1.625;
--leading-snug: 1.375;
--text-9xl: 8rem;
--text-2xl--line-height: calc(2 / 1.5);
--text-xl--line-height: calc(1.75 / 1.25);
--leading-tight: 1.25;
--font-weight-book: 450;
--text-4xl--line-height: calc(2.5 / 2.25);
--text-xbase: .9375rem;
--tracking-tight: -.025em;
--text-2xl: 1.5rem;
--text-7xl: 4.5rem;
--text-5xl--line-height: 1;
--leading-normal: 1.5;
--text-lg--line-height: calc(1.75 / 1.125);
--font-sans: "Suisse Intl", ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
--font-weight-light: 300;
--tracking-snug: -.015em;
--text-7xl--line-height: 1;
--font-weight-black: 900;
--tracking-wide: .025em;
--font-weight-semibold: 600;
--text-4xl: 2.25rem;
--tracking-normal: 0em;
--text-5xl: 3rem;
--default-mono-font-feature-settings: ;
--font-serif: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
--text-6xl--line-height: 1;
```

### Shadows

```css
--tw-inset-shadow: 0 0 #0000;
--shadow-xl: 0 20px 25px -5px #0000001a, 0 8px 10px -6px #0000001a;
--drop-shadow-xl: 0 9px 7px #0000001a;
--inset-shadow-sm: inset 0 2px 4px #0000000d;
--shadow-sm: 0 1px 3px 0 #0000001a, 0 1px 2px -1px #0000001a;
--shadow-2xl: 0 25px 50px -12px #00000040;
--drop-shadow-xs: 0 1px 1px #0000000d;
--tw-shadow: 0 0 #0000;
--shadow-2xs: 0 1px #0000000d;
--shadow-xs: 0 1px 2px 0 #0000000d;
--drop-shadow-lg: 0 4px 4px #00000026;
--drop-shadow-sm: 0 1px 2px #00000026;
--inset-shadow-xs: inset 0 1px 1px #0000000d;
--inset-shadow-2xs: inset 0 1px #0000000d;
--shadow-md: 0 4px 6px -1px #0000001a, 0 2px 4px -2px #0000001a;
--drop-shadow-2xl: 0 25px 25px #00000026;
--shadow-lg: 0 10px 15px -3px #0000001a, 0 4px 6px -4px #0000001a;
--drop-shadow-md: 0 3px 3px #0000001f;
```

### Radii

```css
--radius: .625rem;
--radius-4xl: 2rem;
--radius-sm: calc(.625rem - 4px);
--radius-md: calc(.625rem - 2px);
--radius-lg: .625rem;
--radius-2xl: 1rem;
--radius-3xl: 1.5rem;
--radius-xs: .125rem;
--radius-xl: calc(.625rem + 4px);
```

### Other

```css
--lightningcss-light: initial;
--lightningcss-dark: ;
--background: oklch(100% 0 0);
--input: oklch(92.2% 0 0);
--sidebar: oklch(98.5% 0 0);
--overlay-chip: oklch(100% 0 0/.1);
--toast-close-button-start: 0;
--blur-lg: 16px;
--ease-in: cubic-bezier(.4, 0, 1, 1);
--animation-fill-mode-backwards: backwards;
--tw-enter-scale: 1;
--percentage-70: .7;
--perspective-normal: 500px;
--tw-exit-translate-y: 0;
--percentage-55: .55;
--percentage-20: .2;
--shiny-angle: 0deg;
--tw-rotate-x: rotateX(0);
--tw-gradient-to-position: 100%;
--tw-rotate-z: rotateZ(0);
--animation-delay-1000: 1s;
--perspective-dramatic: 100px;
--_number-flow-d: 0;
--percentage-5: .05;
--tw-scale-y: 1;
--container-6xl: 72rem;
--percentage-45: .45;
--tw-exit-translate-x: 0;
--breakpoint-lmd: 920px;
--animate-collapsible-down: collapsible-down .2s/**/ease-out/**/0s/**/1/**/normal/**/none;
--tw-enter-blur: 0;
--percentage-100: 1;
--container-xl: 36rem;
--percentage-90: .9;
--container-s4xl: 2048px;
--tw-animation-direction: normal;
--tw-divide-x-reverse: 0;
--breakpoint-2xl: 96rem;
--blur-3xl: 64px;
--tw-exit-rotate: 0;
--container-sm: 24rem;
--perspective-midrange: 800px;
--percentage-80: .8;
--tw-skew-y: skewY(0);
--_number-flow-d-width: 0;
--tw-gradient-from-position: 0%;
--tw-animation-fill-mode: none;
--tw-exit-blur: 0;
--percentage-95: .95;
--animation-delay-300: .3s;
--container-2xs: 18rem;
--blur-md: 12px;
--tw-enter-translate-x: 0;
--container-4xl: 56rem;
--breakpoint-3xl: 1792px;
--perspective-near: 300px;
--tw-skew-x: skewX(0);
--percentage-85: .85;
--breakpoint-md: 48rem;
--percentage-10: .1;
--animation-repeat-0: 0;
--animation-delay-200: .2s;
--tw-enter-opacity: 1;
--container-md: 28rem;
--container-ssm: 640px;
--aspect-video: 16 / 9;
--tw-animation-delay: 0s;
--tw-outline-style: solid;
--animation-direction-normal: normal;
--animation-direction-alternate-reverse: alternate-reverse;
--tw-gradient-from: rgba(0, 0, 0, 0);
--tw-gradient-to: rgba(0, 0, 0, 0);
--animation-delay-700: .7s;
--animation-delay-75: 75ms;
--blur-2xl: 40px;
--_number-flow-d-opacity: 0;
--tw-gradient-via-position: 50%;
--percentage-40: .4;
--default-transition-duration: .15s;
--animate-pulse: pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;
--toast-close-button-end: ;
--container-xs: 20rem;
--container-slg: 1024px;
--percentage-65: .65;
--beam-angle: 0deg;
--default-transition-timing-function: cubic-bezier(.4, 0, .2, 1);
--tw-animation-iteration-count: 1;
--tw-exit-opacity: 1;
--percentage-translate-full: 1;
--animation-fill-mode-none: none;
--animation-repeat-infinite: infinite;
--percentage-0: 0;
--tw-translate-z: 0;
--tw-gradient-via: rgba(0, 0, 0, 0);
--animate-collapsible-up: collapsible-up .2s/**/ease-out/**/0s/**/1/**/normal/**/none;
--breakpoint-lg: 64rem;
--container-3xl: 48rem;
--blur-xs: 4px;
--tw-translate-y: 0;
--ease-out: cubic-bezier(0, 0, .2, 1);
--percentage-35: .35;
--tw-content: "";
--tw-rotate-y: rotateY(0);
--percentage-50: .5;
--tw-translate-x: 0;
--tw-enter-rotate: 0;
--container-3xs: 16rem;
--animation-delay-100: .1s;
--percentage-25: .25;
--animate-bounce: bounce 1s infinite;
--percentage-75: .75;
--animation-fill-mode-both: both;
--animate-caret-blink: caret-blink 1.25s ease-out infinite;
--animation-delay-500: .5s;
--percentage-60: .6;
--container-s5xl: 2304px;
--animation-delay-150: .15s;
--_number-flow-dx: 0px;
--breakpoint-xl: 80rem;
--animation-repeat-1: 1;
--animate-ping: ping 1s cubic-bezier(0, 0, .2, 1) infinite;
--toast-close-button-transform: translate(-35%, -35%);
--animation-direction-alternate: alternate;
--blur-xl: 24px;
--percentage-15: .15;
--container-s3xl: 1792px;
--animation-direction-reverse: reverse;
--container-sxl: 1280px;
--animate-accordion-down: accordion-down .2s/**/ease-out/**/0s/**/1/**/normal/**/none;
--tw-scale-z: 1;
--breakpoint-4xl: 2048px;
--tw-scroll-snap-strictness: proximity;
--container-lg: 32rem;
--percentage-30: .3;
--animate-in: enter .15s/**/ease/**/0s/**/1/**/normal/**/none;
--ease-in-out: cubic-bezier(.4, 0, .2, 1);
--animate-accordion-up: accordion-up .2s/**/ease-out/**/0s/**/1/**/normal/**/none;
--container-5xl: 64rem;
--animation-fill-mode-forwards: forwards;
--container-s2xl: 1536px;
--perspective-distant: 1200px;
--animate-spin: spin 1s linear infinite;
--animate-out: exit .15s/**/ease/**/0s/**/1/**/normal/**/none;
--tw-divide-y-reverse: 0;
--tw-exit-scale: 1;
--container-2xl: 42rem;
--container-smd: 768px;
--tw-scale-x: 1;
--tw-enter-translate-y: 0;
--breakpoint-sm: 40rem;
--container-7xl: 80rem;
--animation-delay-0: 0s;
--blur-sm: 8px;
```

### Semantic

```css
success: [object Object];
warning: [object Object];
error: [object Object];
info: [object Object];
```

## Transitions & Animations

**Easing functions:** `[object Object]`, `[object Object]`, `[object Object]`, `[object Object]`

**Durations:** `0.15s`, `0.35s`, `0.1s`, `0.2s`, `0.3s`, `1s`, `0.5s`

### Common Transitions

```css
transition: all;
transition: color 0.15s cubic-bezier(0, 0, 0.2, 1), background-color 0.15s cubic-bezier(0, 0, 0.2, 1), border-color 0.15s cubic-bezier(0, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0, 0, 0.2, 1), fill 0.15s cubic-bezier(0, 0, 0.2, 1), stroke 0.15s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0, 0, 0.2, 1);
transition: 0.35s cubic-bezier(0, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0, 0, 0.2, 1), background-color 0.15s cubic-bezier(0, 0, 0.2, 1), border-color 0.15s cubic-bezier(0, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0, 0, 0.2, 1), fill 0.15s cubic-bezier(0, 0, 0.2, 1), stroke 0.15s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0, 0, 0.2, 1), opacity 0.15s cubic-bezier(0, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0, 0, 0.2, 1), transform 0.15s cubic-bezier(0, 0, 0.2, 1), translate 0.15s cubic-bezier(0, 0, 0.2, 1), scale 0.15s cubic-bezier(0, 0, 0.2, 1), rotate 0.15s cubic-bezier(0, 0, 0.2, 1), filter 0.15s cubic-bezier(0, 0, 0.2, 1), -webkit-backdrop-filter 0.15s cubic-bezier(0, 0, 0.2, 1), backdrop-filter 0.15s cubic-bezier(0, 0, 0.2, 1);
transition: color 0.15s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), outline-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), text-decoration-color 0.15s cubic-bezier(0.4, 0, 0.2, 1), fill 0.15s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-from 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-via 0.15s cubic-bezier(0.4, 0, 0.2, 1), --tw-gradient-to 0.15s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.15s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1), translate 0.15s cubic-bezier(0.4, 0, 0.2, 1), scale 0.15s cubic-bezier(0.4, 0, 0.2, 1), rotate 0.15s cubic-bezier(0.4, 0, 0.2, 1), filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), -webkit-backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1), backdrop-filter 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: colors 0.1s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.1s cubic-bezier(0.4, 0, 0.2, 1), saturate 0.1s cubic-bezier(0.4, 0, 0.2, 1);
transition: width 0.15s cubic-bezier(0, 0, 0.2, 1);
transition: left 0.15s cubic-bezier(0, 0, 0.2, 1), right 0.15s cubic-bezier(0, 0, 0.2, 1), width 0.15s cubic-bezier(0, 0, 0.2, 1);
transition: 0.15s cubic-bezier(0.4, 0, 0.2, 1);
transition: width 0.15s cubic-bezier(0.4, 0, 0.2, 1), height 0.15s cubic-bezier(0.4, 0, 0.2, 1), padding 0.15s cubic-bezier(0.4, 0, 0.2, 1), transform 0.15s cubic-bezier(0.4, 0, 0.2, 1);
```

### Keyframe Animations

**svelte-wmncy5-krea-firework**
```css
@keyframes svelte-wmncy5-krea-firework {
  0% { width: var(--particle-size); opacity: 0; transform: translate(-50%, 60vh); }
  10% { opacity: 1; }
  42% { width: var(--particle-size); opacity: 1; transform: translate(-50%, -50%); }
  100% { width: var(--firework-size); opacity: 0; transform: translate(-50%, -50%); }
}
```

**svelte-c4dyy0-trustpilot-rating-heartbeat**
```css
@keyframes svelte-c4dyy0-trustpilot-rating-heartbeat {
  0%, 100% { filter: drop-shadow(rgba(239, 68, 68, 0) 0px 0px); transform: scale(1); }
  16% { filter: drop-shadow(rgba(239, 68, 68, 0.55) 0px 0px 7px); transform: scale(1.34); }
  32% { transform: scale(0.88); }
  48% { filter: drop-shadow(rgba(239, 68, 68, 0.45) 0px 0px 5px); transform: scale(1.18); }
  74% { filter: drop-shadow(rgba(239, 68, 68, 0) 0px 0px); transform: scale(1); }
}
```

**svelte-xweaza-auth-shake**
```css
@keyframes svelte-xweaza-auth-shake {
  0%, 100% { transform: translate(0px); }
  20% { transform: translate(-6px); }
  40% { transform: translate(5px); }
  60% { transform: translate(-4px); }
  80% { transform: translate(2px); }
}
```

**svelte-xweaza-draw-check**
```css
@keyframes svelte-xweaza-draw-check {
  100% { stroke-dashoffset: 0; }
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

**swipe-out-down**
```css
@keyframes swipe-out-down {
  0% { transform: var(--y) translateY(var(--swipe-amount-y)); opacity: 1; }
  100% { transform: var(--y) translateY(calc(var(--swipe-amount-y) + 100%)); opacity: 0; }
}
```

**sonner-fade-in**
```css
@keyframes sonner-fade-in {
  0% { opacity: 0; transform: scale(0.8); }
  100% { opacity: 1; transform: scale(1); }
}
```

**sonner-fade-out**
```css
@keyframes sonner-fade-out {
  0% { opacity: 1; transform: scale(1); }
  100% { opacity: 0; transform: scale(0.8); }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (164 instances)

```css
.button {
  background-color: oklch(0.269 0 0);
  color: oklch(0.985 0 0);
  font-size: 14px;
  font-weight: 450;
  padding-top: 0px;
  padding-right: 40px;
  border-radius: 3.35544e+07px;
}
```

### Cards (37 instances)

```css
.card {
  background-color: oklab(0.282 -0.00327904 -0.0909409 / 0.8);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0.579 0.2497 257.07) 0px 0px 0px 2px, rgba(0, 0, 0, 0) 0px 0px 0px 0px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (3 instances)

```css
.input {
  background-color: oklab(0 0 0 / 0.25);
  color: rgb(255, 255, 255);
  border-color: rgb(64, 64, 64);
  border-radius: 0px;
  font-size: 16px;
  padding-top: 12px;
  padding-right: 12px;
}
```

### Links (208 instances)

```css
.link {
  color: rgb(255, 255, 255);
  font-size: 16px;
  font-weight: 400;
}
```

### Footer (1 instances)

```css
.foote {
  color: rgb(163, 163, 163);
  padding-top: 32px;
  padding-bottom: 32px;
  font-size: 16px;
}
```

### Modals (1 instances)

```css
.modal {
  background-color: oklab(0 0 0 / 0.9);
  border-radius: 0px;
  padding-top: 16px;
  padding-right: 16px;
}
```

### Dropdowns (34 instances)

```css
.dropdown {
  background-color: oklab(0.269 0 0 / 0.5);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 0px 0px 0px 0.5px inset, rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;
  border-color: oklch(1 0 0 / 0.1);
  padding-top: 0px;
}
```

### Badges (1 instances)

```css
.badge {
  color: oklch(0.985 0 0);
  font-size: 16px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 6px;
}
```

### Tooltips (1 instances)

```css
.tooltip {
  background-color: oklch(0.985 0 0);
  color: oklch(0.145 0 0);
  font-size: 12px;
  border-radius: 8px;
  padding-top: 6px;
  padding-right: 12px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 12 instances, 2 variants

**Variant 1** (1 instance)

```css
  background: oklab(0 0 0 / 0.2);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 14px;
  border: 0px solid oklch(1 0 0 / 0.1);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (11 instances)

```css
  background: oklch(1 0 0);
  color: oklch(0 0 0);
  padding: 0px 32px 0px 32px;
  border-radius: 3.35544e+07px;
  border: 0px solid oklch(1 0 0 / 0.1);
  font-size: 14px;
  font-weight: 450;
```

### Button — 22 instances, 3 variants

**Variant 1** (3 instances)

```css
  background: rgb(255, 255, 255);
  color: rgb(0, 0, 0);
  padding: 12px 16px 12px 16px;
  border-radius: 14px;
  border: 1px solid rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (9 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: oklch(0.708 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 8px;
  border: 0px solid oklch(1 0 0 / 0.1);
  font-size: 14px;
  font-weight: 450;
```

**Variant 3** (10 instances)

```css
  background: oklch(0.269 0 0);
  color: oklch(0.985 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid oklch(1 0 0 / 0.1);
  font-size: 14px;
  font-weight: 450;
```

### Input — 2 instances, 1 variant

**Variant 1** (2 instances)

```css
  background: oklab(0 0 0 / 0.25);
  color: rgb(255, 255, 255);
  padding: 12px 12px 12px 44px;
  border-radius: 14px;
  border: 1px solid rgb(64, 64, 64);
  font-size: 14px;
  font-weight: 450;
```

### Button — 108 instances, 2 variants

**Variant 1** (2 instances)

```css
  background: oklab(0.579 -0.0558729 -0.243369 / 0.15);
  color: oklch(0.579 0.2497 257.07);
  padding: 13px 0px 13px 0px;
  border-radius: 14px;
  border: 0px solid oklch(1 0 0 / 0.1);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (106 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 8px 16px 8px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid oklch(1 0 0 / 0.1);
  font-size: 16px;
  font-weight: 450;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: oklab(0.269 0 0 / 0.5);
  color: oklch(0.985 0 0);
  padding: 8px 10px 8px 10px;
  border-radius: 8px;
  border: 1px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 450;
```

### Button — 11 instances, 1 variant

**Variant 1** (11 instances)

```css
  background: oklch(0.269 0 0);
  color: oklch(0.985 0 0);
  padding: 8px 16px 8px 16px;
  border-radius: 8px;
  border: 0px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 450;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: oklch(0.985 0 0);
  color: oklch(0.145 0 0);
  padding: 8px 16px 8px 16px;
  border-radius: 8px;
  border: 0px solid rgba(0, 0, 0, 0);
  font-size: 14px;
  font-weight: 450;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: oklch(1 0 0);
  color: oklch(0 0 0);
  padding: 0px 0px 0px 0px;
  border-radius: 3.35544e+07px;
  border: 0px solid oklch(1 0 0 / 0.1);
  font-size: 14px;
  font-weight: 450;
```

### Link — 36 instances, 1 variant

**Variant 1** (36 instances)

```css
  background: rgb(85, 113, 140);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px solid oklch(1 0 0 / 0.1);
  font-size: 16px;
  font-weight: 400;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 8px 8px 8px 8px;
  border-radius: 24px;
  border: 0px solid oklch(1 0 0 / 0.1);
  font-size: 16px;
  font-weight: 400;
```

## Layout System

**3 grid containers** and **980 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 896px | 0px |
| 384px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 4-column | 1x |
| 2-column | 1x |
| 1-column | 1x |

### Grid Templates

```css
grid-template-columns: 928px;
gap: 24px 32px;
grid-template-columns: 448px 448px;
gap: 32px;
grid-template-columns: 208px 208px 208px 208px;
gap: 32px;
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| row/nowrap | 823x |
| column/nowrap | 155x |
| row/wrap | 2x |

**Gap values:** `12px`, `16px`, `1px`, `24px`, `24px 32px`, `24px normal`, `28px`, `2px`, `32px`, `48px`, `4px`, `56px`, `8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | Yes | 4 | Yes | 812px |
| tablet (768px) | 16px | Yes | 4 | Yes | 1024px |
| desktop (1280px) | 16px | Yes | 16 | Yes | 800px |
| wide (1920px) | 16px | Yes | 16 | Yes | 1080px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- H1 size: `36px` → `60px`
- Page height: `812px` → `1024px`

**768px → 1280px** (tablet → desktop):
- Max grid columns: `4` → `16`
- Page height: `1024px` → `800px`

**1280px → 1920px** (desktop → wide):
- Page height: `800px` → `1080px`

## Interaction States

### Link Hover

```css
background-color: rgba(0, 0, 0, 0) → oklab(0.999994 0.0000455678 0.0000200868 / 0.0955352);
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 157 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#000000` | `#ffffff` | 21:1 | AAA |
| `#000000` | `#fff6d5` | 19.4:1 | AAA |
| `#000000` | `#ffffdf` | 20.62:1 | AAA |
| `#000001` | `#a1ffff` | 18.26:1 | AAA |
| `#000000` | `#fffbff` | 20.49:1 | AAA |
| `#000000` | `#ffe0cd` | 16.8:1 | AAA |
| `#000000` | `#ceffff` | 19.37:1 | AAA |
| `#000000` | `#b0ffff` | 18.59:1 | AAA |
| `#000100` | `#fff41d` | 18.13:1 | AAA |
| `#000000` | `#d1fff4` | 19.32:1 | AAA |

## Design System Score

**Overall: 83/100 (Grade: B)**

| Category | Score |
|----------|-------|
| Color Discipline | 50/100 |
| Typography Consistency | 90/100 |
| Spacing System | 85/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Consistent typography system, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 686 !important rules — prefer specificity over overrides
- 8647 duplicate CSS declarations

## Gradients

**82 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | — | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |
| linear | to top | 3 | bold |

```css
background: linear-gradient(rgba(0, 0, 0, 0) 0%, oklab(0.173041 0.00000789016 0.00000345707 / 0.8) 50%, rgb(16, 16, 16) 100%);
background: linear-gradient(to top, oklch(0 0.03 55) 0%, oklch(0 0.03 55) 40%, rgba(0, 0, 0, 0) 100%);
background: linear-gradient(to top, oklch(0 0 89.88) 0%, oklch(0 0 89.88) 40%, rgba(0, 0, 0, 0) 100%);
background: linear-gradient(to top, oklch(0.0748 0.021 106.78) 0%, oklch(0.0748 0.021 106.78) 40%, rgba(0, 0, 0, 0) 100%);
background: linear-gradient(to top, oklch(0 0.0916 249.76) 0%, oklch(0 0.0916 249.76) 40%, rgba(0, 0, 0, 0) 100%);
```

## Z-Index Map

**8 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| dropdown | 102,102 | div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.a.u.t.o. .f.i.x.e.d. .i.n.s.e.t.-.0. .z.-.1.0.2. .f.l.e.x. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .b.g.-.b.l.a.c.k./.9.0. .p.-.4 |
| sticky | 10,50 | button.a.b.s.o.l.u.t.e. .t.o.p.-.2. .r.i.g.h.t.-.2. .z.-.1.0. .h.i.d.d.e.n. .h.-.8. .w.-.8. .i.t.e.m.s.-.c.e.n.t.e.r. .j.u.s.t.i.f.y.-.c.e.n.t.e.r. .r.o.u.n.d.e.d.-.x.l. .b.g.-.b.l.a.c.k./.2.0. .t.e.x.t.-.w.h.i.t.e. .t.r.a.n.s.i.t.i.o.n.-.c.o.l.o.r.s. .d.u.r.a.t.i.o.n.-.1.5.0. .e.a.s.e.-.o.u.t. .h.o.v.e.r.:.b.g.-.b.l.a.c.k./.3.0. .m.d.:.f.l.e.x, div.f.i.x.e.d. .i.n.s.e.t.-.y.-.0. .z.-.1.0. .h.i.d.d.e.n. .h.-.s.v.h. .w.-.(.-.-.s.i.d.e.b.a.r.-.w.i.d.t.h.). .t.r.a.n.s.i.t.i.o.n.-.[.l.e.f.t.,.r.i.g.h.t.,.w.i.d.t.h.]. .d.u.r.a.t.i.o.n.-.1.5.0. .e.a.s.e.-.o.u.t. .g.r.o.u.p.-.d.a.t.a.-.[.s.k.i.p.-.t.r.a.n.s.i.t.i.o.n.]./.s.i.d.e.b.a.r.-.w.r.a.p.p.e.r.:.t.r.a.n.s.i.t.i.o.n.-.n.o.n.e. .m.d.:.f.l.e.x. .s.t.a.r.t.-.0. .g.r.o.u.p.-.d.a.t.a.-.[.c.o.l.l.a.p.s.i.b.l.e.=.o.f.f.c.a.n.v.a.s.].:.s.t.a.r.t.-.[.c.a.l.c.(.v.a.r.(.-.-.s.i.d.e.b.a.r.-.w.i.d.t.h.).*.-.1.).]. .g.r.o.u.p.-.d.a.t.a.-.[.c.o.l.l.a.p.s.i.b.l.e.=.i.c.o.n.].:.w.-.(.-.-.s.i.d.e.b.a.r.-.w.i.d.t.h.-.i.c.o.n.). .g.r.o.u.p.-.d.a.t.a.-.[.s.i.d.e.=.l.e.f.t.].:.b.o.r.d.e.r.-.e. .g.r.o.u.p.-.d.a.t.a.-.[.s.i.d.e.=.r.i.g.h.t.].:.b.o.r.d.e.r.-.s. .b.o.r.d.e.r.-.r.-.[.0...5.p.x.].!, div.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.x.-.0. .b.o.t.t.o.m.-.0. .z.-.1.0. .v.i.a.-.p.r.i.m.a.r.y.-.0./.7.0. .t.o.-.p.r.i.m.a.r.y.-.0. .d.a.r.k.:.v.i.a.-.p.r.i.m.a.r.y.-.9.5.0./.8.0. .d.a.r.k.:.t.o.-.p.r.i.m.a.r.y.-.9.5.0. .h.-.7.2. .b.g.-.g.r.a.d.i.e.n.t.-.t.o.-.b. .f.r.o.m.-.t.r.a.n.s.p.a.r.e.n.t |
| base | 0,2 | img.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.0. .h.i.d.d.e.n. .h.-.f.u.l.l. .w.-.f.u.l.l. .s.c.a.l.e.-.1.3.0. .r.o.u.n.d.e.d.-.2.x.l. .o.b.j.e.c.t.-.c.o.v.e.r. .b.l.u.r.-.2.x.l. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.1.0.0.0. .e.a.s.e.-.o.u.t. .d.a.r.k.:.b.l.o.c.k, img.h.e.r.o.-.b.a.c.k.g.r.o.u.n.d. .p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.1. .h.-.f.u.l.l. .w.-.f.u.l.l. .o.b.j.e.c.t.-.c.o.v.e.r. .o.b.j.e.c.t.-.c.e.n.t.e.r, img.p.o.i.n.t.e.r.-.e.v.e.n.t.s.-.n.o.n.e. .a.b.s.o.l.u.t.e. .i.n.s.e.t.-.0. .z.-.[.1.]. .h.-.f.u.l.l. .w.-.f.u.l.l. .r.o.u.n.d.e.d.-.2.x.l. .o.b.j.e.c.t.-.c.o.v.e.r. .t.r.a.n.s.i.t.i.o.n.-.o.p.a.c.i.t.y. .d.u.r.a.t.i.o.n.-.1.0.0.0. .e.a.s.e.-.o.u.t |

## SVG Icons

**91 unique SVG icons** detected. Dominant style: **duo-tone**.

| Size Class | Count |
|------------|-------|
| xs | 6 |
| sm | 78 |
| md | 7 |

**Icon colors:** `currentColor`, `#4285F4`, `#34A853`, `#FBBC04`, `#EA4335`, `white`, `oklch(1 0.03 55)`, `oklch(1 0 89.88)`, `oklch(1 0.021 106.78)`, `oklch(1 0.0916 249.76)`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Suisse Intl | self-hosted | 100, 200, 300, 400, 450, 500, 600, 700, 800, 900 | normal, italic |
| Suisse Intl Mono | self-hosted | 200, 400, 700 | normal |

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| gallery | 75 | objectFit: cover, borderRadius: 0px, shape: square |
| thumbnail | 26 | objectFit: fill, borderRadius: 0px, shape: square |
| general | 23 | objectFit: cover, borderRadius: 0px, shape: square |
| hero | 8 | objectFit: cover, borderRadius: 16px, shape: rounded |

**Aspect ratios:** 1:1 (98x), 3:2 (18x), 21:9 (8x), 16:9 (4x), 4:3 (3x), 4.88:1 (1x)

## Motion Language

**Feel:** responsive · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |
| `lg` | `500ms` | 500 |
| `xl` | `1s` | 1000 |

### Easing Families

- **ease-out** (307 uses) — `cubic-bezier(0, 0, 0.2, 1)`
- **custom** (255 uses) — `cubic-bezier(0.4, 0, 0.2, 1)`
- **linear** (3 uses) — `linear`
- **ease-in-out** (1 uses) — `ease`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `enter` | slide | opacity, transform, filter | 1 |

## Component Anatomy

### button — 160 instances

**Slots:** label, icon
**Variants:** primary · destructive · outline
**Sizes:** xl · sm · xs

| variant | count | sample label |
|---|---|---|
| destructive | 129 | Toggle Sidebar |
| outline | 22 | Krea |
| default | 5 | Introducing Krea 2 Krea 2 is our first f |
| primary | 4 | Continue with Google |

### link — 36 instances

**Variants:** outline

### input — 2 instances

**Variants:** primary
**Sizes:** xl

## Brand Voice

**Tone:** neutral · **Pronoun:** third-person · **Headings:** Sentence case (tight)

### Top CTA Verbs

- **generate** (85)
- **try** (24)
- **more** (7)
- **read** (4)
- **previous** (4)
- **next** (4)
- **continue** (3)
- **search** (3)

### Button Copy Patterns

- "generate video" (48×)
- "generate image" (37×)
- "try it" (19×)
- "more" (7×)
- "read more" (4×)
- "previous slide" (4×)
- "next slide" (4×)
- "moodboards" (2×)
- "try krea 2" (2×)
- "search models" (2×)

### Sample Headings

> Start by generating with Krea 2
> Start by generating with Krea 2
> Start by generating with Krea 2
> Start by generating with Krea 2
> Start by generating with Krea 2
> Start by generating with Krea 2
> Krea
> Resources
> Solutions
> About

## Page Intent

**Type:** `landing` (confidence 0.29)
**Description:** Krea is the world's most powerful creative AI suite. Generate, edit, and enhance images and videos using powerful AI for free.

Alternates: legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): pricing → pricing → nav → pricing → pricing → hero → hero → content → hero → hero → hero → hero → hero → footer → pricing → content → content → content → testimonials → pricing → content → content

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | pricing | Start by generating with Krea 2 | 0.4 |
| 1 | pricing | Start by generating with Krea 2 | 0.4 |
| 2 | nav | — | 0.4 |
| 3 | pricing | Start by generating with Krea 2 | 0.4 |
| 4 | pricing | Start by generating with Krea 2 | 0.4 |
| 5 | hero | Start by generating with Krea 2 | 0.85 |
| 6 | hero | Start by generating with Krea 2 | 0.85 |
| 7 | content | — | 0.3 |
| 8 | hero | — | 0.4 |
| 9 | hero | — | 0.4 |
| 10 | hero | — | 0.4 |
| 11 | hero | — | 0.4 |
| 12 | hero | — | 0.4 |
| 13 | footer | Krea | 0.95 |
| 14 | pricing | Krea | 0.4 |
| 15 | pricing | Resources | 0.4 |
| 16 | content | Solutions | 0.3 |
| 17 | testimonials | About | 0.4 |
| 18 | content | All Tools | 0.3 |
| 19 | content | Models | 0.3 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.435 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 32px |
| backdrop-filter in use | no |
| Gradients | 82 |

## Imagery Style

**Label:** `photography` (confidence 0.068)
**Counts:** total 132, svg 9, icon 19, screenshot-like 0, photo-like 18
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Library

**Detected:** `shadcn/ui` (confidence 0.65)

Evidence:
- shadcn css tokens

Also considered: tailwindcss (0.3)

## Component Screenshots

13 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default--md | 0 | 116 × 47 | `screenshots/button-default-md-0.png` |
| button--destructive--sm | 0 | 130 × 36 | `screenshots/button-destructive-sm-0.png` |
| button--destructive--sm | 1 | 70 × 36 | `screenshots/button-destructive-sm-1.png` |
| button--primary | 0 | 48 × 48 | `screenshots/button-primary-0.png` |
| button--primary | 1 | 48 × 48 | `screenshots/button-primary-1.png` |
| button--primary | 2 | 110 × 40 | `screenshots/button-primary-2.png` |
| button--primary--xs | 0 | 51 × 28 | `screenshots/button-primary-xs-0.png` |
| button--primary--xs | 1 | 62 × 28 | `screenshots/button-primary-xs-1.png` |
| button--primary--xs | 2 | 32 × 28 | `screenshots/button-primary-xs-2.png` |
| button--default--xl | 0 | 114 × 52 | `screenshots/button-default-xl-0.png` |
| button--primary--md | 0 | 48 × 48 | `screenshots/button-primary-md-0.png` |
| button--primary--md | 1 | 48 × 48 | `screenshots/button-primary-md-1.png` |
| button--primary--md | 2 | 48 × 48 | `screenshots/button-primary-md-2.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Suisse Intl` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

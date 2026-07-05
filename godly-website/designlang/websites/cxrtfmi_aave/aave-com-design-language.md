# Design Language: Aave

> Extracted from `https://aave.com/` on July 4, 2026
> 978 elements analyzed

This document describes the complete design language of the website. It is structured for AI/LLM consumption — use it to faithfully recreate the visual design in any framework.

## Color Palette

### Primary Colors

| Role | Hex | RGB | HSL | Usage Count |
|------|-----|-----|-----|-------------|
| Primary | `#0000ee` | rgb(0, 0, 238) | hsl(240, 100%, 47%) | 476 |
| Secondary | `#978eff` | rgb(151, 142, 255) | hsl(245, 100%, 78%) | 3 |

### Neutral Colors

| Hex | HSL | Usage Count |
|-----|-----|-------------|
| `#ffffff` | hsl(0, 0%, 100%) | 87 |
| `#636161` | hsl(0, 1%, 38%) | 82 |
| `#f6f7f4` | hsl(80, 16%, 96%) | 82 |
| `#211d1d` | hsl(0, 6%, 12%) | 53 |
| `#000000` | hsl(0, 0%, 0%) | 44 |
| `#0f0f10` | hsl(240, 3%, 6%) | 7 |
| `#808080` | hsl(0, 0%, 50%) | 4 |

### Background Colors

Used on large-area elements: `#262228`, `#ffffff`, `#f6f7f4`, `#f7f7f6`

### Text Colors

Text color palette: `#221d1d`, `#686666`, `#0000ee`, `#211d1d`, `#636161`, `#ffffff`, `#000000`, `#0f0f10`, `#f6f7f4`, `#808080`

### Gradients

```css
background-image: linear-gradient(90deg, color(display-p3 0.1 0.53 0.97), color(display-p3 0.6 0.59 1));
```

### Full Color Inventory

| Hex | Contexts | Count |
|-----|----------|-------|
| `#0000ee` | text, border | 476 |
| `#ffffff` | background, text, border | 87 |
| `#636161` | text, border | 82 |
| `#f6f7f4` | background, text, border | 82 |
| `#211d1d` | text, border, background | 53 |
| `#000000` | text, background, border | 44 |
| `#0f0f10` | text, border, background | 7 |
| `#808080` | text, border | 4 |
| `#978eff` | background | 3 |

## Typography

### Font Families

- **Aave Repro** — used for all (878 elements)
- **Times New Roman** — used for body (84 elements)
- **Inter** — used for body (16 elements)

### Type Scale

| Size (px) | Size (rem) | Weight | Line Height | Letter Spacing | Used On |
|-----------|------------|--------|-------------|----------------|---------|
| 72px | 4.5rem | 500 | 79.2px | -3.6px | h1, span |
| 40px | 2.5rem | 500 | 48px | -1.2px | h2, span |
| 32px | 2rem | 500 | 35.2px | -1px | p |
| 24px | 1.5rem | 500 | 32.4px | -0.72px | h3, h2 |
| 20px | 1.25rem | 500 | 27px | -0.5px | div, img, p, span |
| 18px | 1.125rem | 500 | 24.48px | -0.18px | h2, span, h3 |
| 17px | 1.0625rem | 500 | 17px | -0.17px | button, div, svg, path |
| 16px | 1rem | 400 | normal | normal | html, head, meta, title |
| 15px | 0.9375rem | 400 | 21px | normal | p |
| 14px | 0.875rem | 400 | 21px | -0.09px | p, a, button, span |
| 13.3333px | 0.8333rem | 400 | normal | normal | button, svg, path |
| 13px | 0.8125rem | 400 | 17.68px | -0.13px | p |
| 10px | 0.625rem | 700 | 8px | normal | span |

### Heading Scale

```css
h1 { font-size: 72px; font-weight: 500; line-height: 79.2px; }
h2 { font-size: 40px; font-weight: 500; line-height: 48px; }
h3 { font-size: 24px; font-weight: 500; line-height: 32.4px; }
h2 { font-size: 18px; font-weight: 500; line-height: 24.48px; }
h2 { font-size: 16px; font-weight: 400; line-height: normal; }
```

### Body Text

```css
body { font-size: 14px; font-weight: 400; line-height: 21px; }
```

### Font Weights in Use

`400` (810x), `500` (114x), `450` (48x), `700` (6x)

## Spacing

**Base unit:** 2px

| Token | Value | Rem |
|-------|-------|-----|
| spacing-0 | 0px | 0rem |
| spacing-32 | 32px | 2rem |
| spacing-48 | 48px | 3rem |
| spacing-56 | 56px | 3.5rem |
| spacing-64 | 64px | 4rem |
| spacing-72 | 72px | 4.5rem |
| spacing-80 | 80px | 5rem |
| spacing-99 | 99px | 6.1875rem |
| spacing-116 | 116px | 7.25rem |
| spacing-150 | 150px | 9.375rem |
| spacing-158 | 158px | 9.875rem |
| spacing-203 | 203px | 12.6875rem |
| spacing-258 | 258px | 16.125rem |
| spacing-292 | 292px | 18.25rem |
| spacing-302 | 302px | 18.875rem |
| spacing-318 | 318px | 19.875rem |

## Border Radii

| Label | Value | Count |
|-------|-------|-------|
| md | 6px | 3 |
| md | 10px | 8 |
| lg | 16px | 4 |
| xl | 20px | 14 |
| xl | 24px | 9 |
| full | 50px | 18 |
| full | 1584px | 11 |

## Box Shadows

**sm** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.06) 0px 0px 0px 1.5px;
```

**xs** — blur: 0px
```css
box-shadow: rgba(0, 0, 0, 0.06) 0px 1px 0px 0px;
```

**lg** — blur: 20px
```css
box-shadow: rgba(0, 0, 0, 0.05) 0px 6px 20px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px;
```

**lg** — blur: 20px
```css
box-shadow: rgba(33, 29, 29, 0.05) 0px 8px 20px 0px, rgba(0, 0, 0, 0.08) 0px 0px 6px 0px;
```

## CSS Custom Properties

### Colors

```css
--bg-1: #ffffff;
--bg-2: #ffffff;
--bg-3: #fafaf9;
--bg-4: #f7f6f6;
--border-1: #f1f1f0;
--border-2: #e1e1e0;
--primary: var(--purple-1);
--primary-text: #fff;
```

### Typography

```css
--font-sans: "Aave Repro", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: "Aave Repro Mono", monospace;
--font-regola: "FT Regola Neue", var(--font-app);
--font-app: "Inter", sans-serif;
```

### Other

```css
--fg-1: #211d1d;
--fg-2: #636161;
--fg-3: #8f8e8e;
--fg-4: #bcbbbb;
--fr-1: #f24900;
--purple-1: #978eff;
--purple-2: #bcbbff;
--purple-3: #e5e5ff;
--purple-4: #faf9ff;
--yellow-1: #ffc42c;
--yellow-2: #ffd631;
--yellow-3: #fff7ae;
--blue-1: #1c4886;
--blue-2: #5d7eaa;
--blue-3: #e0eaf2;
--blue-4: #f6fcfe;
--gho-1: #28d358;
--focus: #9898ff;
--wallet: #018dff;
--account: #00c978;
--control-hover: color-mix(in srgb,var(--fg-1) 4.5%,transparent);
--menu-icon-surface: var(--bg-2);
--duration-snappy: 750ms;
--ease-snappy: cubic-bezier(0.175,0.885,0.32,1.1);
--duration-swift: 1800ms;
--ease-swift: cubic-bezier(0.19,1,0.22,1);
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--scrollbar-width: 6px;
--inset-highlight: rgb(255 255 255/0.15);
--_number-flow-d-opacity: 0;
--_number-flow-d: 0;
--_number-flow-dx: 0px;
--_number-flow-d-width: 0;
```

### Dependencies

```css
--font-regola: --font-app;
--primary: --purple-1;
--control-hover: --fg-1;
--menu-icon-surface: --bg-2;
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
| sm | 480px | max-width |
| sm | 600px | max-width |
| sm | 700px | max-width |
| md | 768px | max-width |
| md | 828px | max-width |
| 900px | 900px | max-width |
| 901px | 901px | min-width |

## Transitions & Animations

**Easing functions:** `[object Object]`

**Durations:** `0.4s`, `0.15s`, `0.3s`, `0.2s`, `0s`, `0.1s`

### Common Transitions

```css
transition: background-color 0.4s, color 0.4s;
transition: all;
transition: background-color 0.4s;
transition: color 0.15s, text-decoration-color 0.15s, -webkit-text-decoration-color 0.15s;
transition: opacity 0.15s, background-color 0.15s;
transition: color 0.4s;
transition: background-color 0.15s, color 0.4s;
transition: bottom 0.3s;
transition: top 0.3s;
transition: fill 0.15s;
```

### Keyframe Animations

**scrim-enter**
```css
@keyframes scrim-enter {
  0% { opacity: 0; }
  100% { opacity: 1; }
}
```

**root-enter**
```css
@keyframes root-enter {
  0% { opacity: 0; transform: scale(0.9) translateY(20px); }
  100% { opacity: 1; transform: scale(1) translateY(0px); }
}
```

**styles_dot__GZCsP**
```css
@keyframes styles_dot__GZCsP {
  100% { transform: scale(2); opacity: 0; }
}
```

**styles_loading__kLz3f**
```css
@keyframes styles_loading__kLz3f {
  0% { transform: rotate(-45deg) translateX(100%); }
  100% { transform: rotate(-45deg) translateX(-100%); }
}
```

**styles_spin__rFxEC**
```css
@keyframes styles_spin__rFxEC {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(1turn); }
}
```

**styles_fade-up-centre__4IXqL**
```css
@keyframes styles_fade-up-centre__4IXqL {
  0% { opacity: 0; transform: translateY(10%) scale(0.975); }
  100% { opacity: 1; transform: translateY(0px) scale(1); }
}
```

**styles_fade-up-side__S0R5d**
```css
@keyframes styles_fade-up-side__S0R5d {
  0% { opacity: 0; transform: translate(-50%, 15%) scale(0.975); }
  100% { opacity: 1; transform: translate(-50%) scale(1); }
}
```

**styles_loading___r_tU**
```css
@keyframes styles_loading___r_tU {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
```

## Component Patterns

Detected UI component patterns and their most common styles:

### Buttons (18 instances)

```css
.button {
  background-color: rgba(0, 0, 0, 0.15);
  color: rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
  padding-top: 0px;
  padding-right: 0px;
  border-radius: 50px;
}
```

### Cards (98 instances)

```css
.card {
  background-color: rgb(246, 247, 244);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.05) 0px 6px 20px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px;
  padding-top: 0px;
  padding-right: 0px;
}
```

### Inputs (1 instances)

```css
.input {
  background-color: rgb(255, 255, 255);
  color: color(display-p3 0.129412 0.113725 0.113725);
  border-color: color(display-p3 0.129412 0.113725 0.113725);
  border-radius: 20px 6px 6px 20px;
  font-size: 16px;
  padding-top: 10px;
  padding-right: 16px;
}
```

### Links (80 instances)

```css
.link {
  color: rgb(0, 0, 238);
  font-size: 16px;
  font-weight: 400;
}
```

### Navigation (75 instances)

```css
.navigatio {
  background-color: color(display-p3 1 1 1);
  color: color(display-p3 0.129412 0.113725 0.113725);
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
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 16px;
}
```

### Modals (1 instances)

```css
.modal {
  border-radius: 0px;
  padding-top: 16px;
  padding-right: 16px;
}
```

### Dropdowns (165 instances)

```css
.dropdown {
  background-color: rgb(255, 255, 255);
  border-radius: 0px;
  box-shadow: rgba(0, 0, 0, 0.05) 0px 6px 20px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px;
  border-color: rgb(0, 0, 238);
  padding-top: 0px;
}
```

### Badges (8 instances)

```css
.badge {
  background-color: color(srgb 0.129412 0.113725 0.113725 / 0.05);
  color: color(display-p3 0.592157 0.556863 1);
  font-size: 10px;
  font-weight: 700;
  padding-top: 3px;
  padding-right: 6px;
  border-radius: 50px;
}
```

## Component Clusters

Reusable component instances grouped by DOM structure and style similarity:

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Button — 6 instances, 3 variants

**Variant 1** (4 instances)

```css
  background: color(display-p3 0.129412 0.113725 0.113725);
  color: color(display-p3 1 1 1);
  padding: 0px 16px 0px 16px;
  border-radius: 50px;
  border: 0px none color(display-p3 1 1 1);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(34, 29, 29);
  padding: 0px 16px 0px 16px;
  border-radius: 50px;
  border: 0px none rgb(34, 29, 29);
  font-size: 14px;
  font-weight: 500;
```

**Variant 3** (1 instance)

```css
  background: color(display-p3 0.1255 0.1137 0.1137);
  color: rgb(255, 255, 255);
  padding: 9px 16px 9px 16px;
  border-radius: 50px;
  border: 0px none rgb(255, 255, 255);
  font-size: 14px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.388235 0.380392 0.380392);
  padding: 9px 16px 9px 16px;
  border-radius: 50px;
  border: 0px none color(display-p3 0.388235 0.380392 0.380392);
  font-size: 14px;
  font-weight: 450;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 16px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: color(display-p3 0.592157 0.556863 1);
  color: rgb(255, 255, 255);
  padding: 14px 24px 14px 24px;
  border-radius: 1584px;
  border: 0px none rgb(255, 255, 255);
  font-size: 17px;
  font-weight: 500;
```

### Button — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 16px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(255, 255, 255, 0.03);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 32px 24px 32px 24px;
  border-radius: 24px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Card — 12 instances, 2 variants

**Variant 1** (9 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.592157 0.556863 1);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.592157 0.556863 1);
  font-size: 14px;
  font-weight: 500;
```

**Variant 2** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 500;
```

### Card — 3 instances, 1 variant

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(255, 255, 255);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(255, 255, 255);
  font-size: 18px;
  font-weight: 500;
```

### Card — 21 instances, 3 variants

**Variant 1** (3 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(255, 255, 255, 0.7);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgba(255, 255, 255, 0.7);
  font-size: 16px;
  font-weight: 400;
```

**Variant 2** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(34, 29, 29);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(34, 29, 29);
  font-size: 32px;
  font-weight: 500;
```

**Variant 3** (12 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.560784 0.556863 0.556863);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.560784 0.556863 0.556863);
  font-size: 15px;
  font-weight: 400;
```

### Link — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(255, 255, 255, 0.65);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 24px 24px 24px 24px;
  border-radius: 20px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 0px 0px 0px 0px;
  border-radius: 20px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgba(0, 0, 0, 0);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgba(0, 0, 0, 0);
  font-size: 16px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(99, 97, 97);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(99, 97, 97);
  font-size: 16px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Card — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 80px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgb(246, 247, 244);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 32px 24px 32px 24px;
  border-radius: 24px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(246, 247, 244);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none rgb(246, 247, 244);
  font-size: 16px;
  font-weight: 400;
```

### Card — 6 instances, 1 variant

**Variant 1** (6 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 24px;
  font-weight: 500;
```

### Button — 4 instances, 1 variant

**Variant 1** (4 instances)

```css
  background: rgba(0, 0, 0, 0);
  color: rgb(0, 0, 0);
  padding: 20px 0px 12px 0px;
  border-radius: 0px;
  border: 0px none rgb(0, 0, 0);
  font-size: 13.3333px;
  font-weight: 400;
```

### Input — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgb(255, 255, 255);
  color: color(display-p3 0.129412 0.113725 0.113725);
  padding: 10px 16px 10px 16px;
  border-radius: 20px;
  border: 0px none color(display-p3 0.129412 0.113725 0.113725);
  font-size: 16px;
  font-weight: 400;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: color(display-p3 0.129412 0.113725 0.113725);
  color: color(display-p3 1 1 1);
  padding: 0px 16px 0px 16px;
  border-radius: 6px;
  border: 0px none color(display-p3 1 1 1);
  font-size: 16px;
  font-weight: 500;
```

### Button — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 1 1 1);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 1 1 1);
  font-size: 16px;
  font-weight: 500;
```

### Other — 1 instance, 1 variant

**Variant 1** (1 instance)

```css
  background: rgba(0, 0, 0, 0);
  color: color(display-p3 1 1 1);
  padding: 0px 0px 0px 0px;
  border-radius: 0px;
  border: 0px none color(display-p3 1 1 1);
  font-size: 16px;
  font-weight: 500;
```

## Layout System

**4 grid containers** and **176 flex containers** detected.

### Container Widths

| Max Width | Padding |
|-----------|---------|
| 986px | 0px |
| 100% | 0px |

### Grid Column Patterns

| Columns | Usage Count |
|---------|-------------|
| 2-column | 2x |
| 3-column | 2x |

### Grid Templates

```css
grid-template-columns: 485px 485px;
gap: 16px;
grid-template-columns: 312.656px 312.672px 312.656px;
gap: 24px;
grid-template-columns: 312.656px 312.672px 312.656px;
gap: 24px;
grid-template-columns: repeat(4, 100%);
```

### Flex Patterns

| Direction/Wrap | Count |
|----------------|-------|
| column/nowrap | 49x |
| row/nowrap | 126x |
| row/wrap | 1x |

**Gap values:** `10px`, `12px`, `16px`, `16px normal`, `20px`, `24px`, `24px normal`, `32px`, `48px`, `48px 16px`, `4px`, `64px`, `6px`, `72px`, `8px`, `normal 12px`, `normal 16px`, `normal 24px`, `normal 48px`, `normal 8px`

## Responsive Design

### Viewport Snapshots

| Viewport | Body Font | Nav Visible | Max Columns | Hamburger | Page Height |
|----------|-----------|-------------|-------------|-----------|-------------|
| mobile (375px) | 16px | No | 4 | Yes | 9055px |
| tablet (768px) | 16px | No | 4 | Yes | 7583px |
| desktop (1280px) | 16px | Yes | 3 | No | 7268px |
| wide (1920px) | 16px | Yes | 3 | No | 7268px |

### Breakpoint Changes

**375px → 768px** (mobile → tablet):
- Page height: `9055px` → `7583px`

**768px → 1280px** (tablet → desktop):
- H1 size: `48px` → `72px`
- Nav visibility: `hidden` → `visible`
- Hamburger menu: `shown` → `hidden`
- Max grid columns: `4` → `3`
- Page height: `7583px` → `7268px`

## Interaction States

### Button States

**"Accept All"**
```css
/* Hover */
opacity: 1 → 0.815086;
```
```css
/* Focus */
opacity: 1 → 0.8;
outline: color(display-p3 1 1 1) none 0px → color(display-p3 0.596078 0.596078 1) solid 2px;
```

**"Deny All"**
```css
/* Hover */
background-color: rgba(0, 0, 0, 0) → rgba(0, 0, 0, 0.016);
```
```css
/* Focus */
background-color: rgba(0, 0, 0, 0) → rgba(0, 0, 0, 0.02);
outline: rgb(34, 29, 29) none 0px → color(display-p3 0.596078 0.596078 1) solid 2px;
```

**"Products"**
```css
/* Hover */
color: color(display-p3 0.388235 0.380392 0.380392) → oklab(0.413357 0.00447062 0.00129946);
background-color: rgba(0, 0, 0, 0) → oklab(0.235794 0.0074928 0.00220518 / 0.0383403);
border-color: color(display-p3 0.388235 0.380392 0.380392) → oklab(0.413357 0.00447062 0.00129946);
outline: color(display-p3 0.388235 0.380392 0.380392) none 0px → oklab(0.413357 0.00447062 0.00129946) none 0px;
```
```css
/* Focus */
color: color(display-p3 0.388235 0.380392 0.380392) → oklab(0.261331 0.00705816 0.00207492);
background-color: rgba(0, 0, 0, 0) → color(srgb 0.132672 0.113029 0.113408 / 0.045);
border-color: color(display-p3 0.388235 0.380392 0.380392) → oklab(0.261331 0.00705816 0.00207492);
outline: color(display-p3 0.388235 0.380392 0.380392) none 0px → color(display-p3 0.596078 0.596078 1) solid 2px;
```

### Link Hover

```css
color: rgb(104, 102, 102) → rgb(44, 40, 40);
border-color: rgb(104, 102, 102) → rgb(44, 40, 40);
outline: rgb(104, 102, 102) none 0px → rgb(44, 40, 40) none 0px;
```

## Accessibility (WCAG 2.1)

**Overall Score: 100%** — 2 passing, 0 failing color pairs

### Passing Color Pairs

| Foreground | Background | Ratio | Level |
|------------|------------|-------|-------|
| `#0f0f10` | `#ffffff` | 19.16:1 | AAA |
| `#ffffff` | `#0f0f10` | 19.16:1 | AAA |

## Design System Score

**Overall: 90/100 (Grade: A)**

| Category | Score |
|----------|-------|
| Color Discipline | 100/100 |
| Typography Consistency | 80/100 |
| Spacing System | 100/100 |
| Shadow Consistency | 100/100 |
| Border Radius Consistency | 90/100 |
| Accessibility | 100/100 |
| CSS Tokenization | 100/100 |

**Strengths:** Tight, disciplined color palette, Well-defined spacing scale, Clean elevation system, Consistent border radii, Strong accessibility compliance, Good CSS variable tokenization

**Issues:**
- 327 !important rules — prefer specificity over overrides
- 82% of CSS is unused — consider purging
- 1742 duplicate CSS declarations

## Gradients

**1 unique gradients** detected.

| Type | Direction | Stops | Classification |
|------|-----------|-------|----------------|
| linear | 90deg | 2 | brand |

```css
background: linear-gradient(90deg, color(display-p3 0.1 0.53 0.97), color(display-p3 0.6 0.59 1));
```

## Z-Index Map

**8 unique z-index values** across 3 layers.

| Layer | Range | Elements |
|-------|-------|----------|
| modal | 1000,1000000000 | div.s.t.y.l.e.s._.o.v.e.r.l.a.y._._.2.b._.d.5, div.s.t.y.l.e.s._.m.e.n.u.T.a.b.s.R.o.w._._.m.r.F.Y.Q, div.s.t.y.l.e.s._.c.o.n.t.a.i.n.e.r._._.C.V.4.x.N |
| dropdown | 100,999 | div.s.t.y.l.e.s._.h.e.a.d.e.r.C.o.n.t.a.i.n.e.r._._.T.W.L.t.n, div.s.t.y.l.e.s._.m.e.n.u.W.r.a.p.p.e.r._._.B.G.d.u.a. .s.t.y.l.e.s._.f.l.o.a.t.i.n.g._._.4.V.5.W.S, div.s.t.y.l.e.s._.m.e.n.u.W.r.a.p.p.e.r._._.B.G.d.u.a. .s.t.y.l.e.s._.u.s.e.A.a.v.e.P.o.p.o.v.e.r._._.5.l.I.x.l. .s.t.y.l.e.s._.f.l.o.a.t.i.n.g._._.4.V.5.W.S |
| base | 0,1 | a.s.t.y.l.e.s._.m.e.n.u.L.i.n.k._._.Q.G.E.6.C, a.s.t.y.l.e.s._.m.e.n.u.L.i.n.k._._.Q.G.E.6.C, a.s.t.y.l.e.s._.m.e.n.u.L.i.n.k._._.Q.G.E.6.C |

**Issues:**
- [object Object]

## SVG Icons

**33 unique SVG icons** detected. Dominant style: **outlined**.

| Size Class | Count |
|------------|-------|
| xs | 1 |
| sm | 2 |
| md | 8 |
| lg | 7 |
| xl | 15 |

**Icon colors:** `color(display-p3 0.129412 0.113725 0.113725)`, `white`, `black`, `currentColor`, `var(--border-1)`, `var(--menu-icon-surface)`, `var(--color-2)`, `var(--color-1)`, `url(#paint0_linear_2419_3583)`, `#fff`

## Font Files

| Family | Source | Weights | Styles |
|--------|--------|---------|--------|
| Aave Repro | self-hosted | 400 900 | normal |
| Aave Repro Mono | self-hosted | 400 900 | normal |
| FT Regola Neue | self-hosted | 600, 700 | normal |
| Inter | google-fonts | 400, 500 | normal |

**Google Fonts URL:** `https://fonts.googleapis.com/`

## Image Style Patterns

| Pattern | Count | Key Styles |
|---------|-------|------------|
| thumbnail | 19 | objectFit: fill, borderRadius: 10px, shape: rounded |
| general | 3 | objectFit: fill, borderRadius: 0px, shape: square |

**Aspect ratios:** 1:1 (19x), 2:3 (2x), 9:16 (1x)

## Motion Language

**Feel:** smooth · **Scroll-linked:** yes

### Duration Tokens

| name | value | ms |
|---|---|---|
| `xs` | `100ms` | 100 |
| `sm` | `200ms` | 200 |
| `md` | `300ms` | 300 |

### Easing Families

- **ease-in-out** (10 uses) — `ease`

### Keyframes In Use

| name | kind | properties | uses |
|---|---|---|---|
| `styles_fade-up-centre__4IXqL` | slide-y | opacity, transform | 1 |
| `styles_fade-up-side__S0R5d` | slide | opacity, transform | 2 |

## Component Anatomy

### card — 89 instances


### button — 19 instances

**Slots:** label

### link — 6 instances


## Brand Voice

**Tone:** friendly · **Pronoun:** you-only · **Headings:** Title Case (tight)

### Top CTA Verbs

- **accept** (2)
- **download** (2)
- **what** (2)
- **sign** (2)
- **deny** (1)
- **products** (1)
- **resources** (1)
- **developers** (1)

### Button Copy Patterns

- "sign up" (2×)
- "accept all
deny all" (1×)
- "accept all" (1×)
- "deny all" (1×)
- "products" (1×)
- "resources" (1×)
- "developers" (1×)
- "about" (1×)
- "use aave" (1×)
- "download on ios
learn more" (1×)

### Sample Headings

> Savings for Everyone
> The Full Power of DeFi
> Markets for every strategy.
> Main • Core
> Bluechip • Prime
> Savings for Everyone
> The Full Power of DeFi
> Markets for every strategy.
> Main • Core
> Bluechip • Prime

## Page Intent

**Type:** `landing` (confidence 0.27)
**Description:** Aave is an Open Source Protocol to create Non-Custodial Liquidity Markets to earn interest on supplying and borrowing assets with a variable interest rate. The protocol is designed for easy integratio

Alternates: docs (0.45), legal (0.4), blog-post (0.35)

## Section Roles

Reading order (top→bottom): pricing-table → hero → content → pricing-table → faq → nav → pricing-table → pricing → cta → faq → footer → nav

| # | Role | Heading | Confidence |
|---|------|---------|------------|
| 0 | faq | — | 0.85 |
| 1 | nav | — | 0.9 |
| 2 | pricing-table | Savings for Everyone | 0.9 |
| 3 | hero | Savings for Everyone | 0.85 |
| 4 | content | The Full Power of DeFi | 0.3 |
| 5 | pricing-table | Build with Aave | 0.9 |
| 6 | pricing-table | Trusted by Default | 0.9 |
| 7 | pricing | FAQs | 0.4 |
| 8 | cta | Be the first to hear about Aave Labs news. | 0.75 |
| 9 | faq | — | 0.85 |
| 10 | footer | — | 0.95 |
| 11 | nav | — | 0.9 |

## Material Language

**Label:** `flat` (confidence 0)

| Metric | Value |
|--------|-------|
| Avg saturation | 0.184 |
| Shadow profile | soft |
| Avg shadow blur | 0px |
| Max radius | 1584px |
| backdrop-filter in use | no |
| Gradients | 1 |

## Imagery Style

**Label:** `icon-only` (confidence 0.091)
**Counts:** total 22, svg 6, icon 22, screenshot-like 0, photo-like 0
**Dominant aspect:** square-ish
**Radius profile on images:** square

## Component Screenshots

7 retina crops written to `screenshots/`. Index: `*-screenshots.json`.

| Cluster | Variant | Size (px) | File |
|---------|---------|-----------|------|
| button--default | 0 | 404 × 34 | `screenshots/button-default-0.png` |
| button--default | 1 | 106 × 34 | `screenshots/button-default-1.png` |
| button--default | 2 | 89 × 34 | `screenshots/button-default-2.png` |
| card--default | 0 | 986 × 195 | `screenshots/card-default-0.png` |
| card--default | 1 | 313 × 195 | `screenshots/card-default-1.png` |
| card--default | 2 | 265 × 15 | `screenshots/card-default-2.png` |
| input--default | 0 | 312 × 40 | `screenshots/input-default-0.png` |

Full-page: `screenshots/full-page.png`

## Quick Start

To recreate this design in a new project:

1. **Install fonts:** Add `Aave Repro` from Google Fonts or your font provider
2. **Import CSS variables:** Copy `variables.css` into your project
3. **Tailwind users:** Use the generated `tailwind.config.js` to extend your theme
4. **Design tokens:** Import `design-tokens.json` for tooling integration

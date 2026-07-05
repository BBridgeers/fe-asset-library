---
name: designlang-tokens
description: Use when styling UI for www.sketch.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.sketch.com/
Extracted by designlang v7.0.0 on 2026-07-04T22:30:28.854Z

## Semantic tokens (use these)
- color.action.primary: #0000ee
- color.surface.default: #f5f5f5
- color.text.body: #000000
- radius.control: 3px
- typography.body.fontFamily: InterVariable

## Regions
- nav
- nav
- pricing
- hero
- content
- testimonials
- pricing
- nav
- pricing
- nav
- pricing
- nav
- pricing
- pricing
- content
- footer
- cta
- pricing
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

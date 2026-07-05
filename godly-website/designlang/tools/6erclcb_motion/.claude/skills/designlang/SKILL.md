---
name: designlang-tokens
description: Use when styling UI for motion.dev — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://motion.dev
Extracted by designlang v7.0.0 on 2026-07-04T22:40:28.012Z

## Semantic tokens (use these)
- color.action.primary: #0e1312
- color.surface.default: #0e1312
- color.text.body: #000000
- radius.control: 3px
- typography.body.fontFamily: TASA Orbiter

## Regions
- nav
- nav
- pricing
- nav
- hero
- testimonials
- nav
- footer
- footer
- footer
- footer
- footer
- footer
- footer
- footer
- content
- nav
- content
- nav
- content
- nav
- pricing
- nav
- nav
- nav
- hero
- pricing
- nav
- content
- nav
- nav
- footer
- content
- nav
- content
- content
- content
- content
- content
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

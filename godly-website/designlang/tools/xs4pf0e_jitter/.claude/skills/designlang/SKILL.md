---
name: designlang-tokens
description: Use when styling UI for jitter.video — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://jitter.video
Extracted by designlang v7.0.0 on 2026-07-04T23:33:55.454Z

## Semantic tokens (use these)
- color.action.primary: #f5ff63
- color.surface.default: #17082c
- color.text.body: #000000
- radius.control: 20px
- typography.body.fontFamily: Inter

## Regions
- nav
- nav
- nav
- nav
- testimonials
- hero
- testimonials
- hero
- nav
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

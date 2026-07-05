---
name: designlang-tokens
description: Use when styling UI for cleanshot.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://cleanshot.com
Extracted by designlang v7.0.0 on 2026-07-05T00:16:43.058Z

## Semantic tokens (use these)
- color.action.primary: #0669ff
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 8px
- typography.body.fontFamily: Inter

## Regions
- nav
- content
- content
- features
- testimonials
- content
- content
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

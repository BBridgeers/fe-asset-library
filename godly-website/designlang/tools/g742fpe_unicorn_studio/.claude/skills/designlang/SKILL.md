---
name: designlang-tokens
description: Use when styling UI for unicorn.studio — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://unicorn.studio
Extracted by designlang v7.0.0 on 2026-07-04T22:42:03.312Z

## Semantic tokens (use these)
- color.action.primary: #ff69b4
- color.surface.default: #08080a
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: Times New Roman

## Regions
- content
- testimonials
- content
- pricing
- cta
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

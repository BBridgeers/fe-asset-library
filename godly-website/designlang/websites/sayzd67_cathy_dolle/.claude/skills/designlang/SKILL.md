---
name: designlang-tokens
description: Use when styling UI for www.cathydolle.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.cathydolle.com/
Extracted by designlang v7.0.0 on 2026-07-05T06:51:59.753Z

## Semantic tokens (use these)
- color.action.primary: #e5e7eb
- color.surface.default: #000000
- color.text.body: #000000
- radius.control: 0px
- typography.body.fontFamily: neuemontreal

## Regions
- nav
- nav
- content
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

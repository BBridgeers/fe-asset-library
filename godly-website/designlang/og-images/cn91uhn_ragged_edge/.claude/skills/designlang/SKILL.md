---
name: designlang-tokens
description: Use when styling UI for raggededge.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://raggededge.com/
Extracted by designlang v7.0.0 on 2026-07-05T05:44:44.046Z

## Semantic tokens (use these)
- color.action.primary: #dcf2eb
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 4px
- typography.body.fontFamily: Grit-Regular

## Regions
- nav
- nav
- pricing
- nav
- nav
- content
- pricing
- footer
- cta
- content
- nav
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

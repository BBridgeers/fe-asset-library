---
name: designlang-tokens
description: Use when styling UI for flim.ai — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://flim.ai/
Extracted by designlang v7.0.0 on 2026-07-05T06:04:56.993Z

## Semantic tokens (use these)
- color.action.primary: #fecc33
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: Arial

## Regions
- nav
- nav
- nav
- hero
- content
- pricing
- content
- hero
- content
- hero
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

---
name: designlang-tokens
description: Use when styling UI for www.are.na — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.are.na
Extracted by designlang v7.0.0 on 2026-07-04T23:32:52.544Z

## Semantic tokens (use these)
- color.action.primary: #00075f
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 3px
- typography.body.fontFamily: areal

## Regions
- nav
- pricing
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

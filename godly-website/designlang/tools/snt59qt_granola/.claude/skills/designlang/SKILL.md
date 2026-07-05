---
name: designlang-tokens
description: Use when styling UI for www.granola.ai — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.granola.ai
Extracted by designlang v7.0.0 on 2026-07-04T21:44:51.024Z

## Semantic tokens (use these)
- color.action.primary: #5b6f00
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 1px
- typography.body.fontFamily: __melange_3929d6

## Regions
- nav
- nav
- pricing
- pricing
- content
- content
- content
- content
- content
- pricing
- content
- content
- pricing
- pricing
- pricing
- footer
- pricing

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

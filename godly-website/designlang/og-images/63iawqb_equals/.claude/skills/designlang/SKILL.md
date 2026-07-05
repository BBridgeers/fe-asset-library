---
name: designlang-tokens
description: Use when styling UI for equals.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://equals.com/
Extracted by designlang v7.0.0 on 2026-07-04T22:52:15.880Z

## Semantic tokens (use these)
- color.action.primary: #b074ce
- color.surface.default: #faf9f5
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: Unica77

## Regions
- nav
- nav
- pricing
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

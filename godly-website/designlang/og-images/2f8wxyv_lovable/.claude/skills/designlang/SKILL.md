---
name: designlang-tokens
description: Use when styling UI for lovable.dev — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://lovable.dev/
Extracted by designlang v7.0.0 on 2026-07-04T22:08:42.683Z

## Semantic tokens (use these)
- color.action.primary: #f7f4ed
- color.surface.default: #fafafa
- color.text.body: #000000
- radius.control: 6px
- typography.body.fontFamily: Camera Plain Variable

## Regions
- nav
- pricing
- hero
- content
- content
- pricing
- pricing
- footer
- nav
- content
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

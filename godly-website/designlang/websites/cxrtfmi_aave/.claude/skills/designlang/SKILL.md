---
name: designlang-tokens
description: Use when styling UI for aave.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://aave.com/
Extracted by designlang v7.0.0 on 2026-07-04T22:30:22.381Z

## Semantic tokens (use these)
- color.action.primary: #0000ee
- color.surface.default: #262228
- color.text.body: #221d1d
- radius.control: 6px
- typography.body.fontFamily: Aave Repro

## Regions
- nav
- nav
- content
- hero
- content
- content
- content
- pricing
- hero
- testimonials
- footer
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

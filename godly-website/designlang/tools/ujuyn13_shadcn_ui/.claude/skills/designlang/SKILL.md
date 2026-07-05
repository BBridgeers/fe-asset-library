---
name: designlang-tokens
description: Use when styling UI for ui.shadcn.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://ui.shadcn.com
Extracted by designlang v7.0.0 on 2026-07-04T22:49:43.353Z

## Semantic tokens (use these)
- color.action.primary: #ffc5c5
- color.surface.default: #e9e9e9
- color.text.body: #000000
- radius.control: 4px
- typography.body.fontFamily: Geist

## Regions
- nav
- nav
- hero
- features
- content
- content
- nav
- footer
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

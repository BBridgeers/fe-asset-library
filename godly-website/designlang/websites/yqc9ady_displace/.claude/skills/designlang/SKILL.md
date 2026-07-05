---
name: designlang-tokens
description: Use when styling UI for displace.agency — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://displace.agency/
Extracted by designlang v7.0.0 on 2026-07-05T07:09:49.294Z

## Semantic tokens (use these)
- color.action.primary: #ff5f57
- color.surface.default: #000000
- color.text.body: #000000
- radius.control: 4px
- typography.body.fontFamily: system-ui

## Regions
- content
- content
- pricing
- content
- features
- pricing
- content
- nav
- nav
- nav
- sidebar
- nav
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

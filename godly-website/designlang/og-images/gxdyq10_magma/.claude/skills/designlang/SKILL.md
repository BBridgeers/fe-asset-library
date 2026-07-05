---
name: designlang-tokens
description: Use when styling UI for www.magmamusicagency.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.magmamusicagency.com/
Extracted by designlang v7.0.0 on 2026-07-05T06:16:07.415Z

## Semantic tokens (use these)
- color.action.primary: #ffffff
- color.surface.default: #000000
- color.text.body: #ffffff
- radius.control: 14px
- typography.body.fontFamily: franklin-gothic-urw-cond

## Regions
- nav
- nav
- nav
- content
- content
- nav
- nav
- nav
- nav
- content
- nav
- nav
- nav
- nav
- content
- nav
- nav
- nav
- nav
- content
- nav
- nav
- nav
- nav
- content
- nav
- nav
- nav
- nav
- content
- nav
- nav
- nav
- nav
- content
- nav
- nav
- nav
- nav
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

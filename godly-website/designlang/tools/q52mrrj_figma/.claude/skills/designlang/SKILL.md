---
name: designlang-tokens
description: Use when styling UI for www.figma.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.figma.com
Extracted by designlang v7.0.0 on 2026-07-04T23:44:00.948Z

## Semantic tokens (use these)
- color.action.primary: #000000
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: figmaSans

## Regions
- nav
- nav
- nav
- nav
- nav
- nav
- nav
- nav
- content
- cta
- content
- hero
- hero
- hero
- hero
- cta
- content
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

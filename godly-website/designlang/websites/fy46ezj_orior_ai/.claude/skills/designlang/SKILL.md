---
name: designlang-tokens
description: Use when styling UI for www.oriorai.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.oriorai.com/
Extracted by designlang v7.0.0 on 2026-07-04T22:43:27.706Z

## Semantic tokens (use these)
- color.action.primary: #ffffff
- color.surface.default: #f7f6f3
- color.text.body: #ffffff
- radius.control: 14px
- typography.body.fontFamily: Geist

## Regions
- nav
- nav
- content
- features
- content
- footer
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

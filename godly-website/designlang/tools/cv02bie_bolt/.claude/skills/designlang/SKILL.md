---
name: designlang-tokens
description: Use when styling UI for bolt.new — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://bolt.new
Extracted by designlang v7.0.0 on 2026-07-04T22:13:27.344Z

## Semantic tokens (use these)
- color.action.primary: #2ba6ff
- color.surface.default: #171719
- color.text.body: #ffffff
- radius.control: 4px
- typography.body.fontFamily: Inter

## Regions
- nav
- nav
- content
- content
- content
- pricing
- footer
- nav
- pricing
- content
- content
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

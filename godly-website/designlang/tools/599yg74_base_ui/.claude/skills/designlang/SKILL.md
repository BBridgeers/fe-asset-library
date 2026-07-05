---
name: designlang-tokens
description: Use when styling UI for base-ui.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://base-ui.com
Extracted by designlang v7.0.0 on 2026-07-04T22:51:23.215Z

## Semantic tokens (use these)
- color.action.primary: #2e2e2e
- color.surface.default: #fcfcfc
- color.text.body: #000000
- radius.control: 4px
- typography.body.fontFamily: die grotesk a

## Regions
- nav
- nav
- pricing
- content
- content
- content
- content
- pricing
- footer
- nav

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

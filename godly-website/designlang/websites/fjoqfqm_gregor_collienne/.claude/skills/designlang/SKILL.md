---
name: designlang-tokens
description: Use when styling UI for gregorcollienne.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://gregorcollienne.com/
Extracted by designlang v7.0.0 on 2026-07-04T22:35:35.786Z

## Semantic tokens (use these)
- color.action.primary: #0c0c0c
- color.surface.default: #f5f3f0
- color.text.body: #000000
- radius.control: 0px
- typography.body.fontFamily: Neue Rational

## Regions
- nav
- nav
- content
- content
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

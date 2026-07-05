---
name: designlang-tokens
description: Use when styling UI for www.fontshare.com — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://www.fontshare.com
Extracted by designlang v7.0.0 on 2026-07-04T22:53:01.944Z

## Semantic tokens (use these)
- color.action.primary: #fff1b5
- color.surface.default: #ffffe3
- color.text.body: #000000
- radius.control: 9999px
- typography.body.fontFamily: Passenger-Sans

## Regions
- nav
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

---
name: designlang-tokens
description: Use when styling UI for nothing-to-watch.port80.ch — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://nothing-to-watch.port80.ch/
Extracted by designlang v7.0.0 on 2026-07-04T21:55:53.294Z

## Semantic tokens (use these)
- color.action.primary: #262626
- color.surface.default: #0a0a0a
- color.text.body: #000000
- radius.control: 5px
- typography.body.fontFamily: DM Sans

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

---
name: designlang-tokens
description: Use when styling UI for steel.dev — references the extracted design system tokens instead of inventing colors, spacing, or typography.
---

# designlang tokens
Source: https://steel.dev/
Extracted by designlang v7.0.0 on 2026-07-05T05:56:01.543Z

## Semantic tokens (use these)
- color.action.primary: #f5d90a
- color.surface.default: #0f0f0f
- color.text.body: #000000
- radius.control: 1px
- typography.body.fontFamily: Geist Mono

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

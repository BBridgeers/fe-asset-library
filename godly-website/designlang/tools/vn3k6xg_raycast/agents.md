# Agent instructions — design system

This project follows the design system extracted from https://www.raycast.com.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://www.raycast.com
Extracted by designlang v7.0.0 on 2026-07-04T21:27:02.774Z

## Semantic tokens (use these)
- color.action.primary: #ff6363
- color.surface.default: #07080a
- color.text.body: #ffffff
- radius.control: 2px
- typography.body.fontFamily: Inter

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

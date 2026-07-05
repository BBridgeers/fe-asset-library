# Agent instructions — design system

This project follows the design system extracted from https://aside.com/.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://aside.com/
Extracted by designlang v7.0.0 on 2026-07-04T22:25:30.296Z

## Semantic tokens (use these)
- color.action.primary: #000000
- color.surface.default: #ffffff
- color.text.body: #010101
- radius.control: 2px
- typography.body.fontFamily: Geist

## Regions
- pricing
- nav
- nav
- nav
- content
- features
- footer
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

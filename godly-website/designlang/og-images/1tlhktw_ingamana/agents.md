# Agent instructions — design system

This project follows the design system extracted from https://www.ingamana.com/.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://www.ingamana.com/
Extracted by designlang v7.0.0 on 2026-07-04T21:50:59.163Z

## Semantic tokens (use these)
- color.action.primary: #000000
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 50px
- typography.body.fontFamily: ABCMonumentGrotesk

## Regions
- content
- nav
- content
- content
- content
- content
- footer
- content

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

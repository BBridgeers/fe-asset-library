# Agent instructions — design system

This project follows the design system extracted from https://www.norgram.co/.
Any coding agent working here must use the tokens below and avoid inventing new ones.
Source: https://www.norgram.co/
Extracted by designlang v7.0.0 on 2026-07-04T21:42:07.859Z

## Semantic tokens (use these)
- color.action.primary: #ff4000
- color.surface.default: #ffffff
- color.text.body: #000000
- radius.control: 2px
- typography.body.fontFamily: Helvetica Now Display - Regular

## Regions
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- content
- footer

## How to use
- Prefer `semantic.*` tokens over `primitive.*`.
- Never invent new tokens or hex values; reuse the ones above.
- When a value is missing, pick the closest existing semantic token and flag the gap.
- Reference tokens by their dotted path (e.g. `semantic.color.action.primary`).

---
name: theme-tokenization
description: Converts visual design values into Fivebees semantic theme tokens. Use when implementing components, importing Figma colors, or adding customer brand palettes.
---

# Theme Tokenization

## Token Rules

- Map raw colors to semantic roles: `background`, `foreground`, `surface`, `muted`, `primary`, `accent`, `success`, `warning`, `danger`, and chart series.
- Store reusable values in `src/tokens` and expose them through CSS variables in `src/app/globals.css`.
- Components consume tokens through Tailwind utilities and CSS variables.
- Customer palettes override tokens; components should not know customer names.
- Use Figma colors as baseline intent and document the mapping when it is not obvious.

## Validation

Before finishing, test the component in the catalog with at least two palettes and a narrow viewport.

## Maintenance

When adding a new skill under `.cursor/skills/`, update `docs/human/skills-toc.md` and `docs/agent/skills-map.md`.

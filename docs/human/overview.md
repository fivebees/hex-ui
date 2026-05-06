# Hex UI Overview

Hex UI is the brand-agnostic design-system product owned by Fivebees. It stores reusable React components, theme tokens, fixtures, and component documentation that can be consumed by Hive, Solver, future Fivebees products, and selected client projects.

The library is intentionally built around semantic theme tokens. Figma colors and customer palettes are mapped into tokens so components can be reused across brands without rewriting styles.

## Current Scope

- Component catalog and theme playground.
- Reusable report components for metrics and scenario comparisons.
- Dummy fixtures shaped around energy analysis concepts while Solver-originated components are evaluated for general reuse.
- Agent rules and skills for Figma-based component creation.
- Skills index: `docs/human/skills-toc.md`.
- Solver brand ingest (reference only): `docs/reference/solver-brand-guidelines.md`.
- Material Design 3 inner reference (links + usage notes): `docs/reference/google-material-design-3.md`.

## Extraction Rule

Client-specific components start in the client project. Move them into Hex UI only after their props, tokens, accessibility behavior, and documentation can be expressed without client-only assumptions.

## Local Development

Use Node `20.19+` for the current Next.js showcase app.

For the local review loop, see `docs/human/local-development.md`.

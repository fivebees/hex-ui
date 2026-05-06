---
name: component-from-figma
description: Creates or updates Fivebees UI components from Figma links or frames. Use when the user provides a Figma design, asks to implement a component from design, or wants a layout decomposed into reusable components.
---

# Component From Figma

## Workflow

1. Read `docs/agent/context-map.md`, then `docs/agent/component-sources.md`.
2. Pull Figma design context once. Save extracted design notes in the task or component doc before coding.
3. Classify the frame as atomic component, composed component, or dashboard/page layout.
4. Check local `src/components` first.
5. If no local match exists, assess external sources with `component-source-assessment`.
6. Build or adapt the component using `theme-tokenization`; do not preserve raw brand hex values as permanent styles.
7. Add responsive states, typed props, fixture-backed examples, and catalog coverage.
8. Update the smallest relevant context map entry.

## Boundaries

- Shared visual primitives belong in `fivebees-ui`.
- Solver-specific layouts and API wiring belong in `solver-dashboard`.
- Avoid repeated Figma MCP calls once values have been captured.

## Maintenance

When adding a new skill under `.cursor/skills/`, update `docs/human/skills-toc.md` and `docs/agent/skills-map.md`.

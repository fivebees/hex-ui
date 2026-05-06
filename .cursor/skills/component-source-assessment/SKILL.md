---
name: component-source-assessment
description: Assesses whether local components or external UI libraries can cover a requested component. Use before building a new Fivebees UI component from scratch.
---

# Component Source Assessment

## Decision Order

1. Check local `src/components` and `docs/agent/context-map.md`.
2. Check `docs/agent/component-sources.md` for library categories and install notes.
3. Prefer shadcn-compatible sources when a component can be adapted quickly.
4. Use Untitled UI for app/dashboard patterns that benefit from semantic visual search.
5. Use Tailwind Plus as implementation reference when MCP install is not available.
6. Build from scratch only when local and external sources are not a close fit.

## Output

Record the chosen source in the component notes:

- `local`: existing Fivebees UI component.
- `adapted`: external source plus token and prop changes.
- `scratch`: why no source was suitable.

## Maintenance

When adding a new skill under `.cursor/skills/`, update `docs/human/skills-toc.md` and `docs/agent/skills-map.md`.

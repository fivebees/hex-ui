# Component Source Map

Use this map before building new components from scratch.

## Local First

- Check `src/components` for reusable primitives and report components.
- If a component is close, extend props or variants without adding Solver-specific behavior.

## External Sources

- Google Material Design 3: interaction, elevation, motion, shape, and accessibility **patterns**; see `docs/reference/google-material-design-3.md` (we map ideas to semantic tokens, not to a mandatory Material component stack).
- shadcn/ui: base primitives, forms, dialogs, cards, tables, navigation, and chart-friendly structure through the official shadcn MCP.
- React Bits: animated backgrounds and interaction-heavy visual effects through a shadcn-compatible registry.
- Shadcnblocks: full sections and page blocks through shadcn-compatible registry search.
- Untitled UI: polished application and dashboard templates through its own MCP with semantic visual search.
- Tailwind Plus: high-quality Tailwind reference blocks; use as reference unless an install flow is available.

## Assessment Record

For each new component, capture:

- Requested design or Figma frame.
- Local match checked.
- External source considered.
- Final source: `local`, `adapted`, or `scratch`.
- Token mapping notes.

## Button

- Requested design or Figma frame: SOLVER button component set, node `175:3875`.
- Local match checked: no existing React button primitive in `src/components`.
- External source considered: native React button/anchor patterns and Material-style interaction guidance; no extra package was needed for this atomic primitive.
- Final source: `scratch`, using semantic tokens and inline SVG icons.
- Token mapping notes: Figma lime maps to `--primary`, purple to `--accent`, green/red/grey to `--success`/`--danger`/`--muted`.

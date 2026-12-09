# Hex UI Agent Context Map

Start here for `hex-ui` work. Read only the linked file that matches the task.

## Where Things Live

- `src/components`: reusable brand-agnostic React components.
- `src/tokens`: theme palettes, token names, and brand mapping helpers.
- `src/themes`: `fivebees`, `honey`, and `solver` CSS. Package entries are listed in `package.json` `exports`.
- `src/portal`: client portal catalog. Brand name and logo come in through props.
- `src/fixtures`: dummy data for component examples and Solver-like demos.
- `src/catalog`: component catalog metadata and examples.
- `src/app/page.tsx`: showcase and theme playground route for `hex.fivebees.pl`.
- `.cursor/skills/component-from-figma`: Figma-to-component workflow.
- `.cursor/skills/local-dev`: start local showcase and linked client app dev servers.
- `docs/human/skills-toc.md`: human table of contents for all skills.
- `docs/agent/skills-map.md`: agent index for all skills.
- `docs/reference/solver-brand-guidelines.md`: ingested Solver brand guidelines (colors/type/icons/shadows/logos).
- `docs/reference/google-material-design-3.md`: curated Material Design 3 reference (elevation, motion, a11y, web entry points).

## Current Components

- `Button`: Figma-derived action primitive for primary, secondary, hyperlink, tertiary icon, tag, and arrow button variants. Uses `motion` and `disabled` for interaction states.
- `MetricCard`: compact KPI card for savings, ROI, PV size, battery size, and similar report metrics.
- `ScenarioTable`: responsive table for comparing energy scenarios.

## Boundaries

- Keep generalized component code, tokens, fixtures, and component API docs here.
- Keep Solver-specific report flows, API adapters, copy, and temporary view experiments in `../solver`.
- Move a Solver-originated component here only after it is documented as reusable and free of Solver-only assumptions.
- Use Valoryx for cross-project company/client knowledge, not as the only source for component API docs.

## Read Next

- Component sourcing: `docs/agent/component-sources.md`.
- Theme contract: `docs/agent/theme-map.md`.
- Version pin plan: `docs/human/v0.2.0-pin.md`.
- Solver brand baseline: `docs/reference/solver-brand-guidelines.md`.
- Material Design 3 reference: `docs/reference/google-material-design-3.md`.
- Local launch and validation: `docs/agent/local-dev-map.md`.
- Local dev skill: `.cursor/skills/local-dev/SKILL.md`.
- Skills index (human): `docs/human/skills-toc.md`.
- Skills index (agent): `docs/agent/skills-map.md`.
- Human overview: `docs/human/overview.md`.

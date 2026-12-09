# Theme Map

Fivebees UI components use semantic tokens so customer palettes can be swapped without rewriting components.

## Core Tokens

Three layers. Themes set all three. Portal chrome reads the semantic layer. `Button`, `MetricCard`, and `ScenarioTable` still read the legacy names, and each theme aliases those names from the same raw values.

- Primitive: `--raw-*` in `src/themes/*.css`.
- Semantic contract: `--bg`, `--fg`, `--accent`, `--raised`, `--sub`, `--ctl`, `--div`, `--danger`, `--radius-base`, `--font-sans`.
- Optional component: `--tile-border`.
- Legacy, still required by current components and by Hive `app.css`: `--background`, `--foreground`, `--surface`, `--surface-strong`, `--muted`, `--muted-foreground`, `--primary`, `--primary-foreground`, `--accent`, `--accent-foreground`, `--success`, `--warning`, `--danger`, `--chart-1` through `--chart-5`.

- `--background`, `--foreground`: page base and text.
- `--surface`, `--surface-strong`: card and elevated surfaces.
- `--muted`, `--muted-foreground`: secondary surfaces and text.
- `--primary`, `--primary-foreground`: main brand action.
- `--accent`, `--accent-foreground`: secondary highlight.
- `--success`, `--warning`, `--danger`: status states.
- `--chart-1` through `--chart-5`: chart series.

## Palettes

- `honey`: default Fivebees-neutral warm palette.
- `solver`: temporary Solver-like demo palette for dashboard validation.

## Solver brand baseline (reference)

Source ingest: `docs/reference/solver-brand-guidelines.md`.

Suggested mapping into semantic tokens (baseline only, not a law):

- Lime `#c4f913` → `--primary` (or a dedicated `--brand-lime` token if we split marketing vs UI later)
- Purple `#4101f6` → `--accent`
- Off white `#f6f6f6` → `--surface` / `--background` depending on context
- Off black `#050117` → `--foreground` on light surfaces

Chart/system colors from the ingest should map to `--chart-*` (and status tokens where appropriate), not to `--primary` / `--accent`, per the “charts/tables/indicators only” rule in the ingest.

## Material Design 3 (reference)

For role naming, elevation, motion, and accessibility expectations aligned with industry defaults, see `docs/reference/google-material-design-3.md`. Express those ideas through **this repo’s semantic tokens**, not by hardcoding Material palette exports.

## Themes

- `fivebees` (`src/themes/fivebees.css`): light `#fdfcf9` / `#232526` / `#db1a7a`, dark `#232526` / `#fdfcf9` / `#d8e710`, Funnel Display, `--radius-base: 0`. Dark is `[data-mode="dark"]` on `.theme-fivebees`.
- `honey` (`src/themes/honey.css`): the honey object in `src/tokens/palettes.ts`. Also on `:root` for the showcase.
- `solver` (`src/themes/solver.css`): the solver object in `src/tokens/palettes.ts` only. No extra brandbook colors.

Catalog: `/portal`. Brand name and logo are props on `PortalCatalog`.

Pin plan: `docs/human/v0.2.0-pin.md`.

## Rule

Components consume tokens; catalog controls palette switching.

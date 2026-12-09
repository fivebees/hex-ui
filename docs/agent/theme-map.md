# Theme Map

Fivebees UI components use semantic tokens so customer palettes can be swapped without rewriting components.

## Core Tokens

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

## Portal klienta

Osobna paleta, nie wymiana `honey` ani `solver`. Zmienne siedzą na `.portal` i `.portal[data-mode=light]`: `--bg`, `--fg`, `--accent`, `--raised`, `--sub`, `--ctl`, `--div`, `--danger`.

Jasny: offwhite `#fdfcf9`, offblack `#232526`, akcent róż `#db1a7a`. Ciemny: te same dwa neutrale odwrócone, akcent limonka `#d8e710`. Akcent się nie neguje. Mały tekst w akcencie siedzi na `--bg` (róż na offwhite ma 4.61:1). Na `--raised` róż ma 4.15:1, więc tam akcent jest tylko w liczbie od 22 px.

Źródło wartości: `src/tokens/portal.ts`. Katalog: `/portal`.

## Rule

Components consume tokens; catalog controls palette switching.

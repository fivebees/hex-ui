# Google Material Design 3 (inner reference)

Curated pointers to **Material Design 3** as a **normative UX reference**. Fivebees UI stays Tailwind- and token-driven (see `docs/agent/theme-map.md`); we do **not** treat Material as a mandatory component dependency unless a feature explicitly adopts an M3-aligned library.

- Last reviewed: 2026-04-29

## Why this lives here

- Shared vocabulary for **elevation**, **state layers**, **shape**, **motion**, and **accessibility** expectations across agents and humans.
- Stable URLs for “what does good product UI expect?” without copying Google’s full spec into the repo.

## Canonical entry points

- **M3 home**: https://m3.material.io/
- **Foundation — overview**: https://m3.material.io/foundations/overview
- **Styles — color**: https://m3.material.io/styles/color/overview
- **Styles — typography**: https://m3.material.io/styles/typography/overview
- **Styles — elevation**: https://m3.material.io/styles/elevation/overview
- **Styles — shapes**: https://m3.material.io/styles/shape/overview
- **Styles — motion**: https://m3.material.io/styles/motion/overview
- **Accessibility**: https://m3.material.io/foundations/accessibility/overview

## Web implementation (when code needs to align with M3 patterns)

- **Material Web (Material Design for the web)**: https://material-web.dev/
- **Material Components for the web (legacy MDC)**: https://github.com/material-components/material-components-web — prefer **Material Web** for new work that tracks M3 closely.

## Using this alongside Fivebees UI

| Material concept | Practical note in this repo |
| --- | --- |
| Color roles (primary, on-primary, surface, error, …) | Map to **semantic CSS variables** (`--primary`, `--surface`, `--danger`, …), not raw Material palette exports. |
| State layers / ripples | Prefer **token-backed hover/focus/active** and visible focus rings; match **WCAG contrast** guidance from Material accessibility docs. |
| Elevation / shadow | Express via **Tailwind elevation utilities** or shared tokens; keep chart/status semantics aligned with `docs/reference/solver-brand-guidelines.md` where Solver branding applies. |
| Motion | Use **duration/easing** consistent with M3 guidance for feedback and hierarchy; avoid gratuitous motion (respect `prefers-reduced-motion`). |
| Typography scale | Use **type ramp** ideas from M3; Solver’s **Montserrat** baseline remains in the brand ingest when building Solver-facing surfaces. |

## Maintenance

When Google restructures URLs, update this file in one pass (search `m3.material.io` / `material-web.dev`) and keep `docs/reference/README.md` pointing here.

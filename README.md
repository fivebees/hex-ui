# Hex UI (`@fivebees/hex-ui`)

Brand-agnostic React + Tailwind design-system product for Fivebees. Hex UI stores reusable components, tokens, fixtures, and usage docs that can be consumed by Hive, Solver, future Fivebees products, and selected client work.

## Quick links

- Skills (human): `docs/human/skills-toc.md`
- Skills (agent): `docs/agent/skills-map.md`
- Local dev: `docs/human/local-development.md`

## Local development

```bash
npm install
npm run dev:showcase
```

Open `http://localhost:3001`.

Validate:

```bash
npm run check
```

## Package 0.2.0

Library build: `npm run pack` (`vp pack`, config in `vite.config.ts`). Showcase build stays `npm run build`.

Publish to GitHub Packages runs only on a `v*` tag (`.github/workflows/publish.yml`). Do not tag or publish from a feature branch.

Consumer pin: `docs/human/v0.2.0-pin.md`.

## Product role

Hex UI is the source for generalized components. Client-specific views should start in the client project, prove their shape, and only then be extracted here as brand-agnostic components.

The showcase app is intended for `hex.fivebees.pl`; SEO is not a priority because this is a component display and QA surface. Keep component API docs in git next to the source, and mirror durable company/client context to the Valoryx knowledge base when it becomes useful outside this repo.

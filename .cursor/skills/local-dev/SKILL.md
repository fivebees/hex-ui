---
name: local-dev
description: Starts the Hex UI showcase and Solver Report local dev servers with predictable ports, installs dependencies when needed, and refreshes the local @fivebees/hex-ui copy after library changes. Use when the user wants to run local development, preview components, or validate Solver against the component library.
---

# Local Dev

## Preconditions

- Node `20.19+` (see `.nvmrc` in each repo)
- npm
- Folder layout:

```text
fivebees/
  hex-ui/
  solver/
```

## One-time setup (per machine / after pulling changes)

From `hex-ui`:

```bash
npm install
```

From `solver`:

```bash
npm install
```

Optional quick validation:

```bash
npm run check
```

## Start dev servers (two terminals)

Terminal A (showcase):

```bash
cd hex-ui
npm run dev:showcase
```

Open `http://localhost:3001`.

Terminal B (Solver):

```bash
cd solver
npm run dev:report
```

Open `http://localhost:3002`.

## After changing `hex-ui` exports or shared components

From `solver`:

```bash
npm run refresh-ui
```

Then restart the dashboard dev server if it is already running.

## Reference docs

- Human: `docs/human/local-development.md`
- Agent: `docs/agent/local-dev-map.md`

## Maintenance

When adding a new skill under `.cursor/skills/`, update `docs/human/skills-toc.md` and `docs/agent/skills-map.md`.

# Local Development

This repo can run independently as the Fivebees UI catalog before components move into dashboard staging.

Cursor project skill: `.cursor/skills/local-dev/SKILL.md`.

Skills index: `docs/human/skills-toc.md`.

## Requirements

- Node `20.19+`
- npm

Use `.nvmrc` when your machine has nvm or a compatible Node version manager.

## First Setup

```bash
npm install
```

## Launch Catalog

```bash
npm run dev:catalog
```

Open `http://localhost:3001`.

## Review Loop

1. Build or update the component in `src/components`.
2. Add or update fixture-backed examples in the catalog.
3. Test palette changes in the catalog.
4. Run `npm run check`.
5. When the component is accepted locally, refresh the dashboard app dependency and review it there.

## Ports

- Fivebees UI catalog: `3001`
- Solver Dashboard local app: `3002`

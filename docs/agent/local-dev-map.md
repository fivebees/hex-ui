# Local Dev Map

Use this when asked to run or verify local component work.

Cursor skill: `.cursor/skills/local-dev/SKILL.md`.

Human skills index: `docs/human/skills-toc.md`.

## Commands

- Install: `npm install`
- Showcase: `npm run dev:showcase`
- Validate: `npm run check`

## Port

- Showcase runs on `http://localhost:3001`.

## Handoff To Solver

After changing shared exports, the Solver repo must refresh its vendored package copy:

```bash
cd ../solver
npm run refresh-ui
npm run check
```

Keep Solver report flows in `../solver`; only generalized components and tokens belong here.

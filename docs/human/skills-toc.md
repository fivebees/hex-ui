# Skills (Fivebees UI)

This page is the human-facing index for Cursor project skills in `fivebees-ui`.

## Table of contents

- [All skills](#all-skills)
- [impeccable (pbakaus/impeccable)](#impeccable-pbakausimpeccable)
- [component-from-figma](#component-from-figma)
- [component-source-assessment](#component-source-assessment)
- [theme-tokenization](#theme-tokenization)
- [local-dev](#local-dev)
- [portal-klienta](#portal-klienta)

## All skills

| Skill slug | Skill file | One-line purpose |
| --- | --- | --- |
| `impeccable` | `.agents/skills/impeccable/SKILL.md` | High-craft UI iteration skill (design, critique, polish, motion, a11y, and more). |
| `component-from-figma` | `.cursor/skills/component-from-figma/SKILL.md` | Implement or decompose UI from Figma with minimal repeated design pulls. |
| `component-source-assessment` | `.cursor/skills/component-source-assessment/SKILL.md` | Decide whether local or external libraries can cover a component before building from scratch. |
| `theme-tokenization` | `.cursor/skills/theme-tokenization/SKILL.md` | Map visual colors into semantic tokens and customer palettes safely. |
| `local-dev` | `.cursor/skills/local-dev/SKILL.md` | Start catalog + dashboard dev servers and refresh local `@fivebees/ui` when needed. |
| `portal-klienta` | `.cursor/skills/portal-klienta/SKILL.md` | Compose Hive client-portal views from portal tokens and classes. |

## Companion repo

Solver Dashboard skills live in the sibling repo:

`../solver-dashboard/docs/human/skills-toc.md`

If you add a skill in the other repo, update that repo’s `docs/human/skills-toc.md` too.

## impeccable (pbakaus/impeccable)

- **Skill slug**: `impeccable`
- **Skill file**: `.agents/skills/impeccable/SKILL.md`
- **Install / update** (non-interactive):

```bash
npx --yes skills@latest add pbakaus/impeccable -a cursor -y --copy
```

- **Lockfile**: `skills-lock.json` (created by the installer; commit it if you want reproducible installs)

Cursor note: Impeccable’s upstream docs mention **Cursor Nightly** + enabling **Agent Skills** in settings. If slash-commands do not autocomplete, verify those toggles first.

## component-from-figma

- **Skill slug**: `component-from-figma`
- **When to use**: Figma links/frames, implementing UI from design, decomposing frames into components.
- **Skill file**: `.cursor/skills/component-from-figma/SKILL.md`
- **Primary outputs**: new/updated components in `src/components`, catalog examples, updated agent maps.

## component-source-assessment

- **Skill slug**: `component-source-assessment`
- **When to use**: before building a new component from scratch; deciding whether external libraries can cover the UI.
- **Skill file**: `.cursor/skills/component-source-assessment/SKILL.md`
- **Primary outputs**: a written source decision (`local`, `adapted`, `scratch`) captured in task notes.

## theme-tokenization

- **Skill slug**: `theme-tokenization`
- **When to use**: mapping Figma colors to semantic tokens, adding palettes, ensuring components stay brand-agnostic.
- **Skill file**: `.cursor/skills/theme-tokenization/SKILL.md`
- **Primary outputs**: token updates in `src/tokens` and CSS variables in `src/app/globals.css`.

## local-dev

- **Skill slug**: `local-dev`
- **When to use**: starting local dev servers, validating catalog + dashboard together, refreshing local `@fivebees/ui`.
- **Skill file**: `.cursor/skills/local-dev/SKILL.md`
- **Primary outputs**: running dev servers on fixed ports and a refreshed dashboard dependency when needed.

## portal-klienta

- **Skill slug**: `portal-klienta`
- **When to use**: a Hive client-portal view (client list, tiles, document, timeline).
- **Skill file**: `.cursor/skills/portal-klienta/SKILL.md`
- **Primary outputs**: a view on `.portal` tokens. Catalog route `/portal`.

## Maintenance rule

Whenever a new skill is added under `.cursor/skills/` or `.agents/skills/`, update:

- this file (`docs/human/skills-toc.md`)
- `docs/agent/skills-map.md`

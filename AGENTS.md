<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Hex UI Project Notes

Hex UI is the Fivebees design-system product. Keep reusable React components, theme tokens, fixtures, and component API docs in this repo.

Client-specific work starts in the client repo, especially `../solver` for Solver. Extract into Hex UI only when the component is brand-agnostic, tokenized, typed, documented, and useful beyond one client view.

Use local docs first:

- `docs/agent/context-map.md`
- `docs/agent/theme-map.md`
- `docs/agent/component-sources.md`
- `docs/human/component-workflow.md`

Use Valoryx only for cross-project company/client knowledge or durable decisions that need to be shared outside this repo.

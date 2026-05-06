# Component Workflow

When a new Figma design arrives, the agent should extract design context once, classify the frame, and check existing components before using external libraries or building from scratch.

## Source Priority

1. Existing Fivebees UI components.
2. shadcn-compatible registries such as shadcn/ui, React Bits, and Shadcnblocks.
3. Untitled UI for application and dashboard templates.
4. Tailwind Plus as a reference source.
5. Custom implementation.

Every component should include typed props, responsive behavior, fixture-backed examples, and tokenized styling.

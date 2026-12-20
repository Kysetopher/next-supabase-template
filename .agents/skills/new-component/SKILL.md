---
name: new-component
description: Use when adding or extending a UI component for this project — use @chris/ui first, extend the library rather than copying, feature modules in src/components/<feature>/, theme tokens, client/server boundary, accessibility.
---

# Add or extend a component

Conventions: docs/PRACTICES.md → *Components* and *Styling*; the library: docs/PROJECT.md → *Component library*.

## 1. Where it goes

- **The library has it** (`@chris/ui`; its README lists every component): use it. Don't copy it into this project.
- **A general component, or a missing prop/variant/icon** → change the library (`github.com/Kysetopher/ui`), additively: existing exports, props, defaults and styling stay as they are, since other projects depend on them. Run its `npm run check`, add an example to its gallery, push, then bump this project's pinned commit (docs/PROJECT.md, "Updates are pinned"). If you can't change the library from here, say so and ask the owner.
- **Only this project needs it** → `src/components/<feature>/` (like `billing/`), built from library parts, with types and helpers in `src/lib/<feature>/`. App chrome → `src/components/core/`.

## 2. Write it

- Named exports; `cn` from `@/lib/utils` to merge `className`.
- `"use client"` only for state, effects, handlers or browser APIs — and then it's required, even with no hooks.
- Colors only from the semantic tokens in `src/app/globals.css` (`bg-secondary`, `text-muted-foreground`, `border-border`, `ring-ring`, `text-primary`, `text-bad` …). No hex, no `dark:`. `accent` is a surface, not text.
- Icons: `<Icon name="…" />` from `@chris/ui` (Lucide names); scrolling via its `ScrollArea`.
- Anything that awaits a request shows `loading` (or uses `SubmitButton` inside a form).
- Accessible: keyboard reachable, labelled (`aria-label` on icon-only controls), visible focus ring.
- Driven by props — no hard-coded copy, URLs, product names or data.
- Avoid hydration mismatches: no `Date.now()` / `Math.random()` in render; make "today" injectable or compute it in an effect.

## 3. Check

```bash
npm run typecheck
npm run lint
npm run test:e2e
```

Then run the app and look at the page that uses it at desktop and phone width.

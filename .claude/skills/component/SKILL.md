---
name: component
description: Create a component in src/components/ built from shadcn/ui primitives, with a test beside it. Use when adding a new app component.
argument-hint: <Name>
---

Create the `$0` component.

1. Convert `$0` to kebab-case for the file name (`UserCard` → `user-card`).
2. Write `src/components/<kebab-name>.tsx`: a named export `$0`, built from the primitives in `src/components/ui/`. If a primitive is missing, add it with `pnpm dlx shadcn@latest add <primitive>`.
3. Write `src/components/<kebab-name>.test.tsx` beside it.
4. Run `pnpm test`.

Match `src/components/site-header.tsx` and `src/components/site-header.test.tsx`: Server Component unless it needs state, effects, handlers or browser APIs; imports via `@/`; test renders with `renderToStaticMarkup` and asserts on the HTML.

Don't create or update a barrel (`index.ts`) file: this project imports components by path.

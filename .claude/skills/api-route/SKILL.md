---
name: api-route
description: Create a Next.js API route in src/app/api/<name>/ with Zod request and response schemas and tests. Use when adding an API endpoint.
argument-hint: <name> [methods]
---

Create the `$0` API route. Methods: every word after the name in `$ARGUMENTS` (default `GET`).

If `zod` isn't in `package.json`, run `pnpm add zod` first.

Create 3 files in `src/app/api/$0/`:

1. `types.ts`: a Zod schema for each method's request and response, with types inferred via `z.infer`.
2. `route.ts`: one exported function per method (`GET`, `POST`, …). Parse the input (query params for `GET`/`DELETE`, JSON body otherwise) with `safeParse`; on failure return `Response.json({ issues: result.error.issues }, { status: 400 })`. Answer 404 for a missing resource and 409 for a conflict. Match `src/app/api/health/route.ts`.
3. `route.test.ts`: one test per method, plus one test with invalid input that expects 400 and the issues. Call the handlers directly with a `new Request(...)`.

Run `pnpm test`.

This project is a math worksheet website built with Astro. It provides printable or interactive math practice content for learners.

## Worksheet data

Structured content lives under `src/data/` (not one big JSON file):

- **`catalog.json`** — grade/level navigation (`id`, `name`, `file` per level).
- **`levels/grade-{g}-level-{l}.json`** — worksheets for that level only.
- **`generate-worksheets.mjs`** — writes both; run `npm run generate:worksheets`.

Schema: each worksheet has a single `op` (`+` or `-`); each problem is `[a, b]` (no answers in JSON). See `.cursor/rules/worksheet-data.mdc` for full conventions.

Runtime: `src/lib/worksheets.ts` merges catalog + level files into `grades` for pages.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

This project is a math worksheet website built with Astro. It provides printable or interactive math practice content for learners.

## Curriculum hierarchy

**Grade → Topic → Skill → Worksheet** (never “Level” under a grade).

- **`src/data/curriculum.mjs`** — source of truth for the K–5 curriculum tree and per-skill `recipe` configs (also emitted as `curriculum.json` on generate).
- **`src/data/problem-recipes.mjs`** — problem generators (10-worksheet arc per skill).
- **`src/data/catalog.json`** — navigation index (generated).
- **`src/data/skills/{grade}-{topic}-{skill}.json`** — ten worksheets per skill (generated).
- **`src/data/generate-worksheets.mjs`** — reads curriculum, writes catalog + skill files. Run `npm run generate:worksheets`.

Schema: each worksheet has one `op` (`+` or `-`); each problem is `[a, b]`. Answers are not in JSON (checked client-side via `public/app.js`).

Runtime: `src/lib/worksheets.ts` merges catalog + skill JSON for pages.

## Static assets

- `public/style.css` — shared styles (one cached file for all pages).
- `public/app.js` — worksheet checker (reads `#worksheet-data` JSON on worksheet pages).

## URLs (static `build.format: 'file'`)

- `/index.html` — home
- `/grade-1.html` — grade hub
- `/grade-1/addition.html` — topic hub
- `/grade-1/addition/adding-1.html` — skill hub (worksheets 1–10)
- `/grade-1/addition/adding-1/worksheet-1.html` — worksheet

## Testing

- `npm run test:pages` — after `build`, validates all 1,347 HTML files (links, worksheet embed JSON).
- `npm run test:e2e` — Playwright smoke (navigation, keypad, one worksheet per grade).
- `npm test` — `build` + both layers.

## Deployment

Published at **https://artemtek.github.io/math/** via GitHub Pages. Pushes to `dev` run `.github/workflows/deploy-pages.yml` (`SITE_BASE=/math/`).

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
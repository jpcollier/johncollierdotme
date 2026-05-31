# johncollier.me

Personal website for John Collier — a static [Astro](https://astro.build) site
deployed on Netlify. Ported from the Claude Design prototype in `design-source/`
(see `plan.md` for the full spec).

## Develop

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # static build to dist/
npm run preview  # serve the production build locally
```

## Stack

- **Astro** (static output, no SSR adapter) — file-based routes, near-zero JS.
- **`@astrojs/mdx`** — the `writing` content collection (`src/content/writing/*.mdx`).
- **`@astrojs/react`** + **Observable Plot** — interactive blog figures, shipped
  only on posts that place a `client:*` island (e.g. the chart in
  `trains-less-mysterious.mdx`). Core pages and prose-only posts ship no framework JS.
- View Transitions (`<ClientRouter />`) + an `IntersectionObserver` reveal script
  reproduce the prototype's page fade and staggered scroll reveals.

## Layout

- `src/styles/tokens.css` — the Collier design system, verbatim from
  `design-source/colors_and_type.css` (font `@import` removed; fonts load via
  `<link>` in `Base.astro`).
- `src/styles/global.css` — page-level CSS from the prototype's `<style>` block.
- `src/data/` — typed CV / projects / profile content.
- `src/content/writing/` — blog posts (MDX).
- `src/components/`, `src/layouts/`, `src/pages/` — UI and routes.

## Deploy

Netlify, static (`netlify.toml`): `npm run build` → publish `dist`. The repo
auto-detects as Astro; no adapter needed.

## Source materials

`design-source/` holds the original prototype this build ports — the design
tokens, the prototype HTML (source of all page CSS and copy), brand assets, and
font notes. See `plan.md` for the full implementation spec and settled decisions.

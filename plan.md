# Implementation Plan — John Collier Personal Website (Astro + Netlify)

Porting the Claude Design prototype `Personal Website.html` into a production
Astro site, deployed on Netlify.

> **Source materials — read first.** Everything this plan ports lives in
> `./design-source/` next to this file. **Copy tokens and lift styles/content
> from there; do not author content from scratch.**
> - `design-source/colors_and_type.css` — the design tokens (use verbatim).
> - `design-source/Personal Website.html` — the prototype. Its `<style>` block
>   is the source of all page CSS; its JS constants (`STMT`, `RESUME_SUMMARY`,
>   `CV_WORK`, `CV_EDU`, `CV_SKILLS`, `PROJECTS`, `WRITING`) are the source of all
>   copy, including the three blog posts' full prose and quote blocks. Reproduce
>   text exactly (em dashes, the "present" highlight, etc.).
> - `design-source/assets/` — `monogram.svg`, `wordmark.svg`, plus `isotype/` and
>   `roundels/` if needed for the masthead badge.
> - `design-source/fonts-README.md` — font choices and the substitution rationale.

---

## 1. What the prototype actually is

A single self-contained HTML file that:

- Loads **React 18 + ReactDOM + Babel-standalone from CDNs** and compiles JSX in
  the browser (`<script type="text/babel">`). This is fine for a one-file
  preview but is slow and not how we want to ship.
- Pulls design tokens from a sibling **`colors_and_type.css`** (color palette,
  type scale, spacing, motion, borders — the "Collier Design System").
- Loads **Inter, Inter Tight, IBM Plex Mono** via a Google Fonts `@import`.
- Renders **five views switched by React state**, not URLs:
  `intro → resume → projects → writing → post`.
- Hardcodes all content in JS constants: `STMT`, `RESUME_SUMMARY`, `CV_WORK`,
  `CV_EDU`, `CV_SKILLS`, `PROJECTS`, `WRITING` (the last with mixed
  paragraph/`quote` body blocks).
- Has two animation systems, both respecting `prefers-reduced-motion`:
  - **Page transition** — `.pv` fade/translate on every view change.
  - **Scroll reveal** — `[data-rv]` elements faded in via `IntersectionObserver`
    with staggered `--d` delays.

## 2. Architecture decision

**Recommended: idiomatic static Astro, no React shipped.**

The prototype's interactivity is trivial (navigate + reveal-on-scroll). None of
it needs a client-side framework. We convert the state-routed SPA into real
file-based routes and ship near-zero JS.

| Prototype concept            | Astro equivalent                                          |
| ---------------------------- | --------------------------------------------------------- |
| `page` state + `navigate()`  | File-based routes + real `<a>` links                      |
| `.pv` cross-page fade        | Astro **View Transitions** (`<ClientRouter />`)           |
| `[data-rv]` scroll reveal    | One small vanilla `<script>` re-run on `astro:page-load`  |
| React components             | `.astro` components (presentational)                      |
| `WRITING` array              | Astro **content collection** (MDX)                        |
| `CV_*`, `PROJECTS` arrays     | Typed **data files** (TS) or data collections             |
| interactive figures in posts | **MDX + framework island** hydrated per-component         |
| `colors_and_type.css`        | Global stylesheet, imported once                          |

**Why not just drop the React app in with `client:load`?** It works, but keeps
Babel/React in the bundle, loses real URLs (bad for SEO, sharing, back button),
and throws away Astro's main benefit. The site core stays framework-free; a
framework is introduced **only as an island** for interactive blog figures (see
§3 and Phase 4b), hydrated per-component on the posts that actually use one.

> Out of scope: the sibling `Congestion Pricing - Year One.html` is a separate
> animated canvas piece. Not part of this build unless you say otherwise.

## 3. Tech stack

- **Astro** (latest), `output: 'static'` (default).
- **No UI framework for the core site** — pages, layout, lists are all `.astro`.
- **`@astrojs/mdx`** — writing collection authored in `.mdx` so any post *can*
  embed components, while plain-prose posts stay just Markdown.
- **One framework integration for islands** — `@astrojs/react` (or Svelte/Solid;
  React chosen since the prototype was React, so charting examples port easily).
  This ships JS only for components explicitly marked with a `client:*` directive
  — i.e. only on posts that include an interactive figure.
- **Charting:** **Observable Plot** (`@observablehq/plot`) — concise grammar,
  clean defaults, easy to theme to the Swiss/mono/signal-red look, and it emits
  SVG so static figures need no client JS at all. Drop to raw D3 only if a
  specific figure outgrows Plot's grammar. Static (non-interactive) figures are
  rendered as plain build-time SVG with zero JS; reserve hydrated islands for
  genuinely interactive ones (tooltips, toggles, sliders).
- **TypeScript** for data/content typing (`astro:content` + Zod schemas).
- **Fonts:** Google Fonts loaded via `<link rel="preconnect">` + stylesheet in
  `<head>` — **not** the CSS `@import` the prototype uses (it blocks render).
  Families: Inter (body/UI), Inter Tight (display), IBM Plex Mono (labels/data).
  Self-hosting via `@fontsource` is a later option, not this pass.
- **Deploy:** Netlify, static. No SSR adapter needed.

## 4. Project structure

```
collier-site/
├─ astro.config.mjs               # integrations: mdx(), react()
├─ netlify.toml
├─ package.json
├─ tsconfig.json
├─ public/
│  └─ (favicon, og image)
├─ src/
│  ├─ styles/
│  │  ├─ tokens.css               # = colors_and_type.css, verbatim
│  │  └─ global.css               # box-sizing, body reset, shared page CSS
│  ├─ data/
│  │  ├─ work.ts                  # CV_WORK
│  │  ├─ education.ts             # CV_EDU
│  │  ├─ skills.ts                # CV_SKILLS
│  │  ├─ projects.ts              # PROJECTS
│  │  └─ profile.ts               # STMT, RESUME_SUMMARY, name, initials
│  ├─ content/
│  │  ├─ config.ts                # `writing` collection schema (Zod)
│  │  └─ writing/
│  │     ├─ trains-less-mysterious.mdx
│  │     ├─ spreadsheet-is-the-policy.mdx
│  │     └─ notes-from-the-4-train.mdx
│  ├─ components/
│  │  ├─ Masthead.astro
│  │  ├─ Reveal.astro             # wrapper that emits data-rv + --d delay
│  │  ├─ NavStrip.astro           # intro 3-card grid
│  │  ├─ CvRow.astro / Experience.astro / SkillRow.astro
│  │  ├─ ProjectItem.astro
│  │  ├─ WritingRow.astro
│  │  └─ charts/                  # island components for blog figures
│  │     ├─ Figure.astro          # caption/frame wrapper, brand styling
│  │     └─ ExampleChart.tsx      # React + Observable Plot, hydrated client:visible
│  ├─ layouts/
│  │  └─ Base.astro               # <head>, fonts, ClientRouter, Masthead, .pv wrapper
│  └─ pages/
│     ├─ index.astro              # intro
│     ├─ resume.astro
│     ├─ projects.astro
│     ├─ writing/index.astro      # post list
│     └─ writing/[...slug].astro  # individual post + "next" nav
└─ ...
```

## 5. Implementation phases

### Phase 0 — Scaffold
1. `npm create astro@latest collier-site` → empty/minimal template, TS strict.
2. Add integrations: `npx astro add mdx react`. This should yield an
   `astro.config.mjs` like:
   ```js
   import { defineConfig } from 'astro/config';
   import mdx from '@astrojs/mdx';
   import react from '@astrojs/react';

   export default defineConfig({
     integrations: [mdx(), react()],
     // output: 'static' is the default — no adapter needed
   });
   ```
   Add `netlify.toml` (see §7). Commit a clean baseline.
3. Drop `colors_and_type.css` in as `src/styles/tokens.css` **unchanged**, plus a
   `global.css` holding the `*{box-sizing}` reset and the page-level CSS that
   currently lives in the prototype's `<style>` block (masthead, intro, nav-strip,
   sub-page, resume, projects, writing, post, reveal, responsive). Import both in
   `Base.astro`.

### Phase 1 — Layout & design system
4. Build `Base.astro`: `<head>` with meta, title, font loading, both
   stylesheets, and `<ClientRouter />` for view transitions. Render `<Masthead />`
   then a `.pv`-wrapped `<slot />`.
5. Build `Masthead.astro`: logo badge + name links to `/`; a context "back"
   link shown on every page except home (`← Back`, or `← All writing` on a post).
   Drive this off the current path.
6. Verify tokens render: cream `--bg`, ink text, signal-red accent, the three
   font families.

### Phase 2 — Content modeling
7. Move `CV_WORK / CV_EDU / CV_SKILLS / PROJECTS` and `STMT / RESUME_SUMMARY`
   into typed files under `src/data/`. Preserve exact copy (em dashes, the
   `present`/`now` highlight on current role).
8. Define the `writing` content collection in `src/content/config.ts`:
   ```ts
   import { defineCollection, z } from 'astro:content';

   const writing = defineCollection({
     type: 'content', // MDX/Markdown body
     schema: z.object({
       title: z.string(),
       note: z.string(),          // one-line dek for the list view
       tag: z.string(),           // e.g. "transit", "data", "misc"
       date: z.date(),            // frontmatter as YYYY-MM-DD
       read: z.string(),          // e.g. "5 min"
     }),
   });

   export const collections = { writing };
   ```
   One `.mdx` per post; the body prose is Markdown, with the option to import
   components for figures. Map the prototype's `{type:'quote'}` blocks to Markdown
   blockquotes (`>`), styled as `.post-quote`. First paragraph gets the
   `.post-lead` treatment. (The list view shows `note` + `date`; `read` and `date`
   appear in the post meta line.)

### Phase 3 — Pages
9. **`index.astro` (intro):** hero `Hi, I'm John.` with red period, `STMT`, and
   the three-card `NavStrip` linking to `/resume`, `/projects`, `/writing`.
10. **`resume.astro`:** Experience (`CV_WORK` → `Experience.astro`), Education
    (`CV_EDU` → `CvRow.astro`), Skills (`CV_SKILLS` → `SkillRow.astro`). The
    prototype's "Download full CV" button is **out of scope this pass** — omit it
    (keep the `.dl-btn` styles around for an easy later add).
11. **`projects.astro`:** map `PROJECTS` → `ProjectItem.astro` list.
12. **`writing/index.astro`:** `getCollection('writing')`, sort by date desc,
    render `WritingRow.astro` linking to each post.
13. **`writing/[...slug].astro`:** `getStaticPaths()` over the collection;
    render meta (`date · read`), title, the post body via `<Content />`, and a
    footer with **Next post** (wrap-around to first) + **← All writing**. Since
    posts are MDX, `<Content />` renders any embedded figure components inline.

### Phase 4 — Animation & motion
14. **Cross-page fade:** rely on Astro View Transitions for the SPA-like feel.
    Add a `transition:animate` fade on the main content wrapper to match `.pv`'s
    opacity+translateY easing, or keep a CSS fade triggered on `astro:page-load`.
15. **Scroll reveal:** port the `IntersectionObserver` logic into a single
    inline `<script>` in `Base.astro`. Re-initialize on `astro:page-load` (View
    Transitions don't re-run module scripts automatically). `Reveal.astro`
    wrapper emits `data-rv` + `style="--d:<ms>ms"` so the staggered delays carry
    over.
16. Confirm the `@media (prefers-reduced-motion: reduce)` rules survive (they're
    already in the CSS) so reveal/transition collapse to instant.

### Phase 4b — Interactive figures in posts (the "option to" goal)
The mechanism: MDX lets a post import and place components in the prose. Astro
ships JS only for components given a `client:*` directive, so prose-only posts
stay zero-JS and only figure-bearing posts hydrate — and only that figure.

17. **`Figure.astro`** — a static wrapper providing the branded frame: caption
    (mono, signal-red marker), optional source line, max-width matching
    `.post-prose`. Used by every figure, interactive or not.
18. **Static figures (zero JS):** run Observable Plot in the component frontmatter
    to produce SVG at build time (or hand-author SVG). Preferred default when a
    figure doesn't need interaction.
19. **Interactive figures (island):** a `.tsx` component (e.g. `ExampleChart.tsx`)
    that builds the plot with Observable Plot inside a `useEffect`/ref, placed in
    a post and marked `client:visible` so it hydrates when scrolled into view.
    Example post body:
    ```mdx
    import ExampleChart from '../../components/charts/ExampleChart.tsx';

    Prose leading into the data…

    <ExampleChart client:visible />

    …prose continues.
    ```
20. **Styling:** MDX-embedded components don't inherit `.post-prose` typography,
    so figure components pull directly from `tokens.css` (signal red, mono labels,
    cream ground) to stay on-brand. Give charts a `prefers-reduced-motion` guard
    and sensible mobile sizing.
21. Author one of the three seed posts with a sample chart to prove the path
    end-to-end; leave the other two as pure prose to confirm they ship no JS.

### Phase 5 — Polish & QA
22. Responsive sweep at the prototype's breakpoints (780px → single-column nav
    strip, 520px → stacked writing rows, 560px → single-column skills).
23. Add real `<title>`/meta description per page, favicon, OpenGraph.
24. Lighthouse/axe pass; verify the core site and prose-only posts ship no
    framework JS, and that figure islands hydrate only where used.
25. **Build gate (done = these pass):** `npm run build` completes with no errors,
    `npm run preview` renders all five route types (`/`, `/resume`, `/projects`,
    `/writing`, a post), and the inline view-transition + reveal animations work
    on navigation. Do not consider the task complete until this passes.

## 6. Faithfulness checklist (must match the prototype)

- [ ] Cream `--paper-100` ground, `--ink-900` text, `--signal-500` red accent.
- [ ] Inter Tight display headings with tight tracking; IBM Plex Mono for
      eyebrows/years/meta.
- [ ] Hero `clamp()` sizing and red period; nav-strip hover invert (dark bg,
      cream label, arrow nudge).
- [ ] Resume year column in mono signal-red; "present" role highlighted.
- [ ] Post lead paragraph larger; blockquote with left signal-red rule.
- [ ] Staggered reveal delays preserved; reduced-motion disables them.
- [ ] Cross-page fade present and smooth; back button + masthead behave per page.

## 7. Netlify deployment

Static build, no adapter. `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"
```

- Connect the repo in Netlify; it auto-detects Astro. View Transitions and the
  reveal script work on static hosting — no SSR required.
- If a dynamic feature is added later (forms, on-demand rendering), install
  `@astrojs/netlify` and set `output: 'server'`/`'hybrid'` then.
- Optional: a `_headers` file or `[[headers]]` block for long-cache on hashed
  assets and font preloading.

## 8. Decisions

All settled — build to these without pausing to ask.

- **Writing = MDX files.** Authored as Markdown, with the option to embed
  interactive figures per post.
- **Interactive charts/figures:** supported via MDX + a React island
  (`client:visible`), kept off prose-only posts. See Phase 4b.
- **Charting library:** Observable Plot (`@observablehq/plot`).
- **Island framework:** **React** (`@astrojs/react`) — matches the prototype so
  chart examples port cleanly.
- **Fonts:** **Google Fonts via `<link rel="preconnect">` + stylesheet** in
  `<head>` (Inter, Inter Tight, IBM Plex Mono). Not the CSS `@import` (slower),
  and not self-hosted for now. Self-hosting via `@fontsource` is a later option.
- **Download CV:** out of scope this pass (button omitted, `.dl-btn` styles
  retained for an easy later add).
- **Custom domain / analytics:** out of scope this pass.

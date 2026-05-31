# Fonts

This system uses **Google Fonts** loaded via `@import` in `colors_and_type.css`:

- **Inter** (weights 400, 500, 600, 700, 800) — body and UI
- **Inter Tight** (weights 500, 600, 700, 800, 900) — display
- **IBM Plex Mono** (weights 400, 500, 600) — code, data tables, schedules

No `.woff2` files are bundled — the CDN load is fine for personal-site use.

## Substitution flag

The brand calls for **Helvetica Neue** / **Akzidenz-Grotesk** (Swiss International Style canon). Both are paid faces with restrictive web-embed licenses.

**Inter** and **Inter Tight** are the closest free substitutes — same neo-grotesque DNA, very similar x-height and aperture, marginally more humanist in the lowercase `a` and `g`. Setting tracking to `-0.02em` on display sizes (already done in the tokens file) gets it visually within a hair of Helvetica.

To swap in real Helvetica/Akzidenz:

1. Drop `.woff2` files into this folder.
2. Add `@font-face` declarations at the top of `colors_and_type.css`.
3. Adjust `--font-sans` and `--font-display` in `:root` to put your face first in the stack.

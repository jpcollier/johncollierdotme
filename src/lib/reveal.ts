/**
 * Reveal-on-scroll attributes, ported from the prototype's `rv()` helper.
 * Spread onto any element to opt it into the IntersectionObserver reveal
 * with a staggered delay: `<h1 {...rv(60)}>`. The matching CSS lives in
 * global.css (`[data-rv]`) and the observer is wired up in Base.astro.
 */
export const rv = (delay = 0): { 'data-rv': string; style: string } => ({
  'data-rv': '',
  style: `--d:${delay}ms`,
});

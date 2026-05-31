import { useEffect, useRef, useState } from 'react';
import * as Plot from '@observablehq/plot';

// Brand tokens, mirrored from tokens.css so the SVG stays on-brand.
const SIGNAL = '#C8102E';
const INK = '#111111';
const INK_MUTED = '#555555';
const RULE_SOFT = '#DAD4C3';

// Illustrative weekday vehicle entries into the congestion zone (thousands).
const DATA = [
  { day: 'Mon', entries: 142 },
  { day: 'Tue', entries: 156 },
  { day: 'Wed', entries: 161 },
  { day: 'Thu', entries: 158 },
  { day: 'Fri', entries: 149 },
];

/**
 * Interactive figure island. Hydrated `client:visible`, so it ships JS only on
 * posts that place it. Observable Plot emits an SVG; we re-render on container
 * resize for sensible mobile sizing. The chart itself is static SVG (no motion),
 * so it already respects `prefers-reduced-motion`.
 */
export default function ExampleChart() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(600);

  // Track container width for responsive sizing.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w) setWidth(w);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // (Re)draw the plot whenever the width changes.
  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const chart = Plot.plot({
      width,
      height: Math.max(180, Math.round(width * 0.5)),
      marginLeft: 44,
      marginBottom: 34,
      style: {
        background: 'transparent',
        color: INK_MUTED,
        fontFamily: '"IBM Plex Mono", "SF Mono", Menlo, Consolas, monospace',
        fontSize: '11px',
      },
      x: { label: null, tickSize: 0, domain: DATA.map((d) => d.day) },
      y: {
        label: 'entries (thousands)',
        labelArrow: false,
        grid: true,
        ticks: 4,
      },
      marks: [
        Plot.barY(DATA, {
          x: 'day',
          y: 'entries',
          fill: SIGNAL,
          insetLeft: 6,
          insetRight: 6,
          tip: true,
        }),
        Plot.ruleY([0], { stroke: INK }),
        Plot.gridY({ stroke: RULE_SOFT, strokeOpacity: 1 }),
      ],
    });
    el.append(chart);
    return () => chart.remove();
  }, [width]);

  return (
    <div ref={wrapRef}>
      <div ref={chartRef} />
    </div>
  );
}

import { useEffect, useState, type ReactElement } from 'react';

export interface TooltipState {
  x: number;
  y: number;
  label: string;
  value: string;
}

export function smoothPath(points: Array<[number, number]>): string {
  if (!points.length) return '';
  let d = `M${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i - 1] ?? points[i];
    const b = points[i];
    const c = points[i + 1];
    const e = points[i + 2] ?? c;
    const cp1x = b[0] + (c[0] - a[0]) / 6;
    const cp1y = b[1] + (c[1] - a[1]) / 6;
    const cp2x = c[0] - (e[0] - b[0]) / 6;
    const cp2y = c[1] - (e[1] - b[1]) / 6;
    d += ` C${cp1x.toFixed(2)} ${cp1y.toFixed(2)} ${cp2x.toFixed(2)} ${cp2y.toFixed(2)} ${c[0].toFixed(2)} ${c[1].toFixed(2)}`;
  }
  return d;
}

/** Triggers a re-render whenever Ember theme polarity or accent changes. */
export function useThemeTick(): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handler = () => setTick((t) => t + 1);
    document.addEventListener('ember:themechange', handler);
    return () => document.removeEventListener('ember:themechange', handler);
  }, []);
  return tick;
}

export function cssVar(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  return window.getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export function ChartTooltip({ tooltip }: { tooltip: TooltipState | null }): ReactElement | null {
  if (!tooltip) return null;
  return (
    <div
      className="eb-tooltip is-visible"
      style={{ left: tooltip.x, top: tooltip.y }}
      role="tooltip"
    >
      <b>{tooltip.value}</b>
      {tooltip.label ? <span>{tooltip.label}</span> : null}
    </div>
  );
}

import { useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { ChartTooltip, type TooltipState } from './shared';

export interface DonutPart {
  name: string;
  value: number;
}

export interface DonutChartProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  parts: DonutPart[];
  unit?: string;
  otherLabel?: string;
  ariaLabel?: string;
  emptyText?: string;
  className?: string;
}

const SLOTS = ['var(--data-1)', 'var(--data-2)', 'var(--data-3)', 'var(--data-4)', 'var(--data-5)', 'var(--data-6)'];
const OTHER_COLOR = 'var(--data-other)';

export function DonutChart({
  title,
  subtitle,
  parts,
  unit = '',
  otherLabel = 'Other',
  ariaLabel = 'Part-to-whole allocation chart',
  emptyText = 'No data for this view.',
  className,
}: DonutChartProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const sorted = [...parts].sort((a, b) => b.value - a.value);
  const folded = sorted.length > SLOTS.length;
  const normalized: DonutPart[] = folded
    ? [
        ...sorted.slice(0, SLOTS.length - 1),
        { name: otherLabel, value: sorted.slice(SLOTS.length - 1).reduce((s, p) => s + p.value, 0) },
      ]
    : sorted;

  const total = normalized.reduce((s, p) => s + p.value, 0);
  const R = 87;
  const W = 26;
  const C = 2 * Math.PI * R;
  const GAP = normalized.length > 1 ? 3 : 0;

  let cum = 0;

  return (
    <section className={cx('eb-chart-card', className)}>
      {title || subtitle ? (
        <div className="eb-chart-card__head">
          {title ? <h3 className="eb-chart-card__title">{title}</h3> : null}
          {subtitle ? <span className="eb-chart-card__sub">{subtitle}</span> : null}
        </div>
      ) : null}

      {!normalized.length || total <= 0 ? (
        <p className="eb-body-s" style={{ textAlign: 'center', padding: '24px 0' }}>
          {emptyText}
        </p>
      ) : (
        <div className="eb-donut-body">
          <svg viewBox="0 0 200 200" className="eb-donut-svg" role="img" aria-label={ariaLabel}>
            {normalized.map((p, i) => {
              const col = folded && i === normalized.length - 1 ? OTHER_COLOR : SLOTS[i];
              const share = p.value / total;
              const len = share * C;
              const dash = Math.max(len - GAP, 0);
              const offset = -cum;
              cum += len;

              return (
                <circle
                  key={p.name}
                  cx={100}
                  cy={100}
                  r={R}
                  fill="none"
                  stroke={col}
                  strokeWidth={W}
                  strokeDasharray={`${dash} ${C - dash}`}
                  strokeDashoffset={offset}
                  transform="rotate(-90 100 100)"
                  style={{ cursor: 'pointer', transition: 'opacity 140ms ease' }}
                  onPointerMove={(ev) =>
                    setTooltip({
                      x: ev.clientX,
                      y: ev.clientY,
                      label: p.name,
                      value: `${(share * 100).toFixed(1)}% · ${p.value.toLocaleString()}${unit}`,
                    })
                  }
                  onPointerLeave={() => setTooltip(null)}
                />
              );
            })}
          </svg>

          <ul className="eb-donut-legend">
            {normalized.map((p, i) => {
              const col = folded && i === normalized.length - 1 ? OTHER_COLOR : SLOTS[i];
              const share = p.value / total;
              return (
                <li key={p.name}>
                  <span className="eb-donut-legend__name">
                    <i className="eb-donut-legend__dot" style={{ background: col }} />
                    <span>{p.name}</span>
                  </span>
                  <span className="eb-donut-legend__val">
                    {p.value.toLocaleString()}
                    {unit}
                    <b>{(share * 100).toFixed(1)}</b> %
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <ChartTooltip tooltip={tooltip} />
    </section>
  );
}

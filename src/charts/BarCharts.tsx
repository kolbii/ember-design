import { useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { ChartTooltip, type TooltipState } from './shared';

export interface VerticalBarDatum {
  label: string;
  value: number;
  compare?: number;
  highlight?: boolean;
}

export interface BarChartVerticalProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  headerRight?: ReactNode;
  data: VerticalBarDatum[];
  unit?: string;
  max?: number;
  primaryLabel?: string;
  compareLabel?: string;
  showValues?: boolean;
  ariaLabel?: string;
  width?: number;
  height?: number;
  className?: string;
}

export function BarChartVertical({
  title,
  subtitle,
  headerRight,
  data,
  unit = '',
  max,
  primaryLabel = 'Current',
  compareLabel = 'Prev',
  showValues = true,
  ariaLabel = 'Vertical bar chart',
  width = 420,
  height = 190,
  className,
}: BarChartVerticalProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const T = 22;
  const B = height - 28;
  const L = 12;
  const R = width - 12;

  const hasCompare = data.some((d) => d.compare != null);
  const maxVal = max ?? Math.max(...data.map((d) => Math.max(d.value, d.compare ?? 0)), 1) * 1.12;
  const slotW = (R - L) / Math.max(1, data.length);
  const barW = Math.min(hasCompare ? 18 : 30, slotW * (hasCompare ? 0.34 : 0.56));
  const gap = 4;

  return (
    <section className={cx('eb-chart-card', className)}>
      {title || subtitle || headerRight ? (
        <div className="eb-chart-card__head">
          <div>
            {title ? <h3 className="eb-chart-card__title">{title}</h3> : null}
            {subtitle ? <span className="eb-chart-card__sub">{subtitle}</span> : null}
          </div>
          {headerRight}
        </div>
      ) : null}

      <svg viewBox={`0 0 ${width} ${height}`} className="eb-chart-svg" role="img" aria-label={ariaLabel}>
        <line x1={0} y1={T} x2={width} y2={T} className="eb-bar-grid" />
        <line x1={0} y1={(T + B) / 2} x2={width} y2={(T + B) / 2} className="eb-bar-grid" />
        <line x1={0} y1={B} x2={width} y2={B} className="eb-bar-base" />

        {data.map((d, i) => {
          const cxPos = L + slotW * i + slotW / 2;
          const h1 = Math.max(2, ((B - T) * d.value) / (maxVal || 1));
          const y1 = B - h1;

          if (hasCompare && d.compare != null) {
            const h2 = Math.max(2, ((B - T) * d.compare) / (maxVal || 1));
            return (
              <g key={d.label}>
                <rect
                  x={cxPos - barW - gap / 2}
                  y={y1}
                  width={barW}
                  height={h1}
                  rx={4}
                  className="eb-bar-rect"
                  onPointerMove={(ev) =>
                    setTooltip({ x: ev.clientX, y: ev.clientY, label: `${d.label} (${primaryLabel})`, value: `${d.value}${unit}` })
                  }
                  onPointerLeave={() => setTooltip(null)}
                />
                <rect
                  x={cxPos + gap / 2}
                  y={B - h2}
                  width={barW}
                  height={h2}
                  rx={4}
                  className="eb-bar-rect eb-bar-rect--muted"
                  onPointerMove={(ev) =>
                    setTooltip({ x: ev.clientX, y: ev.clientY, label: `${d.label} (${compareLabel})`, value: `${d.compare}${unit}` })
                  }
                  onPointerLeave={() => setTooltip(null)}
                />
                <text x={cxPos} y={height - 8} textAnchor="middle" className="eb-bar-label">
                  {d.label}
                </text>
              </g>
            );
          }

          return (
            <g key={d.label}>
              <rect
                x={cxPos - barW / 2}
                y={y1}
                width={barW}
                height={h1}
                rx={5}
                className={cx('eb-bar-rect', d.highlight === false && 'eb-bar-rect--muted')}
                onPointerMove={(ev) => setTooltip({ x: ev.clientX, y: ev.clientY, label: d.label, value: `${d.value}${unit}` })}
                onPointerLeave={() => setTooltip(null)}
              />
              {showValues ? (
                <text x={cxPos} y={y1 - 6} textAnchor="middle" className="eb-bar-value">
                  {d.value}
                  {unit}
                </text>
              ) : null}
              <text x={cxPos} y={height - 8} textAnchor="middle" className="eb-bar-label">
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
      <ChartTooltip tooltip={tooltip} />
    </section>
  );
}

export interface HorizontalBarDatum {
  label: string;
  value: number;
  target?: number;
  sub?: string;
  tone?: 'accent' | 'secondary' | 'neutral';
}

export interface BarChartHorizontalProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  headerRight?: ReactNode;
  data: HorizontalBarDatum[];
  max?: number;
  unit?: string;
  className?: string;
}

export function BarChartHorizontal({
  title,
  subtitle,
  headerRight,
  data,
  max,
  unit = '',
  className,
}: BarChartHorizontalProps) {
  const maxVal = max ?? Math.max(...data.map((d) => Math.max(d.value, d.target ?? 0)), 1);

  return (
    <section className={cx('eb-chart-card', className)}>
      {title || subtitle || headerRight ? (
        <div className="eb-chart-card__head">
          <div>
            {title ? <h3 className="eb-chart-card__title">{title}</h3> : null}
            {subtitle ? <span className="eb-chart-card__sub">{subtitle}</span> : null}
          </div>
          {headerRight}
        </div>
      ) : null}
      <div className="eb-hbar-list">
        {data.map((d) => {
          const pct = Math.min(100, Math.max(0, (d.value / maxVal) * 100));
          return (
            <div key={d.label} className="eb-hbar-row">
              <div className="eb-hbar-meta">
                <span className="eb-hbar-meta__label">{d.label}</span>
                <span className="eb-hbar-meta__val">
                  {d.value}
                  {unit}
                  {d.sub ? <span className="eb-hbar-meta__sub">{d.sub}</span> : null}
                </span>
              </div>
              <div className="eb-hbar-track" role="progressbar" aria-valuenow={d.value} aria-valuemin={0} aria-valuemax={maxVal} aria-label={d.label}>
                <div
                  className={cx(
                    'eb-hbar-fill',
                    d.tone === 'secondary' && 'eb-hbar-fill--secondary',
                    d.tone === 'neutral' && 'eb-hbar-fill--neutral'
                  )}
                  style={{ width: `${pct.toFixed(1)}%` }}
                />
                {d.target != null ? (
                  <span
                    className="eb-hbar-target"
                    style={{ left: `${Math.min(100, (d.target / maxVal) * 100).toFixed(1)}%` }}
                    title={`Target: ${d.target}${unit}`}
                  />
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

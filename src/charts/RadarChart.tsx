import { useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { ChartTooltip, type TooltipState } from './shared';

export interface RadarAxis {
  label: string;
  value: number;
  target?: number;
}

export interface RadarChartProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  axes: RadarAxis[];
  max?: number;
  currentLabel?: string;
  targetLabel?: string;
  className?: string;
}

export function RadarChart({
  title,
  subtitle,
  axes,
  max = 100,
  currentLabel = 'Current',
  targetLabel = 'Target',
  className,
}: RadarChartProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const CX = 157;
  const CY = 142;
  const R = 92;
  const STEPS = 5;
  const TICK = 8;
  const N = axes.length;

  const pt = (i: number, r: number): [number, number] => {
    const a = ((-90 + (360 * i) / N) * Math.PI) / 180;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  };
  const rr = (v: number) => (R * Math.min(max, Math.max(0, v))) / (max || 1);
  const poly = (fn: (x: RadarAxis) => number) =>
    axes.map((x, i) => pt(i, fn(x)).map((n) => n.toFixed(1)).join(',')).join(' ');

  const hasTarget = axes.some((a) => a.target != null);

  return (
    <section className={cx('eb-chart-card', className)}>
      {title || subtitle ? (
        <div className="eb-chart-card__head">
          {title ? <h3 className="eb-chart-card__title">{title}</h3> : null}
          <span className="eb-chart-card__sub">{subtitle ?? `0–${max} scale`}</span>
        </div>
      ) : null}

      <svg
        viewBox="0 0 314 286"
        className="eb-chart-svg"
        role="img"
        aria-label={`${typeof title === 'string' ? title : 'Radar chart'} (0–${max}): ${axes.map((a) => `${a.label} ${a.value}`).join(', ')}`}
      >
        {N >= 3 ? (
          <>
            <polygon points={poly(() => R)} className="eb-r-grid" />
            {axes.map((x, i) => {
              const a = ((-90 + (360 * i) / N) * Math.PI) / 180;
              const dx = (-Math.sin(a) * TICK) / 2;
              const dy = (Math.cos(a) * TICK) / 2;
              return (
                <g key={x.label}>
                  {Array.from({ length: STEPS }, (_, s) => {
                    const k = s + 1;
                    const p = pt(i, (R * k) / STEPS);
                    const on = (max * k) / STEPS <= x.value;
                    return (
                      <line
                        key={k}
                        x1={p[0] - dx}
                        y1={p[1] - dy}
                        x2={p[0] + dx}
                        y2={p[1] + dy}
                        className={cx('eb-r-tick', on && 'is-on')}
                      />
                    );
                  })}
                </g>
              );
            })}

            {hasTarget ? (
              <polygon points={poly((x) => rr(x.target ?? x.value))} className="eb-r-target" />
            ) : null}

            <polygon points={poly((x) => rr(x.value))} className="eb-r-area" />

            {axes.map((x, i) => {
              const dp = pt(i, rr(x.value));
              const lp = pt(i, R + 16);
              const dx = lp[0] - CX;
              const dy = lp[1] - CY;
              const anchor = Math.abs(dx) < 6 ? 'middle' : dx > 0 ? 'start' : 'end';
              const y = Math.abs(dx) < 6 ? (dy < 0 ? lp[1] - 16 : lp[1] + 10) : lp[1] - 2;

              return (
                <g key={x.label}>
                  <circle
                    cx={dp[0]}
                    cy={dp[1]}
                    r={3.8}
                    className="eb-r-dot"
                    style={{ cursor: 'pointer' }}
                    onPointerMove={(ev) =>
                      setTooltip({
                        x: ev.clientX,
                        y: ev.clientY,
                        label: x.label,
                        value: `${Math.round(x.value)}${x.target != null ? ` / target ${x.target}` : ''}`,
                      })
                    }
                    onPointerLeave={() => setTooltip(null)}
                  />
                  <text x={lp[0]} y={y} textAnchor={anchor} className="eb-r-name">
                    {x.label}
                  </text>
                  <text x={lp[0]} y={y + 16} textAnchor={anchor} className="eb-r-val">
                    {Math.round(x.value)}
                  </text>
                </g>
              );
            })}
          </>
        ) : (
          <text x={CX} y={CY} textAnchor="middle" fill="var(--subtle)" fontSize={12}>
            Provide at least 3 axes
          </text>
        )}
      </svg>

      <div className="eb-chart-legend">
        <span className="eb-chart-legend__item">
          <i className="eb-chart-legend__line" />
          {currentLabel}
        </span>
        {hasTarget ? (
          <span className="eb-chart-legend__item">
            <i className="eb-chart-legend__line eb-chart-legend__line--dash" />
            {targetLabel}
          </span>
        ) : null}
      </div>
      <ChartTooltip tooltip={tooltip} />
    </section>
  );
}

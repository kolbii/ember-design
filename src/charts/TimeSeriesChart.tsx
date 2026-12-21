import { useId, useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { ChartTooltip, smoothPath, useThemeTick, type TooltipState } from './shared';

export interface TimeSeriesChartProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  headerRight?: ReactNode;
  series: number[];
  secondary?: number[];
  labels?: string[];
  unit?: string;
  decimals?: number;
  min?: number;
  max?: number;
  target?: number;
  targetLabel?: string;
  colorVar?: string;
  secondaryColorVar?: string;
  showStats?: boolean;
  area?: boolean;
  areaOpacity?: number;
  emptyText?: string;
  ariaLabel?: string;
  className?: string;
  width?: number;
  height?: number;
}

function TimeSeriesBase({
  title,
  subtitle,
  headerRight,
  series,
  secondary,
  labels = [],
  unit = '',
  decimals = 1,
  min,
  max,
  target,
  targetLabel = 'Target',
  colorVar = '--accent',
  secondaryColorVar = '--mist',
  showStats = true,
  area = false,
  areaOpacity = 0.3,
  emptyText = 'Not enough data yet',
  ariaLabel = 'Time series chart',
  className,
  width = 420,
  height = 168,
}: TimeSeriesChartProps) {
  useThemeTick();
  const gradId = useId();
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  const T = 22;
  const B = height - 24;
  const L = 8;
  const R = width - 10;
  const midY = (T + B) / 2;

  const fmt = (v: number) => `${v.toFixed(decimals)}${unit}`;

  const sMin = series.length ? Math.min(...series, ...(target != null ? [target] : [])) : 0;
  const sMax = series.length ? Math.max(...series, ...(target != null ? [target] : [])) : 1;
  const pad = (sMax - sMin) * 0.16 || 1;
  const lo = min ?? sMin - pad;
  const hi = max ?? sMax + pad;
  const range = hi - lo || 1;

  const px = (i: number) => L + ((R - L) * i) / Math.max(1, series.length - 1);
  const py = (v: number) => B - ((B - T) * (v - lo)) / range;
  const pts: Array<[number, number]> = series.map((v, i) => [px(i), py(v)]);
  const lineD = smoothPath(pts);
  const last = pts[pts.length - 1];

  const secPts: Array<[number, number]> =
    secondary && secondary.length === series.length ? secondary.map((v, i) => [px(i), py(v)]) : [];

  const labelFor = (i: number) => {
    if (!labels.length) return `#${i + 1}`;
    if (labels.length === series.length) return labels[i];
    const idx = Math.round((i / Math.max(1, series.length - 1)) * (labels.length - 1));
    return labels[idx];
  };

  const labelIndices: number[] = [];
  if (labels.length) {
    const step = Math.max(1, Math.floor((labels.length - 1) / 4));
    for (let i = 0; i < labels.length; i += step) labelIndices.push(i);
    if (labelIndices[labelIndices.length - 1] !== labels.length - 1) labelIndices.push(labels.length - 1);
  }
  const lx = (idx: number) => L + ((R - L) * idx) / Math.max(1, labels.length - 1);

  const avg = series.length ? series.reduce((a, b) => a + b, 0) / series.length : 0;
  const strokeColor = `var(${colorVar})`;

  const svg = (
    <svg viewBox={`0 0 ${width} ${height}`} className="eb-chart-svg" role="img" aria-label={ariaLabel}>
      <defs>
        {area ? (
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: strokeColor, stopOpacity: areaOpacity }} />
            <stop offset="100%" style={{ stopColor: strokeColor, stopOpacity: 0 }} />
          </linearGradient>
        ) : null}
      </defs>

      <line x1={0} y1={T} x2={width} y2={T} stroke="var(--hairline)" />
      <line x1={0} y1={midY} x2={width} y2={midY} stroke="var(--hairline)" />
      <line x1={0} y1={B} x2={width} y2={B} stroke="var(--hairline-strong)" />

      {!series.length ? (
        <text x={width / 2} y={midY + 4} textAnchor="middle" fill="var(--subtle)" fontSize={12}>
          {emptyText}
        </text>
      ) : (
        <>
          {area && last ? (
            <path d={`${lineD} L${last[0].toFixed(2)} ${B} L${pts[0][0].toFixed(2)} ${B} Z`} fill={`url(#${gradId})`} />
          ) : null}

          {target != null ? (
            <>
              <line x1={0} y1={py(target)} x2={width} y2={py(target)} stroke="var(--ink)" strokeWidth={1.25} strokeDasharray="3 5" />
              <text x={2} y={py(target) - 6} fill="var(--ink-soft)" fontSize={11}>
                {targetLabel} {target}
                {unit}
              </text>
            </>
          ) : null}

          {secPts.length ? (
            <path
              d={smoothPath(secPts)}
              fill="none"
              stroke={`var(${secondaryColorVar})`}
              strokeWidth={2}
              strokeLinecap="round"
              opacity={0.9}
            />
          ) : null}

          <path d={lineD} fill="none" stroke={strokeColor} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />

          {pts.map((p, i) => (
            <circle
              key={i}
              cx={p[0]}
              cy={p[1]}
              r={10}
              fill="transparent"
              style={{ cursor: 'pointer' }}
              onPointerEnter={(ev) => setTooltip({ x: ev.clientX, y: ev.clientY, label: labelFor(i), value: fmt(series[i]) })}
              onPointerMove={(ev) => setTooltip({ x: ev.clientX, y: ev.clientY, label: labelFor(i), value: fmt(series[i]) })}
              onPointerLeave={() => setTooltip(null)}
            />
          ))}

          {last ? (
            <>
              <circle cx={last[0]} cy={last[1]} r={9} fill={strokeColor} fillOpacity={0.2} />
              <circle cx={last[0]} cy={last[1]} r={4.5} fill="var(--ink)" stroke={strokeColor} strokeWidth={2.4} />
              <text
                x={last[0]}
                y={Math.max(12, last[1] - 13)}
                textAnchor="end"
                fill="var(--ink)"
                fontSize={12.5}
                fontWeight={600}
              >
                {fmt(series[series.length - 1])}
              </text>
            </>
          ) : null}

          {labelIndices.map((idx) => (
            <text
              key={idx}
              x={lx(idx)}
              y={height - 5}
              textAnchor={idx === 0 ? 'start' : idx === labels.length - 1 ? 'end' : 'middle'}
              fill="var(--subtle)"
              fontSize={11}
            >
              {labels[idx]}
            </text>
          ))}
        </>
      )}
    </svg>
  );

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
      {showStats && series.length ? (
        <div className="eb-chart-stats">
          <span>
            Min <b>{fmt(Math.min(...series))}</b>
          </span>
          <span>
            Avg <b>{fmt(avg)}</b>
          </span>
          <span>
            Max <b>{fmt(Math.max(...series))}</b>
          </span>
        </div>
      ) : null}
      {svg}
      <ChartTooltip tooltip={tooltip} />
    </section>
  );
}

export function LineChart(props: Omit<TimeSeriesChartProps, 'area'>) {
  return <TimeSeriesBase {...props} area={false} />;
}

export function AreaChart(props: Omit<TimeSeriesChartProps, 'area'>) {
  return <TimeSeriesBase {...props} area />;
}

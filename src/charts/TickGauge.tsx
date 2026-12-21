import { cx } from '../utils/cx';

export interface GaugeLevel {
  to: number;
  label: string;
}

export interface TickGaugeProps {
  label?: string;
  value: number;
  min?: number;
  max?: number;
  unit?: string;
  decimals?: number;
  levels?: GaugeLevel[];
  className?: string;
}

const DEFAULT_LEVELS: GaugeLevel[] = [
  { to: 35, label: 'Low' },
  { to: 75, label: 'Optimal' },
  { to: 100, label: 'High' },
];

export function TickGauge({
  label = 'Metric',
  value,
  min = 0,
  max = 100,
  unit = '%',
  decimals = 0,
  levels = DEFAULT_LEVELS,
  className,
}: TickGaugeProps) {
  const CX = 140;
  const CY = 140;
  const SWEEP = 240;
  const GAP = 4;
  const PITCH = 6;
  const range = max - min || 1;
  const v = Math.min(max, Math.max(min, value));

  const ang = (x: number) => -SWEEP / 2 + (SWEEP * (x - min)) / range;
  const pt = (a: number, r: number): [number, number] => {
    const t = (a * Math.PI) / 180;
    return [CX + r * Math.sin(t), CY - r * Math.cos(t)];
  };

  let from = min;
  let current = levels[levels.length - 1];
  const segments = levels.map((lvl, i) => {
    const isCur = v >= from && (v < lvl.to || i === levels.length - 1);
    if (isCur) current = lvl;
    const a0 = ang(from) + (i ? GAP / 2 : 0);
    const a1 = ang(lvl.to) - (i < levels.length - 1 ? GAP / 2 : 0);
    const n = Math.max(2, Math.round((a1 - a0) / PITCH) + 1);
    const ticks = Array.from({ length: n }, (_, k) => {
      const a = a0 + ((a1 - a0) * k) / (n - 1);
      const on = a <= ang(v) + 0.01;
      const p1 = pt(a, 100);
      const p2 = pt(a, 114);
      return { p1, p2, cls: cx('eb-g-tick', on && (isCur ? 'is-on' : 'is-past')) };
    });
    const boundary = i < levels.length - 1 ? { pt: pt(ang(lvl.to), 129), label: Math.round(lvl.to) } : null;
    from = lvl.to;
    return { key: `${lvl.label}-${i}`, ticks, boundary };
  });

  const now1 = pt(ang(v), 94);
  const now2 = pt(ang(v), 120);
  const e0 = pt(-SWEEP / 2, 107);
  const e1 = pt(SWEEP / 2, 107);

  return (
    <div className={cx('eb-gauge-wrap', className)}>
      <svg
        viewBox="0 0 280 224"
        className="eb-gauge-svg"
        role="img"
        aria-label={`${label}: ${v.toFixed(decimals)}${unit}, ${current.label} (${min}–${max}${unit})`}
      >
        {segments.map((seg) => (
          <g key={seg.key}>
            {seg.ticks.map((t, idx) => (
              <line key={idx} x1={t.p1[0]} y1={t.p1[1]} x2={t.p2[0]} y2={t.p2[1]} className={t.cls} />
            ))}
            {seg.boundary ? (
              <text x={seg.boundary.pt[0]} y={seg.boundary.pt[1] + 4} textAnchor="middle" className="eb-g-scale">
                {seg.boundary.label}
              </text>
            ) : null}
          </g>
        ))}

        <line x1={now1[0]} y1={now1[1]} x2={now2[0]} y2={now2[1]} className="eb-g-now" />
        <text x={e0[0]} y={e0[1] + 22} textAnchor="middle" className="eb-g-scale">
          {Math.round(min)}
        </text>
        <text x={e1[0]} y={e1[1] + 22} textAnchor="middle" className="eb-g-scale">
          {Math.round(max)}
        </text>

        <text x={CX} y={CY - 44} textAnchor="middle" className="eb-g-over">
          {label}
        </text>
        <text x={CX} y={CY + 16} textAnchor="middle" className="eb-g-val">
          {v.toFixed(decimals)}
          <tspan className="eb-g-unit" dx={4} dy={-24}>
            {unit}
          </tspan>
        </text>
        <text x={CX} y={CY + 42} textAnchor="middle" className="eb-g-level">
          {current.label}
        </text>
      </svg>
    </div>
  );
}

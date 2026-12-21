import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { MinusIcon, PlusIcon, cx } from '../utils/cx';
import { RoundButton } from './Button';

export interface SegmentOption<T extends string = string> {
  value: T;
  label: ReactNode;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string = string> {
  options: SegmentOption<T>[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  size?: 'md' | 'sm';
  ariaLabel: string;
  className?: string;
}

export function SegmentedControl<T extends string = string>({
  options,
  value,
  defaultValue,
  onChange,
  size = 'md',
  ariaLabel,
  className,
}: SegmentedControlProps<T>) {
  const [internal, setInternal] = useState<T>(defaultValue ?? options[0]?.value);
  const active = value !== undefined ? value : internal;

  return (
    <div className={cx('eb-seg', size === 'sm' && 'eb-seg--sm', className)} role="group" aria-label={ariaLabel}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          disabled={opt.disabled}
          aria-pressed={active === opt.value}
          onClick={() => {
            if (value === undefined) setInternal(opt.value);
            onChange?.(opt.value);
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export interface ModeTileProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
  icon: ReactNode;
  label: string;
  status?: string;
  pressed?: boolean;
}

export function ModeTile({ icon, label, status, pressed = false, className, ...rest }: ModeTileProps) {
  return (
    <button type="button" className={cx('eb-mode-tile', className)} aria-pressed={pressed} {...rest}>
      <span className="eb-mode-tile__disc" aria-hidden="true">
        {icon}
      </span>
      <span className="eb-mode-tile__meta">
        <strong>{label}</strong>
        <small>{status ?? (pressed ? 'Active' : 'Standby')}</small>
      </span>
    </button>
  );
}

export interface ArcDialProps {
  label?: string;
  status?: string;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  ticks?: number;
  value?: number;
  defaultValue?: number;
  /** Optional current reading highlighted in ink on the arc */
  current?: number;
  onChange?: (value: number) => void;
  className?: string;
}

export function ArcDial({
  label = 'Target',
  status = 'Active',
  unit = '°',
  min = 15,
  max = 27,
  step = 1,
  ticks = 13,
  value,
  defaultValue,
  current,
  onChange,
  className,
}: ArcDialProps) {
  const [internal, setInternal] = useState(defaultValue ?? Math.round((min + max) / 2));
  const val = value !== undefined ? value : internal;
  const span = max - min || 1;
  const curIdx = current !== undefined ? Math.round(((current - min) / span) * (ticks - 1)) : -1;

  const commit = (next: number) => {
    const clamped = Math.min(max, Math.max(min, Number(next.toFixed(2))));
    if (value === undefined) setInternal(clamped);
    onChange?.(clamped);
  };

  return (
    <div className={cx('eb-dial-wrap', className)}>
      <div className="eb-dial" role="group" aria-label={`${label} dial control`}>
        <div aria-hidden="true">
          {Array.from({ length: ticks }, (_, i) => {
            const tickVal = min + (span * i) / (ticks - 1);
            const angle = -135 + (270 * i) / (ticks - 1);
            const isOn = tickVal <= val + 0.0001;
            const isCur = i === curIdx;
            const h = isCur ? 30 : 20;
            const frac = (tickVal - min) / Math.max(0.5, val - min);
            const opacity = isCur ? 1 : isOn ? Number((0.35 + 0.65 * Math.min(1, Math.max(0, frac))).toFixed(2)) : 1;

            return (
              <span
                key={i}
                className="eb-dial__tick"
                style={{
                  height: h,
                  marginTop: -h / 2,
                  transform: `rotate(${angle}deg) translateY(-128px)`,
                  background: isCur ? 'var(--ink)' : isOn ? 'var(--accent)' : 'var(--track)',
                  opacity,
                }}
              />
            );
          })}
        </div>
        <div className="eb-dial__disc">
          <span className="eb-dial__over">{label}</span>
          <span className="eb-dial__val">
            <span>{val}</span>
            <span className="eb-dial__unit">{unit}</span>
          </span>
          <span className="eb-dial__status">{status}</span>
        </div>
        <span className="eb-dial__end" style={{ left: 40 }}>
          {min}
          {unit}
        </span>
        <span className="eb-dial__end" style={{ right: 40 }}>
          {max}
          {unit}
        </span>
      </div>

      <div className="eb-dial__steps">
        <RoundButton size="step" aria-label={`Decrease ${label}`} disabled={val <= min} onClick={() => commit(val - step)}>
          <MinusIcon />
        </RoundButton>
        <RoundButton
          size="step"
          variant="primary"
          aria-label={`Increase ${label}`}
          disabled={val >= max}
          onClick={() => commit(val + step)}
        >
          <PlusIcon />
        </RoundButton>
      </div>
    </div>
  );
}

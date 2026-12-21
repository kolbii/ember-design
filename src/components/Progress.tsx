import type { HTMLAttributes } from 'react';
import { cx } from '../utils/cx';

export interface TickBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  min?: number;
  max?: number;
  count?: number;
  size?: 'md' | 'lg';
}

export function TickBar({ value, min = 0, max = 100, count = 20, size = 'md', className, ...rest }: TickBarProps) {
  const clamped = Math.min(max, Math.max(min, value));
  const span = max - min || 1;

  return (
    <div
      className={cx('eb-ticks', size === 'lg' && 'eb-ticks--lg', className)}
      aria-hidden="true"
      {...rest}
    >
      {Array.from({ length: count }, (_, i) => {
        const a = min + (span * i) / (count - 1);
        const b = min + (span * (i + 1)) / (count - 1);
        const isOn = a <= clamped + 0.0001;
        const isLast = isOn && (b > clamped || i === count - 1);
        return <i key={i} className={cx(isOn && 'is-on', isLast && 'is-last')} />;
      })}
    </div>
  );
}

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value?: number;
  min?: number;
  max?: number;
  size?: 'md' | 'lg';
  tone?: 'accent' | 'success' | 'warning' | 'danger';
  indeterminate?: boolean;
}

export function ProgressBar({
  value = 0,
  min = 0,
  max = 100,
  size = 'md',
  tone = 'accent',
  indeterminate = false,
  className,
  ...rest
}: ProgressBarProps) {
  const span = max - min || 1;
  const pct = Math.min(100, Math.max(0, ((value - min) / span) * 100));

  return (
    <div
      className={cx('eb-progress', size === 'lg' && 'eb-progress--lg', indeterminate && 'is-indeterminate', className)}
      role="progressbar"
      aria-valuenow={indeterminate ? undefined : value}
      aria-valuemin={min}
      aria-valuemax={max}
      {...rest}
    >
      <div
        className={cx('eb-progress__bar', tone !== 'accent' && `eb-progress__bar--${tone}`)}
        style={indeterminate ? undefined : { width: `${pct.toFixed(1)}%` }}
      />
    </div>
  );
}

export interface StepItem {
  id: string;
  label: string;
  state: 'done' | 'active' | 'pending';
}

export interface StepTrackerProps extends HTMLAttributes<HTMLDivElement> {
  steps: StepItem[];
}

export function StepTracker({ steps, className, ...rest }: StepTrackerProps) {
  return (
    <div className={cx('eb-steps', className)} {...rest}>
      {steps.map((s) => (
        <div
          key={s.id}
          className={cx('eb-steps__step', s.state === 'done' && 'is-done', s.state === 'active' && 'is-active')}
        >
          <div className="eb-steps__bar" />
          <span className="eb-steps__label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
  onAccent?: boolean;
}

export function Spinner({ size = 'md', onAccent = false, className, ...rest }: SpinnerProps) {
  return (
    <span
      className={cx('eb-spinner', size !== 'md' && `eb-spinner--${size}`, onAccent && 'eb-spinner--on-accent', className)}
      aria-label={rest['aria-label'] ?? 'Loading'}
      role="status"
      {...rest}
    />
  );
}

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'line' | 'title' | 'circle' | 'card';
}

export function Skeleton({ variant = 'line', className, ...rest }: SkeletonProps) {
  return <div className={cx('eb-skeleton', `eb-skeleton--${variant}`, className)} aria-hidden="true" {...rest} />;
}

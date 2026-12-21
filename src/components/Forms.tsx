import {
  forwardRef,
  useState,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { EyeIcon, EyeOffIcon, cx } from '../utils/cx';

export interface FieldProps {
  label?: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: ReactNode;
  extra?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Field({ label, htmlFor, hint, error, extra, className, children }: FieldProps) {
  return (
    <div className={cx('eb-field', className)}>
      {label || extra ? (
        <div className="eb-field__label">
          {label ? <label htmlFor={htmlFor}>{label}</label> : <span />}
          {extra}
        </div>
      ) : null}
      {children}
      {error ? (
        <span className="eb-field__error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span className="eb-field__hint">{hint}</span>
      ) : null}
    </div>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  valid?: boolean;
  leading?: ReactNode;
  trailing?: ReactNode;
  /** Automatically adds a show/hide button when type="password" */
  passwordToggle?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, valid, leading, trailing, passwordToggle, type = 'text', className, ...rest },
  ref
) {
  const [revealed, setRevealed] = useState(false);
  const canTogglePw = passwordToggle && type === 'password';
  const resolvedType = canTogglePw ? (revealed ? 'text' : 'password') : type;

  const inputEl = (
    <input
      ref={ref}
      type={resolvedType}
      aria-invalid={invalid || undefined}
      className={cx('eb-input', invalid && 'is-invalid', valid && 'is-valid', className)}
      {...rest}
    />
  );

  if (!leading && !trailing && !canTogglePw) return inputEl;

  return (
    <div className={cx('eb-input-wrap', leading != null && 'has-lead', (trailing != null || canTogglePw) && 'has-trail')}>
      {leading ? <span className="eb-input-wrap__lead">{leading}</span> : null}
      {inputEl}
      {canTogglePw ? (
        <span className="eb-input-wrap__trail">
          <button
            type="button"
            className="eb-input-btn"
            onClick={() => setRevealed((r) => !r)}
            aria-label={revealed ? 'Hide password' : 'Show password'}
          >
            {revealed ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </span>
      ) : trailing ? (
        <span className="eb-input-wrap__trail">{trailing}</span>
      ) : null}
    </div>
  );
});

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, className, ...rest },
  ref
) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cx('eb-textarea', invalid && 'is-invalid', className)}
      {...rest}
    />
  );
});

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  invalid?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { invalid, className, children, ...rest },
  ref
) {
  return (
    <select
      ref={ref}
      aria-invalid={invalid || undefined}
      className={cx('eb-select', invalid && 'is-invalid', className)}
      {...rest}
    >
      {children}
    </select>
  );
});

export interface CheckControlProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: ReactNode;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckControlProps>(function Checkbox(
  { label, className, ...rest },
  ref
) {
  return (
    <label className={cx('eb-check', className)}>
      <input ref={ref} type="checkbox" {...rest} />
      <span>{label}</span>
    </label>
  );
});

export const Radio = forwardRef<HTMLInputElement, CheckControlProps>(function Radio(
  { label, className, ...rest },
  ref
) {
  return (
    <label className={cx('eb-radio', className)}>
      <input ref={ref} type="radio" {...rest} />
      <span>{label}</span>
    </label>
  );
});

export const Switch = forwardRef<HTMLInputElement, CheckControlProps>(function Switch(
  { label, className, ...rest },
  ref
) {
  return (
    <label className={cx('eb-switch', className)}>
      <span>{label}</span>
      <input ref={ref} type="checkbox" role="switch" {...rest} />
    </label>
  );
});

export interface RangeSliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  unit?: string;
}

export function RangeSlider({
  label,
  unit = '',
  min = 0,
  max = 100,
  value,
  defaultValue,
  onChange,
  id,
  className,
  ...rest
}: RangeSliderProps) {
  const [internal, setInternal] = useState(Number(defaultValue ?? min));
  const current = value !== undefined ? Number(value) : internal;
  const lo = Number(min);
  const hi = Number(max);
  const pct = hi > lo ? ((current - lo) / (hi - lo)) * 100 : 0;

  return (
    <div className={cx('eb-slider-wrap', className)}>
      {label ? (
        <div className="eb-row eb-row--between">
          <label className="eb-field__label" htmlFor={id}>
            {label}
          </label>
          <span className="eb-label">
            {current}
            {unit}
          </span>
        </div>
      ) : null}
      <input
        id={id}
        type="range"
        min={lo}
        max={hi}
        value={current}
        style={{ '--pct': `${pct}%` } as CSSProperties}
        className="eb-slider"
        onChange={(e) => {
          if (value === undefined) setInternal(Number(e.target.value));
          onChange?.(e);
        }}
        {...rest}
      />
    </div>
  );
}

export interface NumberStepperProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  className?: string;
}

export function NumberStepper({
  value,
  defaultValue = 1,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label = 'value',
  className,
}: NumberStepperProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value !== undefined ? value : internal;

  const commit = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    if (value === undefined) setInternal(clamped);
    onChange?.(clamped);
  };

  return (
    <div className={cx('eb-stepper', className)} role="group" aria-label={label}>
      <button
        type="button"
        className="eb-stepper__btn"
        aria-label={`Decrease ${label}`}
        disabled={current <= min}
        onClick={() => commit(Number((current - step).toFixed(4)))}
      >
        −
      </button>
      <span className="eb-stepper__val">{current}</span>
      <button
        type="button"
        className="eb-stepper__btn"
        aria-label={`Increase ${label}`}
        disabled={current >= max}
        onClick={() => commit(Number((current + step).toFixed(4)))}
      >
        +
      </button>
    </div>
  );
}

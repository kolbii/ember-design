import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export type ButtonVariant = 'secondary' | 'primary' | 'ink' | 'soft' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonShape = 'pill' | 'arch';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  block?: boolean;
  iconOnly?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'secondary',
    size = 'md',
    shape = 'pill',
    block = false,
    iconOnly = false,
    loading = false,
    leftIcon,
    rightIcon,
    disabled,
    type = 'button',
    className,
    children,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        'eb-btn',
        variant !== 'secondary' && `eb-btn--${variant}`,
        size !== 'md' && `eb-btn--${size}`,
        shape === 'arch' && 'eb-btn--arch',
        block && 'eb-btn--block',
        iconOnly && 'eb-btn--icon',
        loading && 'is-loading',
        className
      )}
      {...rest}
    >
      {loading ? (
        <span className={cx('eb-spinner eb-spinner--sm', variant === 'primary' && 'eb-spinner--on-accent')} aria-hidden="true" />
      ) : (
        leftIcon
      )}
      {children != null ? <span className="eb-btn__label">{children}</span> : null}
      {!loading ? rightIcon : null}
    </button>
  );
});

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  shape?: ButtonShape;
  size?: 'sm' | 'md';
  vertical?: boolean;
  split?: boolean;
}

export function ButtonGroup({
  shape = 'pill',
  size = 'md',
  vertical = false,
  split = false,
  role = 'group',
  className,
  children,
  ...rest
}: ButtonGroupProps) {
  return (
    <div
      role={role}
      className={cx(
        split ? 'eb-btn-group--split' : 'eb-btn-group',
        !split && shape === 'arch' && 'eb-btn-group--arch',
        !split && size === 'sm' && 'eb-btn-group--sm',
        !split && vertical && 'eb-btn-group--vertical',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

type RoundButtonCommon = {
  size?: 'sm' | 'md' | 'step';
  variant?: 'default' | 'primary';
  pressed?: boolean;
  dot?: boolean;
  className?: string;
  children?: ReactNode;
};

export type RoundButtonProps =
  | (RoundButtonCommon & { as?: 'button' } & ButtonHTMLAttributes<HTMLButtonElement>)
  | (RoundButtonCommon & { as: 'a' } & AnchorHTMLAttributes<HTMLAnchorElement>);

export function RoundButton(props: RoundButtonProps) {
  const { size = 'md', variant = 'default', pressed, dot = false, className, children } = props;
  const classes = cx(
    'eb-round-btn',
    size === 'sm' && 'eb-round-btn--sm',
    size === 'step' && 'eb-round-btn--step',
    variant === 'primary' && 'eb-round-btn--primary',
    className
  );

  if (props.as === 'a') {
    const { as: _as, size: _s, variant: _v, pressed: _p, dot: _d, className: _c, children: _ch, ...anchorRest } = props;
    return (
      <a className={classes} {...anchorRest}>
        {children}
        {dot ? <span className="eb-round-btn__dot" aria-hidden="true" /> : null}
      </a>
    );
  }

  const { as: _as, size: _s, variant: _v, pressed: _p, dot: _d, className: _c, children: _ch, type = 'button', ...btnRest } = props;
  return (
    <button
      type={type}
      className={classes}
      aria-pressed={pressed !== undefined ? pressed : btnRest['aria-pressed']}
      {...btnRest}
    >
      {children}
      {dot ? <span className="eb-round-btn__dot" aria-hidden="true" /> : null}
    </button>
  );
}

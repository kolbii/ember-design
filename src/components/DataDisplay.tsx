import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../utils/cx';
import { TickBar } from './Progress';

export type ChipVariant = 'default' | 'accent' | 'solid' | 'success' | 'warning' | 'danger' | 'info';

export interface ChipProps extends Omit<HTMLAttributes<HTMLElement>, 'onToggle'> {
  variant?: ChipVariant;
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
  count?: number | string;
  selectable?: boolean;
  pressed?: boolean;
  onToggle?: (pressed: boolean) => void;
  onRemove?: () => void;
  icon?: ReactNode;
}

export function Chip({
  variant = 'default',
  size = 'md',
  dot = false,
  count,
  selectable = false,
  pressed,
  onToggle,
  onRemove,
  icon,
  className,
  children,
  ...rest
}: ChipProps) {
  const classes = cx(
    'eb-chip',
    variant !== 'default' && `eb-chip--${variant}`,
    size !== 'md' && `eb-chip--${size}`,
    className
  );

  const inner = (
    <>
      {dot ? <span className="eb-chip__dot" aria-hidden="true" /> : null}
      {icon}
      <span>{children}</span>
      {count !== undefined ? <span className="eb-chip__count">{count}</span> : null}
      {onRemove ? (
        <button
          type="button"
          className="eb-chip__remove"
          aria-label="Remove tag"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          ×
        </button>
      ) : null}
    </>
  );

  if (selectable || onToggle) {
    return (
      <button
        type="button"
        className={classes}
        aria-pressed={pressed ?? false}
        onClick={() => onToggle?.(!pressed)}
        {...(rest as HTMLAttributes<HTMLButtonElement>)}
      >
        {inner}
      </button>
    );
  }

  return (
    <span className={classes} {...rest}>
      {inner}
    </span>
  );
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  sunken?: boolean;
  flush?: boolean;
}

export function Card({ interactive, sunken, flush, className, children, ...rest }: CardProps) {
  return (
    <div
      className={cx(
        'eb-card',
        interactive && 'eb-card--interactive',
        sunken && 'eb-card--sunken',
        flush && 'eb-card--flush',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

Card.Header = function CardHeader({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('eb-card__head', className)} {...rest} />;
};
Card.Title = function CardTitle({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cx('eb-card__title', className)} {...rest} />;
};
Card.Footer = function CardFooter({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('eb-card__foot', className)} {...rest} />;
};

export interface EntityCardProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
  name: string;
  value: string | number;
  unit?: string;
  meta?: ReactNode;
  icon?: ReactNode;
  statusTone?: 'accent' | 'muted' | 'success' | 'warning' | 'danger';
  statusLabel?: string;
  tickValue?: number;
  tickMin?: number;
  tickMax?: number;
}

export function EntityCard({
  name,
  value,
  unit,
  meta,
  icon,
  statusTone = 'accent',
  statusLabel,
  tickValue,
  tickMin = 0,
  tickMax = 100,
  href = '#',
  className,
  ...rest
}: EntityCardProps) {
  const numericVal = typeof value === 'number' ? value : parseFloat(value);
  const resolvedTick = tickValue ?? (Number.isFinite(numericVal) ? numericVal : undefined);

  return (
    <a href={href} className={cx('eb-entity-card', className)} {...rest}>
      <div className="eb-row eb-row--between eb-row--nowrap">
        <span className="eb-entity-card__name">{name}</span>
        {icon ? (
          <span
            className={cx('eb-status-disc', statusTone !== 'accent' && `eb-status-disc--${statusTone}`)}
            aria-label={statusLabel}
          >
            {icon}
          </span>
        ) : null}
      </div>
      <span className="eb-num-l">
        {value}
        {unit ? <span className="eb-unit">{unit}</span> : null}
      </span>
      {resolvedTick !== undefined ? <TickBar value={resolvedTick} min={tickMin} max={tickMax} /> : null}
      {meta ? <div className="eb-entity-card__meta">{meta}</div> : null}
    </a>
  );
}

export interface StatTileProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  value: string | number;
  unit?: string;
  icon?: ReactNode;
  delta?: string;
  trend?: 'up' | 'down' | 'flat';
}

export function StatTile({ label, value, unit, icon, delta, trend = 'up', className, ...rest }: StatTileProps) {
  return (
    <div className={cx('eb-stat-tile', className)} {...rest}>
      <span className="eb-stat-tile__label">
        {icon}
        {label}
      </span>
      <span className="eb-num-m">
        {value}
        {unit ? <span className="eb-unit">{unit}</span> : null}
      </span>
      {delta ? (
        <span className={cx('eb-stat-tile__delta', trend === 'down' && 'is-down', trend === 'flat' && 'is-flat')}>
          {delta}
        </span>
      ) : null}
    </div>
  );
}

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action, className, ...rest }: EmptyStateProps) {
  return (
    <div className={cx('eb-empty', className)} {...rest}>
      {icon ? <div className="eb-empty__icon">{icon}</div> : null}
      <div className="eb-label" style={{ color: 'var(--ink)' }}>
        {title}
      </div>
      {description ? <p className="eb-body-s">{description}</p> : null}
      {action ? <div style={{ marginTop: 8 }}>{action}</div> : null}
    </div>
  );
}

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  initials: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ initials, size = 'md', className, ...rest }: AvatarProps) {
  return (
    <span className={cx('eb-avatar', size !== 'md' && `eb-avatar--${size}`, className)} {...rest}>
      {initials}
    </span>
  );
}

import type { HTMLAttributes, ReactNode } from 'react';
import { CloseIcon, StatusIcon, cx } from '../utils/cx';

export type AlertVariant = 'default' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: AlertVariant;
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  onDismiss?: () => void;
}

export function Alert({
  variant = 'default',
  title,
  description,
  icon,
  onDismiss,
  role,
  className,
  children,
  ...rest
}: AlertProps) {
  return (
    <div
      role={role ?? (variant === 'danger' ? 'alert' : 'status')}
      className={cx('eb-alert', variant !== 'default' && `eb-alert--${variant}`, className)}
      {...rest}
    >
      {icon ?? <StatusIcon variant={variant} />}
      <div className="eb-alert__body">
        {title ? <div className="eb-alert__title">{title}</div> : null}
        {description ? <div className="eb-alert__desc">{description}</div> : null}
        {children}
      </div>
      {onDismiss ? (
        <button type="button" className="eb-alert__close" aria-label="Dismiss alert" onClick={onDismiss}>
          <CloseIcon />
        </button>
      ) : null}
    </div>
  );
}

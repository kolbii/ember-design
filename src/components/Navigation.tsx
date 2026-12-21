import { useEffect, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  collapsed?: boolean;
  sidebar?: ReactNode;
  header?: ReactNode;
}

export function AppShell({ collapsed = false, sidebar, header, className, children, ...rest }: AppShellProps) {
  return (
    <div className={cx('eb-shell', collapsed && 'is-collapsed', className)} {...rest}>
      {sidebar}
      <div className="eb-shell__main">
        {header}
        <main className="eb-shell__content">{children}</main>
      </div>
    </div>
  );
}

export interface HeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  overline?: ReactNode;
  title?: ReactNode;
  left?: ReactNode;
  right?: ReactNode;
}

export function Header({ overline, title, left, right, className, children, ...rest }: HeaderProps) {
  return (
    <header className={cx('eb-header', className)} {...rest}>
      <div className="eb-header__left">
        {left}
        {overline || title ? (
          <div className="eb-header__title-block">
            {overline ? (
              <span className="eb-overline" style={{ fontSize: 10 }}>
                {overline}
              </span>
            ) : null}
            {title ? <span className="eb-header__title">{title}</span> : null}
          </div>
        ) : null}
      </div>
      {children}
      {right ? <div className="eb-header__right">{right}</div> : null}
    </header>
  );
}

export interface DetailHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  overline?: ReactNode;
  title: ReactNode;
  left?: ReactNode;
  right?: ReactNode;
}

export function DetailHeader({ overline, title, left, right, className, ...rest }: DetailHeaderProps) {
  return (
    <div className={cx('eb-app-header', className)} {...rest}>
      <div>{left}</div>
      <div className="eb-app-header__center">
        {overline ? (
          <span className="eb-overline" style={{ fontSize: 10 }}>
            {overline}
          </span>
        ) : null}
        <span className="eb-title-m">{title}</span>
      </div>
      <div>{right}</div>
    </div>
  );
}

export interface TopNavItem {
  id: string;
  label: ReactNode;
  href?: string;
  icon?: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export interface TopNavProps {
  items: TopNavItem[];
  ariaLabel?: string;
  className?: string;
}

export function TopNav({ items, ariaLabel = 'Section navigation', className }: TopNavProps) {
  return (
    <nav className={cx('eb-topnav', className)} aria-label={ariaLabel}>
      {items.map((item) => {
        const cls = cx('eb-topnav__link', item.active && 'is-active');
        if (item.href) {
          return (
            <a
              key={item.id}
              href={item.href}
              className={cls}
              aria-current={item.active ? 'page' : undefined}
              onClick={item.onClick}
            >
              {item.icon}
              {item.label}
            </a>
          );
        }
        return (
          <button
            key={item.id}
            type="button"
            className={cls}
            style={{ border: 0, background: item.active ? undefined : 'transparent' }}
            aria-current={item.active ? 'page' : undefined}
            onClick={item.onClick}
          >
            {item.icon}
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  brand?: ReactNode;
  footer?: ReactNode;
}

export function Sidebar({ brand, footer, className, children, ...rest }: SidebarProps) {
  return (
    <aside className={cx('eb-sidebar', className)} {...rest}>
      {brand ? <div className="eb-sidebar__brand">{brand}</div> : null}
      {children}
      {footer ? <div style={{ marginTop: 'auto', paddingTop: 12, borderTop: '1px solid var(--hairline)' }}>{footer}</div> : null}
    </aside>
  );
}

export interface NavGroupProps extends HTMLAttributes<HTMLElement> {
  title?: string;
}

export function NavGroup({ title, className, children, ...rest }: NavGroupProps) {
  return (
    <nav className={cx('eb-nav-group', className)} {...rest}>
      {title ? <span className="eb-nav-group__title">{title}</span> : null}
      {children}
    </nav>
  );
}

type NavItemBase = {
  icon?: ReactNode;
  badge?: ReactNode;
  active?: boolean;
  className?: string;
  children?: ReactNode;
};

export type NavItemProps =
  | (NavItemBase & { as?: 'a' } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | (NavItemBase & { as: 'button' } & ButtonHTMLAttributes<HTMLButtonElement>);

export function NavItem(props: NavItemProps) {
  const { icon, badge, active = false, className, children } = props;
  const cls = cx('eb-nav-item', active && 'is-active', className);
  const content = (
    <>
      {icon}
      <span className="eb-nav-item__text">{children}</span>
      {badge !== undefined ? <span className="eb-nav-item__badge">{badge}</span> : null}
    </>
  );

  if (props.as === 'button') {
    const { as: _a, icon: _i, badge: _b, active: _ac, className: _c, children: _ch, type = 'button', ...rest } = props;
    return (
      <button type={type} className={cls} aria-current={active ? 'page' : undefined} {...rest}>
        {content}
      </button>
    );
  }
  const { as: _a, icon: _i, badge: _b, active: _ac, className: _c, children: _ch, ...rest } = props;
  return (
    <a className={cls} aria-current={active ? 'page' : undefined} {...rest}>
      {content}
    </a>
  );
}

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  side?: 'left' | 'right';
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

export function Drawer({ open, onClose, side = 'left', ariaLabel = 'Navigation drawer', className, children }: DrawerProps) {
  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <>
      <div className={cx('eb-backdrop', open && 'is-open')} onClick={onClose} aria-hidden="true" />
      <aside
        className={cx('eb-drawer', side === 'right' && 'eb-drawer--right', open && 'is-open', className)}
        aria-hidden={!open}
        aria-label={ariaLabel}
      >
        {children}
      </aside>
    </>
  );
}

export interface BottomNavProps {
  items: TopNavItem[];
  ariaLabel?: string;
  className?: string;
}

export function BottomNav({ items, ariaLabel = 'Mobile navigation', className }: BottomNavProps) {
  return (
    <nav className={cx('eb-bottom-nav', className)} aria-label={ariaLabel}>
      {items.map((item) => {
        const cls = cx('eb-bottom-nav__item', item.active && 'is-active');
        if (item.href) {
          return (
            <a
              key={item.id}
              href={item.href}
              className={cls}
              aria-current={item.active ? 'page' : undefined}
              onClick={item.onClick}
            >
              {item.icon}
              <span>{item.label}</span>
            </a>
          );
        }
        return (
          <button
            key={item.id}
            type="button"
            className={cls}
            style={{ border: 0, background: item.active ? undefined : 'transparent' }}
            aria-current={item.active ? 'page' : undefined}
            onClick={item.onClick}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

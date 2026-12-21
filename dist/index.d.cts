import * as react from 'react';
import { ReactNode, ButtonHTMLAttributes, HTMLAttributes, AnchorHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
export { A as AreaChart, B as BarChartHorizontal, a as BarChartHorizontalProps, b as BarChartVertical, c as BarChartVerticalProps, D as DonutChart, d as DonutChartProps, e as DonutPart, G as GaugeLevel, H as HorizontalBarDatum, L as LineChart, P as ProgressBar, f as ProgressBarProps, R as RadarAxis, g as RadarChart, h as RadarChartProps, S as Skeleton, i as SkeletonProps, j as Spinner, k as SpinnerProps, l as StepItem, m as StepTracker, n as StepTrackerProps, T as TickBar, o as TickBarProps, p as TickGauge, q as TickGaugeProps, r as TimeSeriesChartProps, V as VerticalBarDatum } from './index-DsYm73U1.cjs';

type EmberTheme = 'dark' | 'light';
type EmberAccent = 'ember' | 'frost' | 'volt' | 'cobalt' | 'jade' | 'crimson';
type EmberToastVariant = 'accent' | 'success' | 'info' | 'warning' | 'danger';
declare const EMBER_ACCENTS: readonly EmberAccent[];
interface EmberToastInput {
    title: string;
    description?: string;
    variant?: EmberToastVariant;
    duration?: number;
}
interface EmberThemeContextValue {
    theme: EmberTheme;
    accent: EmberAccent;
    setTheme: (theme: EmberTheme) => void;
    toggleTheme: () => void;
    setAccent: (accent: EmberAccent) => void;
}
interface EmberToastContextValue {
    toast: (options: EmberToastInput | string) => number;
    dismiss: (id: number) => void;
    clearAll: () => void;
}
interface EmberProviderProps {
    children: ReactNode;
    defaultTheme?: EmberTheme;
    defaultAccent?: EmberAccent;
    /** Persist user theme/accent preference in localStorage. Default: true */
    persist?: boolean;
    /** Maximum simultaneous floating toasts. Default: 4 */
    maxToasts?: number;
    /** Include the global ToastViewport automatically. Default: true */
    withToasts?: boolean;
}
declare function EmberProvider({ children, defaultTheme, defaultAccent, persist, maxToasts, withToasts, }: EmberProviderProps): react.JSX.Element;
declare function ToastProvider({ children, maxToasts }: {
    children: ReactNode;
    maxToasts?: number;
}): react.JSX.Element;
declare function useEmberTheme(): EmberThemeContextValue;
declare function useToast(): EmberToastContextValue;

type ButtonVariant = 'secondary' | 'primary' | 'ink' | 'soft' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonShape = 'pill' | 'arch';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    shape?: ButtonShape;
    block?: boolean;
    iconOnly?: boolean;
    loading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
}
declare const Button: react.ForwardRefExoticComponent<ButtonProps & react.RefAttributes<HTMLButtonElement>>;
interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
    shape?: ButtonShape;
    size?: 'sm' | 'md';
    vertical?: boolean;
    split?: boolean;
}
declare function ButtonGroup({ shape, size, vertical, split, role, className, children, ...rest }: ButtonGroupProps): react.JSX.Element;
type RoundButtonCommon = {
    size?: 'sm' | 'md' | 'step';
    variant?: 'default' | 'primary';
    pressed?: boolean;
    dot?: boolean;
    className?: string;
    children?: ReactNode;
};
type RoundButtonProps = (RoundButtonCommon & {
    as?: 'button';
} & ButtonHTMLAttributes<HTMLButtonElement>) | (RoundButtonCommon & {
    as: 'a';
} & AnchorHTMLAttributes<HTMLAnchorElement>);
declare function RoundButton(props: RoundButtonProps): react.JSX.Element;

type AlertVariant = 'default' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    variant?: AlertVariant;
    title?: ReactNode;
    description?: ReactNode;
    icon?: ReactNode;
    onDismiss?: () => void;
}
declare function Alert({ variant, title, description, icon, onDismiss, role, className, children, ...rest }: AlertProps): react.JSX.Element;

interface FieldProps {
    label?: ReactNode;
    htmlFor?: string;
    hint?: ReactNode;
    error?: ReactNode;
    extra?: ReactNode;
    className?: string;
    children: ReactNode;
}
declare function Field({ label, htmlFor, hint, error, extra, className, children }: FieldProps): react.JSX.Element;
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    invalid?: boolean;
    valid?: boolean;
    leading?: ReactNode;
    trailing?: ReactNode;
    /** Automatically adds a show/hide button when type="password" */
    passwordToggle?: boolean;
}
declare const Input: react.ForwardRefExoticComponent<InputProps & react.RefAttributes<HTMLInputElement>>;
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    invalid?: boolean;
}
declare const Textarea: react.ForwardRefExoticComponent<TextareaProps & react.RefAttributes<HTMLTextAreaElement>>;
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    invalid?: boolean;
}
declare const Select: react.ForwardRefExoticComponent<SelectProps & react.RefAttributes<HTMLSelectElement>>;
interface CheckControlProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: ReactNode;
}
declare const Checkbox: react.ForwardRefExoticComponent<CheckControlProps & react.RefAttributes<HTMLInputElement>>;
declare const Radio: react.ForwardRefExoticComponent<CheckControlProps & react.RefAttributes<HTMLInputElement>>;
declare const Switch: react.ForwardRefExoticComponent<CheckControlProps & react.RefAttributes<HTMLInputElement>>;
interface RangeSliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: ReactNode;
    unit?: string;
}
declare function RangeSlider({ label, unit, min, max, value, defaultValue, onChange, id, className, ...rest }: RangeSliderProps): react.JSX.Element;
interface NumberStepperProps {
    value?: number;
    defaultValue?: number;
    onChange?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    label?: string;
    className?: string;
}
declare function NumberStepper({ value, defaultValue, onChange, min, max, step, label, className, }: NumberStepperProps): react.JSX.Element;

type ChipVariant = 'default' | 'accent' | 'solid' | 'success' | 'warning' | 'danger' | 'info';
interface ChipProps extends Omit<HTMLAttributes<HTMLElement>, 'onToggle'> {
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
declare function Chip({ variant, size, dot, count, selectable, pressed, onToggle, onRemove, icon, className, children, ...rest }: ChipProps): react.JSX.Element;
interface CardProps extends HTMLAttributes<HTMLDivElement> {
    interactive?: boolean;
    sunken?: boolean;
    flush?: boolean;
}
declare function Card({ interactive, sunken, flush, className, children, ...rest }: CardProps): react.JSX.Element;
declare namespace Card {
    var Header: ({ className, ...rest }: HTMLAttributes<HTMLDivElement>) => react.JSX.Element;
    var Title: ({ className, ...rest }: HTMLAttributes<HTMLHeadingElement>) => react.JSX.Element;
    var Footer: ({ className, ...rest }: HTMLAttributes<HTMLDivElement>) => react.JSX.Element;
}
interface EntityCardProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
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
declare function EntityCard({ name, value, unit, meta, icon, statusTone, statusLabel, tickValue, tickMin, tickMax, href, className, ...rest }: EntityCardProps): react.JSX.Element;
interface StatTileProps extends HTMLAttributes<HTMLDivElement> {
    label: string;
    value: string | number;
    unit?: string;
    icon?: ReactNode;
    delta?: string;
    trend?: 'up' | 'down' | 'flat';
}
declare function StatTile({ label, value, unit, icon, delta, trend, className, ...rest }: StatTileProps): react.JSX.Element;
interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    icon?: ReactNode;
    title: ReactNode;
    description?: ReactNode;
    action?: ReactNode;
}
declare function EmptyState({ icon, title, description, action, className, ...rest }: EmptyStateProps): react.JSX.Element;
interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
    initials: string;
    size?: 'sm' | 'md' | 'lg';
}
declare function Avatar({ initials, size, className, ...rest }: AvatarProps): react.JSX.Element;

interface SegmentOption<T extends string = string> {
    value: T;
    label: ReactNode;
    disabled?: boolean;
}
interface SegmentedControlProps<T extends string = string> {
    options: SegmentOption<T>[];
    value?: T;
    defaultValue?: T;
    onChange?: (value: T) => void;
    size?: 'md' | 'sm';
    ariaLabel: string;
    className?: string;
}
declare function SegmentedControl<T extends string = string>({ options, value, defaultValue, onChange, size, ariaLabel, className, }: SegmentedControlProps<T>): react.JSX.Element;
interface ModeTileProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
    icon: ReactNode;
    label: string;
    status?: string;
    pressed?: boolean;
}
declare function ModeTile({ icon, label, status, pressed, className, ...rest }: ModeTileProps): react.JSX.Element;
interface ArcDialProps {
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
declare function ArcDial({ label, status, unit, min, max, step, ticks, value, defaultValue, current, onChange, className, }: ArcDialProps): react.JSX.Element;

interface AccordionProps {
    boxed?: boolean;
    /** Only allow one panel open at a time. Default: true */
    single?: boolean;
    defaultOpenId?: string | null;
    className?: string;
    children: ReactNode;
}
declare function Accordion({ boxed, single, defaultOpenId, className, children }: AccordionProps): react.JSX.Element;
interface CollapseProps {
    id?: string;
    title: ReactNode;
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    className?: string;
    children: ReactNode;
}
declare function Collapse({ id, title, defaultOpen, open, onOpenChange, className, children, }: CollapseProps): react.JSX.Element;

interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
    collapsed?: boolean;
    sidebar?: ReactNode;
    header?: ReactNode;
}
declare function AppShell({ collapsed, sidebar, header, className, children, ...rest }: AppShellProps): react.JSX.Element;
interface HeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    overline?: ReactNode;
    title?: ReactNode;
    left?: ReactNode;
    right?: ReactNode;
}
declare function Header({ overline, title, left, right, className, children, ...rest }: HeaderProps): react.JSX.Element;
interface DetailHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    overline?: ReactNode;
    title: ReactNode;
    left?: ReactNode;
    right?: ReactNode;
}
declare function DetailHeader({ overline, title, left, right, className, ...rest }: DetailHeaderProps): react.JSX.Element;
interface TopNavItem {
    id: string;
    label: ReactNode;
    href?: string;
    icon?: ReactNode;
    active?: boolean;
    onClick?: () => void;
}
interface TopNavProps {
    items: TopNavItem[];
    ariaLabel?: string;
    className?: string;
}
declare function TopNav({ items, ariaLabel, className }: TopNavProps): react.JSX.Element;
interface SidebarProps extends HTMLAttributes<HTMLElement> {
    brand?: ReactNode;
    footer?: ReactNode;
}
declare function Sidebar({ brand, footer, className, children, ...rest }: SidebarProps): react.JSX.Element;
interface NavGroupProps extends HTMLAttributes<HTMLElement> {
    title?: string;
}
declare function NavGroup({ title, className, children, ...rest }: NavGroupProps): react.JSX.Element;
type NavItemBase = {
    icon?: ReactNode;
    badge?: ReactNode;
    active?: boolean;
    className?: string;
    children?: ReactNode;
};
type NavItemProps = (NavItemBase & {
    as?: 'a';
} & AnchorHTMLAttributes<HTMLAnchorElement>) | (NavItemBase & {
    as: 'button';
} & ButtonHTMLAttributes<HTMLButtonElement>);
declare function NavItem(props: NavItemProps): react.JSX.Element;
interface DrawerProps {
    open: boolean;
    onClose: () => void;
    side?: 'left' | 'right';
    ariaLabel?: string;
    className?: string;
    children: ReactNode;
}
declare function Drawer({ open, onClose, side, ariaLabel, className, children }: DrawerProps): react.JSX.Element;
interface BottomNavProps {
    items: TopNavItem[];
    ariaLabel?: string;
    className?: string;
}
declare function BottomNav({ items, ariaLabel, className }: BottomNavProps): react.JSX.Element;

export { Accordion, type AccordionProps, Alert, type AlertProps, type AlertVariant, AppShell, type AppShellProps, ArcDial, type ArcDialProps, Avatar, type AvatarProps, BottomNav, type BottomNavProps, Button, ButtonGroup, type ButtonGroupProps, type ButtonProps, type ButtonShape, type ButtonSize, type ButtonVariant, Card, type CardProps, type CheckControlProps, Checkbox, Chip, type ChipProps, type ChipVariant, Collapse, type CollapseProps, DetailHeader, type DetailHeaderProps, Drawer, type DrawerProps, EMBER_ACCENTS, type EmberAccent, EmberProvider, type EmberProviderProps, type EmberTheme, type EmberToastInput, type EmberToastVariant, EmptyState, type EmptyStateProps, EntityCard, type EntityCardProps, Field, type FieldProps, Header, type HeaderProps, Input, type InputProps, ModeTile, type ModeTileProps, NavGroup, type NavGroupProps, NavItem, type NavItemProps, NumberStepper, type NumberStepperProps, Radio, RangeSlider, type RangeSliderProps, RoundButton, type RoundButtonProps, type SegmentOption, SegmentedControl, type SegmentedControlProps, Select, type SelectProps, Sidebar, type SidebarProps, StatTile, type StatTileProps, Switch, Textarea, type TextareaProps, ToastProvider, TopNav, type TopNavItem, type TopNavProps, useEmberTheme, useToast };

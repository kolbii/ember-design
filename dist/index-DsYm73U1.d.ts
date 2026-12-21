import * as react from 'react';
import { ReactNode, HTMLAttributes } from 'react';

interface TimeSeriesChartProps {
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
declare function LineChart(props: Omit<TimeSeriesChartProps, 'area'>): react.JSX.Element;
declare function AreaChart(props: Omit<TimeSeriesChartProps, 'area'>): react.JSX.Element;

interface VerticalBarDatum {
    label: string;
    value: number;
    compare?: number;
    highlight?: boolean;
}
interface BarChartVerticalProps {
    title?: ReactNode;
    subtitle?: ReactNode;
    headerRight?: ReactNode;
    data: VerticalBarDatum[];
    unit?: string;
    max?: number;
    primaryLabel?: string;
    compareLabel?: string;
    showValues?: boolean;
    ariaLabel?: string;
    width?: number;
    height?: number;
    className?: string;
}
declare function BarChartVertical({ title, subtitle, headerRight, data, unit, max, primaryLabel, compareLabel, showValues, ariaLabel, width, height, className, }: BarChartVerticalProps): react.JSX.Element;
interface HorizontalBarDatum {
    label: string;
    value: number;
    target?: number;
    sub?: string;
    tone?: 'accent' | 'secondary' | 'neutral';
}
interface BarChartHorizontalProps {
    title?: ReactNode;
    subtitle?: ReactNode;
    headerRight?: ReactNode;
    data: HorizontalBarDatum[];
    max?: number;
    unit?: string;
    className?: string;
}
declare function BarChartHorizontal({ title, subtitle, headerRight, data, max, unit, className, }: BarChartHorizontalProps): react.JSX.Element;

interface RadarAxis {
    label: string;
    value: number;
    target?: number;
}
interface RadarChartProps {
    title?: ReactNode;
    subtitle?: ReactNode;
    axes: RadarAxis[];
    max?: number;
    currentLabel?: string;
    targetLabel?: string;
    className?: string;
}
declare function RadarChart({ title, subtitle, axes, max, currentLabel, targetLabel, className, }: RadarChartProps): react.JSX.Element;

interface DonutPart {
    name: string;
    value: number;
}
interface DonutChartProps {
    title?: ReactNode;
    subtitle?: ReactNode;
    parts: DonutPart[];
    unit?: string;
    otherLabel?: string;
    ariaLabel?: string;
    emptyText?: string;
    className?: string;
}
declare function DonutChart({ title, subtitle, parts, unit, otherLabel, ariaLabel, emptyText, className, }: DonutChartProps): react.JSX.Element;

interface GaugeLevel {
    to: number;
    label: string;
}
interface TickGaugeProps {
    label?: string;
    value: number;
    min?: number;
    max?: number;
    unit?: string;
    decimals?: number;
    levels?: GaugeLevel[];
    className?: string;
}
declare function TickGauge({ label, value, min, max, unit, decimals, levels, className, }: TickGaugeProps): react.JSX.Element;

interface TickBarProps extends HTMLAttributes<HTMLDivElement> {
    value: number;
    min?: number;
    max?: number;
    count?: number;
    size?: 'md' | 'lg';
}
declare function TickBar({ value, min, max, count, size, className, ...rest }: TickBarProps): react.JSX.Element;
interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
    value?: number;
    min?: number;
    max?: number;
    size?: 'md' | 'lg';
    tone?: 'accent' | 'success' | 'warning' | 'danger';
    indeterminate?: boolean;
}
declare function ProgressBar({ value, min, max, size, tone, indeterminate, className, ...rest }: ProgressBarProps): react.JSX.Element;
interface StepItem {
    id: string;
    label: string;
    state: 'done' | 'active' | 'pending';
}
interface StepTrackerProps extends HTMLAttributes<HTMLDivElement> {
    steps: StepItem[];
}
declare function StepTracker({ steps, className, ...rest }: StepTrackerProps): react.JSX.Element;
interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
    size?: 'sm' | 'md' | 'lg';
    onAccent?: boolean;
}
declare function Spinner({ size, onAccent, className, ...rest }: SpinnerProps): react.JSX.Element;
interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'line' | 'title' | 'circle' | 'card';
}
declare function Skeleton({ variant, className, ...rest }: SkeletonProps): react.JSX.Element;

export { AreaChart as A, BarChartHorizontal as B, DonutChart as D, type GaugeLevel as G, type HorizontalBarDatum as H, LineChart as L, ProgressBar as P, type RadarAxis as R, Skeleton as S, TickBar as T, type VerticalBarDatum as V, type BarChartHorizontalProps as a, BarChartVertical as b, type BarChartVerticalProps as c, type DonutChartProps as d, type DonutPart as e, type ProgressBarProps as f, RadarChart as g, type RadarChartProps as h, type SkeletonProps as i, Spinner as j, type SpinnerProps as k, type StepItem as l, StepTracker as m, type StepTrackerProps as n, type TickBarProps as o, TickGauge as p, type TickGaugeProps as q, type TimeSeriesChartProps as r };

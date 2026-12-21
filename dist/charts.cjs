'use client';
'use strict';

var react = require('react');
var jsxRuntime = require('react/jsx-runtime');

// src/charts/TimeSeriesChart.tsx
function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}
function smoothPath(points) {
  if (!points.length) return "";
  let d = `M${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i - 1] ?? points[i];
    const b = points[i];
    const c = points[i + 1];
    const e = points[i + 2] ?? c;
    const cp1x = b[0] + (c[0] - a[0]) / 6;
    const cp1y = b[1] + (c[1] - a[1]) / 6;
    const cp2x = c[0] - (e[0] - b[0]) / 6;
    const cp2y = c[1] - (e[1] - b[1]) / 6;
    d += ` C${cp1x.toFixed(2)} ${cp1y.toFixed(2)} ${cp2x.toFixed(2)} ${cp2y.toFixed(2)} ${c[0].toFixed(2)} ${c[1].toFixed(2)}`;
  }
  return d;
}
function useThemeTick() {
  const [tick, setTick] = react.useState(0);
  react.useEffect(() => {
    if (typeof document === "undefined") return;
    const handler = () => setTick((t) => t + 1);
    document.addEventListener("ember:themechange", handler);
    return () => document.removeEventListener("ember:themechange", handler);
  }, []);
  return tick;
}
function ChartTooltip({ tooltip }) {
  if (!tooltip) return null;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: "eb-tooltip is-visible",
      style: { left: tooltip.x, top: tooltip.y },
      role: "tooltip",
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("b", { children: tooltip.value }),
        tooltip.label ? /* @__PURE__ */ jsxRuntime.jsx("span", { children: tooltip.label }) : null
      ]
    }
  );
}
function TimeSeriesBase({
  title,
  subtitle,
  headerRight,
  series,
  secondary,
  labels = [],
  unit = "",
  decimals = 1,
  min,
  max,
  target,
  targetLabel = "Target",
  colorVar = "--accent",
  secondaryColorVar = "--mist",
  showStats = true,
  area = false,
  areaOpacity = 0.3,
  emptyText = "Not enough data yet",
  ariaLabel = "Time series chart",
  className,
  width = 420,
  height = 168
}) {
  useThemeTick();
  const gradId = react.useId();
  const [tooltip, setTooltip] = react.useState(null);
  const T = 22;
  const B = height - 24;
  const L = 8;
  const R = width - 10;
  const midY = (T + B) / 2;
  const fmt = (v) => `${v.toFixed(decimals)}${unit}`;
  const sMin = series.length ? Math.min(...series, ...target != null ? [target] : []) : 0;
  const sMax = series.length ? Math.max(...series, ...target != null ? [target] : []) : 1;
  const pad = (sMax - sMin) * 0.16 || 1;
  const lo = min ?? sMin - pad;
  const hi = max ?? sMax + pad;
  const range = hi - lo || 1;
  const px = (i) => L + (R - L) * i / Math.max(1, series.length - 1);
  const py = (v) => B - (B - T) * (v - lo) / range;
  const pts = series.map((v, i) => [px(i), py(v)]);
  const lineD = smoothPath(pts);
  const last = pts[pts.length - 1];
  const secPts = secondary && secondary.length === series.length ? secondary.map((v, i) => [px(i), py(v)]) : [];
  const labelFor = (i) => {
    if (!labels.length) return `#${i + 1}`;
    if (labels.length === series.length) return labels[i];
    const idx = Math.round(i / Math.max(1, series.length - 1) * (labels.length - 1));
    return labels[idx];
  };
  const labelIndices = [];
  if (labels.length) {
    const step = Math.max(1, Math.floor((labels.length - 1) / 4));
    for (let i = 0; i < labels.length; i += step) labelIndices.push(i);
    if (labelIndices[labelIndices.length - 1] !== labels.length - 1) labelIndices.push(labels.length - 1);
  }
  const lx = (idx) => L + (R - L) * idx / Math.max(1, labels.length - 1);
  const avg = series.length ? series.reduce((a, b) => a + b, 0) / series.length : 0;
  const strokeColor = `var(${colorVar})`;
  const svg = /* @__PURE__ */ jsxRuntime.jsxs("svg", { viewBox: `0 0 ${width} ${height}`, className: "eb-chart-svg", role: "img", "aria-label": ariaLabel, children: [
    /* @__PURE__ */ jsxRuntime.jsx("defs", { children: area ? /* @__PURE__ */ jsxRuntime.jsxs("linearGradient", { id: gradId, x1: "0", y1: "0", x2: "0", y2: "1", children: [
      /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "0%", style: { stopColor: strokeColor, stopOpacity: areaOpacity } }),
      /* @__PURE__ */ jsxRuntime.jsx("stop", { offset: "100%", style: { stopColor: strokeColor, stopOpacity: 0 } })
    ] }) : null }),
    /* @__PURE__ */ jsxRuntime.jsx("line", { x1: 0, y1: T, x2: width, y2: T, stroke: "var(--hairline)" }),
    /* @__PURE__ */ jsxRuntime.jsx("line", { x1: 0, y1: midY, x2: width, y2: midY, stroke: "var(--hairline)" }),
    /* @__PURE__ */ jsxRuntime.jsx("line", { x1: 0, y1: B, x2: width, y2: B, stroke: "var(--hairline-strong)" }),
    !series.length ? /* @__PURE__ */ jsxRuntime.jsx("text", { x: width / 2, y: midY + 4, textAnchor: "middle", fill: "var(--subtle)", fontSize: 12, children: emptyText }) : /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
      area && last ? /* @__PURE__ */ jsxRuntime.jsx("path", { d: `${lineD} L${last[0].toFixed(2)} ${B} L${pts[0][0].toFixed(2)} ${B} Z`, fill: `url(#${gradId})` }) : null,
      target != null ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx("line", { x1: 0, y1: py(target), x2: width, y2: py(target), stroke: "var(--ink)", strokeWidth: 1.25, strokeDasharray: "3 5" }),
        /* @__PURE__ */ jsxRuntime.jsxs("text", { x: 2, y: py(target) - 6, fill: "var(--ink-soft)", fontSize: 11, children: [
          targetLabel,
          " ",
          target,
          unit
        ] })
      ] }) : null,
      secPts.length ? /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          d: smoothPath(secPts),
          fill: "none",
          stroke: `var(${secondaryColorVar})`,
          strokeWidth: 2,
          strokeLinecap: "round",
          opacity: 0.9
        }
      ) : null,
      /* @__PURE__ */ jsxRuntime.jsx("path", { d: lineD, fill: "none", stroke: strokeColor, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" }),
      pts.map((p, i) => /* @__PURE__ */ jsxRuntime.jsx(
        "circle",
        {
          cx: p[0],
          cy: p[1],
          r: 10,
          fill: "transparent",
          style: { cursor: "pointer" },
          onPointerEnter: (ev) => setTooltip({ x: ev.clientX, y: ev.clientY, label: labelFor(i), value: fmt(series[i]) }),
          onPointerMove: (ev) => setTooltip({ x: ev.clientX, y: ev.clientY, label: labelFor(i), value: fmt(series[i]) }),
          onPointerLeave: () => setTooltip(null)
        },
        i
      )),
      last ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: last[0], cy: last[1], r: 9, fill: strokeColor, fillOpacity: 0.2 }),
        /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: last[0], cy: last[1], r: 4.5, fill: "var(--ink)", stroke: strokeColor, strokeWidth: 2.4 }),
        /* @__PURE__ */ jsxRuntime.jsx(
          "text",
          {
            x: last[0],
            y: Math.max(12, last[1] - 13),
            textAnchor: "end",
            fill: "var(--ink)",
            fontSize: 12.5,
            fontWeight: 600,
            children: fmt(series[series.length - 1])
          }
        )
      ] }) : null,
      labelIndices.map((idx) => /* @__PURE__ */ jsxRuntime.jsx(
        "text",
        {
          x: lx(idx),
          y: height - 5,
          textAnchor: idx === 0 ? "start" : idx === labels.length - 1 ? "end" : "middle",
          fill: "var(--subtle)",
          fontSize: 11,
          children: labels[idx]
        },
        idx
      ))
    ] })
  ] });
  return /* @__PURE__ */ jsxRuntime.jsxs("section", { className: cx("eb-chart-card", className), children: [
    title || subtitle || headerRight ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-chart-card__head", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
        title ? /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "eb-chart-card__title", children: title }) : null,
        subtitle ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-chart-card__sub", children: subtitle }) : null
      ] }),
      headerRight
    ] }) : null,
    showStats && series.length ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-chart-stats", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
        "Min ",
        /* @__PURE__ */ jsxRuntime.jsx("b", { children: fmt(Math.min(...series)) })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
        "Avg ",
        /* @__PURE__ */ jsxRuntime.jsx("b", { children: fmt(avg) })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
        "Max ",
        /* @__PURE__ */ jsxRuntime.jsx("b", { children: fmt(Math.max(...series)) })
      ] })
    ] }) : null,
    svg,
    /* @__PURE__ */ jsxRuntime.jsx(ChartTooltip, { tooltip })
  ] });
}
function LineChart(props) {
  return /* @__PURE__ */ jsxRuntime.jsx(TimeSeriesBase, { ...props, area: false });
}
function AreaChart(props) {
  return /* @__PURE__ */ jsxRuntime.jsx(TimeSeriesBase, { ...props, area: true });
}
function BarChartVertical({
  title,
  subtitle,
  headerRight,
  data,
  unit = "",
  max,
  primaryLabel = "Current",
  compareLabel = "Prev",
  showValues = true,
  ariaLabel = "Vertical bar chart",
  width = 420,
  height = 190,
  className
}) {
  const [tooltip, setTooltip] = react.useState(null);
  const T = 22;
  const B = height - 28;
  const L = 12;
  const R = width - 12;
  const hasCompare = data.some((d) => d.compare != null);
  const maxVal = max ?? Math.max(...data.map((d) => Math.max(d.value, d.compare ?? 0)), 1) * 1.12;
  const slotW = (R - L) / Math.max(1, data.length);
  const barW = Math.min(hasCompare ? 18 : 30, slotW * (hasCompare ? 0.34 : 0.56));
  const gap = 4;
  return /* @__PURE__ */ jsxRuntime.jsxs("section", { className: cx("eb-chart-card", className), children: [
    title || subtitle || headerRight ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-chart-card__head", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
        title ? /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "eb-chart-card__title", children: title }) : null,
        subtitle ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-chart-card__sub", children: subtitle }) : null
      ] }),
      headerRight
    ] }) : null,
    /* @__PURE__ */ jsxRuntime.jsxs("svg", { viewBox: `0 0 ${width} ${height}`, className: "eb-chart-svg", role: "img", "aria-label": ariaLabel, children: [
      /* @__PURE__ */ jsxRuntime.jsx("line", { x1: 0, y1: T, x2: width, y2: T, className: "eb-bar-grid" }),
      /* @__PURE__ */ jsxRuntime.jsx("line", { x1: 0, y1: (T + B) / 2, x2: width, y2: (T + B) / 2, className: "eb-bar-grid" }),
      /* @__PURE__ */ jsxRuntime.jsx("line", { x1: 0, y1: B, x2: width, y2: B, className: "eb-bar-base" }),
      data.map((d, i) => {
        const cxPos = L + slotW * i + slotW / 2;
        const h1 = Math.max(2, (B - T) * d.value / (maxVal || 1));
        const y1 = B - h1;
        if (hasCompare && d.compare != null) {
          const h2 = Math.max(2, (B - T) * d.compare / (maxVal || 1));
          return /* @__PURE__ */ jsxRuntime.jsxs("g", { children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              "rect",
              {
                x: cxPos - barW - gap / 2,
                y: y1,
                width: barW,
                height: h1,
                rx: 4,
                className: "eb-bar-rect",
                onPointerMove: (ev) => setTooltip({ x: ev.clientX, y: ev.clientY, label: `${d.label} (${primaryLabel})`, value: `${d.value}${unit}` }),
                onPointerLeave: () => setTooltip(null)
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              "rect",
              {
                x: cxPos + gap / 2,
                y: B - h2,
                width: barW,
                height: h2,
                rx: 4,
                className: "eb-bar-rect eb-bar-rect--muted",
                onPointerMove: (ev) => setTooltip({ x: ev.clientX, y: ev.clientY, label: `${d.label} (${compareLabel})`, value: `${d.compare}${unit}` }),
                onPointerLeave: () => setTooltip(null)
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx("text", { x: cxPos, y: height - 8, textAnchor: "middle", className: "eb-bar-label", children: d.label })
          ] }, d.label);
        }
        return /* @__PURE__ */ jsxRuntime.jsxs("g", { children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              x: cxPos - barW / 2,
              y: y1,
              width: barW,
              height: h1,
              rx: 5,
              className: cx("eb-bar-rect", d.highlight === false && "eb-bar-rect--muted"),
              onPointerMove: (ev) => setTooltip({ x: ev.clientX, y: ev.clientY, label: d.label, value: `${d.value}${unit}` }),
              onPointerLeave: () => setTooltip(null)
            }
          ),
          showValues ? /* @__PURE__ */ jsxRuntime.jsxs("text", { x: cxPos, y: y1 - 6, textAnchor: "middle", className: "eb-bar-value", children: [
            d.value,
            unit
          ] }) : null,
          /* @__PURE__ */ jsxRuntime.jsx("text", { x: cxPos, y: height - 8, textAnchor: "middle", className: "eb-bar-label", children: d.label })
        ] }, d.label);
      })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx(ChartTooltip, { tooltip })
  ] });
}
function BarChartHorizontal({
  title,
  subtitle,
  headerRight,
  data,
  max,
  unit = "",
  className
}) {
  const maxVal = max ?? Math.max(...data.map((d) => Math.max(d.value, d.target ?? 0)), 1);
  return /* @__PURE__ */ jsxRuntime.jsxs("section", { className: cx("eb-chart-card", className), children: [
    title || subtitle || headerRight ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-chart-card__head", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
        title ? /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "eb-chart-card__title", children: title }) : null,
        subtitle ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-chart-card__sub", children: subtitle }) : null
      ] }),
      headerRight
    ] }) : null,
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-hbar-list", children: data.map((d) => {
      const pct = Math.min(100, Math.max(0, d.value / maxVal * 100));
      return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-hbar-row", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-hbar-meta", children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-hbar-meta__label", children: d.label }),
          /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-hbar-meta__val", children: [
            d.value,
            unit,
            d.sub ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-hbar-meta__sub", children: d.sub }) : null
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-hbar-track", role: "progressbar", "aria-valuenow": d.value, "aria-valuemin": 0, "aria-valuemax": maxVal, "aria-label": d.label, children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "div",
            {
              className: cx(
                "eb-hbar-fill",
                d.tone === "secondary" && "eb-hbar-fill--secondary",
                d.tone === "neutral" && "eb-hbar-fill--neutral"
              ),
              style: { width: `${pct.toFixed(1)}%` }
            }
          ),
          d.target != null ? /* @__PURE__ */ jsxRuntime.jsx(
            "span",
            {
              className: "eb-hbar-target",
              style: { left: `${Math.min(100, d.target / maxVal * 100).toFixed(1)}%` },
              title: `Target: ${d.target}${unit}`
            }
          ) : null
        ] })
      ] }, d.label);
    }) })
  ] });
}
function RadarChart({
  title,
  subtitle,
  axes,
  max = 100,
  currentLabel = "Current",
  targetLabel = "Target",
  className
}) {
  const [tooltip, setTooltip] = react.useState(null);
  const CX = 157;
  const CY = 142;
  const R = 92;
  const STEPS = 5;
  const TICK = 8;
  const N = axes.length;
  const pt = (i, r) => {
    const a = (-90 + 360 * i / N) * Math.PI / 180;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
  };
  const rr = (v) => R * Math.min(max, Math.max(0, v)) / (max || 1);
  const poly = (fn) => axes.map((x, i) => pt(i, fn(x)).map((n) => n.toFixed(1)).join(",")).join(" ");
  const hasTarget = axes.some((a) => a.target != null);
  return /* @__PURE__ */ jsxRuntime.jsxs("section", { className: cx("eb-chart-card", className), children: [
    title || subtitle ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-chart-card__head", children: [
      title ? /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "eb-chart-card__title", children: title }) : null,
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-chart-card__sub", children: subtitle ?? `0\u2013${max} scale` })
    ] }) : null,
    /* @__PURE__ */ jsxRuntime.jsx(
      "svg",
      {
        viewBox: "0 0 314 286",
        className: "eb-chart-svg",
        role: "img",
        "aria-label": `${typeof title === "string" ? title : "Radar chart"} (0\u2013${max}): ${axes.map((a) => `${a.label} ${a.value}`).join(", ")}`,
        children: N >= 3 ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
          /* @__PURE__ */ jsxRuntime.jsx("polygon", { points: poly(() => R), className: "eb-r-grid" }),
          axes.map((x, i) => {
            const a = (-90 + 360 * i / N) * Math.PI / 180;
            const dx = -Math.sin(a) * TICK / 2;
            const dy = Math.cos(a) * TICK / 2;
            return /* @__PURE__ */ jsxRuntime.jsx("g", { children: Array.from({ length: STEPS }, (_, s) => {
              const k = s + 1;
              const p = pt(i, R * k / STEPS);
              const on = max * k / STEPS <= x.value;
              return /* @__PURE__ */ jsxRuntime.jsx(
                "line",
                {
                  x1: p[0] - dx,
                  y1: p[1] - dy,
                  x2: p[0] + dx,
                  y2: p[1] + dy,
                  className: cx("eb-r-tick", on && "is-on")
                },
                k
              );
            }) }, x.label);
          }),
          hasTarget ? /* @__PURE__ */ jsxRuntime.jsx("polygon", { points: poly((x) => rr(x.target ?? x.value)), className: "eb-r-target" }) : null,
          /* @__PURE__ */ jsxRuntime.jsx("polygon", { points: poly((x) => rr(x.value)), className: "eb-r-area" }),
          axes.map((x, i) => {
            const dp = pt(i, rr(x.value));
            const lp = pt(i, R + 16);
            const dx = lp[0] - CX;
            const dy = lp[1] - CY;
            const anchor = Math.abs(dx) < 6 ? "middle" : dx > 0 ? "start" : "end";
            const y = Math.abs(dx) < 6 ? dy < 0 ? lp[1] - 16 : lp[1] + 10 : lp[1] - 2;
            return /* @__PURE__ */ jsxRuntime.jsxs("g", { children: [
              /* @__PURE__ */ jsxRuntime.jsx(
                "circle",
                {
                  cx: dp[0],
                  cy: dp[1],
                  r: 3.8,
                  className: "eb-r-dot",
                  style: { cursor: "pointer" },
                  onPointerMove: (ev) => setTooltip({
                    x: ev.clientX,
                    y: ev.clientY,
                    label: x.label,
                    value: `${Math.round(x.value)}${x.target != null ? ` / target ${x.target}` : ""}`
                  }),
                  onPointerLeave: () => setTooltip(null)
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx("text", { x: lp[0], y, textAnchor: anchor, className: "eb-r-name", children: x.label }),
              /* @__PURE__ */ jsxRuntime.jsx("text", { x: lp[0], y: y + 16, textAnchor: anchor, className: "eb-r-val", children: Math.round(x.value) })
            ] }, x.label);
          })
        ] }) : /* @__PURE__ */ jsxRuntime.jsx("text", { x: CX, y: CY, textAnchor: "middle", fill: "var(--subtle)", fontSize: 12, children: "Provide at least 3 axes" })
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-chart-legend", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-chart-legend__item", children: [
        /* @__PURE__ */ jsxRuntime.jsx("i", { className: "eb-chart-legend__line" }),
        currentLabel
      ] }),
      hasTarget ? /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-chart-legend__item", children: [
        /* @__PURE__ */ jsxRuntime.jsx("i", { className: "eb-chart-legend__line eb-chart-legend__line--dash" }),
        targetLabel
      ] }) : null
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx(ChartTooltip, { tooltip })
  ] });
}
var SLOTS = ["var(--data-1)", "var(--data-2)", "var(--data-3)", "var(--data-4)", "var(--data-5)", "var(--data-6)"];
var OTHER_COLOR = "var(--data-other)";
function DonutChart({
  title,
  subtitle,
  parts,
  unit = "",
  otherLabel = "Other",
  ariaLabel = "Part-to-whole allocation chart",
  emptyText = "No data for this view.",
  className
}) {
  const [tooltip, setTooltip] = react.useState(null);
  const sorted = [...parts].sort((a, b) => b.value - a.value);
  const folded = sorted.length > SLOTS.length;
  const normalized = folded ? [
    ...sorted.slice(0, SLOTS.length - 1),
    { name: otherLabel, value: sorted.slice(SLOTS.length - 1).reduce((s, p) => s + p.value, 0) }
  ] : sorted;
  const total = normalized.reduce((s, p) => s + p.value, 0);
  const R = 87;
  const W = 26;
  const C = 2 * Math.PI * R;
  const GAP = normalized.length > 1 ? 3 : 0;
  let cum = 0;
  return /* @__PURE__ */ jsxRuntime.jsxs("section", { className: cx("eb-chart-card", className), children: [
    title || subtitle ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-chart-card__head", children: [
      title ? /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "eb-chart-card__title", children: title }) : null,
      subtitle ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-chart-card__sub", children: subtitle }) : null
    ] }) : null,
    !normalized.length || total <= 0 ? /* @__PURE__ */ jsxRuntime.jsx("p", { className: "eb-body-s", style: { textAlign: "center", padding: "24px 0" }, children: emptyText }) : /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-donut-body", children: [
      /* @__PURE__ */ jsxRuntime.jsx("svg", { viewBox: "0 0 200 200", className: "eb-donut-svg", role: "img", "aria-label": ariaLabel, children: normalized.map((p, i) => {
        const col = folded && i === normalized.length - 1 ? OTHER_COLOR : SLOTS[i];
        const share = p.value / total;
        const len = share * C;
        const dash = Math.max(len - GAP, 0);
        const offset = -cum;
        cum += len;
        return /* @__PURE__ */ jsxRuntime.jsx(
          "circle",
          {
            cx: 100,
            cy: 100,
            r: R,
            fill: "none",
            stroke: col,
            strokeWidth: W,
            strokeDasharray: `${dash} ${C - dash}`,
            strokeDashoffset: offset,
            transform: "rotate(-90 100 100)",
            style: { cursor: "pointer", transition: "opacity 140ms ease" },
            onPointerMove: (ev) => setTooltip({
              x: ev.clientX,
              y: ev.clientY,
              label: p.name,
              value: `${(share * 100).toFixed(1)}% \xB7 ${p.value.toLocaleString()}${unit}`
            }),
            onPointerLeave: () => setTooltip(null)
          },
          p.name
        );
      }) }),
      /* @__PURE__ */ jsxRuntime.jsx("ul", { className: "eb-donut-legend", children: normalized.map((p, i) => {
        const col = folded && i === normalized.length - 1 ? OTHER_COLOR : SLOTS[i];
        const share = p.value / total;
        return /* @__PURE__ */ jsxRuntime.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-donut-legend__name", children: [
            /* @__PURE__ */ jsxRuntime.jsx("i", { className: "eb-donut-legend__dot", style: { background: col } }),
            /* @__PURE__ */ jsxRuntime.jsx("span", { children: p.name })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-donut-legend__val", children: [
            p.value.toLocaleString(),
            unit,
            /* @__PURE__ */ jsxRuntime.jsx("b", { children: (share * 100).toFixed(1) }),
            " %"
          ] })
        ] }, p.name);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx(ChartTooltip, { tooltip })
  ] });
}
var DEFAULT_LEVELS = [
  { to: 35, label: "Low" },
  { to: 75, label: "Optimal" },
  { to: 100, label: "High" }
];
function TickGauge({
  label = "Metric",
  value,
  min = 0,
  max = 100,
  unit = "%",
  decimals = 0,
  levels = DEFAULT_LEVELS,
  className
}) {
  const CX = 140;
  const CY = 140;
  const SWEEP = 240;
  const GAP = 4;
  const PITCH = 6;
  const range = max - min || 1;
  const v = Math.min(max, Math.max(min, value));
  const ang = (x) => -SWEEP / 2 + SWEEP * (x - min) / range;
  const pt = (a, r) => {
    const t = a * Math.PI / 180;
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
      const a = a0 + (a1 - a0) * k / (n - 1);
      const on = a <= ang(v) + 0.01;
      const p1 = pt(a, 100);
      const p2 = pt(a, 114);
      return { p1, p2, cls: cx("eb-g-tick", on && (isCur ? "is-on" : "is-past")) };
    });
    const boundary = i < levels.length - 1 ? { pt: pt(ang(lvl.to), 129), label: Math.round(lvl.to) } : null;
    from = lvl.to;
    return { key: `${lvl.label}-${i}`, ticks, boundary };
  });
  const now1 = pt(ang(v), 94);
  const now2 = pt(ang(v), 120);
  const e0 = pt(-SWEEP / 2, 107);
  const e1 = pt(SWEEP / 2, 107);
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("eb-gauge-wrap", className), children: /* @__PURE__ */ jsxRuntime.jsxs(
    "svg",
    {
      viewBox: "0 0 280 224",
      className: "eb-gauge-svg",
      role: "img",
      "aria-label": `${label}: ${v.toFixed(decimals)}${unit}, ${current.label} (${min}\u2013${max}${unit})`,
      children: [
        segments.map((seg) => /* @__PURE__ */ jsxRuntime.jsxs("g", { children: [
          seg.ticks.map((t, idx) => /* @__PURE__ */ jsxRuntime.jsx("line", { x1: t.p1[0], y1: t.p1[1], x2: t.p2[0], y2: t.p2[1], className: t.cls }, idx)),
          seg.boundary ? /* @__PURE__ */ jsxRuntime.jsx("text", { x: seg.boundary.pt[0], y: seg.boundary.pt[1] + 4, textAnchor: "middle", className: "eb-g-scale", children: seg.boundary.label }) : null
        ] }, seg.key)),
        /* @__PURE__ */ jsxRuntime.jsx("line", { x1: now1[0], y1: now1[1], x2: now2[0], y2: now2[1], className: "eb-g-now" }),
        /* @__PURE__ */ jsxRuntime.jsx("text", { x: e0[0], y: e0[1] + 22, textAnchor: "middle", className: "eb-g-scale", children: Math.round(min) }),
        /* @__PURE__ */ jsxRuntime.jsx("text", { x: e1[0], y: e1[1] + 22, textAnchor: "middle", className: "eb-g-scale", children: Math.round(max) }),
        /* @__PURE__ */ jsxRuntime.jsx("text", { x: CX, y: CY - 44, textAnchor: "middle", className: "eb-g-over", children: label }),
        /* @__PURE__ */ jsxRuntime.jsxs("text", { x: CX, y: CY + 16, textAnchor: "middle", className: "eb-g-val", children: [
          v.toFixed(decimals),
          /* @__PURE__ */ jsxRuntime.jsx("tspan", { className: "eb-g-unit", dx: 4, dy: -24, children: unit })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("text", { x: CX, y: CY + 42, textAnchor: "middle", className: "eb-g-level", children: current.label })
      ]
    }
  ) });
}
function TickBar({ value, min = 0, max = 100, count = 20, size = "md", className, ...rest }) {
  const clamped = Math.min(max, Math.max(min, value));
  const span = max - min || 1;
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cx("eb-ticks", size === "lg" && "eb-ticks--lg", className),
      "aria-hidden": "true",
      ...rest,
      children: Array.from({ length: count }, (_, i) => {
        const a = min + span * i / (count - 1);
        const b = min + span * (i + 1) / (count - 1);
        const isOn = a <= clamped + 1e-4;
        const isLast = isOn && (b > clamped || i === count - 1);
        return /* @__PURE__ */ jsxRuntime.jsx("i", { className: cx(isOn && "is-on", isLast && "is-last") }, i);
      })
    }
  );
}

exports.AreaChart = AreaChart;
exports.BarChartHorizontal = BarChartHorizontal;
exports.BarChartVertical = BarChartVertical;
exports.DonutChart = DonutChart;
exports.LineChart = LineChart;
exports.RadarChart = RadarChart;
exports.TickBar = TickBar;
exports.TickGauge = TickGauge;
//# sourceMappingURL=charts.cjs.map
//# sourceMappingURL=charts.cjs.map
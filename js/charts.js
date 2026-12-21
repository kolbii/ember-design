/* ==========================================================================
   Ember Design System v2.0 — SVG Chart Engine (Zero Dependencies)
   Includes: lineChart, areaChart, barChart (vertical & horizontal),
             radarChart, donutChart, tickGauge, tickBar.
   All charts inherit CSS custom properties & update cleanly on theme swap.
   ========================================================================== */
(function (global) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';

  function cssVar(name, fallback) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  }

  function svgEl(tag, attrs, text) {
    const el = document.createElementNS(NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null) el.setAttribute(k, String(v));
      }
    }
    if (text !== undefined && text !== null) el.textContent = String(text);
    return el;
  }

  function smoothPath(points) {
    if (!points.length) return '';
    let d = `M${points[0][0].toFixed(2)} ${points[0][1].toFixed(2)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const a = points[i - 1] || points[i];
      const b = points[i];
      const c = points[i + 1];
      const e = points[i + 2] || c;
      const cp1x = b[0] + (c[0] - a[0]) / 6;
      const cp1y = b[1] + (c[1] - a[1]) / 6;
      const cp2x = c[0] - (e[0] - b[0]) / 6;
      const cp2y = c[1] - (e[1] - b[1]) / 6;
      d += ` C${cp1x.toFixed(2)} ${cp1y.toFixed(2)} ${cp2x.toFixed(2)} ${cp2y.toFixed(2)} ${c[0].toFixed(2)} ${c[1].toFixed(2)}`;
    }
    return d;
  }

  function bindTooltip(el, label, value) {
    if (!global.Ember || !global.Ember.showTooltip) return;
    el.addEventListener('pointerenter', (ev) => global.Ember.showTooltip(ev.clientX, ev.clientY, label, value));
    el.addEventListener('pointermove', (ev) => global.Ember.showTooltip(ev.clientX, ev.clientY, label, value));
    el.addEventListener('pointerleave', () => global.Ember.hideTooltip());
  }

  /* ------------------------------------------------------------------------
     1. TickBar (Brand Book Signature Motif)
     ------------------------------------------------------------------------ */
  function tickBar(container, cfg = {}) {
    if (!container) return;
    const min = cfg.min ?? 0;
    const max = cfg.max ?? 100;
    const value = Math.min(max, Math.max(min, cfg.value ?? 0));
    const count = cfg.count ?? 20;
    const span = max - min || 1;

    container.classList.add('eb-ticks');
    if (cfg.size === 'lg') container.classList.add('eb-ticks--lg');
    container.setAttribute('aria-hidden', 'true');
    container.innerHTML = '';

    for (let i = 0; i < count; i++) {
      const a = min + (span * i) / (count - 1);
      const b = min + (span * (i + 1)) / (count - 1);
      const isOn = a <= value + 0.0001;
      const isLast = isOn && (b > value || i === count - 1);
      const tick = document.createElement('i');
      if (isOn) tick.classList.add('is-on');
      if (isLast) tick.classList.add('is-last');
      container.appendChild(tick);
    }
  }

  /* ------------------------------------------------------------------------
     2. Line & Area Chart (Generalized from Brand Book HistoryChart)
     ------------------------------------------------------------------------ */
  function timeSeriesChart(svg, cfg = {}) {
    if (!svg) return;
    const series = cfg.series || [];
    const labels = cfg.labels || [];
    const unit = cfg.unit ?? '';
    const decimals = cfg.decimals ?? 1;
    const fillArea = cfg.area !== false;
    const color = cfg.colorVar ? cssVar(cfg.colorVar, '#FF7A3D') : (cfg.color || cssVar('--accent', '#FF7A3D'));
    const ink = cssVar('--ink', '#F4F1EC');
    const inkSoft = cssVar('--ink-soft', '#D9D4CD');
    const gridCol = cssVar('--hairline', 'rgba(255,255,255,0.08)');
    const baseCol = cssVar('--hairline-strong', 'rgba(255,255,255,0.14)');
    const mutedCol = cssVar('--subtle', '#8F897F');

    const W = cfg.width ?? 420;
    const H = cfg.height ?? 168;
    const T = 22;
    const B = H - 24;
    const L = 8;
    const R = W - 10;

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.classList.add('eb-chart-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', cfg.ariaLabel || 'Time series chart');
    svg.innerHTML = '';

    // Horizontal gridlines (top, mid, baseline)
    const midY = (T + B) / 2;
    svg.appendChild(svgEl('line', { x1: 0, y1: T, x2: W, y2: T, stroke: gridCol }));
    svg.appendChild(svgEl('line', { x1: 0, y1: midY, x2: W, y2: midY, stroke: gridCol }));
    svg.appendChild(svgEl('line', { x1: 0, y1: B, x2: W, y2: B, stroke: baseCol }));

    if (!series.length) {
      svg.appendChild(svgEl('text', {
        x: W / 2, y: (T + B) / 2 + 4, 'text-anchor': 'middle', fill: mutedCol, 'font-size': 12
      }, cfg.emptyText || 'Not enough data yet'));
      return;
    }

    const sMin = Math.min(...series, ...(cfg.target != null ? [cfg.target] : []));
    const sMax = Math.max(...series, ...(cfg.target != null ? [cfg.target] : []));
    const pad = (sMax - sMin) * 0.16 || 1;
    const lo = cfg.min ?? sMin - pad;
    const hi = cfg.max ?? sMax + pad;
    const range = hi - lo || 1;

    const px = (i) => L + ((R - L) * i) / Math.max(1, series.length - 1);
    const py = (v) => B - ((B - T) * (v - lo)) / range;
    const pts = series.map((v, i) => [px(i), py(v)]);
    const d = smoothPath(pts);

    // Optional gradient area fill
    if (fillArea) {
      const gradId = `eb-grad-${Math.random().toString(36).slice(2, 8)}`;
      const defs = svgEl('defs');
      const lg = svgEl('linearGradient', { id: gradId, x1: 0, y1: 0, x2: 0, y2: 1 });
      lg.appendChild(svgEl('stop', { offset: 0, 'stop-color': color, 'stop-opacity': cfg.areaOpacity ?? 0.30 }));
      lg.appendChild(svgEl('stop', { offset: 1, 'stop-color': color, 'stop-opacity': 0 }));
      defs.appendChild(lg);
      svg.appendChild(defs);
      svg.appendChild(svgEl('path', {
        d: `${d} L${pts[pts.length - 1][0].toFixed(2)} ${B} L${pts[0][0].toFixed(2)} ${B} Z`,
        fill: `url(#${gradId})`
      }));
    }

    // Optional dashed target line
    if (cfg.target != null) {
      const ty = py(cfg.target);
      svg.appendChild(svgEl('line', {
        x1: 0, y1: ty, x2: W, y2: ty, stroke: ink, 'stroke-width': 1.25, 'stroke-dasharray': '3 5'
      }));
      svg.appendChild(svgEl('text', {
        x: 2, y: ty - 6, fill: inkSoft, 'font-size': 11
      }, `${cfg.targetLabel || 'Target'} ${cfg.target}${unit}`));
    }

    // Main curve
    svg.appendChild(svgEl('path', {
      d, fill: 'none', stroke: color, 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }));

    // Optional secondary comparison line
    if (Array.isArray(cfg.secondary) && cfg.secondary.length === series.length) {
      const secCol = cfg.secondaryColorVar ? cssVar(cfg.secondaryColorVar, '#7FD1C2') : cssVar('--mist', '#7FD1C2');
      const secPts = cfg.secondary.map((v, i) => [px(i), py(v)]);
      svg.appendChild(svgEl('path', {
        d: smoothPath(secPts), fill: 'none', stroke: secCol, 'stroke-width': 2,
        'stroke-linecap': 'round', 'stroke-dasharray': cfg.secondaryDash || '0', opacity: 0.9
      }));
    }

    // Interactive invisible hit targets
    const fmt = (v) => `${Number(v).toFixed(decimals)}${unit}`;
    const labelFor = (i) => {
      if (!labels.length) return `#${i + 1}`;
      if (labels.length === series.length) return labels[i];
      const idx = Math.round((i / Math.max(1, series.length - 1)) * (labels.length - 1));
      return labels[idx];
    };
    pts.forEach((p, i) => {
      const hit = svgEl('circle', {
        cx: p[0], cy: p[1], r: 10, fill: 'transparent', style: 'cursor:pointer'
      });
      hit.addEventListener('pointerenter', () => {
        hit.setAttribute('fill', color);
        hit.setAttribute('fill-opacity', '0.28');
      });
      hit.addEventListener('pointerleave', () => {
        hit.setAttribute('fill', 'transparent');
      });
      bindTooltip(hit, labelFor(i), fmt(series[i]));
      svg.appendChild(hit);
    });

    // "Now" marker on last point
    const last = pts[pts.length - 1];
    svg.appendChild(svgEl('circle', { cx: last[0], cy: last[1], r: 9, fill: color, 'fill-opacity': 0.20 }));
    svg.appendChild(svgEl('circle', { cx: last[0], cy: last[1], r: 4.5, fill: ink, stroke: color, 'stroke-width': 2.4 }));
    svg.appendChild(svgEl('text', {
      x: last[0], y: Math.max(12, last[1] - 13), 'text-anchor': 'end', fill: ink, 'font-size': 12.5, 'font-weight': 600
    }, fmt(series[series.length - 1])));

    // X labels evenly distributed across chart width
    if (labels.length) {
      const lx = (idx) => L + ((R - L) * idx) / Math.max(1, labels.length - 1);
      const step = Math.max(1, Math.floor((labels.length - 1) / 4));
      for (let i = 0; i < labels.length; i += step) {
        svg.appendChild(svgEl('text', {
          x: lx(i), y: H - 5,
          'text-anchor': i === 0 ? 'start' : (i >= labels.length - 1 ? 'end' : 'middle'),
          fill: mutedCol, 'font-size': 11
        }, labels[i]));
      }
      if ((labels.length - 1) % step !== 0) {
        const i = labels.length - 1;
        svg.appendChild(svgEl('text', {
          x: lx(i), y: H - 5, 'text-anchor': 'end', fill: mutedCol, 'font-size': 11
        }, labels[i]));
      }
    }

    // Optional stats row element
    if (cfg.statsEl) {
      const minV = Math.min(...series);
      const maxV = Math.max(...series);
      const avgV = series.reduce((a, b) => a + b, 0) / series.length;
      cfg.statsEl.innerHTML =
        `<span>Min <b>${fmt(minV)}</b></span><span>Avg <b>${fmt(avgV)}</b></span><span>Max <b>${fmt(maxV)}</b></span>`;
    }
  }

  /* ------------------------------------------------------------------------
     3. Vertical Bar Chart (SVG)
     ------------------------------------------------------------------------ */
  function barChartVertical(svg, cfg = {}) {
    if (!svg) return;
    const data = cfg.data || [];
    const unit = cfg.unit ?? '';
    const W = cfg.width ?? 420;
    const H = cfg.height ?? 190;
    const T = 22;
    const B = H - 28;
    const L = 12;
    const R = W - 12;

    const accent = cfg.colorVar ? cssVar(cfg.colorVar, '#FF7A3D') : cssVar('--accent', '#FF7A3D');
    const secondary = cssVar('--track', 'rgba(255,255,255,0.16)');
    const gridCol = cssVar('--hairline', 'rgba(255,255,255,0.08)');
    const baseCol = cssVar('--hairline-strong', 'rgba(255,255,255,0.14)');
    const labelCol = cssVar('--subtle', '#8F897F');
    const inkSoft = cssVar('--ink-soft', '#D9D4CD');

    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.classList.add('eb-chart-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', cfg.ariaLabel || 'Vertical bar chart');
    svg.innerHTML = '';

    svg.appendChild(svgEl('line', { x1: 0, y1: T, x2: W, y2: T, stroke: gridCol }));
    svg.appendChild(svgEl('line', { x1: 0, y1: (T + B) / 2, x2: W, y2: (T + B) / 2, stroke: gridCol }));
    svg.appendChild(svgEl('line', { x1: 0, y1: B, x2: W, y2: B, stroke: baseCol }));

    if (!data.length) return;

    const maxVal = cfg.max ?? Math.max(...data.map((d) => Math.max(d.value, d.compare ?? 0))) * 1.12;
    const slotW = (R - L) / data.length;
    const hasCompare = data.some((d) => d.compare != null);
    const barW = Math.min(hasCompare ? 18 : 30, slotW * (hasCompare ? 0.34 : 0.56));
    const gap = 4;

    data.forEach((d, i) => {
      const cx = L + slotW * i + slotW / 2;
      const h1 = Math.max(2, ((B - T) * d.value) / (maxVal || 1));
      const y1 = B - h1;

      if (hasCompare && d.compare != null) {
        const h2 = Math.max(2, ((B - T) * d.compare) / (maxVal || 1));
        const r2 = svgEl('rect', {
          x: cx + gap / 2, y: B - h2, width: barW, height: h2, rx: 4, fill: secondary, class: 'eb-bar-rect eb-bar-rect--muted'
        });
        bindTooltip(r2, `${d.label} (${cfg.compareLabel || 'Prev'})`, `${d.compare}${unit}`);
        svg.appendChild(r2);

        const r1 = svgEl('rect', {
          x: cx - barW - gap / 2, y: y1, width: barW, height: h1, rx: 4, fill: accent, class: 'eb-bar-rect'
        });
        bindTooltip(r1, `${d.label} (${cfg.primaryLabel || 'Current'})`, `${d.value}${unit}`);
        svg.appendChild(r1);
      } else {
        const rect = svgEl('rect', {
          x: cx - barW / 2, y: y1, width: barW, height: h1, rx: 5,
          fill: d.highlight === false ? secondary : accent,
          class: 'eb-bar-rect'
        });
        bindTooltip(rect, d.label, `${d.value}${unit}`);
        svg.appendChild(rect);
        if (cfg.showValues !== false) {
          svg.appendChild(svgEl('text', {
            x: cx, y: y1 - 6, 'text-anchor': 'middle', fill: inkSoft, 'font-size': 10.5, 'font-weight': 500
          }, `${d.value}${unit}`));
        }
      }

      svg.appendChild(svgEl('text', {
        x: cx, y: H - 8, 'text-anchor': 'middle', fill: labelCol, 'font-size': 11
      }, d.label));
    });
  }

  /* ------------------------------------------------------------------------
     4. Horizontal Bar Chart (Accessible HTML Architectural Bars)
     ------------------------------------------------------------------------ */
  function barChartHorizontal(container, cfg = {}) {
    if (!container) return;
    const data = cfg.data || [];
    const unit = cfg.unit ?? '';
    const maxVal = cfg.max ?? Math.max(...data.map((d) => Math.max(d.value, d.target ?? 0)), 1);

    container.classList.add('eb-hbar-list');
    container.innerHTML = '';

    data.forEach((d) => {
      const pct = Math.min(100, Math.max(0, (d.value / maxVal) * 100));
      const row = document.createElement('div');
      row.className = 'eb-hbar-row';
      const fillClass = d.tone === 'secondary' ? 'eb-hbar-fill--secondary' : (d.tone === 'neutral' ? 'eb-hbar-fill--neutral' : '');
      const targetHtml = d.target != null
        ? `<span class="eb-hbar-target" style="left:${Math.min(100, (d.target / maxVal) * 100).toFixed(1)}%" title="Target: ${d.target}${unit}"></span>`
        : '';

      row.innerHTML = `
        <div class="eb-hbar-meta">
          <span class="eb-hbar-meta__label">${escapeHtml(d.label)}</span>
          <span class="eb-hbar-meta__val">${d.value}${escapeHtml(unit)}${d.sub ? `<span class="eb-hbar-meta__sub">${escapeHtml(d.sub)}</span>` : ''}</span>
        </div>
        <div class="eb-hbar-track" role="progressbar" aria-valuenow="${d.value}" aria-valuemin="0" aria-valuemax="${maxVal}" aria-label="${escapeHtml(d.label)}">
          <div class="eb-hbar-fill ${fillClass}" style="width:${pct.toFixed(1)}%"></div>
          ${targetHtml}
        </div>
      `;
      container.appendChild(row);
    });
  }

  /* ------------------------------------------------------------------------
     5. Radar Chart (Brand Book Signature Tick-Scale Spokes)
     ------------------------------------------------------------------------ */
  function radarChart(svg, cfg = {}) {
    if (!svg) return;
    const axes = cfg.axes || [];
    const max = cfg.max ?? 100;
    const CX = 157, CY = 142, R = 92, STEPS = 5, TICK = 8, N = axes.length;

    svg.setAttribute('viewBox', '0 0 314 286');
    svg.classList.add('eb-chart-svg');
    svg.setAttribute('role', 'img');
    svg.innerHTML = '';

    if (N < 3) return;
    const pt = (i, r) => {
      const a = ((-90 + (360 * i) / N) * Math.PI) / 180;
      return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
    };
    const rr = (v) => (R * Math.min(max, Math.max(0, v))) / max;
    const poly = (fn) => axes.map((x, i) => pt(i, fn(x)).map((n) => n.toFixed(1)).join(',')).join(' ');

    // Outer polygon
    svg.appendChild(svgEl('polygon', { points: poly(() => R), class: 'eb-r-grid' }));

    // Tick-scale spokes
    axes.forEach((x, i) => {
      const a = ((-90 + (360 * i) / N) * Math.PI) / 180;
      const dx = (-Math.sin(a) * TICK) / 2;
      const dy = (Math.cos(a) * TICK) / 2;
      for (let k = 1; k <= STEPS; k++) {
        const p = pt(i, (R * k) / STEPS);
        const on = (max * k) / STEPS <= x.value;
        svg.appendChild(svgEl('line', {
          x1: p[0] - dx, y1: p[1] - dy, x2: p[0] + dx, y2: p[1] + dy,
          class: `eb-r-tick${on ? ' is-on' : ''}`
        }));
      }
    });

    // Optional target polygon
    if (axes.some((x) => x.target != null)) {
      svg.appendChild(svgEl('polygon', {
        points: poly((x) => rr(x.target == null ? x.value : x.target)),
        class: 'eb-r-target'
      }));
    }

    // Value area
    svg.appendChild(svgEl('polygon', { points: poly((x) => rr(x.value)), class: 'eb-r-area' }));

    // Interactive vertex dots & labels
    axes.forEach((x, i) => {
      const dp = pt(i, rr(x.value));
      const dot = svgEl('circle', { cx: dp[0], cy: dp[1], r: 3.8, class: 'eb-r-dot', style: 'cursor:pointer' });
      bindTooltip(dot, x.label, `${Math.round(x.value)}${x.target != null ? ` / target ${x.target}` : ''}`);
      svg.appendChild(dot);

      const lp = pt(i, R + 16);
      const dx = lp[0] - CX;
      const dy = lp[1] - CY;
      const anchor = Math.abs(dx) < 6 ? 'middle' : (dx > 0 ? 'start' : 'end');
      const y = Math.abs(dx) < 6 ? (dy < 0 ? lp[1] - 16 : lp[1] + 10) : lp[1] - 2;
      svg.appendChild(svgEl('text', { x: lp[0], y, 'text-anchor': anchor, class: 'eb-r-name' }, x.label));
      svg.appendChild(svgEl('text', { x: lp[0], y: y + 16, 'text-anchor': anchor, class: 'eb-r-val' }, Math.round(x.value)));
    });

    svg.setAttribute('aria-label', `${cfg.title || 'Radar chart'} (0–${max}): ${axes.map((a) => `${a.label} ${a.value}`).join(', ')}`);
  }

  /* ------------------------------------------------------------------------
     6. Donut Chart (Brand Book Fixed 6-Slot Categorical Palette + Folding)
     ------------------------------------------------------------------------ */
  function donutChart(svg, legendEl, cfg = {}) {
    if (!svg) return;
    const COLORS = ['var(--data-1)', 'var(--data-2)', 'var(--data-3)', 'var(--data-4)', 'var(--data-5)', 'var(--data-6)'];
    const OTHER = 'var(--data-other)';
    const unit = cfg.unit ?? '';
    const otherLabel = cfg.otherLabel || 'Other';

    let parts = [...(cfg.parts || [])].sort((a, b) => b.value - a.value);
    const folded = parts.length > COLORS.length;
    if (folded) {
      const rest = parts.slice(COLORS.length - 1).reduce((s, p) => s + p.value, 0);
      parts = parts.slice(0, COLORS.length - 1).concat([{ name: otherLabel, value: rest }]);
    }

    const total = parts.reduce((s, p) => s + p.value, 0) || 1;
    const R = 87, W = 26, C = 2 * Math.PI * R, GAP = parts.length > 1 ? 3 : 0;
    let cum = 0;

    svg.setAttribute('viewBox', '0 0 200 200');
    svg.classList.add('eb-donut-svg');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', cfg.ariaLabel || 'Part-to-whole allocation chart');
    svg.innerHTML = '';
    if (legendEl) legendEl.innerHTML = '';

    parts.forEach((p, i) => {
      const col = folded && i === parts.length - 1 ? OTHER : COLORS[i];
      const share = p.value / total;
      const len = share * C;
      const dash = Math.max(len - GAP, 0);
      const circle = svgEl('circle', {
        cx: 100, cy: 100, r: R, fill: 'none', stroke: col, 'stroke-width': W,
        'stroke-dasharray': `${dash} ${C - dash}`,
        'stroke-dashoffset': -cum,
        transform: 'rotate(-90 100 100)',
        style: 'cursor:pointer;transition:opacity 140ms ease'
      });
      bindTooltip(circle, p.name, `${(share * 100).toFixed(1)}% · ${p.value.toLocaleString()}${unit}`);
      svg.appendChild(circle);
      cum += len;

      if (legendEl) {
        const li = document.createElement('li');
        li.innerHTML = `
          <span class="eb-donut-legend__name"><i class="eb-donut-legend__dot" style="background:${col}"></i><span>${escapeHtml(p.name)}</span></span>
          <span class="eb-donut-legend__val">${p.value.toLocaleString()}${escapeHtml(unit)}<b>${(share * 100).toFixed(1)}</b> %</span>
        `;
        legendEl.appendChild(li);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. TickGauge (Brand Book 240° Arc Gauge with Named Levels)
     ------------------------------------------------------------------------ */
  function tickGauge(svg, cfg = {}) {
    if (!svg) return;
    const min = cfg.min ?? 0;
    const max = cfg.max ?? 100;
    const decimals = cfg.decimals ?? 0;
    const unit = cfg.unit ?? '%';
    const label = cfg.label ?? 'Metric';
    const levels = cfg.levels || [
      { to: 35, label: 'Low' },
      { to: 75, label: 'Optimal' },
      { to: 100, label: 'High' }
    ];
    const v = Math.min(max, Math.max(min, cfg.value ?? 0));
    const CX = 140, CY = 140, SWEEP = 240, GAP = 4, PITCH = 6;
    const range = max - min || 1;

    const ang = (x) => -SWEEP / 2 + (SWEEP * (x - min)) / range;
    const pt = (a, r) => {
      const t = (a * Math.PI) / 180;
      return [CX + r * Math.sin(t), CY - r * Math.cos(t)];
    };
    const drawLine = (a, r1, r2, cls) => {
      const p = pt(a, r1), q = pt(a, r2);
      svg.appendChild(svgEl('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], class: cls }));
    };

    svg.setAttribute('viewBox', '0 0 280 224');
    svg.classList.add('eb-gauge-svg');
    svg.setAttribute('role', 'img');
    svg.innerHTML = '';

    let from = min;
    let current = levels[levels.length - 1];
    levels.forEach((l, i) => {
      const isCur = v >= from && (v < l.to || i === levels.length - 1);
      if (isCur) current = l;
      const a0 = ang(from) + (i ? GAP / 2 : 0);
      const a1 = ang(l.to) - (i < levels.length - 1 ? GAP / 2 : 0);
      const n = Math.max(2, Math.round((a1 - a0) / PITCH) + 1);
      for (let k = 0; k < n; k++) {
        const a = a0 + ((a1 - a0) * k) / (n - 1);
        const on = a <= ang(v) + 0.01;
        drawLine(a, 100, 114, `eb-g-tick${on ? (isCur ? ' is-on' : ' is-past') : ''}`);
      }
      if (i < levels.length - 1) {
        const p = pt(ang(l.to), 129);
        svg.appendChild(svgEl('text', { x: p[0], y: p[1] + 4, 'text-anchor': 'middle', class: 'eb-g-scale' }, Math.round(l.to)));
      }
      from = l.to;
    });

    drawLine(ang(v), 94, 120, 'eb-g-now');

    const e0 = pt(-SWEEP / 2, 107), e1 = pt(SWEEP / 2, 107);
    svg.appendChild(svgEl('text', { x: e0[0], y: e0[1] + 22, 'text-anchor': 'middle', class: 'eb-g-scale' }, Math.round(min)));
    svg.appendChild(svgEl('text', { x: e1[0], y: e1[1] + 22, 'text-anchor': 'middle', class: 'eb-g-scale' }, Math.round(max)));

    svg.appendChild(svgEl('text', { x: CX, y: CY - 44, 'text-anchor': 'middle', class: 'eb-g-over' }, label));
    const valText = svgEl('text', { x: CX, y: CY + 16, 'text-anchor': 'middle', class: 'eb-g-val' }, v.toFixed(decimals));
    const tspan = svgEl('tspan', { class: 'eb-g-unit', dx: 4, dy: -24 }, unit);
    valText.appendChild(tspan);
    svg.appendChild(valText);
    svg.appendChild(svgEl('text', { x: CX, y: CY + 42, 'text-anchor': 'middle', class: 'eb-g-level' }, current.label));

    svg.setAttribute('aria-label', `${label}: ${v.toFixed(decimals)}${unit}, ${current.label} (${min}–${max}${unit})`);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  global.EmberCharts = {
    tickBar,
    lineChart: (svg, cfg) => timeSeriesChart(svg, { ...cfg, area: false }),
    areaChart: (svg, cfg) => timeSeriesChart(svg, { ...cfg, area: true }),
    barChartVertical,
    barChartHorizontal,
    radarChart,
    donutChart,
    tickGauge
  };
})(window);

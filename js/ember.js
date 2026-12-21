/* ==========================================================================
   Ember Design System v2.0 — Interactive Runtime (Zero Dependencies)
   Handles theme polarity/accent, toasts, drawers, accordions, segmented
   controls, mode tiles, dial set-points, sliders, steppers & tooltips.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_THEME = 'ember.theme';
  const STORAGE_ACCENT = 'ember.accent';
  const ACCENTS = ['ember', 'frost', 'volt', 'cobalt', 'jade', 'crimson'];

  const ICONS = {
    info: '<svg class="eb-alert__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    success: '<svg class="eb-alert__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    warning: '<svg class="eb-alert__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>',
    danger: '<svg class="eb-alert__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>',
    accent: '<svg class="eb-alert__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    close: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'
  };

  /* ------------------------------------------------------------------------
     Theme Engine (Polarity + Single-Accent Switcher)
     ------------------------------------------------------------------------ */
  function setTheme(polarity, opts = {}) {
    const p = polarity === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', p);
    if (opts.persist !== false) {
      try { localStorage.setItem(STORAGE_THEME, p); } catch (_) {}
    }
    document.dispatchEvent(new CustomEvent('ember:themechange', {
      detail: { theme: p, accent: getAccent() }
    }));
  }

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || 'dark';
  }

  function toggleTheme() {
    setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  }

  function setAccent(accent, opts = {}) {
    const a = ACCENTS.includes(accent) ? accent : 'ember';
    document.documentElement.setAttribute('data-accent', a);
    if (opts.persist !== false) {
      try { localStorage.setItem(STORAGE_ACCENT, a); } catch (_) {}
    }
    document.dispatchEvent(new CustomEvent('ember:themechange', {
      detail: { theme: getTheme(), accent: a }
    }));
  }

  function getAccent() {
    return document.documentElement.getAttribute('data-accent') || 'ember';
  }

  function restoreTheme() {
    let t = null;
    let a = null;
    try {
      t = localStorage.getItem(STORAGE_THEME);
      a = localStorage.getItem(STORAGE_ACCENT);
    } catch (_) {}
    if (t === 'light' || t === 'dark') {
      document.documentElement.setAttribute('data-theme', t);
    } else if (!document.documentElement.getAttribute('data-theme')) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    if (a && ACCENTS.includes(a)) {
      document.documentElement.setAttribute('data-accent', a);
    } else if (!document.documentElement.getAttribute('data-accent')) {
      document.documentElement.setAttribute('data-accent', 'ember');
    }
  }

  /* ------------------------------------------------------------------------
     Floating Toast Manager
     ------------------------------------------------------------------------ */
  function getToastRegion() {
    let region = document.querySelector('.eb-toast-region');
    if (!region) {
      region = document.createElement('div');
      region.className = 'eb-toast-region';
      region.setAttribute('aria-live', 'polite');
      region.setAttribute('aria-atomic', 'false');
      document.body.appendChild(region);
    }
    return region;
  }

  function toast(options) {
    const cfg = typeof options === 'string' ? { title: options } : (options || {});
    const variant = cfg.variant || 'accent';
    const duration = cfg.duration === undefined ? 4200 : cfg.duration;
    const region = getToastRegion();

    const el = document.createElement('div');
    el.className = `eb-toast eb-toast--${variant}`;
    el.setAttribute('role', variant === 'danger' ? 'alert' : 'status');
    el.style.setProperty('--toast-dur', `${duration}ms`);

    const icon = ICONS[variant] || ICONS.accent;
    const descHtml = cfg.description ? `<div class="eb-alert__desc">${escapeHtml(cfg.description)}</div>` : '';
    const barHtml = duration > 0 ? '<div class="eb-toast__bar" aria-hidden="true"></div>' : '';

    el.innerHTML = `
      ${icon}
      <div class="eb-alert__body">
        <div class="eb-alert__title">${escapeHtml(cfg.title || 'Notification')}</div>
        ${descHtml}
      </div>
      <button type="button" class="eb-alert__close" aria-label="Dismiss notification">${ICONS.close}</button>
      ${barHtml}
    `;

    let timer = null;
    const dismiss = () => {
      if (el.classList.contains('is-leaving')) return;
      if (timer) clearTimeout(timer);
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 170);
    };

    el.querySelector('.eb-alert__close').addEventListener('click', dismiss);
    el.addEventListener('mouseenter', () => {
      const bar = el.querySelector('.eb-toast__bar');
      if (bar) bar.style.animationPlayState = 'paused';
      if (timer) clearTimeout(timer);
    });
    el.addEventListener('mouseleave', () => {
      const bar = el.querySelector('.eb-toast__bar');
      if (bar) bar.style.animationPlayState = 'running';
      if (duration > 0) timer = setTimeout(dismiss, 1800);
    });

    region.appendChild(el);
    if (region.children.length > 4) {
      region.firstElementChild.remove();
    }
    if (duration > 0) timer = setTimeout(dismiss, duration);
    return { dismiss, el };
  }

  /* ------------------------------------------------------------------------
     Global Tooltip Helper (used by Charts)
     ------------------------------------------------------------------------ */
  let tooltipEl = null;
  function showTooltip(x, y, label, value) {
    if (!tooltipEl) {
      tooltipEl = document.createElement('div');
      tooltipEl.className = 'eb-tooltip';
      document.body.appendChild(tooltipEl);
    }
    tooltipEl.innerHTML = `<b>${escapeHtml(String(value))}</b>${label ? `<span>${escapeHtml(String(label))}</span>` : ''}`;
    tooltipEl.style.left = `${x}px`;
    tooltipEl.style.top = `${y}px`;
    tooltipEl.classList.add('is-visible');
  }
  function hideTooltip() {
    if (tooltipEl) tooltipEl.classList.remove('is-visible');
  }

  /* ------------------------------------------------------------------------
     Drawer Controller
     ------------------------------------------------------------------------ */
  function openDrawer(drawerEl, backdropEl) {
    if (!drawerEl) return;
    drawerEl.classList.add('is-open');
    drawerEl.setAttribute('aria-hidden', 'false');
    if (backdropEl) backdropEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer(drawerEl, backdropEl) {
    if (!drawerEl) return;
    drawerEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
    if (backdropEl) backdropEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     ArcDial Builder (Generalized from Ember Brand Book Dial)
     ------------------------------------------------------------------------ */
  function initDial(container, opts = {}) {
    if (!container) return null;
    const min = opts.min ?? 10;
    const max = opts.max ?? 30;
    const step = opts.step ?? 1;
    const unit = opts.unit ?? '°';
    const label = opts.label ?? 'Target';
    const statusText = opts.status ?? 'Active';
    const current = opts.current;
    let value = opts.value ?? Math.round((min + max) / 2);
    const totalTicks = opts.ticks ?? 13;

    container.innerHTML = `
      <div class="eb-dial-wrap">
        <div class="eb-dial" role="group" aria-label="${escapeHtml(label)} dial control">
          <div class="eb-dial__ticks" aria-hidden="true"></div>
          <div class="eb-dial__disc">
            <span class="eb-dial__over">${escapeHtml(label)}</span>
            <span class="eb-dial__val"><span data-dial-val>${value}</span><span class="eb-dial__unit">${escapeHtml(unit)}</span></span>
            <span class="eb-dial__status">${escapeHtml(statusText)}</span>
          </div>
          <span class="eb-dial__end" style="left:40px">${min}${escapeHtml(unit)}</span>
          <span class="eb-dial__end" style="right:40px">${max}${escapeHtml(unit)}</span>
        </div>
        <div class="eb-dial__steps">
          <button type="button" class="eb-round-btn eb-round-btn--step" data-dial-dec aria-label="Decrease ${escapeHtml(label)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>
          </button>
          <button type="button" class="eb-round-btn eb-round-btn--step eb-round-btn--primary" data-dial-inc aria-label="Increase ${escapeHtml(label)}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>
          </button>
        </div>
      </div>
    `;

    const ticksWrap = container.querySelector('.eb-dial__ticks');
    const valNode = container.querySelector('[data-dial-val]');

    function render() {
      const accentHex = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      ticksWrap.innerHTML = '';
      const span = max - min;
      const curIdx = current != null ? Math.round(((current - min) / span) * (totalTicks - 1)) : -1;

      for (let i = 0; i < totalTicks; i++) {
        const tickVal = min + (span * i) / (totalTicks - 1);
        const angle = -135 + (270 * i) / (totalTicks - 1);
        const isOn = tickVal <= value + 0.0001;
        const isCur = i === curIdx;
        const h = isCur ? 30 : 20;

        const el = document.createElement('span');
        el.className = 'eb-dial__tick';
        el.style.height = `${h}px`;
        el.style.marginTop = `${-h / 2}px`;
        el.style.transform = `rotate(${angle}deg) translateY(-128px)`;

        if (isCur) {
          el.style.background = 'var(--ink)';
        } else if (isOn) {
          const frac = (tickVal - min) / Math.max(0.5, value - min);
          el.style.background = accentHex || 'var(--accent)';
          el.style.opacity = (0.35 + 0.65 * Math.min(1, Math.max(0, frac))).toFixed(2);
        } else {
          el.style.background = 'var(--track)';
          el.style.opacity = '1';
        }
        ticksWrap.appendChild(el);
      }
      valNode.textContent = value;
      if (typeof opts.onChange === 'function') opts.onChange(value);
    }

    container.querySelector('[data-dial-inc]').addEventListener('click', () => {
      value = Math.min(max, +(value + step).toFixed(2));
      render();
    });
    container.querySelector('[data-dial-dec]').addEventListener('click', () => {
      value = Math.max(min, +(value - step).toFixed(2));
      render();
    });

    document.addEventListener('ember:themechange', render);
    render();
    return {
      setValue(v) {
        value = Math.min(max, Math.max(min, v));
        render();
      },
      getValue: () => value,
      refresh: render
    };
  }

  /* ------------------------------------------------------------------------
     Auto-wire Declarative Controls
     ------------------------------------------------------------------------ */
  function wireDefaults() {
    // Segmented controls & Button group toggles
    document.addEventListener('click', (e) => {
      const segBtn = e.target.closest('.eb-seg button, .eb-btn-group[data-toggle] button');
      if (segBtn) {
        const group = segBtn.closest('.eb-seg, .eb-btn-group');
        group.querySelectorAll('button').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === segBtn));
        });
      }

      // Filter chips toggle
      const chipBtn = e.target.closest('button.eb-chip[data-selectable]');
      if (chipBtn) {
        const cur = chipBtn.getAttribute('aria-pressed') === 'true';
        chipBtn.setAttribute('aria-pressed', String(!cur));
      }

      // Dismissible chips
      const removeChip = e.target.closest('.eb-chip__remove');
      if (removeChip) {
        const chip = removeChip.closest('.eb-chip');
        if (chip) chip.remove();
      }

      // RoundButton toggle
      const roundToggle = e.target.closest('.eb-round-btn[data-toggle]');
      if (roundToggle) {
        const cur = roundToggle.getAttribute('aria-pressed') === 'true';
        roundToggle.setAttribute('aria-pressed', String(!cur));
      }

      // ModeTile radio-group behavior
      const modeTile = e.target.closest('.eb-mode-tile[data-mode-group]');
      if (modeTile) {
        const groupName = modeTile.getAttribute('data-mode-group');
        document.querySelectorAll(`.eb-mode-tile[data-mode-group="${groupName}"]`).forEach((tile) => {
          const on = tile === modeTile;
          tile.setAttribute('aria-pressed', String(on));
          const sub = tile.querySelector('[data-mode-status]');
          if (sub) sub.textContent = on ? 'Active' : 'Standby';
        });
      }

      // Collapse / Accordion
      const trigger = e.target.closest('.eb-collapse__trigger');
      if (trigger) {
        const item = trigger.closest('.eb-collapse');
        const acc = trigger.closest('.eb-accordion');
        const willOpen = !item.classList.contains('is-open');
        if (acc && acc.getAttribute('data-single') !== 'false' && willOpen) {
          acc.querySelectorAll('.eb-collapse.is-open').forEach((openItem) => {
            if (openItem !== item) {
              openItem.classList.remove('is-open');
              const t = openItem.querySelector('.eb-collapse__trigger');
              if (t) t.setAttribute('aria-expanded', 'false');
            }
          });
        }
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', String(willOpen));
      }

      // Password reveal toggle
      const pwToggle = e.target.closest('[data-pw-toggle]');
      if (pwToggle) {
        const input = pwToggle.closest('.eb-input-wrap').querySelector('input');
        if (input) {
          const isPw = input.type === 'password';
          input.type = isPw ? 'text' : 'password';
          pwToggle.setAttribute('aria-label', isPw ? 'Hide password' : 'Show password');
        }
      }

      // Number stepper
      const stepBtn = e.target.closest('[data-step-dir]');
      if (stepBtn) {
        const wrap = stepBtn.closest('.eb-stepper');
        const valEl = wrap.querySelector('.eb-stepper__val');
        const dir = Number(stepBtn.getAttribute('data-step-dir'));
        const min = Number(wrap.getAttribute('data-min') ?? 0);
        const max = Number(wrap.getAttribute('data-max') ?? 100);
        const step = Number(wrap.getAttribute('data-step') ?? 1);
        const cur = Number(valEl.textContent) || 0;
        valEl.textContent = String(Math.min(max, Math.max(min, cur + dir * step)));
      }
    });

    // Range sliders dynamic fill track
    const syncSlider = (sl) => {
      const min = Number(sl.min || 0);
      const max = Number(sl.max || 100);
      const val = Number(sl.value || 0);
      const pct = ((val - min) / (max - min)) * 100;
      sl.style.setProperty('--pct', `${pct}%`);
      const outId = sl.getAttribute('data-output');
      if (outId) {
        const out = document.getElementById(outId);
        if (out) out.textContent = `${val}${sl.getAttribute('data-unit') || ''}`;
      }
    };
    document.querySelectorAll('.eb-slider').forEach(syncSlider);
    document.addEventListener('input', (e) => {
      if (e.target.matches('.eb-slider')) syncSlider(e.target);
    });
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  // Run immediately to prevent theme flash
  restoreTheme();

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wireDefaults);
  } else {
    wireDefaults();
  }

  global.Ember = {
    ACCENTS,
    setTheme,
    getTheme,
    toggleTheme,
    setAccent,
    getAccent,
    restoreTheme,
    toast,
    showTooltip,
    hideTooltip,
    openDrawer,
    closeDrawer,
    initDial,
    escapeHtml
  };
})(window);

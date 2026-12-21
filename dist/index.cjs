'use client';
'use strict';

var react = require('react');
var jsxRuntime = require('react/jsx-runtime');

// src/theme/EmberProvider.tsx
function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}
var CloseIcon = () => /* @__PURE__ */ jsxRuntime.jsx("svg", { width: "15", height: "15", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M18 6 6 18M6 6l12 12" }) });
var ChevronDownIcon = ({ className }) => /* @__PURE__ */ jsxRuntime.jsx("svg", { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "m6 9 6 6 6-6" }) });
var MinusIcon = () => /* @__PURE__ */ jsxRuntime.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M5 12h14" }) });
var PlusIcon = () => /* @__PURE__ */ jsxRuntime.jsx("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M5 12h14M12 5v14" }) });
var EyeIcon = () => /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" }),
  /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "12", cy: "12", r: "3" })
] });
var EyeOffIcon = () => /* @__PURE__ */ jsxRuntime.jsxs("svg", { width: "17", height: "17", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
  /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M9.88 9.88a3 3 0 1 0 4.24 4.24" }),
  /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" }),
  /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" }),
  /* @__PURE__ */ jsxRuntime.jsx("line", { x1: "2", x2: "22", y1: "2", y2: "22" })
] });
var StatusIcon = ({ variant }) => {
  switch (variant) {
    case "success":
      return /* @__PURE__ */ jsxRuntime.jsxs("svg", { className: "eb-alert__icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "12", cy: "12", r: "10" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "m9 12 2 2 4-4" })
      ] });
    case "warning":
      return /* @__PURE__ */ jsxRuntime.jsxs("svg", { className: "eb-alert__icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M12 9v4M12 17h.01" })
      ] });
    case "danger":
      return /* @__PURE__ */ jsxRuntime.jsxs("svg", { className: "eb-alert__icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "12", cy: "12", r: "10" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "m15 9-6 6M9 9l6 6" })
      ] });
    case "accent":
      return /* @__PURE__ */ jsxRuntime.jsx("svg", { className: "eb-alert__icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: "m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z" }) });
    default:
      return /* @__PURE__ */ jsxRuntime.jsxs("svg", { className: "eb-alert__icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: "12", cy: "12", r: "10" }),
        /* @__PURE__ */ jsxRuntime.jsx("path", { d: "M12 16v-4M12 8h.01" })
      ] });
  }
};
var EMBER_ACCENTS = [
  "ember",
  "frost",
  "volt",
  "cobalt",
  "jade",
  "crimson"
];
var ThemeContext = react.createContext(null);
var ToastContext = react.createContext(null);
var STORAGE_THEME = "ember.theme";
var STORAGE_ACCENT = "ember.accent";
function EmberProvider({
  children,
  defaultTheme = "dark",
  defaultAccent = "ember",
  persist = true,
  maxToasts = 4,
  withToasts = true
}) {
  const [theme, setThemeState] = react.useState(defaultTheme);
  const [accent, setAccentState] = react.useState(defaultAccent);
  react.useEffect(() => {
    if (!persist || typeof window === "undefined") return;
    try {
      const savedTheme = window.localStorage.getItem(STORAGE_THEME);
      const savedAccent = window.localStorage.getItem(STORAGE_ACCENT);
      if (savedTheme === "dark" || savedTheme === "light") setThemeState(savedTheme);
      if (savedAccent && EMBER_ACCENTS.includes(savedAccent)) {
        setAccentState(savedAccent);
      }
    } catch {
    }
  }, [persist]);
  react.useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-accent", accent);
    document.dispatchEvent(new CustomEvent("ember:themechange", { detail: { theme, accent } }));
  }, [theme, accent]);
  const setTheme = react.useCallback(
    (next) => {
      setThemeState(next);
      if (persist && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(STORAGE_THEME, next);
        } catch {
        }
      }
    },
    [persist]
  );
  const toggleTheme = react.useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);
  const setAccent = react.useCallback(
    (next) => {
      setAccentState(next);
      if (persist && typeof window !== "undefined") {
        try {
          window.localStorage.setItem(STORAGE_ACCENT, next);
        } catch {
        }
      }
    },
    [persist]
  );
  const themeValue = react.useMemo(
    () => ({ theme, accent, setTheme, toggleTheme, setAccent }),
    [theme, accent, setTheme, toggleTheme, setAccent]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(ThemeContext.Provider, { value: themeValue, children: withToasts ? /* @__PURE__ */ jsxRuntime.jsx(ToastProvider, { maxToasts, children }) : children });
}
function ToastProvider({ children, maxToasts = 4 }) {
  const [items, setItems] = react.useState([]);
  const seq = react.useRef(1);
  const timers = react.useRef(/* @__PURE__ */ new Map());
  const removeNow = react.useCallback((id) => {
    const t = timers.current.get(id);
    if (t) {
      window.clearTimeout(t);
      timers.current.delete(id);
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);
  const dismiss = react.useCallback(
    (id) => {
      setItems((prev) => prev.map((item) => item.id === id ? { ...item, leaving: true } : item));
      window.setTimeout(() => removeNow(id), 170);
    },
    [removeNow]
  );
  const schedule = react.useCallback(
    (id, duration) => {
      if (duration <= 0) return;
      const existing = timers.current.get(id);
      if (existing) window.clearTimeout(existing);
      timers.current.set(
        id,
        window.setTimeout(() => dismiss(id), duration)
      );
    },
    [dismiss]
  );
  const toast = react.useCallback(
    (options) => {
      const cfg = typeof options === "string" ? { title: options } : options;
      const id = seq.current++;
      const duration = cfg.duration ?? 4200;
      const record = {
        id,
        title: cfg.title,
        description: cfg.description,
        variant: cfg.variant ?? "accent",
        duration
      };
      setItems((prev) => {
        const next = [...prev, record];
        return next.length > maxToasts ? next.slice(next.length - maxToasts) : next;
      });
      if (typeof window !== "undefined") schedule(id, duration);
      return id;
    },
    [maxToasts, schedule]
  );
  const clearAll = react.useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current.clear();
    setItems([]);
  }, []);
  react.useEffect(() => {
    const map = timers.current;
    return () => {
      map.forEach((t) => window.clearTimeout(t));
      map.clear();
    };
  }, []);
  const value = react.useMemo(() => ({ toast, dismiss, clearAll }), [toast, dismiss, clearAll]);
  return /* @__PURE__ */ jsxRuntime.jsxs(ToastContext.Provider, { value, children: [
    children,
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-toast-region", "aria-live": "polite", "aria-atomic": "false", children: items.map((item) => /* @__PURE__ */ jsxRuntime.jsxs(
      "div",
      {
        role: item.variant === "danger" ? "alert" : "status",
        className: `eb-toast eb-toast--${item.variant}${item.leaving ? " is-leaving" : ""}`,
        style: { "--toast-dur": `${item.duration}ms` },
        onMouseEnter: () => {
          const t = timers.current.get(item.id);
          if (t) {
            window.clearTimeout(t);
            timers.current.delete(item.id);
          }
        },
        onMouseLeave: () => {
          if (item.duration > 0) schedule(item.id, 1800);
        },
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(StatusIcon, { variant: item.variant }),
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-alert__body", children: [
            /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-alert__title", children: item.title }),
            item.description ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-alert__desc", children: item.description }) : null
          ] }),
          /* @__PURE__ */ jsxRuntime.jsx(
            "button",
            {
              type: "button",
              className: "eb-alert__close",
              "aria-label": "Dismiss notification",
              onClick: () => dismiss(item.id),
              children: /* @__PURE__ */ jsxRuntime.jsx(CloseIcon, {})
            }
          ),
          item.duration > 0 ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-toast__bar", "aria-hidden": "true" }) : null
        ]
      },
      item.id
    )) })
  ] });
}
function useEmberTheme() {
  const ctx = react.useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useEmberTheme must be used inside <EmberProvider>.");
  }
  return ctx;
}
function useToast() {
  const ctx = react.useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used inside <EmberProvider> or <ToastProvider>.");
  }
  return ctx;
}
var Button = react.forwardRef(function Button2({
  variant = "secondary",
  size = "md",
  shape = "pill",
  block = false,
  iconOnly = false,
  loading = false,
  leftIcon,
  rightIcon,
  disabled,
  type = "button",
  className,
  children,
  ...rest
}, ref) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      ref,
      type,
      disabled: disabled || loading,
      "aria-busy": loading || void 0,
      className: cx(
        "eb-btn",
        variant !== "secondary" && `eb-btn--${variant}`,
        size !== "md" && `eb-btn--${size}`,
        shape === "arch" && "eb-btn--arch",
        block && "eb-btn--block",
        iconOnly && "eb-btn--icon",
        loading && "is-loading",
        className
      ),
      ...rest,
      children: [
        loading ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: cx("eb-spinner eb-spinner--sm", variant === "primary" && "eb-spinner--on-accent"), "aria-hidden": "true" }) : leftIcon,
        children != null ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-btn__label", children }) : null,
        !loading ? rightIcon : null
      ]
    }
  );
});
function ButtonGroup({
  shape = "pill",
  size = "md",
  vertical = false,
  split = false,
  role = "group",
  className,
  children,
  ...rest
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      role,
      className: cx(
        split ? "eb-btn-group--split" : "eb-btn-group",
        !split && shape === "arch" && "eb-btn-group--arch",
        !split && size === "sm" && "eb-btn-group--sm",
        !split && vertical && "eb-btn-group--vertical",
        className
      ),
      ...rest,
      children
    }
  );
}
function RoundButton(props) {
  const { size = "md", variant = "default", pressed, dot = false, className, children } = props;
  const classes = cx(
    "eb-round-btn",
    size === "sm" && "eb-round-btn--sm",
    size === "step" && "eb-round-btn--step",
    variant === "primary" && "eb-round-btn--primary",
    className
  );
  if (props.as === "a") {
    const { as: _as2, size: _s2, variant: _v2, pressed: _p2, dot: _d2, className: _c2, children: _ch2, ...anchorRest } = props;
    return /* @__PURE__ */ jsxRuntime.jsxs("a", { className: classes, ...anchorRest, children: [
      children,
      dot ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-round-btn__dot", "aria-hidden": "true" }) : null
    ] });
  }
  const { as: _as, size: _s, variant: _v, pressed: _p, dot: _d, className: _c, children: _ch, type = "button", ...btnRest } = props;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "button",
    {
      type,
      className: classes,
      "aria-pressed": pressed !== void 0 ? pressed : btnRest["aria-pressed"],
      ...btnRest,
      children: [
        children,
        dot ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-round-btn__dot", "aria-hidden": "true" }) : null
      ]
    }
  );
}
function Alert({
  variant = "default",
  title,
  description,
  icon,
  onDismiss,
  role,
  className,
  children,
  ...rest
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      role: role ?? (variant === "danger" ? "alert" : "status"),
      className: cx("eb-alert", variant !== "default" && `eb-alert--${variant}`, className),
      ...rest,
      children: [
        icon ?? /* @__PURE__ */ jsxRuntime.jsx(StatusIcon, { variant }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-alert__body", children: [
          title ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-alert__title", children: title }) : null,
          description ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-alert__desc", children: description }) : null,
          children
        ] }),
        onDismiss ? /* @__PURE__ */ jsxRuntime.jsx("button", { type: "button", className: "eb-alert__close", "aria-label": "Dismiss alert", onClick: onDismiss, children: /* @__PURE__ */ jsxRuntime.jsx(CloseIcon, {}) }) : null
      ]
    }
  );
}
function Field({ label, htmlFor, hint, error, extra, className, children }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-field", className), children: [
    label || extra ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-field__label", children: [
      label ? /* @__PURE__ */ jsxRuntime.jsx("label", { htmlFor, children: label }) : /* @__PURE__ */ jsxRuntime.jsx("span", {}),
      extra
    ] }) : null,
    children,
    error ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-field__error", role: "alert", children: error }) : hint ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-field__hint", children: hint }) : null
  ] });
}
var Input = react.forwardRef(function Input2({ invalid, valid, leading, trailing, passwordToggle, type = "text", className, ...rest }, ref) {
  const [revealed, setRevealed] = react.useState(false);
  const canTogglePw = passwordToggle && type === "password";
  const resolvedType = canTogglePw ? revealed ? "text" : "password" : type;
  const inputEl = /* @__PURE__ */ jsxRuntime.jsx(
    "input",
    {
      ref,
      type: resolvedType,
      "aria-invalid": invalid || void 0,
      className: cx("eb-input", invalid && "is-invalid", valid && "is-valid", className),
      ...rest
    }
  );
  if (!leading && !trailing && !canTogglePw) return inputEl;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-input-wrap", leading != null && "has-lead", (trailing != null || canTogglePw) && "has-trail"), children: [
    leading ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-input-wrap__lead", children: leading }) : null,
    inputEl,
    canTogglePw ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-input-wrap__trail", children: /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        className: "eb-input-btn",
        onClick: () => setRevealed((r) => !r),
        "aria-label": revealed ? "Hide password" : "Show password",
        children: revealed ? /* @__PURE__ */ jsxRuntime.jsx(EyeOffIcon, {}) : /* @__PURE__ */ jsxRuntime.jsx(EyeIcon, {})
      }
    ) }) : trailing ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-input-wrap__trail", children: trailing }) : null
  ] });
});
var Textarea = react.forwardRef(function Textarea2({ invalid, className, ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "textarea",
    {
      ref,
      "aria-invalid": invalid || void 0,
      className: cx("eb-textarea", invalid && "is-invalid", className),
      ...rest
    }
  );
});
var Select = react.forwardRef(function Select2({ invalid, className, children, ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "select",
    {
      ref,
      "aria-invalid": invalid || void 0,
      className: cx("eb-select", invalid && "is-invalid", className),
      ...rest,
      children
    }
  );
});
var Checkbox = react.forwardRef(function Checkbox2({ label, className, ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsxs("label", { className: cx("eb-check", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx("input", { ref, type: "checkbox", ...rest }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { children: label })
  ] });
});
var Radio = react.forwardRef(function Radio2({ label, className, ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsxs("label", { className: cx("eb-radio", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx("input", { ref, type: "radio", ...rest }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { children: label })
  ] });
});
var Switch = react.forwardRef(function Switch2({ label, className, ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsxs("label", { className: cx("eb-switch", className), children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { children: label }),
    /* @__PURE__ */ jsxRuntime.jsx("input", { ref, type: "checkbox", role: "switch", ...rest })
  ] });
});
function RangeSlider({
  label,
  unit = "",
  min = 0,
  max = 100,
  value,
  defaultValue,
  onChange,
  id,
  className,
  ...rest
}) {
  const [internal, setInternal] = react.useState(Number(defaultValue ?? min));
  const current = value !== void 0 ? Number(value) : internal;
  const lo = Number(min);
  const hi = Number(max);
  const pct = hi > lo ? (current - lo) / (hi - lo) * 100 : 0;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-slider-wrap", className), children: [
    label ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-row eb-row--between", children: [
      /* @__PURE__ */ jsxRuntime.jsx("label", { className: "eb-field__label", htmlFor: id, children: label }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-label", children: [
        current,
        unit
      ] })
    ] }) : null,
    /* @__PURE__ */ jsxRuntime.jsx(
      "input",
      {
        id,
        type: "range",
        min: lo,
        max: hi,
        value: current,
        style: { "--pct": `${pct}%` },
        className: "eb-slider",
        onChange: (e) => {
          if (value === void 0) setInternal(Number(e.target.value));
          onChange?.(e);
        },
        ...rest
      }
    )
  ] });
}
function NumberStepper({
  value,
  defaultValue = 1,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label = "value",
  className
}) {
  const [internal, setInternal] = react.useState(defaultValue);
  const current = value !== void 0 ? value : internal;
  const commit = (next) => {
    const clamped = Math.min(max, Math.max(min, next));
    if (value === void 0) setInternal(clamped);
    onChange?.(clamped);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-stepper", className), role: "group", "aria-label": label, children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        className: "eb-stepper__btn",
        "aria-label": `Decrease ${label}`,
        disabled: current <= min,
        onClick: () => commit(Number((current - step).toFixed(4))),
        children: "\u2212"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-stepper__val", children: current }),
    /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        className: "eb-stepper__btn",
        "aria-label": `Increase ${label}`,
        disabled: current >= max,
        onClick: () => commit(Number((current + step).toFixed(4))),
        children: "+"
      }
    )
  ] });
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
function ProgressBar({
  value = 0,
  min = 0,
  max = 100,
  size = "md",
  tone = "accent",
  indeterminate = false,
  className,
  ...rest
}) {
  const span = max - min || 1;
  const pct = Math.min(100, Math.max(0, (value - min) / span * 100));
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cx("eb-progress", size === "lg" && "eb-progress--lg", indeterminate && "is-indeterminate", className),
      role: "progressbar",
      "aria-valuenow": indeterminate ? void 0 : value,
      "aria-valuemin": min,
      "aria-valuemax": max,
      ...rest,
      children: /* @__PURE__ */ jsxRuntime.jsx(
        "div",
        {
          className: cx("eb-progress__bar", tone !== "accent" && `eb-progress__bar--${tone}`),
          style: indeterminate ? void 0 : { width: `${pct.toFixed(1)}%` }
        }
      )
    }
  );
}
function StepTracker({ steps, className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("eb-steps", className), ...rest, children: steps.map((s) => /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      className: cx("eb-steps__step", s.state === "done" && "is-done", s.state === "active" && "is-active"),
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-steps__bar" }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-steps__label", children: s.label })
      ]
    },
    s.id
  )) });
}
function Spinner({ size = "md", onAccent = false, className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "span",
    {
      className: cx("eb-spinner", size !== "md" && `eb-spinner--${size}`, onAccent && "eb-spinner--on-accent", className),
      "aria-label": rest["aria-label"] ?? "Loading",
      role: "status",
      ...rest
    }
  );
}
function Skeleton({ variant = "line", className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("eb-skeleton", `eb-skeleton--${variant}`, className), "aria-hidden": "true", ...rest });
}
function Chip({
  variant = "default",
  size = "md",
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
}) {
  const classes = cx(
    "eb-chip",
    variant !== "default" && `eb-chip--${variant}`,
    size !== "md" && `eb-chip--${size}`,
    className
  );
  const inner = /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    dot ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-chip__dot", "aria-hidden": "true" }) : null,
    icon,
    /* @__PURE__ */ jsxRuntime.jsx("span", { children }),
    count !== void 0 ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-chip__count", children: count }) : null,
    onRemove ? /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        className: "eb-chip__remove",
        "aria-label": "Remove tag",
        onClick: (e) => {
          e.stopPropagation();
          onRemove();
        },
        children: "\xD7"
      }
    ) : null
  ] });
  if (selectable || onToggle) {
    return /* @__PURE__ */ jsxRuntime.jsx(
      "button",
      {
        type: "button",
        className: classes,
        "aria-pressed": pressed ?? false,
        onClick: () => onToggle?.(!pressed),
        ...rest,
        children: inner
      }
    );
  }
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: classes, ...rest, children: inner });
}
function Card({ interactive, sunken, flush, className, children, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      className: cx(
        "eb-card",
        interactive && "eb-card--interactive",
        sunken && "eb-card--sunken",
        flush && "eb-card--flush",
        className
      ),
      ...rest,
      children
    }
  );
}
Card.Header = function CardHeader({ className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("eb-card__head", className), ...rest });
};
Card.Title = function CardTitle({ className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx("h3", { className: cx("eb-card__title", className), ...rest });
};
Card.Footer = function CardFooter({ className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("eb-card__foot", className), ...rest });
};
function EntityCard({
  name,
  value,
  unit,
  meta,
  icon,
  statusTone = "accent",
  statusLabel,
  tickValue,
  tickMin = 0,
  tickMax = 100,
  href = "#",
  className,
  ...rest
}) {
  const numericVal = typeof value === "number" ? value : parseFloat(value);
  const resolvedTick = tickValue ?? (Number.isFinite(numericVal) ? numericVal : void 0);
  return /* @__PURE__ */ jsxRuntime.jsxs("a", { href, className: cx("eb-entity-card", className), ...rest, children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-row eb-row--between eb-row--nowrap", children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-entity-card__name", children: name }),
      icon ? /* @__PURE__ */ jsxRuntime.jsx(
        "span",
        {
          className: cx("eb-status-disc", statusTone !== "accent" && `eb-status-disc--${statusTone}`),
          "aria-label": statusLabel,
          children: icon
        }
      ) : null
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-num-l", children: [
      value,
      unit ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-unit", children: unit }) : null
    ] }),
    resolvedTick !== void 0 ? /* @__PURE__ */ jsxRuntime.jsx(TickBar, { value: resolvedTick, min: tickMin, max: tickMax }) : null,
    meta ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-entity-card__meta", children: meta }) : null
  ] });
}
function StatTile({ label, value, unit, icon, delta, trend = "up", className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-stat-tile", className), ...rest, children: [
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-stat-tile__label", children: [
      icon,
      label
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-num-m", children: [
      value,
      unit ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-unit", children: unit }) : null
    ] }),
    delta ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: cx("eb-stat-tile__delta", trend === "down" && "is-down", trend === "flat" && "is-flat"), children: delta }) : null
  ] });
}
function EmptyState({ icon, title, description, action, className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-empty", className), ...rest, children: [
    icon ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-empty__icon", children: icon }) : null,
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-label", style: { color: "var(--ink)" }, children: title }),
    description ? /* @__PURE__ */ jsxRuntime.jsx("p", { className: "eb-body-s", children: description }) : null,
    action ? /* @__PURE__ */ jsxRuntime.jsx("div", { style: { marginTop: 8 }, children: action }) : null
  ] });
}
function Avatar({ initials, size = "md", className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: cx("eb-avatar", size !== "md" && `eb-avatar--${size}`, className), ...rest, children: initials });
}
function SegmentedControl({
  options,
  value,
  defaultValue,
  onChange,
  size = "md",
  ariaLabel,
  className
}) {
  const [internal, setInternal] = react.useState(defaultValue ?? options[0]?.value);
  const active = value !== void 0 ? value : internal;
  return /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("eb-seg", size === "sm" && "eb-seg--sm", className), role: "group", "aria-label": ariaLabel, children: options.map((opt) => /* @__PURE__ */ jsxRuntime.jsx(
    "button",
    {
      type: "button",
      disabled: opt.disabled,
      "aria-pressed": active === opt.value,
      onClick: () => {
        if (value === void 0) setInternal(opt.value);
        onChange?.(opt.value);
      },
      children: opt.label
    },
    opt.value
  )) });
}
function ModeTile({ icon, label, status, pressed = false, className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("button", { type: "button", className: cx("eb-mode-tile", className), "aria-pressed": pressed, ...rest, children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-mode-tile__disc", "aria-hidden": "true", children: icon }),
    /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-mode-tile__meta", children: [
      /* @__PURE__ */ jsxRuntime.jsx("strong", { children: label }),
      /* @__PURE__ */ jsxRuntime.jsx("small", { children: status ?? (pressed ? "Active" : "Standby") })
    ] })
  ] });
}
function ArcDial({
  label = "Target",
  status = "Active",
  unit = "\xB0",
  min = 15,
  max = 27,
  step = 1,
  ticks = 13,
  value,
  defaultValue,
  current,
  onChange,
  className
}) {
  const [internal, setInternal] = react.useState(defaultValue ?? Math.round((min + max) / 2));
  const val = value !== void 0 ? value : internal;
  const span = max - min || 1;
  const curIdx = current !== void 0 ? Math.round((current - min) / span * (ticks - 1)) : -1;
  const commit = (next) => {
    const clamped = Math.min(max, Math.max(min, Number(next.toFixed(2))));
    if (value === void 0) setInternal(clamped);
    onChange?.(clamped);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-dial-wrap", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-dial", role: "group", "aria-label": `${label} dial control`, children: [
      /* @__PURE__ */ jsxRuntime.jsx("div", { "aria-hidden": "true", children: Array.from({ length: ticks }, (_, i) => {
        const tickVal = min + span * i / (ticks - 1);
        const angle = -135 + 270 * i / (ticks - 1);
        const isOn = tickVal <= val + 1e-4;
        const isCur = i === curIdx;
        const h = isCur ? 30 : 20;
        const frac = (tickVal - min) / Math.max(0.5, val - min);
        const opacity = isCur ? 1 : isOn ? Number((0.35 + 0.65 * Math.min(1, Math.max(0, frac))).toFixed(2)) : 1;
        return /* @__PURE__ */ jsxRuntime.jsx(
          "span",
          {
            className: "eb-dial__tick",
            style: {
              height: h,
              marginTop: -h / 2,
              transform: `rotate(${angle}deg) translateY(-128px)`,
              background: isCur ? "var(--ink)" : isOn ? "var(--accent)" : "var(--track)",
              opacity
            }
          },
          i
        );
      }) }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-dial__disc", children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-dial__over", children: label }),
        /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-dial__val", children: [
          /* @__PURE__ */ jsxRuntime.jsx("span", { children: val }),
          /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-dial__unit", children: unit })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-dial__status", children: status })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-dial__end", style: { left: 40 }, children: [
        min,
        unit
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "eb-dial__end", style: { right: 40 }, children: [
        max,
        unit
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-dial__steps", children: [
      /* @__PURE__ */ jsxRuntime.jsx(RoundButton, { size: "step", "aria-label": `Decrease ${label}`, disabled: val <= min, onClick: () => commit(val - step), children: /* @__PURE__ */ jsxRuntime.jsx(MinusIcon, {}) }),
      /* @__PURE__ */ jsxRuntime.jsx(
        RoundButton,
        {
          size: "step",
          variant: "primary",
          "aria-label": `Increase ${label}`,
          disabled: val >= max,
          onClick: () => commit(val + step),
          children: /* @__PURE__ */ jsxRuntime.jsx(PlusIcon, {})
        }
      )
    ] })
  ] });
}
var AccordionContext = react.createContext(null);
function Accordion({ boxed = false, single = true, defaultOpenId = null, className, children }) {
  const [openId, setOpenId] = react.useState(defaultOpenId);
  return /* @__PURE__ */ jsxRuntime.jsx(AccordionContext.Provider, { value: { single, openId, setOpenId }, children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("eb-accordion", boxed && "eb-accordion--boxed", className), children }) });
}
function Collapse({
  id,
  title,
  defaultOpen = false,
  open,
  onOpenChange,
  className,
  children
}) {
  const autoId = react.useId();
  const itemId = id ?? autoId;
  const ctx = react.useContext(AccordionContext);
  const [localOpen, setLocalOpen] = react.useState(defaultOpen);
  const isControlled = open !== void 0;
  const isAccordionSingle = ctx?.single === true && !isControlled;
  const isOpen = isControlled ? open : isAccordionSingle ? ctx.openId === itemId : localOpen;
  const toggle = () => {
    const next = !isOpen;
    if (isAccordionSingle) {
      ctx.setOpenId(next ? itemId : null);
    } else if (!isControlled) {
      setLocalOpen(next);
    }
    onOpenChange?.(next);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-collapse", isOpen && "is-open", className), children: [
    /* @__PURE__ */ jsxRuntime.jsxs("button", { type: "button", className: "eb-collapse__trigger", "aria-expanded": isOpen, onClick: toggle, children: [
      /* @__PURE__ */ jsxRuntime.jsx("span", { children: title }),
      /* @__PURE__ */ jsxRuntime.jsx(ChevronDownIcon, { className: "eb-collapse__chev" })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-collapse__panel", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-collapse__inner", children: /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-collapse__content", children }) }) })
  ] });
}
function AppShell({ collapsed = false, sidebar, header, className, children, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-shell", collapsed && "is-collapsed", className), ...rest, children: [
    sidebar,
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-shell__main", children: [
      header,
      /* @__PURE__ */ jsxRuntime.jsx("main", { className: "eb-shell__content", children })
    ] })
  ] });
}
function Header({ overline, title, left, right, className, children, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("header", { className: cx("eb-header", className), ...rest, children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-header__left", children: [
      left,
      overline || title ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-header__title-block", children: [
        overline ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-overline", style: { fontSize: 10 }, children: overline }) : null,
        title ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-header__title", children: title }) : null
      ] }) : null
    ] }),
    children,
    right ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-header__right", children: right }) : null
  ] });
}
function DetailHeader({ overline, title, left, right, className, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: cx("eb-app-header", className), ...rest, children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { children: left }),
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "eb-app-header__center", children: [
      overline ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-overline", style: { fontSize: 10 }, children: overline }) : null,
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-title-m", children: title })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx("div", { children: right })
  ] });
}
function TopNav({ items, ariaLabel = "Section navigation", className }) {
  return /* @__PURE__ */ jsxRuntime.jsx("nav", { className: cx("eb-topnav", className), "aria-label": ariaLabel, children: items.map((item) => {
    const cls = cx("eb-topnav__link", item.active && "is-active");
    if (item.href) {
      return /* @__PURE__ */ jsxRuntime.jsxs(
        "a",
        {
          href: item.href,
          className: cls,
          "aria-current": item.active ? "page" : void 0,
          onClick: item.onClick,
          children: [
            item.icon,
            item.label
          ]
        },
        item.id
      );
    }
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        type: "button",
        className: cls,
        style: { border: 0, background: item.active ? void 0 : "transparent" },
        "aria-current": item.active ? "page" : void 0,
        onClick: item.onClick,
        children: [
          item.icon,
          item.label
        ]
      },
      item.id
    );
  }) });
}
function Sidebar({ brand, footer, className, children, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("aside", { className: cx("eb-sidebar", className), ...rest, children: [
    brand ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "eb-sidebar__brand", children: brand }) : null,
    children,
    footer ? /* @__PURE__ */ jsxRuntime.jsx("div", { style: { marginTop: "auto", paddingTop: 12, borderTop: "1px solid var(--hairline)" }, children: footer }) : null
  ] });
}
function NavGroup({ title, className, children, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsxs("nav", { className: cx("eb-nav-group", className), ...rest, children: [
    title ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-nav-group__title", children: title }) : null,
    children
  ] });
}
function NavItem(props) {
  const { icon, badge, active = false, className, children } = props;
  const cls = cx("eb-nav-item", active && "is-active", className);
  const content = /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    icon,
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-nav-item__text", children }),
    badge !== void 0 ? /* @__PURE__ */ jsxRuntime.jsx("span", { className: "eb-nav-item__badge", children: badge }) : null
  ] });
  if (props.as === "button") {
    const { as: _a2, icon: _i2, badge: _b2, active: _ac2, className: _c2, children: _ch2, type = "button", ...rest2 } = props;
    return /* @__PURE__ */ jsxRuntime.jsx("button", { type, className: cls, "aria-current": active ? "page" : void 0, ...rest2, children: content });
  }
  const { as: _a, icon: _i, badge: _b, active: _ac, className: _c, children: _ch, ...rest } = props;
  return /* @__PURE__ */ jsxRuntime.jsx("a", { className: cls, "aria-current": active ? "page" : void 0, ...rest, children: content });
}
function Drawer({ open, onClose, side = "left", ariaLabel = "Navigation drawer", className, children }) {
  react.useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: cx("eb-backdrop", open && "is-open"), onClick: onClose, "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntime.jsx(
      "aside",
      {
        className: cx("eb-drawer", side === "right" && "eb-drawer--right", open && "is-open", className),
        "aria-hidden": !open,
        "aria-label": ariaLabel,
        children
      }
    )
  ] });
}
function BottomNav({ items, ariaLabel = "Mobile navigation", className }) {
  return /* @__PURE__ */ jsxRuntime.jsx("nav", { className: cx("eb-bottom-nav", className), "aria-label": ariaLabel, children: items.map((item) => {
    const cls = cx("eb-bottom-nav__item", item.active && "is-active");
    if (item.href) {
      return /* @__PURE__ */ jsxRuntime.jsxs(
        "a",
        {
          href: item.href,
          className: cls,
          "aria-current": item.active ? "page" : void 0,
          onClick: item.onClick,
          children: [
            item.icon,
            /* @__PURE__ */ jsxRuntime.jsx("span", { children: item.label })
          ]
        },
        item.id
      );
    }
    return /* @__PURE__ */ jsxRuntime.jsxs(
      "button",
      {
        type: "button",
        className: cls,
        style: { border: 0, background: item.active ? void 0 : "transparent" },
        "aria-current": item.active ? "page" : void 0,
        onClick: item.onClick,
        children: [
          item.icon,
          /* @__PURE__ */ jsxRuntime.jsx("span", { children: item.label })
        ]
      },
      item.id
    );
  }) });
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

exports.Accordion = Accordion;
exports.Alert = Alert;
exports.AppShell = AppShell;
exports.ArcDial = ArcDial;
exports.AreaChart = AreaChart;
exports.Avatar = Avatar;
exports.BarChartHorizontal = BarChartHorizontal;
exports.BarChartVertical = BarChartVertical;
exports.BottomNav = BottomNav;
exports.Button = Button;
exports.ButtonGroup = ButtonGroup;
exports.Card = Card;
exports.Checkbox = Checkbox;
exports.Chip = Chip;
exports.Collapse = Collapse;
exports.DetailHeader = DetailHeader;
exports.DonutChart = DonutChart;
exports.Drawer = Drawer;
exports.EMBER_ACCENTS = EMBER_ACCENTS;
exports.EmberProvider = EmberProvider;
exports.EmptyState = EmptyState;
exports.EntityCard = EntityCard;
exports.Field = Field;
exports.Header = Header;
exports.Input = Input;
exports.LineChart = LineChart;
exports.ModeTile = ModeTile;
exports.NavGroup = NavGroup;
exports.NavItem = NavItem;
exports.NumberStepper = NumberStepper;
exports.ProgressBar = ProgressBar;
exports.RadarChart = RadarChart;
exports.Radio = Radio;
exports.RangeSlider = RangeSlider;
exports.RoundButton = RoundButton;
exports.SegmentedControl = SegmentedControl;
exports.Select = Select;
exports.Sidebar = Sidebar;
exports.Skeleton = Skeleton;
exports.Spinner = Spinner;
exports.StatTile = StatTile;
exports.StepTracker = StepTracker;
exports.Switch = Switch;
exports.Textarea = Textarea;
exports.TickBar = TickBar;
exports.TickGauge = TickGauge;
exports.ToastProvider = ToastProvider;
exports.TopNav = TopNav;
exports.useEmberTheme = useEmberTheme;
exports.useToast = useToast;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { CloseIcon, StatusIcon } from '../utils/cx';

export type EmberTheme = 'dark' | 'light';
export type EmberAccent = 'ember' | 'frost' | 'volt' | 'cobalt' | 'jade' | 'crimson';
export type EmberToastVariant = 'accent' | 'success' | 'info' | 'warning' | 'danger';

export const EMBER_ACCENTS: readonly EmberAccent[] = [
  'ember',
  'frost',
  'volt',
  'cobalt',
  'jade',
  'crimson',
] as const;

export interface EmberToastInput {
  title: string;
  description?: string;
  variant?: EmberToastVariant;
  duration?: number;
}

interface EmberToastRecord extends Required<Pick<EmberToastInput, 'title' | 'variant' | 'duration'>> {
  id: number;
  description?: string;
  leaving?: boolean;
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

const ThemeContext = createContext<EmberThemeContextValue | null>(null);
const ToastContext = createContext<EmberToastContextValue | null>(null);

const STORAGE_THEME = 'ember.theme';
const STORAGE_ACCENT = 'ember.accent';

export interface EmberProviderProps {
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

export function EmberProvider({
  children,
  defaultTheme = 'dark',
  defaultAccent = 'ember',
  persist = true,
  maxToasts = 4,
  withToasts = true,
}: EmberProviderProps) {
  const [theme, setThemeState] = useState<EmberTheme>(defaultTheme);
  const [accent, setAccentState] = useState<EmberAccent>(defaultAccent);

  // Hydrate persisted values on client mount
  useEffect(() => {
    if (!persist || typeof window === 'undefined') return;
    try {
      const savedTheme = window.localStorage.getItem(STORAGE_THEME);
      const savedAccent = window.localStorage.getItem(STORAGE_ACCENT);
      if (savedTheme === 'dark' || savedTheme === 'light') setThemeState(savedTheme);
      if (savedAccent && EMBER_ACCENTS.includes(savedAccent as EmberAccent)) {
        setAccentState(savedAccent as EmberAccent);
      }
    } catch {
      // ignore storage errors
    }
  }, [persist]);

  // Apply theme & accent attributes on <html> and notify listeners (charts, etc.)
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-accent', accent);
    document.dispatchEvent(new CustomEvent('ember:themechange', { detail: { theme, accent } }));
  }, [theme, accent]);

  const setTheme = useCallback(
    (next: EmberTheme) => {
      setThemeState(next);
      if (persist && typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(STORAGE_THEME, next);
        } catch {
          // ignore
        }
      }
    },
    [persist]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const setAccent = useCallback(
    (next: EmberAccent) => {
      setAccentState(next);
      if (persist && typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(STORAGE_ACCENT, next);
        } catch {
          // ignore
        }
      }
    },
    [persist]
  );

  const themeValue = useMemo<EmberThemeContextValue>(
    () => ({ theme, accent, setTheme, toggleTheme, setAccent }),
    [theme, accent, setTheme, toggleTheme, setAccent]
  );

  return (
    <ThemeContext.Provider value={themeValue}>
      {withToasts ? <ToastProvider maxToasts={maxToasts}>{children}</ToastProvider> : children}
    </ThemeContext.Provider>
  );
}

export function ToastProvider({ children, maxToasts = 4 }: { children: ReactNode; maxToasts?: number }) {
  const [items, setItems] = useState<EmberToastRecord[]>([]);
  const seq = useRef(1);
  const timers = useRef<Map<number, number>>(new Map());

  const removeNow = useCallback((id: number) => {
    const t = timers.current.get(id);
    if (t) {
      window.clearTimeout(t);
      timers.current.delete(id);
    }
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const dismiss = useCallback(
    (id: number) => {
      setItems((prev) => prev.map((item) => (item.id === id ? { ...item, leaving: true } : item)));
      window.setTimeout(() => removeNow(id), 170);
    },
    [removeNow]
  );

  const schedule = useCallback(
    (id: number, duration: number) => {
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

  const toast = useCallback(
    (options: EmberToastInput | string) => {
      const cfg: EmberToastInput = typeof options === 'string' ? { title: options } : options;
      const id = seq.current++;
      const duration = cfg.duration ?? 4200;
      const record: EmberToastRecord = {
        id,
        title: cfg.title,
        description: cfg.description,
        variant: cfg.variant ?? 'accent',
        duration,
      };
      setItems((prev) => {
        const next = [...prev, record];
        return next.length > maxToasts ? next.slice(next.length - maxToasts) : next;
      });
      if (typeof window !== 'undefined') schedule(id, duration);
      return id;
    },
    [maxToasts, schedule]
  );

  const clearAll = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current.clear();
    setItems([]);
  }, []);

  useEffect(() => {
    const map = timers.current;
    return () => {
      map.forEach((t) => window.clearTimeout(t));
      map.clear();
    };
  }, []);

  const value = useMemo<EmberToastContextValue>(() => ({ toast, dismiss, clearAll }), [toast, dismiss, clearAll]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="eb-toast-region" aria-live="polite" aria-atomic="false">
        {items.map((item) => (
          <div
            key={item.id}
            role={item.variant === 'danger' ? 'alert' : 'status'}
            className={`eb-toast eb-toast--${item.variant}${item.leaving ? ' is-leaving' : ''}`}
            style={{ '--toast-dur': `${item.duration}ms` } as CSSProperties}
            onMouseEnter={() => {
              const t = timers.current.get(item.id);
              if (t) {
                window.clearTimeout(t);
                timers.current.delete(item.id);
              }
            }}
            onMouseLeave={() => {
              if (item.duration > 0) schedule(item.id, 1800);
            }}
          >
            <StatusIcon variant={item.variant} />
            <div className="eb-alert__body">
              <div className="eb-alert__title">{item.title}</div>
              {item.description ? <div className="eb-alert__desc">{item.description}</div> : null}
            </div>
            <button
              type="button"
              className="eb-alert__close"
              aria-label="Dismiss notification"
              onClick={() => dismiss(item.id)}
            >
              <CloseIcon />
            </button>
            {item.duration > 0 ? <div className="eb-toast__bar" aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useEmberTheme(): EmberThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useEmberTheme must be used inside <EmberProvider>.');
  }
  return ctx;
}

export function useToast(): EmberToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used inside <EmberProvider> or <ToastProvider>.');
  }
  return ctx;
}

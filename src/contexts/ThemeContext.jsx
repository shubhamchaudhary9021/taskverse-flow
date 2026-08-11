import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { storageService, STORAGE_KEYS } from '../services/storageService';

const ThemeContext = createContext(null);

const DEFAULT_THEME = {
  mode: 'dark', // 'dark' | 'light' | 'system'
  accent: 'violet', // 'violet' | 'cyan' | 'emerald' | 'amber'
  reduceMotion: false,
};

function resolveSystemPrefersDark() {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => storageService.get(STORAGE_KEYS.THEME, DEFAULT_THEME));

  // Resolve 'system' down to an actual dark/light boolean for applying classes.
  const isDark = useMemo(() => {
    if (theme.mode === 'system') return resolveSystemPrefersDark();
    return theme.mode === 'dark';
  }, [theme.mode]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.dataset.accent = theme.accent;
  }, [isDark, theme.accent]);

  useEffect(() => {
    storageService.set(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  // Keep in sync if the OS-level preference changes while mode === 'system'.
  useEffect(() => {
    if (theme.mode !== 'system' || !window.matchMedia) return undefined;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => setTheme((t) => ({ ...t }));
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, [theme.mode]);

  const setMode = useCallback((mode) => setTheme((t) => ({ ...t, mode })), []);
  const setAccent = useCallback((accent) => setTheme((t) => ({ ...t, accent })), []);
  const toggleMode = useCallback(() => {
    setTheme((t) => ({ ...t, mode: t.mode === 'dark' ? 'light' : 'dark' }));
  }, []);
  const setReduceMotion = useCallback(
    (reduceMotion) => setTheme((t) => ({ ...t, reduceMotion })),
    []
  );

  const value = useMemo(
    () => ({ ...theme, isDark, setMode, setAccent, toggleMode, setReduceMotion }),
    [theme, isDark, setMode, setAccent, toggleMode, setReduceMotion]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Components should always go through this hook, never useContext(ThemeContext) directly. */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}

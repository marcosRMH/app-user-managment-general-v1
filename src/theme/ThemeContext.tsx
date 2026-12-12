import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type ThemeMode = 'dark' | 'light';
export type Palette = 'a' | 'b' | 'c';

const STORAGE_KEY = 'app-theme';
const PALETTE_KEY = 'app-palette';
const DARK_CLASS = 'ion-palette-dark';
const PALETTES: Palette[] = ['a', 'b', 'c'];

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  palette: Palette;
  setPalette: (palette: Palette) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/** Read the persisted theme, falling back to dark (the app's default). */
const getInitialTheme = (): ThemeMode => {
  if (typeof document !== 'undefined' &&
      document.documentElement.classList.contains(DARK_CLASS)) {
    return 'dark';
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    /* localStorage unavailable */
  }
  return 'dark';
};

/** Read the persisted palette, falling back to 'a'. */
const getInitialPalette = (): Palette => {
  if (typeof document !== 'undefined') {
    const current = document.documentElement.dataset.palette as Palette | undefined;
    if (current && PALETTES.includes(current)) {
      return current;
    }
  }
  try {
    const stored = localStorage.getItem(PALETTE_KEY) as Palette | null;
    if (stored && PALETTES.includes(stored)) {
      return stored;
    }
  } catch {
    /* localStorage unavailable */
  }
  return 'a';
};

const applyTheme = (mode: ThemeMode) => {
  document.documentElement.classList.toggle(DARK_CLASS, mode === 'dark');
  try {
    localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    /* ignore persistence errors */
  }
};

const applyPalette = (palette: Palette) => {
  document.documentElement.dataset.palette = palette;
  try {
    localStorage.setItem(PALETTE_KEY, palette);
  } catch {
    /* ignore persistence errors */
  }
};

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [palette, setPaletteState] = useState<Palette>(getInitialPalette);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    applyPalette(palette);
  }, [palette]);

  const setTheme = useCallback((mode: ThemeMode) => setThemeState(mode), []);
  const toggleTheme = useCallback(
    () => setThemeState((current) => (current === 'dark' ? 'light' : 'dark')),
    [],
  );
  const setPalette = useCallback((next: Palette) => setPaletteState(next), []);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, isDark: theme === 'dark', toggleTheme, setTheme, palette, setPalette }),
    [theme, toggleTheme, setTheme, palette, setPalette],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

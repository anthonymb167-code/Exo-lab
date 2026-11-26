export type BackgroundMode =
  | 'void_space'
  | 'warm_night'
  | 'sage_lab'
  | 'soft_paper';

export interface BackgroundModeOption {
  id: BackgroundMode;
  label: string;
  shortLabel: string;
  swatchHex: string;
  cardHex: string;
  textHex: string;
  description: string;
}

export const BACKGROUND_MODES: BackgroundModeOption[] = [
  {
    id: 'void_space',
    label: 'Void Space (Default)',
    shortLabel: 'Void Space',
    swatchHex: '#060911',
    cardHex: '#0e1525',
    textHex: '#e6edf7',
    description: 'Deep dark slate/charcoal for low-glare Space + AI sessions.',
  },
  {
    id: 'warm_night',
    label: 'Warm Night / Amber Shield',
    shortLabel: 'Warm Night',
    swatchHex: '#120d0a',
    cardHex: '#1d1510',
    textHex: '#f3e5d3',
    description: 'Low-blue-light warm dark tone to reduce eye strain in dim rooms.',
  },
  {
    id: 'sage_lab',
    label: 'Sage / Botanical Lab',
    shortLabel: 'Sage Lab',
    swatchHex: '#0c1411',
    cardHex: '#15221d',
    textHex: '#e2ece8',
    description: 'Muted low-glare sage/forest surface for calm, gentle contrast.',
  },
  {
    id: 'soft_paper',
    label: 'Soft Paper / Low-Glare Light',
    shortLabel: 'Soft Paper',
    swatchHex: '#ebe6dc',
    cardHex: '#f6f3ec',
    textHex: '#1a1d24',
    description: 'Tinted warm off-white without harsh pure-white glare.',
  },
];

export const DEFAULT_BACKGROUND_MODE: BackgroundMode = 'void_space';
export const DEFAULT_DIMMER_LEVEL = 0; // 0 to 40 (%)
export const THEME_STORAGE_KEY = 'exosphere_lab_bg_theme_v1';

export interface ThemePreferences {
  mode: BackgroundMode;
  dimmerLevel: number;
}

export interface ThemeStorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const memoryStore = new Map<string, string>();

function getDefaultAdapter(): ThemeStorageAdapter {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return {
    getItem: (k) => memoryStore.get(k) ?? null,
    setItem: (k, v) => {
      memoryStore.set(k, v);
    },
  };
}

export function clampDimmerLevel(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_DIMMER_LEVEL;
  return Math.max(0, Math.min(40, Math.round(value)));
}

export function isValidBackgroundMode(mode: unknown): mode is BackgroundMode {
  return (
    mode === 'void_space' ||
    mode === 'warm_night' ||
    mode === 'sage_lab' ||
    mode === 'soft_paper'
  );
}

export function loadThemePreferences(
  adapter: ThemeStorageAdapter = getDefaultAdapter()
): ThemePreferences {
  try {
    const raw = adapter.getItem(THEME_STORAGE_KEY);
    if (!raw) {
      return { mode: DEFAULT_BACKGROUND_MODE, dimmerLevel: DEFAULT_DIMMER_LEVEL };
    }
    const parsed = JSON.parse(raw) as Partial<ThemePreferences>;
    return {
      mode: isValidBackgroundMode(parsed.mode)
        ? parsed.mode
        : DEFAULT_BACKGROUND_MODE,
      dimmerLevel: clampDimmerLevel(
        typeof parsed.dimmerLevel === 'number'
          ? parsed.dimmerLevel
          : DEFAULT_DIMMER_LEVEL
      ),
    };
  } catch {
    return { mode: DEFAULT_BACKGROUND_MODE, dimmerLevel: DEFAULT_DIMMER_LEVEL };
  }
}

export function saveThemePreferences(
  prefs: ThemePreferences,
  adapter: ThemeStorageAdapter = getDefaultAdapter()
): void {
  try {
    adapter.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({
        mode: isValidBackgroundMode(prefs.mode)
          ? prefs.mode
          : DEFAULT_BACKGROUND_MODE,
        dimmerLevel: clampDimmerLevel(prefs.dimmerLevel),
      })
    );
  } catch {
    // Ignore storage quota issues safely
  }
}

export function applyThemeToDocument(prefs: ThemePreferences): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-bg-mode', prefs.mode);
  root.style.setProperty(
    '--dimmer-opacity',
    ((clampDimmerLevel(prefs.dimmerLevel) / 100) * 0.85).toFixed(3)
  );
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKGROUND_MODES,
  DEFAULT_BACKGROUND_MODE,
  clampDimmerLevel,
  loadThemePreferences,
  saveThemePreferences,
  type ThemeStorageAdapter,
} from './themeEngine';

function createMockStorage(): ThemeStorageAdapter {
  const map = new Map<string, string>();
  return {
    getItem: (k) => map.get(k) ?? null,
    setItem: (k, v) => map.set(k, v),
  };
}

test('themeEngine defaults to void_space and persists all 4 modes + dimmer slider offline', () => {
  const storage = createMockStorage();
  const initial = loadThemePreferences(storage);
  assert.equal(initial.mode, DEFAULT_BACKGROUND_MODE);
  assert.equal(initial.dimmerLevel, 0);
  assert.equal(BACKGROUND_MODES.length, 4);

  saveThemePreferences({ mode: 'warm_night', dimmerLevel: 24 }, storage);
  const loadedWarm = loadThemePreferences(storage);
  assert.equal(loadedWarm.mode, 'warm_night');
  assert.equal(loadedWarm.dimmerLevel, 24);

  saveThemePreferences({ mode: 'soft_paper', dimmerLevel: 99 }, storage);
  const loadedPaper = loadThemePreferences(storage);
  assert.equal(loadedPaper.mode, 'soft_paper');
  assert.equal(loadedPaper.dimmerLevel, 40);
  assert.equal(clampDimmerLevel(-10), 0);
});

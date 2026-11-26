import React from 'react';
import { BACKGROUND_MODES, type BackgroundMode } from '../engines/themeEngine';

export type WorkspaceTab = 'explorer' | 'calibration' | 'snapshots' | 'vault';

interface TopBarProps {
  activeTab: WorkspaceTab;
  backgroundMode: BackgroundMode;
  dimmerLevel: number;
  onSelectTab: (tab: WorkspaceTab) => void;
  onChangeBackgroundMode: (mode: BackgroundMode) => void;
  onChangeDimmerLevel: (level: number) => void;
  onReTuneFormat: () => void;
}

const NAV_ITEMS: Array<{ id: WorkspaceTab; label: string }> = [
  { id: 'explorer', label: 'Explorer' },
  { id: 'calibration', label: 'Format Test' },
  { id: 'snapshots', label: 'Snapshots' },
  { id: 'vault', label: 'Offline Vault' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  backgroundMode,
  dimmerLevel,
  onSelectTab,
  onChangeBackgroundMode,
  onChangeDimmerLevel,
  onReTuneFormat,
}) => {
  return (
    <header
      className="md:sticky md:top-0 z-30 backdrop-blur-sm border-b border-[var(--border-hairline)]"
      style={{ backgroundColor: 'var(--bg-header)' }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 min-h-14 py-2 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5 sm:gap-4 lg:gap-8">
        <button
          type="button"
          onClick={() => onSelectTab('explorer')}
          className="text-lg font-display font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-link)] rounded"
        >
          Exosphere Lab
        </button>

        <nav
          aria-label="Primary workspace navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-link)] ${
                  isActive
                    ? 'border-[var(--accent-link)] text-[var(--text-primary)]'
                    : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-hairline)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="w-full md:w-auto min-w-0 flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3">
          {/* Background Color Mode Selector + Softness/Dimmer Slider */}
          <div className="w-full sm:w-auto min-w-0 flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-start gap-2 sm:gap-2.5 px-2.5 py-1.5 sm:py-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
            <label htmlFor="bg-mode-select" className="sr-only">
              Background Color Mode
            </label>
            <div className="min-w-0 flex items-center gap-1.5 flex-1 sm:flex-initial">
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-xs border border-[var(--border-hairline)] shrink-0"
                style={{
                  backgroundColor:
                    BACKGROUND_MODES.find((m) => m.id === backgroundMode)
                      ?.swatchHex ?? '#060911',
                }}
              />
              <select
                id="bg-mode-select"
                aria-label="Background Color Mode"
                value={backgroundMode}
                onChange={(e) =>
                  onChangeBackgroundMode(e.target.value as BackgroundMode)
                }
                className="min-w-0 max-w-full text-xs font-medium bg-transparent text-[var(--text-primary)] focus:outline-none cursor-pointer pr-1"
              >
                {BACKGROUND_MODES.map((mode) => (
                  <option
                    key={mode.id}
                    value={mode.id}
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {mode.label}
                  </option>
                ))}
              </select>
            </div>

            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-4 w-px bg-[var(--border-hairline)]"
            />

            <div className="flex items-center gap-1.5 shrink-0">
              <label
                htmlFor="dimmer-slider"
                className="text-[11px] font-medium text-[var(--text-secondary)] whitespace-nowrap"
              >
                Dimmer
              </label>
              <input
                id="dimmer-slider"
                aria-label="Softness and dimmer slider"
                type="range"
                min={0}
                max={40}
                step={2}
                value={dimmerLevel}
                onChange={(e) => onChangeDimmerLevel(Number(e.target.value))}
                className="w-14 sm:w-20 accent-[var(--accent-primary)] cursor-pointer"
              />
              <span className="text-[11px] font-mono text-[var(--text-secondary)] w-8 text-right">
                {dimmerLevel}%
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onReTuneFormat}
            className="w-full sm:w-auto px-4 py-1.5 sm:py-2 text-xs font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-link)]"
          >
            Re-Tune My Format
          </button>
        </div>
      </div>

      {/* Mobile navigation strip keeping within compact sticky budget */}
      <nav
        aria-label="Mobile workspace navigation"
        className="flex md:hidden items-center gap-4 px-4 py-1 border-t border-[var(--border-hairline)] overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`py-1 text-xs font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                isActive
                  ? 'border-[var(--accent-link)] text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-secondary)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};

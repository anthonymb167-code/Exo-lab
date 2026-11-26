import React from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { ACQUISITION_FORMATS } from '../engines/acquisitionEngine';
import { SPACE_REGIMES } from '../engines/simulationEngine';
import type { AcquisitionFormat, SpaceRegime } from '../types/science';

interface RegimeBarProps {
  activeRegime: SpaceRegime;
  onSelectRegime: (regime: SpaceRegime) => void;
  activeFormat: AcquisitionFormat;
  isFormatLocked: boolean;
  onOpenCalibration: () => void;
  onSwitchFormat: (format: AcquisitionFormat) => void;
  isOffline: boolean;
  onToggleOffline: () => void;
  queuedSyncCount: number;
}

const REGIME_ORDER: SpaceRegime[] = [
  'earth_pin',
  'leo',
  'lunar',
  'mars',
  'deep_space',
  'extreme_frontier',
];

export const RegimeBar: React.FC<RegimeBarProps> = ({
  activeRegime,
  onSelectRegime,
  activeFormat,
  isFormatLocked,
  onOpenCalibration,
  onSwitchFormat,
  isOffline,
  onToggleOffline,
  queuedSyncCount,
}) => {
  const formatMeta =
    ACQUISITION_FORMATS.find((f) => f.id === activeFormat) ?? ACQUISITION_FORMATS[0];

  return (
    <div className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl px-4 py-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
      {/* Space State Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 xl:pb-0">
        <span className="text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0 mr-1">
          Space State:
        </span>
        <div
          role="group"
          aria-label="Space environment regime switcher"
          className="inline-flex items-center gap-1 p-1 bg-[var(--bg-elevated)] rounded-lg"
        >
          {REGIME_ORDER.map((r) => {
            const spec = SPACE_REGIMES[r];
            const active = r === activeRegime;
            return (
              <button
                key={r}
                type="button"
                onClick={() => onSelectRegime(r)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-link)] ${
                  active
                    ? 'bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-hairline)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {spec.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Format Calibration Indicator + Quick Flow Switcher + Online/Offline Control */}
      <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-[var(--text-secondary)]">
          <span>Active Format:</span>
          <span className="font-semibold text-[var(--text-primary)]">
            {formatMeta.shortTitle}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[var(--text-muted)]">
            {isFormatLocked ? 'Locked fit' : 'Adapting'}
          </span>
          <button
            type="button"
            onClick={onOpenCalibration}
            className="text-[var(--accent-link)] font-medium hover:underline whitespace-nowrap shrink-0 cursor-pointer ml-1"
          >
            Test / Switch
          </button>
        </div>

        {/* Instant toggle between High-Momentum System Narrative and High-Density First-Principles Matrix */}
        <div
          role="group"
          aria-label="Quick toggle between Narrative flow and Matrix speed"
          className="inline-flex items-center gap-1 p-0.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg"
        >
          <button
            type="button"
            onClick={() => onSwitchFormat('system_narrative')}
            title="High-Momentum System Narrative (mellow/tired flow)"
            className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeFormat === 'system_narrative'
                ? 'bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-hairline)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            System Narrative
          </button>
          <button
            type="button"
            onClick={() => onSwitchFormat('first_principles_matrix')}
            title="High-Density First-Principles Matrix (peak analytical speed)"
            className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeFormat === 'first_principles_matrix'
                ? 'bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-hairline)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            1st-Principles Matrix
          </button>
        </div>

        <span aria-hidden="true" className="hidden sm:inline text-[var(--border-hairline)]">
          |
        </span>

        <button
          type="button"
          onClick={onToggleOffline}
          aria-pressed={isOffline}
          style={
            isOffline
              ? {
                  backgroundColor: 'var(--status-elevated-bg)',
                  borderColor: 'var(--status-elevated-border)',
                  color: 'var(--status-elevated)',
                }
              : {
                  backgroundColor: 'var(--status-nominal-bg)',
                  borderColor: 'var(--status-nominal-border)',
                  color: 'var(--status-nominal)',
                }
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          title="Toggle between live AI mode and deterministic Offline Vault mode"
        >
          {isOffline ? (
            <>
              <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
              <span>▲ Offline Vault ({queuedSyncCount} queued)</span>
            </>
          ) : (
            <>
              <Wifi className="w-3.5 h-3.5" aria-hidden="true" />
              <span>● Online AI + Local Sync</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

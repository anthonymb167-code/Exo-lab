import React, { useState } from 'react';
import { Pin, Sliders } from 'lucide-react';
import { compareSnapshots } from '../engines/simulationEngine';
import type {
  SimulationOutcome,
  SimulatorParams,
  SnapshotPin,
} from '../types/science';

interface SimulatorPanelProps {
  params: SimulatorParams;
  outcome: SimulationOutcome;
  snapshots: SnapshotPin[];
  onChangeParams: (next: SimulatorParams) => void;
  onPinSnapshot: (note: string) => void;
  onViewSnapshots: () => void;
}

export const SimulatorPanel: React.FC<SimulatorPanelProps> = ({
  params,
  outcome,
  snapshots,
  onChangeParams,
  onPinSnapshot,
  onViewSnapshots,
}) => {
  const [pinNote, setPinNote] = useState('');

  const handlePin = () => {
    onPinSnapshot(pinNote.trim() || `${outcome.regimeLabel} test`);
    setPinNote('');
  };

  const latestTwoComparison =
    snapshots.length >= 2
      ? compareSnapshots(snapshots[1], snapshots[0])
      : null;

  return (
    <aside
      aria-label="Digital twin scenario simulator"
      className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-4 sm:p-5 space-y-5"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-[var(--accent-link)]" aria-hidden="true" />
          <h2 className="text-sm font-display font-semibold text-[var(--text-primary)]">
            Digital Twin Stressors
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--text-secondary)]">
          Stability {outcome.stabilityIndex}/100
        </span>
      </div>

      {/* 4 Calibrated Parameter Sliders */}
      <div className="space-y-4">
        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <label htmlFor="sim-gravity" className="font-medium text-[var(--text-secondary)]">
              Gravity Acceleration
            </label>
            <span className="font-mono text-[var(--text-primary)]">
              {params.gravityG.toFixed(3)} g
            </span>
          </div>
          <input
            id="sim-gravity"
            type="range"
            min={0}
            max={1.5}
            step={0.01}
            value={params.gravityG}
            onChange={(e) =>
              onChangeParams({ ...params, gravityG: Number(e.target.value) })
            }
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <label htmlFor="sim-radiation" className="font-medium text-[var(--text-secondary)]">
              Ionizing Radiation Flux
            </label>
            <span className="font-mono text-[var(--text-primary)]">
              {params.radiationFlux} rel. units
            </span>
          </div>
          <input
            id="sim-radiation"
            type="range"
            min={0}
            max={100}
            step={1}
            value={params.radiationFlux}
            onChange={(e) =>
              onChangeParams({
                ...params,
                radiationFlux: Number(e.target.value),
              })
            }
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <label htmlFor="sim-load" className="font-medium text-[var(--text-secondary)]">
              Mechanical / Metabolic Load
            </label>
            <span className="font-mono text-[var(--text-primary)]">
              {params.mechanicalLoad}% cap
            </span>
          </div>
          <input
            id="sim-load"
            type="range"
            min={0}
            max={100}
            step={1}
            value={params.mechanicalLoad}
            onChange={(e) =>
              onChangeParams({
                ...params,
                mechanicalLoad: Number(e.target.value),
              })
            }
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs mb-1">
            <label htmlFor="sim-variance" className="font-medium text-[var(--text-secondary)]">
              Batch / Process Variance
            </label>
            <span className="font-mono text-[var(--text-primary)]">
              {params.batchVariance}% drift
            </span>
          </div>
          <input
            id="sim-variance"
            type="range"
            min={0}
            max={100}
            step={1}
            value={params.batchVariance}
            onChange={(e) =>
              onChangeParams({
                ...params,
                batchVariance: Number(e.target.value),
              })
            }
            className="w-full accent-[var(--accent-primary)] cursor-pointer"
          />
        </div>
      </div>

      {/* Directional Axis Shifts */}
      <div className="space-y-2 pt-3 border-t border-[var(--border-hairline)]">
        <div className="text-xs font-semibold text-[var(--text-primary)]">
          Directional Regime Shifts
        </div>
        {outcome.axisShifts.map((axis) => (
          <div
            key={axis.id}
            className="p-2.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg space-y-0.5"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-[var(--text-primary)]">{axis.label}</span>
              <span
                className="font-mono text-[11px] font-semibold"
                style={{
                  color:
                    axis.direction === 'critical'
                      ? 'var(--status-critical)'
                      : axis.direction === 'elevated'
                      ? 'var(--status-elevated)'
                      : axis.direction === 'suppressed'
                      ? 'var(--status-suppressed)'
                      : 'var(--status-nominal)',
                }}
              >
                {axis.direction.toUpperCase()}
              </span>
            </div>
            <div className="text-[11px] text-[var(--text-secondary)]">
              {axis.qualitativeNote}
            </div>
          </div>
        ))}
      </div>

      {/* Chain-Reaction Cascade */}
      <div className="space-y-2 pt-3 border-t border-[var(--border-hairline)]">
        <div className="text-xs font-semibold text-[var(--text-primary)]">
          Chain-Reaction Cascade
        </div>
        {outcome.cascade.map((step) => (
          <div
            key={step.stage}
            className="p-2.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg space-y-1 text-xs"
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-semibold text-[var(--text-primary)]">{step.stage}</span>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                {step.statusGlyph}
              </span>
            </div>
            <p className="text-[var(--text-secondary)] leading-snug">{step.qualitativeShift}</p>
            <p className="text-[var(--accent-link)] leading-snug">
              AI Action: {step.aiAction}
            </p>
          </div>
        ))}
      </div>

      {/* Pin Snapshot Action */}
      <div className="pt-3 border-t border-[var(--border-hairline)] space-y-2">
        <div className="flex gap-2">
          <label htmlFor="snapshot-note-input" className="sr-only">
            Snapshot label
          </label>
          <input
            id="snapshot-note-input"
            type="text"
            value={pinNote}
            onChange={(e) => setPinNote(e.target.value)}
            placeholder="Snapshot label (optional)..."
            className="flex-1 h-9 px-2.5 text-xs bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-card)] focus:border-[var(--accent-link)] focus:outline-none"
          />
          <button
            type="button"
            onClick={handlePin}
            className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Pin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pin Snapshot</span>
          </button>
        </div>

        {latestTwoComparison && (
          <div
            style={{
              backgroundColor: 'var(--banner-bg)',
              borderColor: 'var(--banner-border)',
            }}
            className="p-2.5 border rounded-lg text-xs text-[var(--text-primary)] space-y-1"
          >
            <div className="font-medium">
              Latest Pin Delta ({snapshots.length} saved)
            </div>
            <div className="text-[var(--text-secondary)]">{latestTwoComparison.summary}</div>
            <button
              type="button"
              onClick={onViewSnapshots}
              className="text-[var(--accent-link)] font-medium hover:underline cursor-pointer"
            >
              Compare All Snapshots
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

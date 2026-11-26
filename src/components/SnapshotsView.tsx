import React from 'react';
import { Trash2 } from 'lucide-react';
import { compareSnapshots } from '../engines/simulationEngine';
import type { SnapshotPin } from '../types/science';

interface SnapshotsViewProps {
  snapshots: SnapshotPin[];
  onDeleteSnapshot: (id: string) => void;
  onBackToExplorer: () => void;
}

export const SnapshotsView: React.FC<SnapshotsViewProps> = ({
  snapshots,
  onDeleteSnapshot,
  onBackToExplorer,
}) => {
  return (
    <section
      aria-label="Pinned scenario snapshot comparison"
      className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
        <div>
          <h1 className="text-xl font-display font-bold text-[var(--text-primary)]">
            Pinned Scenario Snapshots
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Compare Earth baselines against orbital, lunar, Mars, and deep-space digital twin states.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToExplorer}
          className="px-4 py-2 text-xs font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] cursor-pointer"
        >
          Back to Explorer
        </button>
      </div>

      {snapshots.length === 0 ? (
        <div className="p-8 text-center bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-xl space-y-2">
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            No pinned scenario snapshots yet
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Adjust stressors in the Digital Twin Simulator and click &ldquo;Pin Snapshot&rdquo; to benchmark regimes side-by-side.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {snapshots.length >= 2 && (
            <div
              style={{
                backgroundColor: 'var(--banner-bg)',
                borderColor: 'var(--banner-border)',
              }}
              className="p-3.5 border rounded-lg text-xs text-[var(--text-primary)]"
            >
              <span className="font-semibold" style={{ color: 'var(--banner-accent)' }}>
                Most Recent Comparison:{' '}
              </span>
              {compareSnapshots(snapshots[1], snapshots[0]).summary}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[var(--text-secondary)]">
                  <th className="py-2.5 pr-4 font-semibold">Snapshot Label</th>
                  <th className="py-2.5 pr-4 font-semibold">Mechanism</th>
                  <th className="py-2.5 pr-4 font-semibold">Regime</th>
                  <th className="py-2.5 pr-4 font-semibold">Gravity</th>
                  <th className="py-2.5 pr-4 font-semibold">Rad Flux</th>
                  <th className="py-2.5 pr-4 font-semibold">Stability</th>
                  <th className="py-2.5 pr-4 font-semibold">Envelope</th>
                  <th className="py-2.5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {snapshots.map((snap) => (
                  <tr key={snap.id} className="hover:bg-[var(--bg-elevated)]">
                    <td className="py-3 pr-4 font-medium text-[var(--text-primary)]">
                      {snap.note}
                    </td>
                    <td className="py-3 pr-4 text-[var(--text-secondary)]">
                      {snap.mechanismTitle}
                    </td>
                    <td className="py-3 pr-4 text-[var(--text-secondary)]">
                      {snap.outcome.regimeLabel}
                    </td>
                    <td className="py-3 pr-4 font-mono text-[var(--text-primary)]">
                      {snap.params.gravityG.toFixed(3)} g
                    </td>
                    <td className="py-3 pr-4 font-mono text-[var(--text-primary)]">
                      {snap.params.radiationFlux}
                    </td>
                    <td className="py-3 pr-4 font-mono font-semibold text-[var(--text-primary)]">
                      {snap.outcome.stabilityIndex}/100
                    </td>
                    <td className="py-3 pr-4 font-mono text-[var(--text-secondary)]">
                      {snap.outcome.statusLabel}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteSnapshot(snap.id)}
                        aria-label={`Delete snapshot ${snap.note}`}
                        className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--status-critical)] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};

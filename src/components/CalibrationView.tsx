import React, { useState } from 'react';
import { Check, RefreshCw, SkipForward, SlidersHorizontal } from 'lucide-react';
import {
  ACQUISITION_FORMATS,
  resolveFirstPrinciplesMatrix,
  resolveSystemNarrative,
} from '../engines/acquisitionEngine';
import type {
  AcquisitionFormat,
  CalibrationState,
  MechanismData,
} from '../types/science';

interface CalibrationViewProps {
  mechanism: MechanismData;
  calibration: CalibrationState;
  coachingNote: string | null;
  isIterating: boolean;
  onRateFormat: (
    format: AcquisitionFormat,
    rating: 'clicks' | 'partial' | 'skip',
    reason?: string
  ) => void;
  onReTuneReset: () => void;
  onDone: () => void;
}

export const CalibrationView: React.FC<CalibrationViewProps> = ({
  mechanism,
  calibration,
  coachingNote,
  onRateFormat,
  onReTuneReset,
  onDone,
}) => {
  const [feedbackNote, setFeedbackNote] = useState('');

  const renderPreview = (formatId: AcquisitionFormat) => {
    if (formatId === 'visual_node_map') {
      return (
        <div className="space-y-1.5">
          {mechanism.formatVariants.visualNodeMap.nodes.slice(0, 3).map((n, idx) => (
            <div
              key={n.id}
              className="p-2 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded text-xs"
            >
              <span className="font-mono text-[var(--accent-link)] mr-1.5">0{idx + 1}.</span>
              <span className="font-semibold text-[var(--text-primary)]">{n.label}: </span>
              <span className="text-[var(--text-secondary)]">{n.summary}</span>
            </div>
          ))}
        </div>
      );
    }
    if (formatId === 'interactive_sim') {
      const cp = mechanism.formatVariants.interactiveSimPrompt.decisionCheckpoints[0];
      return (
        <div className="p-2.5 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded text-xs space-y-1.5">
          <div className="font-semibold text-[var(--text-primary)]">
            {mechanism.formatVariants.interactiveSimPrompt.scenarioPrompt}
          </div>
          {cp && (
            <div className="text-[var(--text-secondary)]">
              Checkpoint: {cp.prompt}
            </div>
          )}
        </div>
      );
    }
    if (formatId === 'audio_script_beat') {
      return (
        <div className="space-y-1.5">
          {mechanism.formatVariants.audioScriptBeat.beats.slice(0, 2).map((b, i) => (
            <div
              key={i}
              className="p-2 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded text-xs"
            >
              <span className="font-mono text-[var(--accent-link)] mr-1.5">{b.cue}:</span>
              <span className="text-[var(--text-secondary)]">{b.spokenLine}</span>
            </div>
          ))}
        </div>
      );
    }
    if (formatId === 'system_narrative') {
      const narrative = resolveSystemNarrative(mechanism);
      return (
        <div className="space-y-1.5 text-xs">
          <div className="p-2 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded text-[var(--text-primary)]">
            {narrative.anomalyHook.replace(/\[([^\]]+)\]/g, (_, w) =>
              w === 'ANOMALY' ? '[ANOMALY]' : w
            )}
          </div>
          {narrative.stages.slice(0, 2).map((stage) => (
            <div
              key={stage.stageLabel}
              className="p-2 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded"
            >
              <span className="font-mono text-[var(--accent-link)] mr-1.5">
                {stage.stageLabel}:
              </span>
              <span className="font-semibold text-[var(--text-primary)]">
                {stage.headline}
              </span>
            </div>
          ))}
        </div>
      );
    }
    if (formatId === 'first_principles_matrix') {
      const matrix = resolveFirstPrinciplesMatrix(mechanism);
      return (
        <div className="space-y-1.5 text-xs">
          <div className="p-2 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded">
            <div className="font-mono text-[var(--accent-link)]">
              [INVARIANT CORE] {matrix.invariantCore.governingLaw}
            </div>
            <div className="text-[var(--text-secondary)] mt-1">
              {matrix.invariantCore.axiom.replace(/\[|\]/g, '')}
            </div>
          </div>
          <div className="p-2 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded text-[var(--text-primary)]">
            <span className="font-mono text-[var(--accent-link)] mr-1">
              [SYNTHESIS RELAY]
            </span>
            {matrix.synthesisRelay}
          </div>
        </div>
      );
    }
    return (
      <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
        {mechanism.formatVariants.leanTapStream.bullets.slice(0, 3).map((b, i) => (
          <li key={i} className="p-2 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded">
            {b.replace(/\[|\]/g, '')}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section
      aria-label="First-read acquisition test and adaptive format calibration"
      className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
        <div className="space-y-1">
          <div className="text-xs font-mono text-[var(--accent-link)]">
            Calibration Round {calibration.tuning.iterationRound} · Pacing:{' '}
            {calibration.tuning.pacing} · Visuals:{' '}
            {calibration.tuning.visualDensity.replace('_', ' ')}
          </div>
          <h1 className="text-xl font-display font-bold text-[var(--text-primary)]">
            First-Read Acquisition Test & Adaptive Format Loop
          </h1>
          <p className="text-sm text-[var(--text-secondary)] max-w-3xl">
            Compare how <span className="font-medium text-[var(--text-primary)]">{mechanism.title}</span> reads across six distinct formats—including High-Momentum System Narrative and High-Density First-Principles Matrix. Lock the one that clicks immediately—or mark a mismatch to iterate layout, pacing, and hooks.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onReTuneReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-hover)] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Test</span>
          </button>
          <button
            type="button"
            onClick={onDone}
            className="px-4 py-2 text-xs font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] cursor-pointer"
          >
            Return to Explorer
          </button>
        </div>
      </div>

      {/* Iterative Feedback Guidance Banner */}
      {coachingNote && (
        <div
          style={{
            backgroundColor: 'var(--banner-bg)',
            borderColor: 'var(--banner-border)',
          }}
          className="p-3.5 border rounded-lg text-xs text-[var(--text-primary)] space-y-1"
        >
          <div className="font-semibold" style={{ color: 'var(--banner-accent)' }}>
            Adaptive Format Tuning Update
          </div>
          <p>{coachingNote}</p>
        </div>
      )}

      {/* Optional user friction note */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <label htmlFor="calibration-reason-input" className="text-xs font-medium text-[var(--text-secondary)] shrink-0">
          Why did or didn&apos;t a format click? (optional):
        </label>
        <input
          id="calibration-reason-input"
          type="text"
          value={feedbackNote}
          onChange={(e) => setFeedbackNote(e.target.value)}
          placeholder="e.g., Need fewer words, faster steps, or more visual causality..."
          className="flex-1 h-9 px-3 text-xs bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-card)] focus:border-[var(--accent-link)] focus:outline-none"
        />
      </div>

      {/* 6 Formats Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ACQUISITION_FORMATS.map((fmt) => {
          const isActive = calibration.activeFormat === fmt.id;
          const rating = calibration.ratings[fmt.id];
          return (
            <div
              key={fmt.id}
              style={
                isActive && calibration.locked
                  ? {
                      backgroundColor: 'var(--status-nominal-bg)',
                      borderColor: 'var(--status-nominal-border)',
                    }
                  : isActive
                  ? {
                      backgroundColor: 'var(--banner-bg)',
                      borderColor: 'var(--banner-border)',
                    }
                  : undefined
              }
              className={`p-4 rounded-xl border flex flex-col justify-between gap-4 transition-colors ${
                isActive
                  ? ''
                  : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-display font-semibold text-[var(--text-primary)]">
                      {fmt.title}
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{fmt.bestFor}</p>
                  </div>
                  {isActive && (
                    <span
                      className="text-[11px] font-mono font-semibold shrink-0"
                      style={{
                        color: calibration.locked
                          ? 'var(--status-nominal)'
                          : 'var(--accent-link)',
                      }}
                    >
                      {calibration.locked ? '● LOCKED FIT' : '▲ RECOMMENDED'}
                    </span>
                  )}
                </div>

                {renderPreview(fmt.id)}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-hairline)]">
                <button
                  type="button"
                  onClick={() => onRateFormat(fmt.id, 'clicks', feedbackNote)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clicks Best — Lock This</span>
                </button>

                <button
                  type="button"
                  onClick={() => onRateFormat(fmt.id, 'partial', feedbackNote)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--bg-card)] border border-[var(--border-hairline)] text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-hover)] cursor-pointer"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tune & Iterate</span>
                </button>

                <button
                  type="button"
                  onClick={() => onRateFormat(fmt.id, 'skip', feedbackNote)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Skip ({rating === 'skip' ? 'Skipped' : 'No fit'})</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

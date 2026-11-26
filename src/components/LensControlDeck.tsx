import React, { useState } from 'react';
import { Sparkles, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import type {
  AcademicLevel,
  MechanismData,
  ScienceRoot,
  SettingSource,
} from '../types/science';

interface LensControlDeckProps {
  scienceRoot: ScienceRoot;
  level: AcademicLevel;
  setting: SettingSource;
  externalNotes: string;
  mechanisms: MechanismData[];
  activeMechanismId: string;
  isGenerating: boolean;
  generationError: string | null;
  isOffline: boolean;
  onChangeScienceRoot: (root: ScienceRoot) => void;
  onChangeLevel: (level: AcademicLevel) => void;
  onChangeSetting: (setting: SettingSource) => void;
  onChangeExternalNotes: (notes: string) => void;
  onSelectMechanism: (id: string) => void;
  onGenerateTopic: (topic: string) => void;
}

const SCIENCE_ROOTS: Array<{ id: ScienceRoot; label: string }> = [
  { id: 'bio_health', label: 'Biology & Health' },
  { id: 'chem_materials', label: 'Chemistry & Materials' },
  { id: 'physics_space', label: 'Physics & Space' },
  { id: 'cross_disciplinary', label: 'Cross-Disciplinary' },
];

const LEVELS: Array<{ id: AcademicLevel; label: string }> = [
  { id: 'undergrad', label: 'Foundational / Undergrad' },
  { id: 'grad', label: 'Advanced / Grad' },
  { id: 'phd', label: 'Frontier / PhD' },
];

const SETTINGS: Array<{ id: SettingSource; label: string }> = [
  { id: 'academic', label: 'Academic / Research' },
  { id: 'factory', label: 'Factory & Industrial Ops' },
  { id: 'internship', label: 'Internship / Field' },
  { id: 'external_literature', label: 'External Company / Intern Log' },
];

const SAMPLE_INTERN_LOG =
  'Shift 3 bioreactor intern log: batch #408 thermal jacket lag caused +1.8 C overshoot for 14 min; inline turbidity drift triggered false harvest signal before filter barrier fouling cleared.';

export const LensControlDeck: React.FC<LensControlDeckProps> = ({
  scienceRoot,
  level,
  setting,
  externalNotes,
  mechanisms,
  activeMechanismId,
  isGenerating,
  generationError,
  isOffline,
  onChangeScienceRoot,
  onChangeLevel,
  onChangeSetting,
  onChangeExternalNotes,
  onSelectMechanism,
  onGenerateTopic,
}) => {
  const [topicInput, setTopicInput] = useState('');
  const [showExternalBox, setShowExternalBox] = useState(
    setting === 'external_literature' || Boolean(externalNotes)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = topicInput.trim();
    if (!cleaned && !externalNotes.trim()) return;
    onGenerateTopic(cleaned || 'External Industry / Intern Workflow');
  };

  return (
    <section
      aria-label="Science lens and mechanism selector"
      className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-4 sm:p-5 space-y-4"
    >
      {/* Top row: Quick Starter & Library Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-[var(--text-secondary)] mr-1">
            Loaded Mechanisms:
          </span>
          {mechanisms.map((mech) => {
            const active = mech.id === activeMechanismId;
            return (
              <button
                key={mech.id}
                type="button"
                onClick={() => onSelectMechanism(mech.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-link)] ${
                  active
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-text)] border-[var(--accent-primary)]'
                    : 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-[var(--border-hairline)] hover:bg-[var(--bg-hover)]'
                }`}
              >
                {mech.title.split('&')[0].replace('Mechanism of Action', 'MoA').trim()}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowExternalBox((prev) => !prev)}
          aria-expanded={showExternalBox}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-link)] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto py-1"
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Paste Company SOP / Intern Log</span>
          {showExternalBox ? (
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Focused 3-Selector Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label
            htmlFor="science-root-select"
            className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
          >
            Science Root
          </label>
          <select
            id="science-root-select"
            value={scienceRoot}
            onChange={(e) => onChangeScienceRoot(e.target.value as ScienceRoot)}
            className="w-full h-10 px-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] focus:border-[var(--accent-link)] focus:outline-none"
          >
            {SCIENCE_ROOTS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="academic-level-select"
            className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
          >
            Academic & Depth Level
          </label>
          <select
            id="academic-level-select"
            value={level}
            onChange={(e) => onChangeLevel(e.target.value as AcademicLevel)}
            className="w-full h-10 px-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] focus:border-[var(--accent-link)] focus:outline-none"
          >
            {LEVELS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="setting-source-select"
            className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
          >
            Setting / Literature Source
          </label>
          <select
            id="setting-source-select"
            value={setting}
            onChange={(e) => {
              const next = e.target.value as SettingSource;
              onChangeSetting(next);
              if (next === 'external_literature') setShowExternalBox(true);
            }}
            className="w-full h-10 px-3 text-sm bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] focus:border-[var(--accent-link)] focus:outline-none"
          >
            {SETTINGS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Collapsible External Company / Factory / Intern Literature Box */}
      {showExternalBox && (
        <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="external-literature-input"
              className="text-xs font-medium text-[var(--text-primary)]"
            >
              External Company SOP, Whitepaper, Factory Batch Log, or Intern Observation
            </label>
            <button
              type="button"
              onClick={() => onChangeExternalNotes(SAMPLE_INTERN_LOG)}
              className="text-xs font-medium text-[var(--accent-link)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Insert Sample Intern Log
            </button>
          </div>
          <textarea
            id="external-literature-input"
            rows={3}
            value={externalNotes}
            onChange={(e) => onChangeExternalNotes(e.target.value)}
            placeholder="Paste factory tolerances, batch deviations, surgical/lab notes, or intern logs to translate into Space + AI equivalents..."
            className="w-full p-2.5 text-sm bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-link)] focus:outline-none"
          />
        </div>
      )}

      {/* Synthesize Any Science / Industrial Mechanism Input */}
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <div className="flex-1">
          <label htmlFor="custom-topic-input" className="sr-only">
            Mechanism, process, or phenomenon to simulate
          </label>
          <input
            id="custom-topic-input"
            type="text"
            value={topicInput}
            onChange={(e) => setTopicInput(e.target.value)}
            placeholder="Simulate any mechanism or SOP (e.g., CRISPR Prime Editing, Haber-Bosch Reactor, Quantum Tunneling, GMP Lyophilization)..."
            className="w-full h-10 px-3.5 text-sm bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-card)] focus:border-[var(--accent-link)] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={isGenerating || (!topicInput.trim() && !externalNotes.trim())}
          className="h-10 px-5 inline-flex items-center justify-center gap-2 text-sm font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span>
            {isGenerating
              ? 'Synthesizing...'
              : isOffline
              ? 'Synthesize Offline'
              : 'Synthesize Space + AI View'}
          </span>
        </button>
      </form>

      {generationError && (
        <p role="alert" className="text-xs font-medium" style={{ color: 'var(--status-critical)' }}>
          ▲ {generationError}
        </p>
      )}
    </section>
  );
};

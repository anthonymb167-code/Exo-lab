import React, { useState } from 'react';
import { Volume2, Square, ArrowRight, Compass, CheckCircle2 } from 'lucide-react';
import { TaggedText } from './TaggedText';
import { buildMechanismAudioScript } from '../engines/mediaEngine';
import type {
  AcquisitionFormat,
  MechanismData,
  SpaceRegime,
} from '../types/science';

interface MechanismStreamProps {
  mechanism: MechanismData;
  activeRegime: SpaceRegime;
  activeFormat: AcquisitionFormat;
  skippedTerms: string[];
  crossScienceSuggestions: Array<{ mechanism: MechanismData; reason: string }>;
  onTapTag: (termKey: string) => void;
  onSelectMechanism: (id: string) => void;
  onOpenCalibration: () => void;
}

export const MechanismStream: React.FC<MechanismStreamProps> = ({
  mechanism,
  activeRegime,
  activeFormat,
  skippedTerms,
  crossScienceSuggestions,
  onTapTag,
  onSelectMechanism,
  onOpenCalibration,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [selectedChoices, setSelectedChoices] = useState<
    Record<string, 'nominal' | 'stress'>
  >({});

  const toggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const script = buildMechanismAudioScript(mechanism, activeRegime);
    const utterance = new SpeechSynthesisUtterance(script);
    utterance.rate = 1.05;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-5">
      {/* Mechanism Heading & Metadata */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-5 space-y-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
            <span>
              {mechanism.scienceRoot === 'bio_health'
                ? 'Biology & Health'
                : mechanism.scienceRoot === 'chem_materials'
                ? 'Chemistry & Materials'
                : mechanism.scienceRoot === 'physics_space'
                ? 'Physics & Space'
                : 'Cross-Disciplinary'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {mechanism.level === 'undergrad'
                ? 'Undergrad'
                : mechanism.level === 'grad'
                ? 'Grad'
                : 'Frontier / PhD'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {mechanism.setting === 'academic'
                ? 'Academic Research'
                : mechanism.setting === 'factory'
                ? 'Factory Operations'
                : mechanism.setting === 'internship'
                ? 'Internship / Field'
                : 'External Literature'}
            </span>
          </div>
          <h1 className="text-2xl font-display font-bold text-[var(--text-primary)] tracking-tight text-balance">
            {mechanism.title}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {mechanism.subtitle}
          </p>
        </div>

        {/* EARTH BASELINE PIN (Small concise 1-3 line anchor) */}
        <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg">
          <div className="text-xs font-semibold text-[var(--text-primary)] mb-1">
            Earth Baseline Pin (1g Anchor)
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-primary)]">
            <TaggedText
              text={mechanism.earthBaselinePin}
              dictionary={mechanism.termDictionary}
              skippedTerms={skippedTerms}
              onTapTag={onTapTag}
            />
          </p>
        </div>

        {mechanism.sourceExcerpt && (
          <div
            style={{
              backgroundColor: 'var(--banner-bg)',
              borderColor: 'var(--banner-border)',
            }}
            className="p-3 border rounded-lg text-xs text-[var(--text-primary)]"
          >
            <span
              className="font-semibold"
              style={{ color: 'var(--banner-accent)' }}
            >
              Imported Industry / Intern Context:{' '}
            </span>
            <span>{mechanism.sourceExcerpt}</span>
          </div>
        )}
      </div>

      {/* ADAPTIVE ACQUISITION FORMAT VIEWPORT */}
      <section
        aria-label="Adaptive acquisition stream"
        className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border-hairline)]">
          <div>
            <h2 className="text-base font-display font-semibold text-[var(--text-primary)]">
              {activeFormat === 'visual_node_map' &&
                'Visual Flow / Node Map View'}
              {activeFormat === 'interactive_sim' &&
                'Interactive Scenario Decision View'}
              {activeFormat === 'audio_script_beat' &&
                'Concise Audio / Spoken Script Beat'}
              {activeFormat === 'lean_tap_stream' &&
                'Ultra-Lean Bullet / Tap Stream'}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Tap any underlined technical or context-shifted word to open its 4-Question recursive card.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCalibration}
            className="text-xs font-medium text-[var(--accent-link)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Not clicking? Re-Tune My Format
          </button>
        </div>

        {/* Format 1: Visual Node Map */}
        {activeFormat === 'visual_node_map' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {mechanism.formatVariants.visualNodeMap.nodes.map((node, i) => (
              <div
                key={node.id}
                className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                    <span>0{i + 1}. {node.regimeTag}</span>
                    {i < mechanism.formatVariants.visualNodeMap.nodes.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                    )}
                  </div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {node.label}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    <TaggedText
                      text={node.summary}
                      dictionary={mechanism.termDictionary}
                      skippedTerms={skippedTerms}
                      onTapTag={onTapTag}
                    />
                  </p>
                </div>
                {node.linkedTerms.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-hairline)]">
                    {node.linkedTerms.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => onTapTag(t)}
                        className="text-xs font-medium text-[var(--accent-link)] hover:underline cursor-pointer"
                      >
                        [{t}]
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Format 2: Interactive Scenario / Simulation */}
        {activeFormat === 'interactive_sim' && (
          <div className="space-y-4">
            <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg text-sm text-[var(--text-primary)]">
              <span className="font-semibold">Scenario: </span>
              <TaggedText
                text={mechanism.formatVariants.interactiveSimPrompt.scenarioPrompt}
                dictionary={mechanism.termDictionary}
                skippedTerms={skippedTerms}
                onTapTag={onTapTag}
              />
            </div>

            {mechanism.formatVariants.interactiveSimPrompt.decisionCheckpoints.map(
              (cp) => {
                const choice = selectedChoices[cp.id];
                return (
                  <div
                    key={cp.id}
                    className="p-4 border border-[var(--border-hairline)] rounded-lg space-y-3"
                  >
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {cp.prompt}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedChoices((prev) => ({
                            ...prev,
                            [cp.id]: 'nominal',
                          }))
                        }
                        style={
                          choice === 'nominal'
                            ? {
                                backgroundColor: 'var(--status-elevated-bg)',
                                borderColor: 'var(--status-elevated-border)',
                              }
                            : undefined
                        }
                        className={`p-3 text-left text-xs rounded-lg border transition-colors cursor-pointer ${
                          choice === 'nominal'
                            ? 'text-[var(--text-primary)]'
                            : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="font-semibold text-[var(--text-primary)] mb-1">
                          Earth Baseline Reflex
                        </div>
                        <div>{cp.nominalResponse}</div>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedChoices((prev) => ({
                            ...prev,
                            [cp.id]: 'stress',
                          }))
                        }
                        style={
                          choice === 'stress'
                            ? {
                                backgroundColor: 'var(--status-nominal-bg)',
                                borderColor: 'var(--status-nominal-border)',
                              }
                            : undefined
                        }
                        className={`p-3 text-left text-xs rounded-lg border transition-colors cursor-pointer ${
                          choice === 'stress'
                            ? 'text-[var(--text-primary)]'
                            : 'bg-[var(--bg-elevated)] border-[var(--border-hairline)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <div className="font-semibold text-[var(--text-primary)] mb-1">
                          Space + AI Adaptation
                        </div>
                        <div>{cp.stressResponse}</div>
                      </button>
                    </div>
                    {choice && (
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)]">
                        <CheckCircle2
                          className="w-4 h-4"
                          style={{
                            color:
                              choice === 'stress'
                                ? 'var(--status-nominal)'
                                : 'var(--status-elevated)',
                          }}
                          aria-hidden="true"
                        />
                        <span>
                          {choice === 'stress'
                            ? 'Aligned with closed-loop Space + AI dynamics.'
                            : 'Earth baseline assumption diverges under off-Earth transport & delay shifts.'}
                        </span>
                      </div>
                    )}
                  </div>
                );
              }
            )}
          </div>
        )}

        {/* Format 3: Concise Audio / Spoken Script Beat */}
        {activeFormat === 'audio_script_beat' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-mono text-[var(--text-secondary)]">
                ESTIMATED SPOKEN BEAT: ~
                {mechanism.formatVariants.audioScriptBeat.estimatedSeconds}s
              </span>
              <button
                type="button"
                onClick={toggleSpeech}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] cursor-pointer"
              >
                {isSpeaking ? (
                  <>
                    <Square className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Stop Audio Beat</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Play Spoken Beat</span>
                  </>
                )}
              </button>
            </div>
            <div className="space-y-2.5">
              {mechanism.formatVariants.audioScriptBeat.beats.map((b, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg"
                >
                  <div className="text-xs font-mono font-semibold text-[var(--accent-link)] mb-0.5">
                    0{idx + 1}. {b.cue}
                  </div>
                  <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                    <TaggedText
                      text={b.spokenLine}
                      dictionary={mechanism.termDictionary}
                      skippedTerms={skippedTerms}
                      onTapTag={onTapTag}
                    />
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Format 4: Ultra-Lean Bullet / Tap Stream */}
        {activeFormat === 'lean_tap_stream' && (
          <ul className="space-y-2.5">
            {mechanism.formatVariants.leanTapStream.bullets.map((line, i) => (
              <li
                key={i}
                className="p-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg text-sm leading-relaxed text-[var(--text-primary)]"
              >
                <TaggedText
                  text={line}
                  dictionary={mechanism.termDictionary}
                  skippedTerms={skippedTerms}
                  onTapTag={onTapTag}
                />
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* MAJORITY SPACE + AI FLOW (3 Core Sections) */}
      <div className="grid grid-cols-1 gap-4">
        <article className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-5 space-y-3">
          <h2 className="text-base font-display font-semibold text-[var(--text-primary)]">
            01. Orbital & Solar-System Shifts
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            <TaggedText
              text={mechanism.orbitalShifts.summary}
              dictionary={mechanism.termDictionary}
              skippedTerms={skippedTerms}
              onTapTag={onTapTag}
            />
          </p>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc pl-5">
            {mechanism.orbitalShifts.mechanisms.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                <TaggedText
                  text={item}
                  dictionary={mechanism.termDictionary}
                  skippedTerms={skippedTerms}
                  onTapTag={onTapTag}
                />
              </li>
            ))}
          </ul>
          <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">
              Factory & Internship Bridge:{' '}
            </span>
            <TaggedText
              text={mechanism.orbitalShifts.factoryToSpaceBridge}
              dictionary={mechanism.termDictionary}
              skippedTerms={skippedTerms}
              onTapTag={onTapTag}
            />
          </div>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <article className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-5 space-y-3">
            <h2 className="text-base font-display font-semibold text-[var(--text-primary)]">
              02. Deep-Space & Extreme Frontier
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <TaggedText
                text={mechanism.deepSpaceFrontier.summary}
                dictionary={mechanism.termDictionary}
                skippedTerms={skippedTerms}
                onTapTag={onTapTag}
              />
            </p>
            <ul className="space-y-1.5 text-sm text-[var(--text-secondary)] list-disc pl-5">
              {mechanism.deepSpaceFrontier.edgeCases.map((ec, idx) => (
                <li key={idx} className="leading-relaxed">
                  <TaggedText
                    text={ec}
                    dictionary={mechanism.termDictionary}
                    skippedTerms={skippedTerms}
                    onTapTag={onTapTag}
                  />
                </li>
              ))}
            </ul>
            <p className="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-hairline)]">
              <span className="font-semibold text-[var(--text-primary)]">
                Closed-Loop Constraint:{' '}
              </span>
              {mechanism.deepSpaceFrontier.closedLoopConstraints}
            </p>
          </article>

          <article className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-5 space-y-3">
            <h2 className="text-base font-display font-semibold text-[var(--text-primary)]">
              03. AI as Navigator & Co-Processor
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <TaggedText
                text={mechanism.aiNavigator.summary}
                dictionary={mechanism.termDictionary}
                skippedTerms={skippedTerms}
                onTapTag={onTapTag}
              />
            </p>
            <div className="space-y-2 text-xs text-[var(--text-secondary)]">
              <div className="p-2.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg">
                <span className="font-semibold text-[var(--text-primary)]">
                  Predictive Loop:{' '}
                </span>
                <TaggedText
                  text={mechanism.aiNavigator.predictiveLoop}
                  dictionary={mechanism.termDictionary}
                  skippedTerms={skippedTerms}
                  onTapTag={onTapTag}
                />
              </div>
              <div className="p-2.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg">
                <span className="font-semibold text-[var(--text-primary)]">
                  Anomaly Handling:{' '}
                </span>
                <TaggedText
                  text={mechanism.aiNavigator.anomalyHandling}
                  dictionary={mechanism.termDictionary}
                  skippedTerms={skippedTerms}
                  onTapTag={onTapTag}
                />
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Curiosity & Memory Router Cross-Science Suggestions */}
      {crossScienceSuggestions.length > 0 && (
        <section
          aria-label="Connected cross-science mechanisms"
          className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-4 sm:p-5 space-y-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
            <Compass className="w-4 h-4 text-[var(--accent-link)]" aria-hidden="true" />
            <span>Curiosity Router — Connected Cross-Science Bridges</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {crossScienceSuggestions.map(({ mechanism: target, reason }) => (
              <button
                key={target.id}
                type="button"
                onClick={() => onSelectMechanism(target.id)}
                className="p-3 text-left bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
              >
                <div className="text-xs font-semibold text-[var(--text-primary)]">
                  {target.title}
                </div>
                <div className="text-[11px] text-[var(--text-secondary)] mt-1">
                  {reason}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

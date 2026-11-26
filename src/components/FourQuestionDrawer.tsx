import React, { useState } from 'react';
import {
  ArrowLeft,
  X,
  Volume2,
  Square,
  Send,
  Layers,
  Eye,
} from 'lucide-react';
import { TaggedText } from './TaggedText';
import {
  MAX_CARD_DEPTH,
  findTermInDictionary,
  normalizeTermKey,
  resolveSafeNestedTags,
} from '../engines/termEngine';
import { getTermCardFormatting } from '../engines/acquisitionEngine';
import { buildTermMediaBlueprint } from '../engines/mediaEngine';
import type { AcquisitionFormat, MechanismData, SpaceRegime } from '../types/science';

interface FourQuestionDrawerProps {
  mechanism: MechanismData;
  tagStack: string[];
  activeRegime: SpaceRegime;
  activeFormat: AcquisitionFormat;
  isOffline: boolean;
  onPushTag: (termKey: string) => void;
  onBackOneTag: () => void;
  onReturnToStream: () => void;
  onSkipTerm: (term: string) => void;
  onAskFollowUp: (term: string, question: string) => Promise<string>;
}

export const FourQuestionDrawer: React.FC<FourQuestionDrawerProps> = ({
  mechanism,
  tagStack,
  activeRegime,
  activeFormat,
  isOffline,
  onPushTag,
  onBackOneTag,
  onReturnToStream,
  onSkipTerm,
  onAskFollowUp,
}) => {
  const [questionInput, setQuestionInput] = useState('');
  const [followUpAnswer, setFollowUpAnswer] = useState<string | null>(null);
  const [isAsking, setIsAsking] = useState(false);
  const [askError, setAskError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showVisualSpec, setShowVisualSpec] = useState(false);

  if (tagStack.length === 0) return null;

  const activeKey = tagStack[tagStack.length - 1];
  const card = findTermInDictionary(activeKey, mechanism.termDictionary);

  if (!card) return null;

  const currentDepth = tagStack.length;
  const excludeKeys = new Set(tagStack.map(normalizeTermKey));
  excludeKeys.add(normalizeTermKey(card.term));

  const safeNested = resolveSafeNestedTags(
    card,
    tagStack,
    mechanism.termDictionary
  );
  const mediaBlueprint = buildTermMediaBlueprint(card, activeRegime);
  const formatLabels = getTermCardFormatting(activeFormat, card);

  const handleToggleAudio = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(mediaBlueprint.spokenScript);
    utt.rate = 1.05;
    utt.onend = () => setIsSpeaking(false);
    utt.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utt);
  };

  const handleFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = questionInput.trim();
    if (!q) return;
    setIsAsking(true);
    setAskError(null);
    try {
      const answer = await onAskFollowUp(card.term, q);
      setFollowUpAnswer(answer);
      setQuestionInput('');
    } catch (err) {
      setAskError(
        err instanceof Error ? err.message : 'Unable to reach AI follow-up.'
      );
    } finally {
      setIsAsking(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`4-Question Concept Card for ${card.term}`}
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[1px]"
    >
      <div className="w-full max-w-xl bg-[var(--bg-card)] h-full border-l border-[var(--border-hairline)] flex flex-col overflow-hidden shadow-xl">
        {/* Top Breadcrumb & Stack Navigation */}
        <div className="px-5 py-3.5 bg-[var(--bg-elevated)] border-b border-[var(--border-hairline)] space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)]">
              <Layers className="w-3.5 h-3.5 text-[var(--accent-link)]" aria-hidden="true" />
              <span>
                Level {currentDepth} of {MAX_CARD_DEPTH}
              </span>
              <span aria-hidden="true">·</span>
              <span>{card.category.replace('_', ' ')}</span>
            </div>

            <button
              type="button"
              onClick={onReturnToStream}
              aria-label="Return to main stream"
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-md hover:bg-[var(--bg-hover)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Return to Main Stream</span>
            </button>
          </div>

          {/* Breadcrumb Trail */}
          <nav aria-label="Tag breadcrumb trail" className="flex flex-wrap items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={onReturnToStream}
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline cursor-pointer"
            >
              Main Stream
            </button>
            {tagStack.map((item, idx) => {
              const labelCard = findTermInDictionary(
                item,
                mechanism.termDictionary
              );
              const label = labelCard?.term ?? item;
              const isLast = idx === tagStack.length - 1;
              return (
                <React.Fragment key={`${item}_${idx}`}>
                  <span aria-hidden="true" className="text-[var(--text-muted)]">
                    /
                  </span>
                  <span
                    className={
                      isLast
                        ? 'font-semibold text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)]'
                    }
                  >
                    {label}
                  </span>
                </React.Fragment>
              );
            })}
          </nav>

          {/* Back One Tag + Ignore Term */}
          <div className="flex items-center justify-between gap-2 pt-1">
            {currentDepth > 1 ? (
              <button
                type="button"
                onClick={onBackOneTag}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back One Tag</span>
              </button>
            ) : (
              <span className="text-xs text-[var(--text-muted)]">
                Root concept level
              </span>
            )}

            <button
              type="button"
              onClick={() => {
                onSkipTerm(card.term);
                onBackOneTag();
              }}
              className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline cursor-pointer"
            >
              Mute this tag in stream
            </button>
          </div>
        </div>

        {/* Scrollable 4-Question Card Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">
              {card.term}
            </h2>
            {formatLabels.bannerTag && (
              <div
                style={{
                  backgroundColor: 'var(--banner-bg)',
                  borderColor: 'var(--banner-border)',
                  color: 'var(--text-primary)',
                }}
                className="px-3 py-2 border rounded-lg text-xs font-medium leading-relaxed"
              >
                <span
                  className="font-mono font-semibold mr-1.5"
                  style={{ color: 'var(--banner-accent)' }}
                >
                  {activeFormat === 'system_narrative' ? '[ANOMALY]' : '[INVARIANT]'}
                </span>
                {formatLabels.bannerTag.replace(/^\[(ANOMALY · ENTRY GATE|INVARIANT)\]\s*/, '')}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg space-y-1">
              <div className="text-xs font-mono font-semibold text-[var(--accent-link)]">
                {formatLabels.whatLabel}
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {formatLabels.whatPrefix && (
                  <span className="font-mono text-xs font-semibold text-[var(--accent-link)]">
                    {formatLabels.whatPrefix}
                  </span>
                )}
                <TaggedText
                  text={card.what}
                  dictionary={mechanism.termDictionary}
                  excludeKeys={excludeKeys}
                  onTapTag={onPushTag}
                />
              </p>
            </div>

            <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg space-y-1">
              <div className="text-xs font-mono font-semibold text-[var(--accent-link)]">
                {formatLabels.howLabel}
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {formatLabels.howPrefix && (
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: 'var(--status-elevated)' }}
                  >
                    {formatLabels.howPrefix}
                  </span>
                )}
                <TaggedText
                  text={card.how}
                  dictionary={mechanism.termDictionary}
                  excludeKeys={excludeKeys}
                  onTapTag={onPushTag}
                />
              </p>
            </div>

            <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg space-y-1">
              <div className="text-xs font-mono font-semibold text-[var(--accent-link)]">
                {formatLabels.whereLabel}
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {formatLabels.wherePrefix && (
                  <span className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    {formatLabels.wherePrefix}
                  </span>
                )}
                <TaggedText
                  text={card.where}
                  dictionary={mechanism.termDictionary}
                  excludeKeys={excludeKeys}
                  onTapTag={onPushTag}
                />
              </p>
            </div>

            <div className="p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-lg space-y-1">
              <div className="text-xs font-mono font-semibold text-[var(--accent-link)]">
                {formatLabels.whichLabel}
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {formatLabels.whichPrefix && (
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: 'var(--status-critical)' }}
                  >
                    {formatLabels.whichPrefix}
                  </span>
                )}
                <TaggedText
                  text={card.which}
                  dictionary={mechanism.termDictionary}
                  excludeKeys={excludeKeys}
                  onTapTag={onPushTag}
                />
              </p>
            </div>

            <div
              style={{
                backgroundColor: 'var(--banner-bg)',
                borderColor: 'var(--banner-border)',
              }}
              className="p-3.5 border rounded-lg space-y-1"
            >
              <div
                className="text-xs font-mono font-semibold"
                style={{ color: 'var(--banner-accent)' }}
              >
                {formatLabels.spaceLabel}
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {formatLabels.spacePrefix && (
                  <span
                    className="font-mono text-xs font-semibold"
                    style={{ color: 'var(--status-nominal)' }}
                  >
                    {formatLabels.spacePrefix}
                  </span>
                )}
                <TaggedText
                  text={card.spaceAiLink}
                  dictionary={mechanism.termDictionary}
                  excludeKeys={excludeKeys}
                  onTapTag={onPushTag}
                />
              </p>
            </div>
          </div>

          {/* Nested Tags (strictly capped at 3 levels, never self-referencing) */}
          <div className="pt-2 border-t border-[var(--border-hairline)] space-y-2">
            <div className="text-xs font-semibold text-[var(--text-primary)]">
              {currentDepth < MAX_CARD_DEPTH
                ? 'Connected Nested Tags'
                : 'Maximum Nested Depth Reached (Level 3 of 3)'}
            </div>
            {currentDepth < MAX_CARD_DEPTH && safeNested.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {safeNested.map((nt) => (
                  <button
                    key={nt}
                    type="button"
                    onClick={() => onPushTag(nt)}
                    style={{
                      backgroundColor: 'var(--tag-bg)',
                      color: 'var(--tag-text)',
                      borderColor: 'var(--tag-border)',
                    }}
                    className="px-3 py-1.5 text-xs font-medium border rounded-lg hover:brightness-110 cursor-pointer"
                  >
                    Inspect [{nt}]
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                {currentDepth >= MAX_CARD_DEPTH
                  ? 'Use Back One Tag or Return to Main Stream to pivot.'
                  : 'No deeper nested tags required for this node.'}
              </p>
            )}
          </div>

          {/* MEDIA & AI HOOKS */}
          <div className="p-4 bg-[var(--bg-elevated)] border border-[var(--border-hairline)] rounded-xl space-y-3">
            <div className="text-xs font-mono font-semibold text-[var(--text-secondary)]">
              MEDIA & AI HOOKS
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleToggleAudio}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                {isSpeaking ? (
                  <>
                    <Square className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Stop Audio Summary</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      Audio Summary (~{mediaBlueprint.estimatedAudioSeconds}s)
                    </span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowVisualSpec((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Micro-Visual Schematic Prompt</span>
              </button>
            </div>

            {showVisualSpec && (
              <div className="p-3 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg space-y-2 text-xs">
                <div className="font-semibold text-[var(--text-primary)]">
                  {mediaBlueprint.title}
                </div>
                <p className="text-[var(--text-secondary)] italic">
                  Prompt: &ldquo;{mediaBlueprint.diagramPrompt}&rdquo;
                </p>
                <div className="space-y-1 pt-1 border-t border-[var(--border-hairline)]">
                  {mediaBlueprint.layers.map((layer) => (
                    <div key={layer.label} className="text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--text-primary)]">
                        {layer.label}:{' '}
                      </span>
                      <span>{layer.cue}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Follow-up Suggestions */}
            {card.followUpSuggestions.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-medium text-[var(--text-muted)]">
                  Quick Follow-Ups:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {card.followUpSuggestions.map((sug) => (
                    <button
                      key={sug}
                      type="button"
                      onClick={() => setQuestionInput(sug)}
                      className="text-left px-2.5 py-1 text-[11px] bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--accent-link)] cursor-pointer"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleFollowUp} className="flex gap-2">
              <label htmlFor="term-followup-input" className="sr-only">
                Ask a live follow-up question about {card.term}
              </label>
              <input
                id="term-followup-input"
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                placeholder={
                  isOffline
                    ? `Queue/run offline follow-up on ${card.term}...`
                    : `Ask AI about ${card.term} in Space or Factory ops...`
                }
                className="flex-1 h-9 px-3 text-xs bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-link)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={isAsking || !questionInput.trim()}
                aria-label="Send follow-up question"
                className="h-9 px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-primary-text)] bg-[var(--accent-primary)] rounded-lg hover:bg-[var(--accent-primary-hover)] disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isAsking ? '...' : 'Ask'}</span>
              </button>
            </form>

            {askError && (
              <p className="text-xs" style={{ color: 'var(--status-critical)' }}>
                {askError}
              </p>
            )}
            {followUpAnswer && (
              <div
                style={{
                  backgroundColor: 'var(--banner-bg)',
                  borderColor: 'var(--banner-border)',
                }}
                className="p-3 border rounded-lg text-xs text-[var(--text-primary)] leading-relaxed"
              >
                {followUpAnswer}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

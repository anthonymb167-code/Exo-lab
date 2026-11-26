import React from 'react';
import { segmentTaggedText } from '../engines/termEngine';
import type { TermCard } from '../types/science';

interface TaggedTextProps {
  text: string;
  dictionary: Record<string, TermCard>;
  onTapTag: (termKey: string) => void;
  excludeKeys?: Set<string>;
  skippedTerms?: string[];
  className?: string;
}

export const TaggedText: React.FC<TaggedTextProps> = ({
  text,
  dictionary,
  onTapTag,
  excludeKeys,
  skippedTerms,
  className = '',
}) => {
  const segments = segmentTaggedText(text, dictionary, excludeKeys, skippedTerms);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'cue') {
          return (
            <span
              key={`cue_${idx}`}
              style={{ color: 'var(--banner-accent)' }}
              className="font-mono font-semibold text-xs tracking-tight mr-1"
            >
              {seg.content}
            </span>
          );
        }
        if (seg.type === 'tag' && seg.termKey) {
          return (
            <button
              key={`${seg.termKey}_${idx}`}
              type="button"
              onClick={() => onTapTag(seg.termKey!)}
              style={{
                backgroundColor: 'var(--tag-bg)',
                color: 'var(--tag-text)',
                borderBottomColor: 'var(--tag-border)',
              }}
              className="inline-flex items-baseline px-1 mx-0.5 font-medium border-b-2 rounded-xs hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-link)] transition-all cursor-pointer"
              title={`Inspect 4-question card: ${seg.content}`}
            >
              {seg.content}
            </button>
          );
        }
        return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
      })}
    </span>
  );
};

import type { TermCard, TermCategory } from '../types/science';

export const MAX_CARD_DEPTH = 3;

export const CONTEXT_SHIFTED_ENGLISH_WORDS = new Set([
  'drift',
  'load',
  'flux',
  'barrier',
  'clearance',
  'gradient',
  'phase',
  'batch',
  'tolerance',
  'twin',
  'signal',
  'headroom',
  'shear',
  'yield',
  'window',
  'cascade',
]);

export const TELEMETRY_CUE_TAGS = new Set([
  'anomaly',
  'bottleneck',
  'threshold',
  'locked_insight',
  'invariant_core',
  'multi_domain_coupling_matrix',
  'edge_case_falsification',
  'synthesis_relay',
]);

export interface TextSegment {
  type: 'text' | 'tag' | 'cue';
  content: string;
  termKey?: string;
}

export function normalizeTermKey(raw: string): string {
  return raw.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
}

/**
 * Parses text containing explicit `[term]` brackets OR highlights known dictionary keys
 * while leaving ordinary everyday English untagged.
 * Preserves structured telemetry cues like [ANOMALY], [BOTTLENECK], [THRESHOLD], [LOCKED INSIGHT].
 * When `excludeKeys` is provided (e.g., current card + ancestors), self-references and parent
 * circular tags are never rendered as clickable nested tags.
 */
export function segmentTaggedText(
  text: string,
  dictionary: Record<string, TermCard>,
  excludeKeys: Set<string> = new Set(),
  skippedTerms: string[] = []
): TextSegment[] {
  if (!text) return [];

  const skippedSet = new Set(skippedTerms.map(normalizeTermKey));
  const segments: TextSegment[] = [];

  // First pass: split explicit [tag] annotations if present
  const bracketRegex = /\[([^\]]+)\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const dictLookup = new Map<string, string>();
  for (const [key, card] of Object.entries(dictionary)) {
    dictLookup.set(normalizeTermKey(key), key);
    dictLookup.set(normalizeTermKey(card.term), key);
  }

  const pushPlainWithAutoMatch = (plain: string) => {
    if (!plain) return;
    // Build matchable terms from dictionary sorted longest-first
    const matchableEntries = Object.values(dictionary)
      .filter((card) => {
        const nk = normalizeTermKey(card.term);
        return !excludeKeys.has(nk) && !skippedSet.has(nk);
      })
      .sort((a, b) => b.term.length - a.term.length);

    if (matchableEntries.length === 0) {
      segments.push({ type: 'text', content: plain });
      return;
    }

    const escaped = matchableEntries.map((c) =>
      c.term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    const wordRegex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');
    let idx = 0;
    let m: RegExpExecArray | null;
    while ((m = wordRegex.exec(plain)) !== null) {
      if (m.index > idx) {
        segments.push({ type: 'text', content: plain.slice(idx, m.index) });
      }
      const matched = m[0];
      const dictKey = dictLookup.get(normalizeTermKey(matched));
      if (dictKey && !excludeKeys.has(normalizeTermKey(matched))) {
        segments.push({ type: 'tag', content: matched, termKey: dictKey });
      } else {
        segments.push({ type: 'text', content: matched });
      }
      idx = m.index + matched.length;
    }
    if (idx < plain.length) {
      segments.push({ type: 'text', content: plain.slice(idx) });
    }
  };

  while ((match = bracketRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      pushPlainWithAutoMatch(text.slice(lastIndex, match.index));
    }
    const rawTerm = match[1];
    const norm = normalizeTermKey(rawTerm);
    const dictKey = dictLookup.get(norm);
    if (TELEMETRY_CUE_TAGS.has(norm)) {
      segments.push({ type: 'cue', content: `[${rawTerm}]` });
    } else if (dictKey && !excludeKeys.has(norm)) {
      segments.push({ type: 'tag', content: rawTerm, termKey: dictKey });
    } else {
      segments.push({ type: 'text', content: rawTerm });
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    pushPlainWithAutoMatch(text.slice(lastIndex));
  }

  return segments;
}

/**
 * Ensures a TermCard's nestedTags obey strict anti-self-reference and ancestor loop prevention,
 * and returns empty nestedTags when at MAX_CARD_DEPTH (3).
 */
export function resolveSafeNestedTags(
  card: TermCard,
  stack: string[],
  dictionary: Record<string, TermCard>
): string[] {
  if (stack.length >= MAX_CARD_DEPTH) {
    return [];
  }
  const forbidden = new Set<string>([
    normalizeTermKey(card.term),
    normalizeTermKey(card.normalizedKey),
    ...stack.map(normalizeTermKey),
  ]);

  const seen = new Set<string>();
  const safe: string[] = [];
  for (const tag of card.nestedTags) {
    const norm = normalizeTermKey(tag);
    if (forbidden.has(norm) || seen.has(norm)) continue;
    if (dictionary[tag] || dictionary[norm] || findTermInDictionary(tag, dictionary)) {
      seen.add(norm);
      safe.push(tag);
    }
  }
  return safe;
}

export function findTermInDictionary(
  query: string,
  dictionary: Record<string, TermCard>
): TermCard | undefined {
  if (dictionary[query]) return dictionary[query];
  const norm = normalizeTermKey(query);
  if (dictionary[norm]) return dictionary[norm];
  return Object.values(dictionary).find(
    (card) => normalizeTermKey(card.term) === norm || normalizeTermKey(card.normalizedKey) === norm
  );
}

export function pushTagToStack(
  currentStack: string[],
  nextTermKey: string,
  dictionary: Record<string, TermCard>
): string[] {
  if (currentStack.length >= MAX_CARD_DEPTH) {
    return currentStack;
  }
  const card = findTermInDictionary(nextTermKey, dictionary);
  if (!card) return currentStack;

  const normNext = normalizeTermKey(card.term);
  // Prevent pushing the exact same term already in stack (no self-ref / loop)
  if (currentStack.some((k) => normalizeTermKey(k) === normNext)) {
    return currentStack;
  }
  return [...currentStack, card.normalizedKey || normNext];
}

export function popTagFromStack(currentStack: string[]): string[] {
  if (currentStack.length === 0) return [];
  return currentStack.slice(0, -1);
}

export function classifyTermCategory(term: string): TermCategory {
  const norm = normalizeTermKey(term);
  if (CONTEXT_SHIFTED_ENGLISH_WORDS.has(norm)) {
    return 'context_shifted';
  }
  if (/batch|tolerance|sinter|baffle|raman|gmp|residence|reactor/i.test(term)) {
    return 'industrial';
  }
  return 'scientific';
}

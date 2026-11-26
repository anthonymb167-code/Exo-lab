import type {
  AcademicLevel,
  CuriosityMemory,
  MechanismData,
  SettingSource,
} from '../types/science';

export function createInitialCuriosityMemory(): CuriosityMemory {
  return {
    tappedTerms: [],
    skippedTerms: [],
    preferredLevel: 'grad',
    preferredSetting: 'academic',
    savedIndustryNotes: [],
    recentMechanismIds: [],
  };
}

export function recordTermTap(
  memory: CuriosityMemory,
  term: string
): CuriosityMemory {
  const norm = term.trim().toLowerCase();
  const existing = memory.tappedTerms.find((t) => t.term === norm);
  const updatedTerms = existing
    ? memory.tappedTerms.map((t) =>
        t.term === norm ? { ...t, count: t.count + 1, lastSeen: Date.now() } : t
      )
    : [...memory.tappedTerms, { term: norm, count: 1, lastSeen: Date.now() }];

  return {
    ...memory,
    tappedTerms: updatedTerms.sort((a, b) => b.count - a.count).slice(0, 40),
    skippedTerms: memory.skippedTerms.filter((s) => s !== norm),
  };
}

export function recordTermSkip(
  memory: CuriosityMemory,
  term: string
): CuriosityMemory {
  const norm = term.trim().toLowerCase();
  if (memory.skippedTerms.includes(norm)) return memory;
  return {
    ...memory,
    skippedTerms: [...memory.skippedTerms, norm].slice(-25),
  };
}

export function saveIndustryLiteratureNote(
  memory: CuriosityMemory,
  title: string,
  content: string
): CuriosityMemory {
  const cleanContent = content.trim();
  if (!cleanContent) return memory;
  const note = {
    id: `note_${Date.now()}`,
    title: title.trim() || 'External Operations Note',
    content: cleanContent,
    createdAt: Date.now(),
  };
  return {
    ...memory,
    savedIndustryNotes: [note, ...memory.savedIndustryNotes].slice(0, 15),
  };
}

export function updateLensPreferences(
  memory: CuriosityMemory,
  level: AcademicLevel,
  setting: SettingSource
): CuriosityMemory {
  return {
    ...memory,
    preferredLevel: level,
    preferredSetting: setting,
  };
}

export function getSuggestedFollowUps(
  memory: CuriosityMemory,
  activeMechanism: MechanismData,
  allMechanisms: MechanismData[]
): Array<{ mechanism: MechanismData; reason: string }> {
  const topTapped = new Set(memory.tappedTerms.slice(0, 5).map((t) => t.term));

  const candidates = allMechanisms.filter((m) => m.id !== activeMechanism.id);
  return candidates
    .map((candidate) => {
      const explicitLink = activeMechanism.crossScienceLinks.find(
        (l) => l.targetId === candidate.id
      );
      if (explicitLink) {
        return { mechanism: candidate, reason: explicitLink.bridgeReason, score: 10 };
      }
      const dictKeys = Object.keys(candidate.termDictionary).map((k) =>
        k.toLowerCase()
      );
      const overlap = dictKeys.filter((k) => topTapped.has(k));
      if (overlap.length > 0) {
        return {
          mechanism: candidate,
          reason: `Shares your explored concept: ${overlap[0]}`,
          score: 5 + overlap.length,
        };
      }
      return {
        mechanism: candidate,
        reason: `Cross-science Space + AI contrast (${candidate.scienceRoot.replace('_', ' ')})`,
        score: 1,
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ mechanism, reason }) => ({ mechanism, reason }));
}
